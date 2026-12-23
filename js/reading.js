/* Daily reading page controller; loaded immediately after js/supabase.js. */
(async()=>{
"use strict";
const id=new URLSearchParams(location.search).get("id");
const root=document.getElementById("reading-article");
const categories=["Business French","Legal French","Daily French"];
const levels=["DELF A1","DELF A2","DELF B1","DELF B2","DALF C1","DALF C2"];
const e=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const optionList=(items,label)=>'<option value="">'+label+'</option>'+items.map(x=>'<option value="'+e(x)+'">'+e(x)+'</option>').join("");
function showLogin(status,button){
 status.textContent="Please log in to add words to your personal Library.";
 button.textContent="Log in to continue";
 button.disabled=false;
 const link=document.createElement("a");
 link.href="auth.html?redirect="+encodeURIComponent(location.pathname+location.search);
 link.textContent="Log in";
 link.className="reading-login-link";
 status.append(" ",link);
}
async function addWordToLibrary(item,category,level,button,status){
 if(!category||!level){status.textContent="Please select both a category and a level.";return;}
 button.disabled=true;
 button.textContent="Adding…";
 status.textContent="";
 try{
  const {data:sessionData,error:sessionError}=await window.supabaseClient.auth.getSession();
  const user=sessionData?.session?.user;
  if(sessionError||!user){showLogin(status,button);return;}
  const {data:existing,error:lookupError}=await window.supabaseClient.from("vocabulary")
   .select("id").eq("user_id",user.id).ilike("word",item.word).limit(1);
  if(lookupError)throw lookupError;
  let vocabularyId;
  if(existing?.length){
   vocabularyId=existing[0].id;
  }else{
   const {data:inserted,error:insertError}=await window.supabaseClient.from("vocabulary")
    .insert({user_id:user.id,word:item.word,meaning:item.meaning}).select("id").single();
   if(insertError)throw insertError;
   vocabularyId=inserted.id;
  }
  // Shared categories are seeded by a database migration; the browser only reads them.
  const {data:categoryRows,error:categoryError}=await window.supabaseClient.from("vocabulary_categories")
   .select("id,name,category_type").in("name",[category,level]);
  if(categoryError)throw categoryError;
  const categoryId=categoryRows?.find(x=>x.name===category&&x.category_type==="collection")?.id;
  const levelId=categoryRows?.find(x=>x.name===level&&x.category_type==="level")?.id;
  if(!categoryId||!levelId)throw new Error("Library categories could not be created or retrieved. Check category table permissions.");
  const links=[{vocabulary_id:vocabularyId,category_id:categoryId},{vocabulary_id:vocabularyId,category_id:levelId}];
  const {error:linkError}=await window.supabaseClient.from("vocabulary_category_links")
   .upsert(links,{onConflict:"vocabulary_id,category_id",ignoreDuplicates:true});
  if(linkError)throw linkError;
  const {data:savedLinks,error:verifyError}=await window.supabaseClient.from("vocabulary_category_links")
   .select("category_id").eq("vocabulary_id",vocabularyId).in("category_id",[categoryId,levelId]);
  if(verifyError)throw verifyError;
  const savedIds=new Set((savedLinks||[]).map(x=>x.category_id));
  if(!savedIds.has(categoryId)||!savedIds.has(levelId))throw new Error("The Library category links could not be verified.");
  status.textContent=existing?.length?"This word was already in your Library. The selected categories have been added.":"Added to your Library with both selected categories ✓";
  button.textContent="Added ✓";
  button.dataset.saved="true";
 }catch(error){
  console.error("Add reading vocabulary failed:",error);
  status.textContent="Could not add this word: "+(error.message||"Please try again.");
  button.textContent="Add to my Library";
  button.disabled=false;
 }
}
if(!id){root.textContent="Reading not found.";return;}
const {data,error}=await window.supabaseClient.from("daily_readings").select("*").eq("id",id).eq("status","published").maybeSingle();
if(error||!data){root.textContent="This reading is unavailable.";return;}
const vocabulary=Array.isArray(data.vocabulary)?data.vocabulary:[];
const vocabHtml=vocabulary.length?'<section class="reading-vocab"><h2>Vocabulary</h2><ul class="reading-vocab-list">'+vocabulary.map((v,i)=>
 '<li class="reading-vocab-item" data-vocab-index="'+i+'"><h3 data-no-translate>'+e(v.word)+'</h3><p data-no-translate>'+e(v.meaning)+'</p>'+
 (v.example?'<p class="vocab-example" data-no-translate>'+e(v.example)+'</p>':'')+
 (v.translation?'<p class="vocab-translation" data-no-translate>'+e(v.translation)+'</p>':'')+
 '<div class="reading-vocab-actions"><select class="reading-category" aria-label="Library category">'+optionList(categories,"Select category")+'</select>'+
 '<select class="reading-level" aria-label="Library level">'+optionList(levels,"Select level")+'</select>'+
 '<button type="button" class="reading-add-button">Add to my Library</button>'+
 '<p class="reading-vocab-status" role="status" aria-live="polite"></p></div></li>'
 ).join("")+'</ul></section>':'';
root.innerHTML='<p data-no-translate>'+e(data.source_name||"LEXIQUE · DAILY READING")+'</p><p data-no-translate>'+e(data.level)+' · '+e(data.published_at)+'</p><h1 data-no-translate>'+e(data.title)+'</h1>'+
 (data.summary_zh?'<div class="reading-summary" data-no-translate>'+e(data.summary_zh)+'</div>':'')+
 '<div class="reading-body" lang="fr" data-no-translate>'+e(data.content_fr)+'</div>'+vocabHtml+
 (data.source_url?'<p><span>Source:</span> <span data-no-translate>'+e(data.source_title||data.source_name||"Original source")+'</span></p>':'');
root.querySelectorAll(".reading-vocab-item").forEach((row,i)=>{
 const button=row.querySelector(".reading-add-button");
 button.addEventListener("click",()=>addWordToLibrary(vocabulary[i],row.querySelector(".reading-category").value,row.querySelector(".reading-level").value,button,row.querySelector(".reading-vocab-status")));
});
})();
