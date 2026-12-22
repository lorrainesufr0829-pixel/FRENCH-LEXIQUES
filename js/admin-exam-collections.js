(() => {
"use strict";
const ADMIN="lorrainesufr@outlook.com",db=window.supabaseClient,$=id=>document.getElementById(id);
let editingId=null, versioningId=null, words=[], vocabPage=1; const VOCAB_PAGE_SIZE=50;
const say=m=>{$("admin-message").textContent=m};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function blank(){return {word:"",meaning_zh:"",meaning_en:"",meaning_fr:"",part_of_speech:"",example_fr:"",example_translation:"",topic:""}}
function deduplicateWords(input){
 const unique=new Map();
 let duplicates=0;
 for(const source of input){
  const item={...blank(),...source};
  item.word=String(item.word||"").normalize("NFC").trim().replace(/\s+/g," ");
  item.meaning_zh=String(item.meaning_zh||"").trim();
  const key=item.word.toLocaleLowerCase("fr-FR");
  if(!key)continue;
  if(!unique.has(key)){unique.set(key,item);continue}
  duplicates++;
  const kept=unique.get(key);
  for(const field of ["meaning_zh","meaning_en","meaning_fr","part_of_speech","example_fr","example_translation","topic"]){
   if(!String(kept[field]||"").trim()&&String(item[field]||"").trim())kept[field]=item[field];
  }
 }
 return {words:[...unique.values()],duplicates};
}
function renderWords(){
 const host=$("book-vocab-editor"),query=($("vocab-list-search")?.value||"").trim().toLocaleLowerCase("fr-FR");
 const filtered=words.map((word,index)=>({word,index})).filter(({word})=>!query||[word.word,word.meaning_zh,word.meaning_en,word.meaning_fr].some(value=>String(value||"").toLocaleLowerCase("fr-FR").includes(query)));
 const totalPages=Math.max(1,Math.ceil(filtered.length/VOCAB_PAGE_SIZE));vocabPage=Math.min(Math.max(1,vocabPage),totalPages);
 const start=(vocabPage-1)*VOCAB_PAGE_SIZE,visible=filtered.slice(start,start+VOCAB_PAGE_SIZE);
 $("vocab-list-count").textContent=query?filtered.length+" / "+words.length+" words":words.length+" words";
 $("vocab-list-pagination").hidden=filtered.length<=VOCAB_PAGE_SIZE;
 $("vocab-page-indicator").textContent="Page "+vocabPage+" / "+totalPages+" · Showing "+(filtered.length?start+1:0)+"–"+Math.min(start+VOCAB_PAGE_SIZE,filtered.length)+" of "+filtered.length;
 $("vocab-page-prev").disabled=vocabPage<=1;$("vocab-page-next").disabled=vocabPage>=totalPages;
 host.innerHTML=visible.length?visible.map(({word:w,index:i},offset)=>'<div class="vocab-editor-row" data-word-index="'+i+'"><div class="vocab-row-top"><strong>Word '+(start+offset+1)+'</strong><button class="book-word-remove" type="button" data-remove-word="'+i+'">Remove</button></div><div class="vocab-input-grid">'+[['word','French word *'],['meaning_zh','Chinese meaning *'],['meaning_en','English meaning'],['meaning_fr','French definition'],['part_of_speech','Part of speech'],['topic','Topic'],['example_fr','French example'],['example_translation','Example translation']].map(([key,label])=>'<label>'+label+'<input data-word-field="'+key+'" value="'+esc(w[key])+'" '+(key==="word"||key==="meaning_zh"?'required':'')+'></label>').join("")+'</div></div>').join(""):(query?'<p class="vocab-empty">No matching words found.</p>':'<p class="vocab-empty">No words added yet. Add entries manually or import a CSV.</p>');
}
function readForm(){return {title:$("book-title").value.trim(),subtitle:$("book-subtitle").value.trim()||null,level:$("book-level").value,book_type:$("book-type").value,publisher:$("book-publisher").value.trim()||null,cover_url:$("book-cover").value.trim()||null,description:$("book-description").value.trim()||null,sort_order:Number($("book-order").value)||100,is_published:$("book-status").value==="true"}}
function showMode(mode){$("collection-home").hidden=mode!=="home";$("collection-editor").hidden=mode!=="editor";$("collection-manager").hidden=mode!=="manager";}
function reset(){editingId=null;versioningId=null;vocabPage=1;$("vocab-list-search").value="";$("collection-form").reset();$("book-level").value="DALF C1";$("book-order").value=100;$("book-status").value="false";words=[];renderWords();$("form-heading").textContent="Create a vocabulary book";$("editor-mode-label").textContent="CREATE MODE";$("save-book").textContent="Save collection"}
function edit(book,items){editingId=book.id;versioningId=null;vocabPage=1;$("vocab-list-search").value="";for(const [id,key] of Object.entries({"book-title":"title","book-subtitle":"subtitle","book-level":"level","book-type":"book_type","book-publisher":"publisher","book-cover":"cover_url","book-description":"description","book-order":"sort_order"}))$(id).value=book[key]??"";$("book-status").value=String(book.is_published);words=items.map(x=>({...blank(),...x}));renderWords();$("form-heading").textContent="Edit vocabulary book";$("editor-mode-label").textContent="EDIT MODE";$("save-book").textContent="Update collection";showMode("editor");window.scrollTo({top:0,behavior:"smooth"})}
function parseCSV(text){const rows=[];let row=[],cell="",quoted=false;for(let i=0;i<text.length;i++){const ch=text[i];if(ch==='"'&&quoted&&text[i+1]==='"'){cell+='"';i++}else if(ch==='"')quoted=!quoted;else if(ch===","&&!quoted){row.push(cell);cell=""}else if((ch==="\n"||ch==="\r")&&!quoted){if(ch==="\r"&&text[i+1]==="\n")i++;row.push(cell);if(row.some(v=>v.trim()))rows.push(row);row=[];cell=""}else cell+=ch}row.push(cell);if(row.some(v=>v.trim()))rows.push(row);if(rows.length<2)return [];const headers=rows.shift().map(x=>x.trim().replace(/^\uFEFF/,""));return rows.map(row=>{const o={};headers.forEach((h,i)=>o[h]=(row[i]||"").trim());return o}).filter(x=>x.word&&x.meaning_zh)}
async function loadList(){const {data,error}=await db.from("exam_collections").select("*").order("sort_order").order("title");if(error){$("collection-list").textContent="Unable to load collections: "+error.message;return}const all=data||[];$("collection-list").innerHTML=all.length?all.map(b=>'<div class="admin-book-row"><div><strong>'+esc(b.title)+'</strong><p>'+esc(b.level)+' · '+esc(b.word_count)+' words · '+(b.is_published?"Published":"Draft")+'</p></div><div class="admin-book-actions"><button type="button" data-edit-book="'+b.id+'">Edit</button><button type="button" class="book-status-action" data-toggle-book="'+b.id+'">'+(b.is_published?"Unpublish":"Publish")+'</button><button type="button" class="danger-action" data-delete-book="'+b.id+'">Delete permanently</button></div></div>').join(""):"No vocabulary books yet."; $("collection-list").querySelectorAll("[data-edit-book]").forEach(btn=>btn.onclick=async()=>{const b=all.find(x=>x.id===btn.dataset.editBook);const {data,error}=await db.from("exam_collection_words").select("*").eq("collection_id",b.id).order("sort_order");if(error){say(error.message);return}edit(b,data||[])});$("collection-list").querySelectorAll("[data-toggle-book]").forEach(btn=>btn.onclick=async()=>{const b=all.find(x=>x.id===btn.dataset.toggleBook);const {error}=await db.from("exam_collections").update({is_published:!b.is_published}).eq("id",b.id);say(error?"Update failed: "+error.message:(b.is_published?"Collection unpublished.":"Collection published."));loadList()});$("collection-list").querySelectorAll("[data-delete-book]").forEach(btn=>btn.onclick=async()=>{const b=all.find(x=>x.id===btn.dataset.deleteBook);if(!b)return;const confirmed=window.confirm('Permanently delete "'+b.title+'"? This cannot be undone. Books with learners, review history, or a newer version cannot be deleted. You can still unpublish those books.');if(!confirmed)return;btn.disabled=true;btn.textContent="Deleting…";const {error}=await db.rpc("admin_delete_exam_collection",{p_collection_id:b.id});if(error){say("Permanent deletion blocked or failed: "+error.message);btn.disabled=false;btn.textContent="Delete permanently";return}say('Permanently deleted "'+b.title+'".');await loadList()})}
async function init(){if(!db){$("admin-status").textContent="Supabase is unavailable.";return}const {data,error}=await db.auth.getUser();if(error||!data.user||data.user.email?.toLowerCase()!==ADMIN){$("admin-status").textContent="Access denied. Sign in with the designated administrator account.";return} $("admin-gate").hidden=true;$("admin-workspace").hidden=false;reset();showMode("home");await loadList()}
$("choose-create").onclick=()=>{reset();showMode("editor");say("")};
$("choose-manage").onclick=()=>{showMode("manager");loadList()};
document.querySelectorAll("[data-back-home]").forEach(button=>button.onclick=()=>showMode("home"));
$("add-book-word").onclick=()=>{words.push(blank());renderWords()};
$("vocab-list-search").addEventListener("input",()=>{vocabPage=1;renderWords()});
$("vocab-page-prev").onclick=()=>{vocabPage--;renderWords()};$("vocab-page-next").onclick=()=>{vocabPage++;renderWords()};
$("book-vocab-editor").addEventListener("input",e=>{const field=e.target.dataset.wordField;if(field){const i=Number(e.target.closest("[data-word-index]").dataset.wordIndex);words[i][field]=e.target.value}});
$("book-vocab-editor").addEventListener("click",e=>{const b=e.target.closest("[data-remove-word]");if(b){words.splice(Number(b.dataset.removeWord),1);renderWords()}});
$("book-csv").addEventListener("change",async e=>{const file=e.target.files[0];if(!file)return;try{const parsed=parseCSV(await file.text());if(!parsed.length)throw Error("No valid rows found. CSV needs word and meaning_zh columns.");words.push(...parsed);renderWords();say("Imported "+parsed.length+" vocabulary entries. Review them before saving.")}catch(err){say(err.message)}e.target.value=""});
$("new-book").onclick=reset;
$("collection-form").addEventListener("submit",async e=>{
 e.preventDefault();
 const button=$("save-book");
 if(button.disabled)return;
 button.disabled=true;
 button.textContent="Saving…";
 say("Saving collection… Please wait.");
 try{
  const payload=readForm();
  if(!payload.title)throw new Error("Please enter a book title.");
  if(words.some(w=>!String(w.word||"").trim()||!String(w.meaning_zh||"").trim()))throw new Error("Every word needs a French word and Chinese meaning.");
  const deduped=deduplicateWords(words);
  const wordsToSave=deduped.words;
  const duplicateCount=deduped.duplicates;
  const {data:userData,error:userError}=await db.auth.getUser();
  if(userError)throw new Error("Unable to verify administrator session: "+userError.message);
  if(!userData?.user)throw new Error("Your session has expired. Please log in again.");
  let collectionId=editingId;
  if(editingId){
   const [{data:learningCounts,error:countError},{data:book,error:bookError}]=await Promise.all([
    db.rpc("admin_exam_collection_learning_counts",{p_collection_id:editingId}),
    db.from("exam_collections").select("version_number").eq("id",editingId).single()
   ]);
   if(countError||bookError)throw new Error("Unable to verify whether this book has learner progress. Complete the personal-book database migration before editing.");
   const memberCount=Number(learningCounts?.[0]?.member_count||0);
   const reviewCount=Number(learningCounts?.[0]?.review_count||0);
   if(memberCount>0||reviewCount>0){
    const {data,error}=await db.from("exam_collections").insert({
     ...payload,created_by:userData.user.id,
     version_number:Number(book?.version_number||1)+1,
     supersedes_collection_id:editingId
    }).select("id").single();
    if(error)throw new Error("Could not create a new book version: "+error.message);
    if(!data?.id)throw new Error("The database did not return the new version ID.");
    collectionId=data.id;
    versioningId=editingId;
    editingId=null;
   }else{
    const {error}=await db.from("exam_collections").update(payload).eq("id",editingId);
    if(error)throw new Error("Update failed: "+error.message);
   }
  }else{
   const {data,error}=await db.from("exam_collections").insert({...payload,created_by:userData.user.id}).select("id").single();
   if(error)throw new Error("Create failed: "+error.message);
   if(!data?.id)throw new Error("The database did not return the new collection ID.");
   collectionId=data.id;
   editingId=collectionId;
  }
  if(wordsToSave.length){
   const records=wordsToSave.map((w,i)=>({collection_id:collectionId,word:w.word,meaning_zh:String(w.meaning_zh).trim(),meaning_en:String(w.meaning_en||"").trim()||null,meaning_fr:String(w.meaning_fr||"").trim()||null,part_of_speech:String(w.part_of_speech||"").trim()||null,example_fr:String(w.example_fr||"").trim()||null,example_translation:String(w.example_translation||"").trim()||null,topic:String(w.topic||"").trim()||null,sort_order:i+1}));
   const batchSize=200;
   let saved=0;
   for(let start=0;start<records.length;start+=batchSize){
    const batch=records.slice(start,start+batchSize);
    const {error}=await db.from("exam_collection_words").upsert(batch,{onConflict:"collection_id,word"});
    if(error)throw new Error("Vocabulary import stopped after "+saved+" of "+records.length+" entries (batch "+(Math.floor(start/batchSize)+1)+"): "+error.message+". You can retry safely; existing entries are matched by collection and word.");
    saved+=batch.length;
    say("Saving vocabulary… "+saved+" / "+records.length+" entries");
   }
   const {count,error:countError}=await db.from("exam_collection_words").select("id",{count:"exact",head:true}).eq("collection_id",collectionId);
   if(countError)throw new Error("Vocabulary was submitted ("+saved+" entries), but final count verification failed: "+countError.message);
   if(count!==records.length)throw new Error("Vocabulary import verification mismatch: expected "+records.length+" entries, found "+count+". Existing entries were not deleted; retry the save to reconcile.");
  }
  if(versioningId){
   const {error:retireError}=await db.from("exam_collections").update({is_published:false}).eq("id",versioningId);
   if(retireError)throw new Error("The new version was saved, but the previous version could not be unpublished: "+retireError.message);
  }
  say((versioningId?"Created a new version. Existing learners remain on the previous version, which is now unpublished. ":"Vocabulary book saved successfully. ")+(duplicateCount?"Removed "+duplicateCount+" duplicate word entr"+(duplicateCount===1?"y":"ies")+". ":"")+(payload.is_published?"It is now visible to users.":"It remains a private draft."));
  reset();
  await loadList();
  showMode("manager");
 }catch(err){
  console.error("[LEXIQUE Exam Collections] Save failed:",err);
  say("Save failed: "+(err?.message||String(err)));
 }finally{
  button.disabled=false;
  button.textContent=editingId?"Update collection":"Save collection";
 }
});
init();
})();