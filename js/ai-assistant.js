/* LEXIQUE AI — authenticated floating assistant */
(function(){
  if(window.__lexiqueAiAssistantLoaded)return;window.__lexiqueAiAssistantLoaded=true;
  const endpoint=(window.LEXIQUE_SUPABASE_URL||"https://uccznppecrkdbgykrucx.supabase.co")+"/functions/v1/lexique-ai-trial";
  const storagePrefix="lexique-ai-assistant:";
  let currentUser=null,sessionToken="",messages=[],busy=false;
  const $=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;};
  function storageKey(){return storagePrefix+(currentUser?.id||"anonymous");}
  function save(){try{sessionStorage.setItem(storageKey(),JSON.stringify({token:sessionToken,messages:messages.slice(-30)}));}catch(_){}}
  function restore(){try{const x=JSON.parse(sessionStorage.getItem(storageKey())||"{}");sessionToken=x.token||"";messages=Array.isArray(x.messages)?x.messages:[];}catch(_){sessionToken="";messages=[];}}
  async function getSession(){if(!window.supabaseClient)return null;const {data,error}=await window.supabaseClient.auth.getSession();if(error)throw error;return data?.session||null;}
  async function request(action,body,token){
    const auth=await getSession();if(!auth?.access_token)throw new Error("请先登录 LEXIQUE 账户。");
    const headers={"Content-Type":"application/json","apikey":window.LEXIQUE_SUPABASE_KEY,"Authorization":"Bearer "+auth.access_token,"x-studio-action":action};
    if(token)headers["x-studio-session-token"]=token;
    const response=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify(body||{})});
    const data=await response.json().catch(()=>({}));
    if(!response.ok)throw new Error(data.error||("请求失败（"+response.status+"）"));
    return data;
  }
  function clearSession(){try{sessionStorage.removeItem(storageKey());}catch(_){}sessionToken="";messages=[];}
  const launcher=$("button");launcher.id="lx-ai-launcher";launcher.type="button";launcher.setAttribute("aria-label","打开 LEXIQUE AI 助手");launcher.title="LEXIQUE AI";launcher.innerHTML='<span class="lx-ai-paw" aria-hidden="true">🐾</span><span class="lx-ai-pulse" aria-hidden="true"></span>';
  const panel=$("section");panel.id="lx-ai-panel";panel.setAttribute("aria-label","LEXIQUE AI 对话侧边栏");
  const head=$("div","lx-ai-head"),brand=$("div","lx-ai-brand"),mark=$("div","lx-ai-mark","🐾"),brandCopy=$("div"),title=$("div","lx-ai-title","LEXIQUE AI"),subtitle=$("div","lx-ai-subtitle","Votre assistant personnel"),close=$("button","lx-ai-close","×");
  close.type="button";close.setAttribute("aria-label","关闭 AI 助手");brandCopy.append(title,subtitle);brand.append(mark,brandCopy);head.append(brand,close);
  const content=$("div","lx-ai-content"),composer=$("div","lx-ai-composer");
  panel.append(head,content,composer);document.body.append(launcher,panel);
  function open(){panel.classList.add("is-open");launcher.setAttribute("aria-expanded","true");render();}
  function shut(){panel.classList.remove("is-open");launcher.setAttribute("aria-expanded","false");}
  launcher.addEventListener("click",open);close.addEventListener("click",shut);
  function showStatus(message){const s=$("p","lx-ai-status",message);content.append(s);}
  function render(){
    content.replaceChildren();composer.replaceChildren();
    if(!currentUser){showStatus("请先登录 LEXIQUE 账户，再使用 AI 智能体。");const a=$("a","lx-ai-primary","前往登录");a.href="auth.html?redirect="+encodeURIComponent(location.pathname.split("/").pop()||"index.html");content.append(a);return;}
    if(!sessionToken){const welcome=$("div","lx-ai-welcome");const strong=$("strong",null,"Bienvenue dans LEXIQUE AI");welcome.append(strong,document.createTextNode("你的 LEXIQUE 账户已登录。请输入 AI 专属口令，开启智能词汇学习。"));content.append(welcome);
      const field=$("div","lx-ai-field"),label=$("label",null,"AI 专属口令"),input=$("input");input.type="password";input.autocomplete="current-password";input.placeholder="请输入 AI 使用口令";field.append(label,input);
      const button=$("button","lx-ai-primary","验证并开始使用");button.type="button";const status=$("p","lx-ai-status","");
      button.addEventListener("click",async()=>{if(!input.value.trim())return;button.disabled=true;button.textContent="正在验证…";status.textContent="";try{const data=await request("verify-password",{password:input.value});sessionToken=data.token;save();render();}catch(e){status.textContent=e.message;button.disabled=false;button.textContent="验证并开始使用";}});
      input.addEventListener("keydown",e=>{if(e.key==="Enter")button.click();});content.append(field,button,status);return;
    }
    const welcome=$("div","lx-ai-welcome"),strong=$("strong",null,"Bonjour !");welcome.append(strong,document.createTextNode("我可以结合你的词汇库和学习进度，帮助你安排更有针对性的法语学习。"));content.append(welcome);
    const suggestions=$("div","lx-ai-suggestions");
    [["主题词汇推荐","请结合我的学习记录，推荐一个适合 B2–C1 的法语主题词汇组。"],["词义辨析","帮我分析 incontournable 的词义、搭配和语境。"],["语境练习","根据我的学习水平，给我一道 B2–C1 法语词汇练习。"]].forEach(([label,value])=>{const b=$("button",null,label);b.type="button";b.addEventListener("click",()=>send(value));suggestions.append(b);});content.append(suggestions);
    const list=$("div","lx-ai-messages");messages.forEach(m=>{const bubble=$("div","lx-ai-message "+(m.role==="user"?"user":"assistant"),m.content);bubble.setAttribute("data-no-translate","");list.append(bubble);});content.append(list);
    if(!messages.length)showStatus("AI 会根据当前账户授权范围内的学习数据提供建议。");
    const input=$("textarea");input.placeholder="输入你的法语学习问题…";input.rows=3;const sendButton=$("button","lx-ai-primary","发送");sendButton.type="button";sendButton.disabled=busy;sendButton.addEventListener("click",()=>send(input.value));input.addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send(input.value);}});
    const row=$("div","lx-ai-compose-row");row.append($("span","lx-ai-note","Enter 发送 · Shift + Enter 换行"),sendButton);composer.append(input,row);
  }
  async function send(text){
    const value=String(text||"").trim();if(!value||busy)return;
    messages.push({role:"user",content:value});busy=true;render();
    try{const data=await request("chat",{messages:messages.slice(-18).map(m=>({role:m.role,content:m.content}))},sessionToken);messages.push({role:"assistant",content:data.message?.content||"暂时没有收到回复。"});save();}
    catch(e){if(/会话已过期|无效|重新输入|401/i.test(e.message)){sessionToken="";save();}else{messages.push({role:"assistant",content:"暂时无法完成请求："+e.message});save();}}
    finally{busy=false;if(panel.classList.contains("is-open"))render();}
  }
  async function init(){
    try{const auth=await getSession();if(!auth?.user){return;}currentUser=auth.user;restore();launcher.hidden=false;
      window.supabaseClient.auth.onAuthStateChange((_event,session)=>{if(!session?.user){clearSession();currentUser=null;launcher.hidden=true;shut();return;}if(currentUser?.id!==session.user.id){clearSession();currentUser=session.user;restore();if(panel.classList.contains("is-open"))render();}});
    }catch(e){console.warn("LEXIQUE AI assistant initialization failed",e);}
  }
  launcher.hidden=true;init();
})();