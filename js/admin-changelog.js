(() => {
"use strict";
const ADMIN="lorrainesufr@outlook.com",db=window.supabaseClient,$=id=>document.getElementById(id);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const date=s=>s?new Date(s).toLocaleString():"";
const TYPES=[["added","新增功能"],["improved","功能优化"],["fixed","问题修复"],["security","安全更新"],["maintenance","维护更新"]];
const OLD_TYPES={feature:"added",improvement:"improved",fix:"fixed",content:"improved"};
const semver=/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
const parts=v=>v.split(".").map(Number);
const compare=(a,b)=>{const x=parts(a),y=parts(b);for(let i=0;i<3;i++){if(x[i]!==y[i])return x[i]-y[i];}return 0;};
let rows=[];
function editor(x){
 const details=Array.isArray(x.details)?x.details:[];
 const version=x.version==="Unreleased"?"":x.version||"";
 const type=OLD_TYPES[x.change_type]||x.change_type||"improved";
 return '<article class="release-review-card" data-id="'+esc(x.id)+'"><div class="release-card-top"><span class="release-state">'+esc(x.status==="pending"?"待审核":x.status==="published"?"已发布":"已撤回")+'</span><time>草稿创建：'+esc(date(x.created_at))+'</time></div>'+
 '<div class="release-field-grid"><label>版本号（必填）<input class="edit-version" value="'+esc(version)+'" placeholder="例如 0.9.0" inputmode="numeric"><small>格式：MAJOR.MINOR.PATCH；不可重复；新发布版本必须高于最新已发布版本。</small></label><label>更新类型（必选）<select class="edit-type">'+TYPES.map(([v,l])=>'<option value="'+v+'" '+(type===v?"selected":"")+'>'+l+'</option>').join("")+'</select></label></div>'+
 '<label>更新标题（必填）<input class="edit-title" maxlength="100" value="'+esc(x.title)+'" placeholder="例如：优化每日精选词汇展示"></label>'+
 '<label>更新摘要（必填）<textarea class="edit-summary" rows="3" maxlength="500" placeholder="用一至两句话说明更新内容及用户价值">'+esc(x.summary)+'</textarea></label>'+
 '<label>公开更新详情（必填；每行一项）<textarea class="edit-details" rows="5" placeholder="例如：统一法语例句与中文释义的排版样式。">'+esc(details.map(d=>d.description||d.file||"").join("\n"))+'</textarea><small>不要直接保留文件路径、commit 信息或纯技术操作；请改写成学习者能理解的内容。</small></label>'+
 '<div class="release-files"><strong>GitHub 变更证据（仅供审核，不会作为公开文案）</strong><ul>'+details.map(d=>'<li><code>'+esc(d.file||"文件信息未提供")+'</code> · '+esc(d.change||d.description||"变更")+'</li>').join("")+'</ul></div>'+
 '<p class="release-commit"><a href="'+esc(x.commit_url)+'" target="_blank" rel="noopener">检查 GitHub 提交 ↗</a><br><small>'+esc(x.commit_message)+'</small></p>'+
 '<div class="release-admin-actions"><button class="secondary-button save-draft" type="button">保存草稿</button><button class="secondary-button delete-note" style="color:#b42318;border-color:#b42318" type="button">删除记录</button>'+(x.status==="pending"?'<button class="primary-button publish-note" type="button">审核通过并发布</button>':'<button class="secondary-button withdraw-note" type="button">撤回更新日志</button>')+'</div><p class="release-feedback" aria-live="polite"></p></article>';
}
async function fetchRows(){
 const {data,error}=await db.from("release_notes").select("*").order("created_at",{ascending:false}).limit(100);
 if(error)throw error;rows=data||[];
 $("pending-release-notes").innerHTML=rows.filter(x=>x.status==="pending").map(editor).join("")||'<p class="release-muted">目前没有待审核草稿。</p>';
 $("published-release-notes").innerHTML=rows.filter(x=>x.status!=="pending").map(editor).join("")||'<p class="release-muted">暂无历史记录。</p>';
 document.querySelectorAll(".release-review-card").forEach(card=>{
  const id=card.dataset.id;
  const values=()=>({version:card.querySelector(".edit-version").value.trim(),title:card.querySelector(".edit-title").value.trim(),summary:card.querySelector(".edit-summary").value.trim(),details:card.querySelector(".edit-details").value.split("\n").map(s=>s.trim()).filter(Boolean).map(description=>({description})),change_type:card.querySelector(".edit-type").value});
  const say=m=>card.querySelector(".release-feedback").textContent=m;
  function validate(v,publishing){
   if(!semver.test(v.version)){say("版本号格式错误。请使用三段式数字，例如 0.9.0，且每段不能有多余前导零。");return false;}
   if(!v.title||!v.summary||!v.details.length||!v.change_type){say("请填写标题、摘要、至少一条更新详情，并选择更新类型。");return false;}
   if(rows.some(r=>r.id!==id&&r.version===v.version&&r.status!=="withdrawn")){say("版本号 "+v.version+" 已被另一条记录使用，请检查版本号。");return false;}
   if(publishing){const published=rows.filter(r=>r.status==="published"&&r.id!==id&&semver.test(r.version||""));published.sort((a,b)=>compare(b.version,a.version));if(published[0]&&compare(v.version,published[0].version)<=0){say("新版本必须高于当前最新已发布版本 "+published[0].version+"。");return false;}}
   return true;
  }
  async function save(status){
   const v=values(),publishing=status==="published";
   if(publishing&&!validate(v,true))return;
   if(!publishing){
    if(v.version&&!semver.test(v.version)){say("版本号格式错误；请填写 MAJOR.MINOR.PATCH，或暂时留空待定。");return;}
    if(v.version&&rows.some(r=>r.id!==id&&r.version===v.version&&r.status!=="withdrawn")){say("版本号 "+v.version+" 已被另一条记录使用。");return;}
    if(!v.title||!v.summary){say("标题和摘要不能为空。");return;}
   }
   const patch={...v,version:v.version||"Unreleased"};
   if(status){patch.status=status;patch.reviewed_by=ADMIN;patch.reviewed_at=new Date().toISOString();patch.published_at=status==="published"?new Date().toISOString():null;}
   const {error}=await db.from("release_notes").update(patch).eq("id",id);
   if(error){say("保存失败："+error.message);return;}
   say(status==="published"?"发布成功。发布日期已自动记录。":status==="withdrawn"?"已撤回。":"草稿已保存。");await fetchRows();
  }
  card.querySelector(".save-draft")?.addEventListener("click",()=>save(null));
  card.querySelector(".delete-note")?.addEventListener("click",async()=>{const record=rows.find(r=>r.id===id);const label=record?.title||"这条更新日志";if(!confirm("确定永久删除「"+label+"」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。"))return;say("正在删除……");const {error}=await db.from("release_notes").delete().eq("id",id);if(error){say("删除失败："+error.message);return;}await fetchRows();});
  card.querySelector(".publish-note")?.addEventListener("click",()=>{const v=values();if(!validate(v,true))return;if(confirm("确认发布 "+v.version+"「"+v.title+"」？发布后所有用户都能在设置页面查看。"))save("published");});
  card.querySelector(".withdraw-note")?.addEventListener("click",()=>{if(confirm("确认撤回这条更新日志？"))save("withdrawn");});
 });
}
async function init(){
 const {data,error}=await db.auth.getUser(),user=data?.user;
 if(error||!user||user.email?.toLowerCase()!==ADMIN){$("changelog-gate-message").textContent="无管理员权限。请使用 LEXIQUE 管理员账号登录。";return;}
 $("changelog-gate").hidden=true;$("changelog-workspace").hidden=false;
 try{await fetchRows();}catch(e){$("pending-release-notes").textContent="加载失败："+e.message;}
}
$("refresh-release-notes").addEventListener("click",()=>fetchRows().catch(e=>alert(e.message)));
init();
})();