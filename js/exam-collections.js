(() => {
  "use strict";
  const db = window.supabaseClient;
  const root = document.getElementById("exam-collections-root");
  if (!db || !root) return;

  const el = id => document.getElementById(id);
  const grid = el("exam-collection-grid");
  const detail = el("exam-detail");
  const wordList = el("exam-word-list");
  const status = el("exam-page-status");
  let collections = [];
  let activeCollection = null;
  let activeWords = [];
  let language = window.lexiqueI18n?.getLanguage?.() || "en";

  const copy = {
   en: {
    loading:"Loading published collections…", count:n=>n+" collections", empty:"No published exam collections yet. New vocabulary books will appear here after the LEXIQUE team publishes them.",
    error:"Unable to load Exam Collections. Please refresh the page.", open:"View vocabulary", words:n=>n+" words",
    none:"No vocabulary has been added to this collection yet.", searchEmpty:"No words match your search.",
    add:"＋ Add to Library", added:"Added to your Library.", duplicate:"Already in your Library.", login:"Please sign in to add words to your Library.",
    addError:"Could not add this word. Please try again.", loadingWords:"Loading vocabulary…", close:"Close ×",
    allLevels:"All levels", allTypes:"All types", search:"Search books, topics or levels…", wordSearch:"Search in this collection…",
    type:{progressive:"Progressive vocabulary",media:"Media & current affairs","exam-prep":"Exam preparation",other:"Other"},
    publisher:"Publisher not specified", book:"Vocabulary book", description:""
   },
   zh: {
    loading:"正在加载已发布的词书…", count:n=>n+" 本词书", empty:"目前还没有已发布的考试词书。LEXIQUE 管理员发布新词书后，将会在这里显示。",
    error:"无法加载考试词书，请刷新页面重试。", open:"查看词汇", words:n=>n+" 个单词",
    none:"这本词书暂时还没有词汇。", searchEmpty:"没有找到符合搜索条件的单词。",
    add:"＋ 加入我的词库", added:"已成功加入你的词库。", duplicate:"这个单词已存在于你的词库中。", login:"请先登录，再将单词加入个人词库。",
    addError:"添加失败，请稍后重试。", loadingWords:"正在加载词汇…", close:"关闭 ×",
    allLevels:"全部等级", allTypes:"全部类型", search:"搜索词书、主题或等级…", wordSearch:"搜索本词书中的单词…",
    type:{progressive:"进阶法语词汇",media:"媒体与时事", "exam-prep":"考试备考",other:"其他"},
    publisher:"未注明出版社",book:"词汇书",description:""
   },
   fr: {
    loading:"Chargement des collections publiées…", count:n=>n+" collections", empty:"Aucune collection d’examen n’est encore publiée. Les nouveaux ouvrages apparaîtront ici après leur publication.",
    error:"Impossible de charger les collections. Veuillez actualiser la page.", open:"Voir le vocabulaire", words:n=>n+" mots",
    none:"Aucun mot n’a encore été ajouté à cette collection.", searchEmpty:"Aucun mot ne correspond à votre recherche.",
    add:"＋ Ajouter à ma bibliothèque", added:"Ajouté à votre bibliothèque.", duplicate:"Ce mot figure déjà dans votre bibliothèque.", login:"Connectez-vous pour ajouter des mots à votre bibliothèque.",
    addError:"Impossible d’ajouter ce mot. Veuillez réessayer.", loadingWords:"Chargement du vocabulaire…", close:"Fermer ×",
    allLevels:"Tous les niveaux", allTypes:"Tous les types", search:"Rechercher un ouvrage, un thème ou un niveau…", wordSearch:"Rechercher dans cette collection…",
    type:{progressive:"Vocabulaire progressif",media:"Médias et actualité","exam-prep":"Préparation aux examens",other:"Autre"},
    publisher:"Éditeur non précisé",book:"Ouvrage de vocabulaire",description:""
   }
  };

  function t(key){ return copy[language]?.[key] ?? copy.en[key] ?? key; }
  function esc(value){
   return String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  }
  function typeLabel(type){ return copy[language]?.type?.[type] || copy.en.type.other; }
  function updatePlaceholders(){
   el("exam-search").placeholder=t("search");
   el("exam-word-search").placeholder=t("wordSearch");
   el("exam-close-detail").textContent=t("close");
  }

  function renderCollections(){
   const level=el("exam-level-filter").value;
   const type=el("exam-type-filter").value;
   const query=el("exam-search").value.trim().toLocaleLowerCase();
   const filtered=collections.filter(item=>{
    const matchesLevel=level==="all" || item.level===level;
    const matchesType=type==="all" || item.book_type===type;
    const haystack=[item.title,item.subtitle,item.description,item.level,item.publisher,item.book_type].join(" ").toLocaleLowerCase();
    return matchesLevel && matchesType && (!query || haystack.includes(query));
   });
   el("exam-collection-count").textContent=t("count")(filtered.length);
   if(!filtered.length){
    grid.innerHTML='<div class="exam-state-card">'+esc(collections.length?t("searchEmpty"):t("empty"))+'</div>';
    return;
   }
   grid.innerHTML=filtered.map(item=>`
    <article class="exam-book-card">
     <div class="exam-book-top"><span class="exam-book-type">${esc(typeLabel(item.book_type))}</span><span class="exam-book-level">${esc(item.level)}</span></div>
     <h3>${esc(item.title)}</h3>
     ${item.subtitle?'<p class="exam-book-subtitle">'+esc(item.subtitle)+'</p>':''}
     <p class="exam-book-description">${esc(item.description || "")}</p>
     <div class="exam-book-meta"><span>${esc(item.publisher || t("publisher"))}</span><strong>${Number(item.word_count || 0)} ${language==="zh"?"词":language==="fr"?"mots":"words"}</strong></div>
     <div class="exam-book-actions"><button type="button" data-open-collection="${esc(item.id)}">${esc(t("open"))} →</button></div>
    </article>`).join("");
  }

  async function loadCollections(){
   grid.innerHTML='<div class="exam-state-card">'+esc(t("loading"))+'</div>';
   const {data,error}=await db.from("exam_collections")
    .select("id,title,subtitle,description,level,book_type,publisher,word_count,sort_order")
    .eq("is_published",true).order("sort_order",{ascending:true}).order("title",{ascending:true});
   if(error){console.error("Exam collections load failed:",error);grid.innerHTML='<div class="exam-state-card">'+esc(t("error"))+'</div>';el("exam-collection-count").textContent="—";return;}
   collections=data||[];
   renderCollections();
  }

  async function openCollection(id){
   const item=collections.find(row=>row.id===id);
   if(!item)return;
   activeCollection=item;
   detail.hidden=false;
   el("exam-detail-title").textContent=item.title;
   el("exam-detail-description").textContent=[item.subtitle,item.description].filter(Boolean).join(" · ");
   wordList.innerHTML='<div class="exam-state-card">'+esc(t("loadingWords"))+'</div>';
   detail.scrollIntoView({behavior:"smooth",block:"start"});
   const {data,error}=await db.from("exam_collection_words")
    .select("id,word,meaning_zh,meaning_en,part_of_speech,example_fr,example_translation,topic,sort_order")
    .eq("collection_id",id).order("sort_order",{ascending:true}).order("word",{ascending:true});
   if(error){console.error("Exam collection words load failed:",error);wordList.innerHTML='<div class="exam-state-card">'+esc(t("error"))+'</div>';return;}
   activeWords=data||[];
   renderWords();
  }

  function renderWords(){
   if(!activeCollection)return;
   const query=el("exam-word-search").value.trim().toLocaleLowerCase();
   const filtered=activeWords.filter(item=>[item.word,item.meaning_zh,item.meaning_en,item.topic,item.example_fr].join(" ").toLocaleLowerCase().includes(query));
   el("exam-word-count").textContent=t("words")(filtered.length);
   if(!filtered.length){wordList.innerHTML='<div class="exam-state-card">'+esc(activeWords.length?t("searchEmpty"):t("none"))+'</div>';return;}
   wordList.innerHTML=filtered.map(item=>{
    const meaning=language==="zh"?(item.meaning_zh||item.meaning_en):(language==="fr"?(item.meaning_fr||item.meaning_en||item.meaning_zh):(item.meaning_en||item.meaning_zh));
    return `<article class="exam-word-row">
     <div class="exam-word-main">
      <h3>${esc(item.word)}${item.part_of_speech?'<span class="exam-word-pos">'+esc(item.part_of_speech)+'</span>':''}</h3>
      <p class="exam-word-meaning">${esc(meaning||"")}</p>
      ${item.example_fr?'<p class="exam-word-example">'+esc(item.example_fr)+(item.example_translation?' · '+esc(item.example_translation):'')+'</p>':''}
     </div>
     <button class="exam-add-word" type="button" data-add-word="${esc(item.id)}">${esc(t("add"))}</button>
    </article>`;
   }).join("");
  }

  async function addWordToLibrary(wordId,button){
   const item=activeWords.find(row=>row.id===wordId);
   if(!item||!activeCollection)return;
   const {data:sessionData,error:sessionError}=await window.lexiqueAuth.getSession();
   const user=sessionData?.session?.user;
   if(sessionError||!user){status.textContent=t("login");window.location.href="auth.html?redirect=exam-collections.html";return;}
   button.disabled=true;
   const {data:existing,error:checkError}=await db.from("vocabulary").select("id").eq("user_id",user.id).eq("word",item.word).maybeSingle();
   if(checkError){console.error(checkError);button.disabled=false;status.textContent=t("addError");return;}
   if(existing){button.textContent=t("duplicate");status.textContent=t("duplicate");return;}
   const meaning=[item.meaning_zh,item.meaning_en].filter(Boolean).join(" / ") || item.word;
   const {data:inserted,error:insertError}=await db.from("vocabulary").insert({
    user_id:user.id,word:item.word,meaning,category:"Exam Collections",level:activeCollection.level
   }).select("id").single();
   if(insertError||!inserted){
    console.error("Add exam word failed:",insertError);button.disabled=false;status.textContent=t("addError");return;
   }
   const {data:categories,error:categoryError}=await db.from("vocabulary_categories")
    .select("id,name,category_type").in("name",["Exam Collections",activeCollection.level]);
   if(categoryError){console.error(categoryError);status.textContent=t("added");button.textContent="✓";return;}
   const ids=(categories||[]).filter(row=>(row.name==="Exam Collections"&&row.category_type==="collection")||(row.name===activeCollection.level&&row.category_type==="level")).map(row=>row.id);
   if(ids.length){
    const links=ids.map(category_id=>({vocabulary_id:inserted.id,category_id}));
    const {error:linkError}=await db.from("vocabulary_category_links").upsert(links,{onConflict:"vocabulary_id,category_id",ignoreDuplicates:true});
    if(linkError)console.warn("Exam vocabulary category links failed:",linkError);
   }
   button.textContent="✓";
   status.textContent=t("added");
  }

  grid.addEventListener("click",event=>{
   const button=event.target.closest("[data-open-collection]");
   if(button)openCollection(button.dataset.openCollection);
  });
  wordList.addEventListener("click",event=>{
   const button=event.target.closest("[data-add-word]");
   if(button)addWordToLibrary(button.dataset.addWord,button);
  });
  ["exam-level-filter","exam-type-filter","exam-search"].forEach(id=>el(id).addEventListener(id==="exam-search"?"input":"change",renderCollections));
  el("exam-word-search").addEventListener("input",renderWords);
  el("exam-close-detail").addEventListener("click",()=>{detail.hidden=true;activeCollection=null;activeWords=[];});
  document.addEventListener("change",event=>{
   if(event.target?.id==="language-select"){
    language=window.lexiqueI18n?.getLanguage?.()||event.target.value||"en";
    updatePlaceholders();renderCollections();if(activeCollection)renderWords();
   }
  });
  updatePlaceholders();
  loadCollections();
 })();
