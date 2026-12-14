(() => {
"use strict";
const ADMIN="lorrainesufr@outlook.com",db=window.supabaseClient,$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=s=>s?new Date(s).toLocaleString():"";
let rows=[];
function editor(x){
 const details=Array.isArray(x.details)?x.details:[];
 return '<article class="release-review-card" data-id="'+esc(x.id)+'"><div class="release-card-top"><span class="release-state">'+esc(x.status)+'</span><time>'+esc(date(x.created_at))+'</time></div><label>Version / label<input class="edit-version" value="'+esc(x.version)+'"></label><label>Update title<input class="edit-title" value="'+esc(x.title)+'"></label><label>Summary<textarea class="edit-summary" rows="3">'+esc(x.summary)+'</textarea></label><label>Public change details (one item per line)<textarea class="edit-details" rows="4">'+esc(details.map(d=>d.description||d.file||"").join("\n"))+'</textarea></label><label>Change category<select class="edit-type">'+["feature","fix","improvement","content","maintenance"].map(t=>'<option '+(x.change_type===t?"selected":"")+'>'+t+'</option>').join("")+'</select></label><div class="release-files"><strong>Changed files (evidence)</strong><ul>'+details.map(d=>'<li><code>'+esc(d.file)+'</code> · '+esc(d.change)+'</li>').join("")+'</ul></div><p class="release-commit"><a href="'+esc(x.commit_url)+'" target="_blank" rel="noopener">Inspect GitHub commit ↗</a><br><small>'+esc(x.commit_message)+'</small></p><div class="release-admin-actions"><button class="secondary-button save-draft">Save edits</button>'+(x.status==="pending"?'<button class="primary-button publish-note">Approve & publish</button>':'<button class="secondary-button withdraw-note">Withdraw</button>')+'</div><p class="release-feedback" aria-live="polite"></p></article>';
}
async function fetchRows(){
 const {data,error}=await db.from("release_notes").select("*").order("created_at",{ascending:false}).limit(100);
 if(error)throw error;rows=data||[];
 $("pending-release-notes").innerHTML=rows.filter(x=>x.status==="pending").map(editor).join("")||'<p class="release-muted">No pending drafts.</p>';
 $("published-release-notes").innerHTML=rows.filter(x=>x.status!=="pending").map(editor).join("")||'<p class="release-muted">No published records.</p>';
 document.querySelectorAll(".release-review-card").forEach(card=>{
  const id=card.dataset.id, record=rows.find(x=>x.id===id);
  const values=()=>({version:card.querySelector(".edit-version").value.trim(),title:card.querySelector(".edit-title").value.trim(),summary:card.querySelector(".edit-summary").value.trim(),details:card.querySelector(".edit-details").value.split("\n").map(line=>line.trim()).filter(Boolean).map(description=>({description})),change_type:card.querySelector(".edit-type").value});
  const say=m=>card.querySelector(".release-feedback").textContent=m;
  async function save(status){
   const v=values();if(!v.version||!v.title||!v.summary){say("Version, title and summary are required.");return;}
   const patch={...v};
   if(status){patch.status=status;patch.reviewed_by=ADMIN;patch.reviewed_at=new Date().toISOString();patch.published_at=status==="published"?new Date().toISOString():null;}
   const {error}=await db.from("release_notes").update(patch).eq("id",id);
   if(error){say("Save failed: "+error.message);return;}say(status==="published"?"Published.":status==="withdrawn"?"Withdrawn.":"Draft saved.");await fetchRows();
  }
  card.querySelector(".save-draft")?.addEventListener("click",()=>save(null));
  card.querySelector(".publish-note")?.addEventListener("click",()=>{if(confirm("Publish this reviewed update for all users?"))save("published");});
  card.querySelector(".withdraw-note")?.addEventListener("click",()=>{if(confirm("Withdraw this release note?"))save("withdrawn");});
 });
}
async function init(){
 const {data,error}=await db.auth.getUser(),user=data?.user;
 if(error||!user||user.email?.toLowerCase()!==ADMIN){$("changelog-gate-message").textContent="Access denied. Sign in with the LEXIQUE administrator account.";return;}
 $("changelog-gate").hidden=true;$("changelog-workspace").hidden=false;
 try{await fetchRows();}catch(e){$("pending-release-notes").textContent="Unable to load records: "+e.message;}
}
$("refresh-release-notes").addEventListener("click",()=>fetchRows().catch(e=>alert(e.message)));
init();
})();
