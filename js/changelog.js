(() => {
"use strict";
const db=window.supabaseClient, root=document.getElementById("release-notes-list");
if(!db||!root)return;
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=s=>s?new Date(s).toLocaleDateString(undefined,{year:"numeric",month:"short",day:"numeric"}):"";
async function load(){
 root.innerHTML='<p class="release-muted">Loading release notes…</p>';
 const {data,error}=await db.from("release_notes").select("id,version,title,summary,details,change_type,published_at,commit_url").eq("status","published").order("published_at",{ascending:false}).limit(30);
 if(error){root.innerHTML='<p class="release-muted">Release notes are temporarily unavailable.</p>';console.error(error);return;}
 const versionNode=document.getElementById("about-version");
 if(versionNode) versionNode.textContent=data?.[0]?.version || "未发布";
 if(!data?.length){root.innerHTML='<div class="release-empty"><strong>No published updates yet.</strong><p>Reviewed website updates will appear here.</p></div>';return;}
 root.innerHTML=data.map(x=>'<article class="release-card"><div class="release-card-top"><span class="release-version">'+esc(x.version||"Update")+'</span><time>'+esc(date(x.published_at))+'</time></div><h4>'+esc(x.title)+'</h4><p>'+esc(x.summary)+'</p>'+(Array.isArray(x.details)&&x.details.length?'<ul>'+x.details.map(d=>'<li>'+esc(d.description||d.file||"Website change")+'</li>').join("")+'</ul>':'')+(x.commit_url?'<a href="'+esc(x.commit_url)+'" target="_blank" rel="noopener">View source commit</a>':'')+'</article>').join("");
}
db.auth.getUser().then(({data})=>{
 if(data?.user?.email?.toLowerCase()==="lorrainesufr@outlook.com"){
  const host=document.getElementById("release-notes-admin-link");
  if(host)host.innerHTML='<a class="secondary-button" href="admin-changelog.html">Review pending updates</a>';
 }
});
load();
})();
