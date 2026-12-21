// Administrator-only management for the shared AI access password.
(async()=>{
 const denied=document.getElementById("ai-access-denied");
 const workspace=document.getElementById("ai-access-workspace");
 const status=document.getElementById("ai-access-status");
 const adminEmail="lorrainesufr@outlook.com";
 try{
  const {data,error}=await window.lexiqueAuth.getUser();
  if(error||!data?.user){location.href="auth.html?redirect=admin-ai-access.html";return;}
  if((data.user.email||"").toLowerCase()!==adminEmail){denied.hidden=false;return;}
  workspace.hidden=false;
 }catch(e){denied.hidden=false;return;}
 async function call(action,body){
  const token=document.getElementById("admin-token").value.trim();
  if(!token)throw new Error("请先输入管理员服务口令。");
  const {data:sessionData,error:sessionError}=await window.lexiqueAuth.getSession();
  const accessToken=sessionData?.session?.access_token;
  if(sessionError||!accessToken)throw new Error("管理员登录状态已失效，请重新登录。");
  const response=await fetch(window.LEXIQUE_SUPABASE_URL+"/functions/v1/lexique-ai-trial",{
   method:"POST",
   headers:{"Content-Type":"application/json","apikey":window.LEXIQUE_SUPABASE_KEY,"Authorization":"Bearer "+accessToken,"x-studio-action":action,"x-studio-admin-token":token},
   body:JSON.stringify(body||{})
  });
  const data=await response.json().catch(()=>({}));
  if(!response.ok)throw new Error(data.error||("请求失败："+response.status));
  return data;
 }
 function show(message,type){status.textContent=message;status.className="ai-access-status "+(type||"");}
 document.getElementById("check-status").addEventListener("click",async()=>{
  show("正在检查…");
  try{const data=await call("admin-status");show(data.configured?"AI 专属口令已设置。最近更新："+data.updated_at:"尚未设置 AI 专属口令。","success");}
  catch(e){show(e.message,"error");}
 });
 document.getElementById("save-password").addEventListener("click",async()=>{
  const password=document.getElementById("shared-password").value;
  if(password.length<12){show("AI 专属口令至少需要 12 个字符。","error");return;}
  show("正在更新…");
  try{const data=await call("set-password",{password});document.getElementById("shared-password").value="";show("AI 专属口令已更新，旧 AI 会话已全部失效。更新时间："+data.updated_at,"success");}
  catch(e){show(e.message,"error");}
 });
})();
