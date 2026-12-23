// Supabase Edge Function: french-pronunciation
// Prefer human-recorded French audio from fr.wiktionary.org / Wikimedia Commons.
// Supabase supplies SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY automatically.
const corsHeaders = {"Access-Control-Allow-Origin":"*","Access-Control-Allow-Headers":"authorization, x-client-info, apikey, content-type","Access-Control-Allow-Methods":"POST, OPTIONS"};
const WIKTIONARY_API = "https://fr.wiktionary.org/w/api.php";
const COMMONS_API = "https://commons.wikimedia.org/w/api.php";
const USER_AGENT = "LEXIQUE-French-Learning/1.0 (pronunciation lookup)";
function json(body: unknown, status=200) { return new Response(JSON.stringify(body), {status,headers:{...corsHeaders,"Content-Type":"application/json"}}); }
function cleanHtml(value: unknown): string { return String(value||"").replace(/<[^>]*>/g," ").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&#39;/g,"'").replace(/&quot;/g,'"').replace(/\s+/g," ").trim(); }
function cleanInputWord(value: unknown): string {
  return String(value ?? "").replace(/[\u00A0\u202F]/g, " ").replace(/[\u200B-\u200D\uFEFF]/g, "").normalize("NFC").replace(/\(\s*e\s*\)/giu, "").replace(/\(\s*s\s*[\u0027\u2019]\s*\)/giu, "").replace(/\*+\s*$/u, "").trim();
}
function safeWord(word:string) { const safe=word.normalize("NFC").toLocaleLowerCase("fr-FR").trim().replace(/[’']/g,"-").replace(/\s+/g,"-").replace(/[^\p{L}\p{N}-]/gu,"").replace(/-+/g,"-").replace(/^-|-$/g,""); if(!safe||safe.length>80) throw new Error("Invalid French word"); return safe; }
function splitTemplateParams(value:string):string[] {
  const params:string[]=[];
  let start=0,depth=0;
  for(let i=0;i<value.length;i++) {
    if(value.startsWith("{{",i)){depth++;i++;continue;}
    if(value.startsWith("}}",i)){depth=Math.max(0,depth-1);i++;continue;}
    if(value[i]==="|"&&depth===0){params.push(value.slice(start,i).trim());start=i+1;}
  }
  params.push(value.slice(start).trim());
  return params;
}
function extractFrenchAudioFile(wikitext:string,word:string):string|null {
  const source=wikitext, lowerWord=word.normalize("NFC").toLocaleLowerCase("fr-FR");
  const candidates:string[]=[];
  // Walk balanced braces: location/formatting templates can be nested inside écouter.
  for(let i=0;i<source.length-1;i++) {
    if(!source.startsWith("{{",i))continue;
    let depth=0,end=-1;
    for(let j=i;j<source.length-1;j++) {
      if(source.startsWith("{{",j)){depth++;j++;continue;}
      if(source.startsWith("}}",j)){depth--;j++;if(depth===0){end=j+1;break;}}
    }
    if(end<0)continue;
    const raw=source.slice(i+2,end-2),firstPipe=raw.indexOf("|");
    if(firstPipe<0){i=end-1;continue;}
    const template=raw.slice(0,firstPipe).trim().toLocaleLowerCase("fr-FR");
    if(template!=="écouter"&&template!=="audio"){i=end-1;continue;}
    const params=splitTemplateParams(raw.slice(firstPipe+1));
    const named:Record<string,string>={},positional:string[]=[];
    for(const param of params) {
      const equal=param.indexOf("=");
      if(equal>=0)named[param.slice(0,equal).trim().toLowerCase()]=param.slice(equal+1).trim();
      else positional.push(param);
    }
    const language=named.lang||(template==="écouter"?positional[2]:positional[0])||"";
    let filename=named.audio||(template==="audio"?positional[1]:"")||"";
    const spoken=named.titre;
    if(spoken&&spoken.normalize("NFC").toLocaleLowerCase("fr-FR")!==lowerWord){i=end-1;continue;}
    if(language.toLowerCase()==="fr"&&filename) {
      filename=filename.replace(/^File:/i,"").replace(/^Fichier:/i,"").trim();
      if(filename&&!/[\[\]{}|<>]/.test(filename))candidates.push(filename);
    }
    i=end-1;
  }
  return candidates[0]||null;
}
async function renderedFrenchAudioFile(title:string):Promise<string|null> {
  // Some Wiktionary entries render pronunciation players even when their
  // source templates cannot be parsed by the lightweight wikitext reader.
  const url=new URL(WIKTIONARY_API);
  url.search=new URLSearchParams({action:"parse",page:title,prop:"text",format:"json",formatversion:"2"}).toString();
  const response=await fetch(url,{headers:{"User-Agent":USER_AGENT}});
  if(!response.ok)throw new Error("Wiktionnaire rendered-page lookup failed.");
  const data=await response.json();
  const html=typeof data?.parse?.text==="string"?data.parse.text:"";
  // Player URLs may be in audio/source elements, lazy data-src attributes,
  // or Commons file-description links rather than an <audio> element.
  const attributes=Array.from(html.matchAll(/(?:src|href|data-src)\s*=\s*["']([^"']+)["']/giu),match=>match[1]);
  for(const source of attributes) {
    let parsed:URL;
    try { parsed=new URL(source.startsWith("//")?"https:"+source:source,"https://fr.wiktionary.org"); }
    catch(_) { continue; }
    let filename="";
    if(/(?:upload\.wikimedia\.org|commons\.wikimedia\.org)$/i.test(parsed.hostname)) {
      filename=decodeURIComponent(parsed.pathname.split("/").pop()||"").replace(/_/g," ").trim();
    } else if(/(?:fr\.wiktionary\.org|commons\.wikimedia\.org)$/i.test(parsed.hostname)) {
      const match=parsed.pathname.match(/\/(?:wiki\/)?(?:File|Fichier):(.+)$/i);
      if(match)filename=decodeURIComponent(match[1]).replace(/_/g," ").trim();
    }
    if(/\.(?:ogg|oga|mp3|wav|flac|m4a|webm)$/i.test(filename))return filename;
  }
  return null;
}
async function wiktionaryAudio(word:string) {
  // French entries may use either straight or typographic apostrophes.
  // Try both title spellings before falling back to rendered pronunciation players.
  const titles=Array.from(new Set([word,word.replace(/['’]/g,"’"),word.replace(/['’]/g,"'")]));
  let filename:string|null=null;
  for(const title of titles) {
    const url=new URL(WIKTIONARY_API);
    url.search=new URLSearchParams({action:"query",prop:"revisions",rvprop:"content",rvslots:"main",format:"json",formatversion:"2",titles:title}).toString();
    const response=await fetch(url,{headers:{"User-Agent":USER_AGENT}});
    if(!response.ok)throw new Error("Wiktionnaire lookup failed.");
    const data=await response.json(), page=data?.query?.pages?.[0], revision=page?.revisions?.[0];
    const wikitext=revision?.slots?.main?.content||revision?.content||"";
    if(wikitext)filename=extractFrenchAudioFile(wikitext,title);
    if(!filename)filename=await renderedFrenchAudioFile(title);
    if(filename)break;
  }
  if(!filename)return null;
  const commons=new URL(COMMONS_API);
  commons.search=new URLSearchParams({action:"query",prop:"imageinfo",iiprop:"url|mime|extmetadata",format:"json",formatversion:"2",titles:"File:"+filename}).toString();
  const fileResponse=await fetch(commons,{headers:{"User-Agent":USER_AGENT}});
  if(!fileResponse.ok)throw new Error("Wikimedia Commons file lookup failed.");
  const fileData=await fileResponse.json(), info=fileData?.query?.pages?.[0]?.imageinfo?.[0];
  if(!info?.url)return null;
  const meta=info.extmetadata||{}, license=cleanHtml(meta.LicenseShortName?.value||meta.UsageTerms?.value);
  if(!license)return null;
  return {url:info.url,mime:info.mime||"audio/ogg",descriptionUrl:info.descriptionurl||("https://commons.wikimedia.org/wiki/File:"+encodeURIComponent(filename.replace(/ /g,"_"))),license,licenseUrl:cleanHtml(meta.LicenseUrl?.value),artist:cleanHtml(meta.Artist?.value||meta.Credit?.value)};
}
function audioExtension(mime:string):string {
  const type=mime.toLowerCase().split(";")[0].trim();
  const extensions:Record<string,string>={"audio/mpeg":"mp3","audio/mp3":"mp3","audio/ogg":"ogg","audio/wav":"wav","audio/x-wav":"wav","audio/flac":"flac","audio/mp4":"m4a","audio/webm":"webm"};
  const extension=extensions[type];
  if(!extension)throw new Error("Unsupported pronunciation audio format: "+type);
  return extension;
}
async function uploadObject(url:string,key:string,body:Uint8Array,mime:string) {
  const response=await fetch(url,{method:"POST",headers:{"Authorization":`Bearer ${key}`,"apikey":key,"Content-Type":mime,"x-upsert":"true"},body});
  if(!response.ok){
    const detail=(await response.text()).slice(0,1000);
    console.error("Supabase Storage upload failed:",response.status,detail);
    throw new Error(`Supabase Storage upload failed (${response.status}): ${detail || response.statusText}`);
  }
}
async function resolveHumanWordAudio(word:string,supabaseUrl:string,serviceKey:string) {
  const safe=safeWord(word);
  const slug=safe.normalize("NFD").replace(/\p{M}/gu,"").replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[^a-z0-9-]/g,"");
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(safe));
  const suffix=Array.from(new Uint8Array(digest).slice(0,4),(byte)=>byte.toString(16).padStart(2,"0")).join("");
  const base=`fr/${slug}-${suffix}`,metaPath=base+".json";
  const publicBase=`${supabaseUrl}/storage/v1/object/public/french-audio/`;
  let cachedMeta:Record<string,unknown>={};
  try { const response=await fetch(publicBase+metaPath,{cache:"no-store"}); if(response.ok)cachedMeta=await response.json(); } catch(_) {}
  if(cachedMeta.source!=="Wiktionnaire / Wikimedia Commons")cachedMeta={};
  const allowed=["ogg","mp3","wav","flac","m4a","webm"];
  const known=typeof cachedMeta.audioPath==="string" && allowed.some(ext=>cachedMeta.audioPath===base+"."+ext) ? cachedMeta.audioPath : null;
  if(known) {
    const head=await fetch(publicBase+known,{method:"HEAD",cache:"no-store"});
    if(head.ok)return {word,audioUrl:publicBase+known,...cachedMeta};
  }
  const recording=await wiktionaryAudio(word);
  if(!recording)return null;
  const media=await fetch(recording.url,{headers:{"User-Agent":USER_AGENT}});
  if(!media.ok)throw new Error(`Wikimedia recording download failed (${media.status}).`);
  const bytes=new Uint8Array(await media.arrayBuffer());
  const responseMime=(media.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  const declaredMime=(recording.mime||"").split(";")[0].trim().toLowerCase();
  const candidates=[responseMime,declaredMime],isOgg=/\.ogg$/i.test(new URL(recording.url).pathname);
  const mime=candidates.find(type=>type.startsWith("audio/"))||(isOgg&&candidates.includes("application/ogg")?"audio/ogg":candidates.find(Boolean)||"application/octet-stream");
  if(!mime.startsWith("audio/"))throw new Error("Wikimedia returned a file that is not recognized as audio.");
  const audioPath=base+"."+audioExtension(mime);
  await uploadObject(`${supabaseUrl}/storage/v1/object/french-audio/${audioPath}`,serviceKey,bytes,mime);
  const metadata={source:"Wiktionnaire / Wikimedia Commons",sourceUrl:recording.descriptionUrl,attribution:recording.artist,license:recording.license,licenseUrl:recording.licenseUrl,audioMime:mime,audioPath};
  await uploadObject(`${supabaseUrl}/storage/v1/object/french-audio/${metaPath}`,serviceKey,new TextEncoder().encode(JSON.stringify(metadata)),"application/json");
  return {word,audioUrl:publicBase+audioPath,...metadata};
}

Deno.serve(async(req)=>{
  if(req.method==="OPTIONS")return new Response("ok",{headers:corsHeaders});
  if(req.method!=="POST")return json({error:"Method not allowed"},405);
  try{
    const supabaseUrl=Deno.env.get("SUPABASE_URL"), serviceKey=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if(!supabaseUrl||!serviceKey)return json({error:"Supabase storage is not configured."},503);
    const payload=await req.json(), word=typeof payload?.word==="string"?cleanInputWord(payload.word):"";
    if(!word||word.length>80||/[\r\n]/.test(word))return json({error:"Please provide one valid French word."},400);
    const safe=safeWord(word);
    // Storage object keys use an ASCII-only slug; append a stable hash to avoid
    // collisions between words such as "cote" and "côte".
    const slug=safe.normalize("NFD").replace(/\p{M}/gu,"").replace(/œ/g,"oe").replace(/æ/g,"ae").replace(/[^a-z0-9-]/g,"");
    const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(safe));
    const suffix=Array.from(new Uint8Array(digest).slice(0,4),(byte)=>byte.toString(16).padStart(2,"0")).join("");
    const base=`fr/${slug}-${suffix}`, metaPath=base+".json";
    const publicBase=`${supabaseUrl}/storage/v1/object/public/french-audio/`;
    // Read metadata first. New cache entries record their exact media path, so
    // subsequent lookups need only one metadata request and one existence check.
    let cachedMeta:Record<string,unknown>={};
    try {
      const metadataResponse=await fetch(publicBase+metaPath,{cache:"no-store"});
      if(metadataResponse.ok)cachedMeta=await metadataResponse.json();
    } catch(_) {}

    const hasHumanCache=cachedMeta.source==="Wiktionnaire / Wikimedia Commons";
    const allowedExtensions=["ogg","mp3","wav","flac","m4a","webm"];
    const knownAudioPath=hasHumanCache && typeof cachedMeta.audioPath==="string" &&
      cachedMeta.audioPath.startsWith(base+".") &&
      allowedExtensions.some(extension=>cachedMeta.audioPath===base+"."+extension)
      ? cachedMeta.audioPath : null;

    if(knownAudioPath){
      const cached=await fetch(publicBase+knownAudioPath,{method:"HEAD",cache:"no-store"});
      if(cached.ok)return json({audioUrl:publicBase+knownAudioPath,cached:true,...cachedMeta});
    }

    // Backward compatibility for audio uploaded before audioPath was added to metadata.
    // Check legacy extensions concurrently instead of waiting through six serial HEAD requests.
    const cacheChecks=hasHumanCache ? await Promise.all(allowedExtensions.map(async extension=>{
      const path=base+"."+extension;
      const response=await fetch(publicBase+path,{method:"HEAD",cache:"no-store"});
      return response.ok?path:null;
    })) : [];
    const legacyAudioPath=cacheChecks.find(Boolean);
    if(legacyAudioPath)return json({audioUrl:publicBase+legacyAudioPath,cached:true,...cachedMeta,audioPath:legacyAudioPath});
    let recording: Awaited<ReturnType<typeof wiktionaryAudio>> = null;
    let humanRecordingError:unknown=null;
    try {
      recording=await wiktionaryAudio(word);
      if(recording){
        try {
          const media=await fetch(recording.url,{headers:{"User-Agent":USER_AGENT}});
          if(!media.ok)throw new Error(`Wikimedia recording download failed (${media.status}).`);
          const bytes=new Uint8Array(await media.arrayBuffer());
          const responseMime=(media.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
          const declaredMime=(recording.mime||"").split(";")[0].trim().toLowerCase();
          const mimeCandidates=[responseMime,declaredMime];
          // Wikimedia Commons may label Ogg Vorbis audio as application/ogg rather than audio/ogg.
          const isOggFile=/\.ogg$/i.test(new URL(recording.url).pathname);
          const mime=mimeCandidates.find((type)=>type.startsWith("audio/"))||(isOggFile&&mimeCandidates.includes("application/ogg")?"audio/ogg":mimeCandidates.find(Boolean)||"application/octet-stream");
          if(!mime.startsWith("audio/"))throw new Error("Wikimedia returned a file that is not recognized as audio.");
          const audioPath=base+"."+audioExtension(mime);
          await uploadObject(`${supabaseUrl}/storage/v1/object/french-audio/${audioPath}`,serviceKey,bytes,mime);
          const metadata={source:"Wiktionnaire / Wikimedia Commons",sourceUrl:recording.descriptionUrl,attribution:recording.artist,license:recording.license,licenseUrl:recording.licenseUrl,audioMime:mime,audioPath};
          await uploadObject(`${supabaseUrl}/storage/v1/object/french-audio/${metaPath}`,serviceKey,new TextEncoder().encode(JSON.stringify(metadata)),"application/json");
          return json({audioUrl:publicBase+audioPath,cached:false,...metadata});
        } catch(error) {
          humanRecordingError=error;
          console.warn("Human French recording was found but could not be stored; continuing human-recording lookup.",error);
        }
      }
    } catch(error) {
      humanRecordingError=error;
      console.warn("Wiktionnaire/Wikimedia lookup failed; continuing human-recording lookup.",error);
    }

    // Exact phrase lookup has already been attempted. If no phrase recording exists,
    // retrieve independently verified human recordings for its lexical tokens.
    const tokens=Array.from(word.matchAll(/[\p{L}\p{M}]+(?:[’'-][\p{L}\p{M}]+)*/gu),match=>match[0]);
    const uniqueTokens=[...new Set(tokens.map(token=>token.normalize("NFC")))];
    if(uniqueTokens.length>1) {
      const resolved=await Promise.all(uniqueTokens.map(async token=>{
        try { return await resolveHumanWordAudio(token,supabaseUrl,serviceKey); }
        catch(error) { console.warn("Human recording lookup failed for phrase token:",token,error); return null; }
      }));
      const available=resolved.filter(Boolean) as Array<NonNullable<(typeof resolved)[number]>>;
      const missingWords=uniqueTokens.filter(token=>!available.some(item=>item.word===token));
      // Never return a phrase as playable when only some lexical segments were found.
      // A partial response made the listening exercise sound as if the phrase had ended.
      if(available.length && missingWords.length===0) {
        const first=available[0];
        return json({
          phrase:word,
          playbackMode:"word-by-word",
          audioSegments:available.map(({word:token,audioUrl,source,sourceUrl,attribution,license,licenseUrl})=>({word:token,audioUrl,source,sourceUrl,attribution,license,licenseUrl})),
          source:first.source,sourceUrl:first.sourceUrl,attribution:first.attribution,license:first.license,licenseUrl:first.licenseUrl
        });
      }
      if(missingWords.length) {
        return json({
          error:"A complete human recording could not be assembled for this phrase.",
          missingWords
        },200);
      }
    }
    const detail=humanRecordingError instanceof Error?humanRecordingError.message:"";
    return json({error:detail ? `No verified human recording could be retrieved. ${detail}` : "No human recording was found for this word or phrase."},404);
  }catch(error){console.error("Pronunciation function error:",error);return json({error:error instanceof Error?error.message:"Unexpected pronunciation service error."},500);}
});