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
  let activeWordCount = 0;
  let wordPage = 1;
  let wordRequestId = 0;
  let wordSearchTimer = null;
  const WORDS_PER_PAGE = 50;
  let language = window.lexiqueI18n?.getLanguage?.() || "en";

  const copy = {
   en: {
    loading:"Loading published collections…", count:n=>n+" collections", empty:"No published exam collections yet. New vocabulary books will appear here after the LEXIQUE team publishes them.",
    error:"Unable to load Exam Collections. Please refresh the page.", start:"Start learning", noCollections:"No collections match these filters.", open:"View vocabulary", words:n=>n+" words",
    none:"No vocabulary has been added to this collection yet.", searchEmpty:"No words match your search.",
    add:"＋ Add to Library", added:"Added to your Library.", duplicate:"Already in your Library.", login:"Please sign in to add words to your Library.",
    addError:"Could not add this word. Please try again.", loadingWords:"Loading vocabulary…", close:"Close ×",
    allLevels:"All levels", allTypes:"All types", search:"Search books, topics or levels…", wordSearch:"Search in this collection…",
    type:{progressive:"Progressive vocabulary",media:"Media & current affairs","exam-prep":"Exam preparation",other:"Other"},
    publisher:"Publisher not specified", book:"Vocabulary book", description:""
   },
   zh: {
    loading:"正在加载已发布的词书…", count:n=>n+" 本词书", empty:"目前还没有已发布的考试词书。LEXIQUE 管理员发布新词书后，将会在这里显示。",
    error:"无法加载考试词书，请刷新页面重试。", start:"开始整本词书训练", noCollections:"没有符合当前筛选条件的词书。", open:"查看词汇", words:n=>n+" 个单词",
    none:"这本词书暂时还没有词汇。", searchEmpty:"没有找到符合搜索条件的单词。",
    add:"＋ 加入我的词库", added:"已成功加入你的词库。", duplicate:"这个单词已存在于你的词库中。", login:"请先登录，再将单词加入个人词库。",
    addError:"添加失败，请稍后重试。", loadingWords:"正在加载词汇…", close:"关闭 ×",
    allLevels:"全部等级", allTypes:"全部类型", search:"搜索词书、主题或等级…", wordSearch:"搜索本词书中的单词…",
    type:{progressive:"进阶法语词汇",media:"媒体与时事", "exam-prep":"考试备考",other:"其他"},
    publisher:"未注明出版社",book:"词汇书",description:""
   },
   fr: {
    loading:"Chargement des collections publiées…", count:n=>n+" collections", empty:"Aucune collection d’examen n’est encore publiée. Les nouveaux ouvrages apparaîtront ici après leur publication.",
    error:"Impossible de charger les collections. Veuillez actualiser la page.", start:"Commencer l’apprentissage", noCollections:"Aucune collection ne correspond à ces filtres.", open:"Voir le vocabulaire", words:n=>n+" mots",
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
   const s = {
    en:{heroEyebrow:"YOUR NEXT FRENCH MILESTONE",heroTitle:"EXAM<br><span>COLLECTIONS</span>",tag1:"DELF A1–B2",tag2:"DALF C1–C2",tag3:"BOOK-BASED LEARNING",sticker:"OBJECTIF<br>RÉUSSITE",artCaption:"LEARN WITH A PLAN",heroIntro:"Choose a structured vocabulary path for DELF, DALF or advanced French. Browse by exam level or by the vocabulary book you want to follow.",toolbarEyebrow:"FIND YOUR LEARNING PATH",toolbarTitle:"Explore vocabulary collections",level:"Exam level",type:"Collection type",search:"Search",asideEyebrow:"NOT SURE WHERE TO START?",asideTitle:"Choose your level first.",asideText:"Start with the exam level you are preparing for. You can then choose a vocabulary book that matches your goals.",a:"Build essential vocabulary",b:"Expand everyday and academic expression",c:"Develop precise, nuanced vocabulary",library:"Go to my Library"},
    zh:{heroEyebrow:"你的下一个法语学习目标",heroTitle:"考试<br><span>词书</span>",tag1:"DELF A1–B2",tag2:"DALF C1–C2",tag3:"按词书系统学习",sticker:"备考<br>目标",artCaption:"有计划地积累词汇",heroIntro:"为 DELF、DALF 或高级法语选择系统化词汇路线。你可以按考试等级筛选，也可以直接选择希望跟读的词汇书。",toolbarEyebrow:"找到适合你的学习路径",toolbarTitle:"探索考试词书",level:"考试等级",type:"词书类型",search:"搜索",asideEyebrow:"还不确定从哪里开始？",asideTitle:"先确定你的目标等级。",asideText:"先选择正在准备的考试等级，再挑选符合学习目标的词汇书。",a:"建立基础词汇",b:"拓展日常与学术表达",c:"提升精准、细腻的表达能力",library:"前往我的词库"},
    fr:{heroEyebrow:"VOTRE PROCHAIN OBJECTIF EN FRANÇAIS",heroTitle:"COLLECTIONS<br><span>D’EXAMEN</span>",tag1:"DELF A1–B2",tag2:"DALF C1–C2",tag3:"APPRENTISSAGE PAR OUVRAGE",sticker:"OBJECTIF<br>RÉUSSITE",artCaption:"APPRENDRE AVEC MÉTHODE",heroIntro:"Choisissez un parcours de vocabulaire structuré pour le DELF, le DALF ou le français avancé. Parcourez les collections par niveau ou par ouvrage.",toolbarEyebrow:"TROUVEZ VOTRE PARCOURS",toolbarTitle:"Explorer les collections",level:"Niveau d’examen",type:"Type de collection",search:"Recherche",asideEyebrow:"VOUS NE SAVEZ PAS PAR OÙ COMMENCER ?",asideTitle:"Commencez par choisir votre niveau.",asideText:"Sélectionnez d’abord le niveau de l’examen préparé, puis choisissez un ouvrage adapté à vos objectifs.",a:"Construire le vocabulaire essentiel",b:"Élargir l’expression quotidienne et académique",c:"Développer un vocabulaire précis et nuancé",library:"Accéder à ma bibliothèque"}
   }[language];
   root.querySelector(".exam-hero .exam-eyebrow").textContent=s.heroEyebrow;
   root.querySelector(".exam-hero h2").innerHTML=s.heroTitle;
   root.querySelector(".exam-intro").textContent=s.heroIntro;
   const heroTags=root.querySelectorAll(".exam-hero-tags span");
   heroTags[0].textContent=s.tag1;heroTags[1].textContent=s.tag2;heroTags[2].textContent=s.tag3;
   root.querySelector(".exam-art-sticker").innerHTML=s.sticker;
   root.querySelector(".exam-art-caption").textContent=s.artCaption;
   root.querySelector(".exam-toolbar-heading .exam-eyebrow").textContent=s.toolbarEyebrow;
   root.querySelector(".exam-toolbar-heading h2").textContent=s.toolbarTitle;
   const labels=root.querySelectorAll(".exam-filters label span");
   labels[0].textContent=s.level;labels[1].textContent=s.type;labels[2].textContent=s.search;
   root.querySelector(".exam-path-aside .exam-eyebrow").textContent=s.asideEyebrow;
   root.querySelector(".exam-path-aside h3").textContent=s.asideTitle;
   root.querySelector(".exam-path-aside>p:not(.exam-eyebrow)").textContent=s.asideText;
   const guide=root.querySelectorAll(".exam-level-guide span");
   guide[0].textContent=s.a;guide[1].textContent=s.b;guide[2].textContent=s.c;
   root.querySelector(".exam-library-link").firstChild.textContent=s.library+" ";
   el("exam-level-filter").options[0].textContent=t("allLevels");
   el("exam-type-filter").options[0].textContent=t("allTypes");
   const typeOptions=el("exam-type-filter").options;
   for(let i=1;i<typeOptions.length;i++)typeOptions[i].textContent=typeLabel(typeOptions[i].value);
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
    grid.innerHTML='<div class="exam-state-card">'+esc(collections.length?t("noCollections"):t("empty"))+'</div>';
    return;
   }
   grid.innerHTML=filtered.map(item=>`
    <article class="exam-book-card">
     <div class="exam-book-top"><span class="exam-book-type">${esc(typeLabel(item.book_type))}</span><span class="exam-book-level">${esc(item.level)}</span></div>
     <h3>${esc(item.title)}</h3>
     ${item.subtitle?'<p class="exam-book-subtitle">'+esc(item.subtitle)+'</p>':''}
     <p class="exam-book-description">${esc(item.description || "")}</p>
     <div class="exam-book-meta"><span>${esc(item.publisher || t("publisher"))}</span><strong>${Number(item.word_count || 0)} ${language==="zh"?"词":language==="fr"?"mots":"words"}</strong></div>
     <div class="exam-book-actions"><button type="button" class="exam-read-button" data-open-collection="${esc(item.id)}">${esc(t("open"))}</button><button type="button" data-start-collection="${esc(item.id)}">${esc(t("start"))} →</button></div>
    </article>`).join("");
  }

  async function loadCollections(){
   grid.innerHTML='<div class="exam-state-card">'+esc(t("loading"))+'</div>';
   const {data,error}=await db.from("exam_collections")
    .select("id,title,subtitle,description,level,book_type,publisher,cover_url,word_count,sort_order")
    .eq("is_published",true).order("sort_order",{ascending:true}).order("title",{ascending:true});
   if(error){console.error("Exam collections load failed:",error);grid.innerHTML='<div class="exam-state-card">'+esc(t("error"))+'</div>';el("exam-collection-count").textContent="—";return;}
   collections=data||[];
   renderCollections();
  }

  async function openCollection(id){
   const item=collections.find(row=>row.id===id);
   if(!item)return;
   activeCollection=item;
   wordPage=1;
   activeWords=[];
   activeWordCount=Number(item.word_count||0);
   el("exam-word-search").value="";
   detail.hidden=false;
   el("exam-detail-title").textContent=item.title;
   el("exam-detail-description").textContent=[item.subtitle,item.description].filter(Boolean).join(" · ");
   wordList.innerHTML='<div class="exam-state-card">'+esc(t("loadingWords"))+'</div>';
   el("exam-word-count").textContent=t("words")(activeWordCount);
   detail.scrollIntoView({behavior:"smooth",block:"start"});
   await loadCollectionWordPage();
  }

  async function loadCollectionWordPage(){
   if(!activeCollection)return;
   const requestId=++wordRequestId;
   const collectionId=activeCollection.id;
   const query=el("exam-word-search").value.trim();
   const safeQuery=query.replace(/[^\p{L}\p{N}\s-]/gu," ").replace(/\s+/g," ").trim();
   const hasSearch=Boolean(safeQuery);
   wordList.innerHTML='<div class="exam-state-card">'+esc(t("loadingWords"))+'</div>';
   const from=(wordPage-1)*WORDS_PER_PAGE;
   const to=from+WORDS_PER_PAGE-1;
   let request=db.from("exam_collection_words")
    .select("id,word,meaning_zh,meaning_en,meaning_fr,part_of_speech,example_fr,example_translation,topic,sort_order",hasSearch?{count:"exact"}:{})
    .eq("collection_id",collectionId);
   if(hasSearch){
    const pattern="%"+safeQuery+"%";
    request=request.or([
     "word.ilike."+pattern,
     "meaning_zh.ilike."+pattern,
     "meaning_en.ilike."+pattern,
     "meaning_fr.ilike."+pattern,
     "topic.ilike."+pattern,
     "example_fr.ilike."+pattern
    ].join(","));
   }
   const {data,error,count}=await request
    .order("sort_order",{ascending:true}).order("word",{ascending:true})
    .range(from,to);
   if(requestId!==wordRequestId || !activeCollection || activeCollection.id!==collectionId)return;
   if(error){
    console.error("Exam collection words load failed:",error);
    wordList.innerHTML='<div class="exam-state-card">'+esc(t("error"))+'</div>';
    return;
   }
   activeWords=data||[];
   activeWordCount=hasSearch
    ? Number(count||0)
    : Number(activeCollection.word_count||activeWords.length);
   renderWords();
  }

  function renderWords(){
   if(!activeCollection)return;
   const totalPages=Math.max(1,Math.ceil(activeWordCount/WORDS_PER_PAGE));
   wordPage=Math.min(Math.max(1,wordPage),totalPages);
   const start=(wordPage-1)*WORDS_PER_PAGE;
   const visible=activeWords;
   el("exam-word-count").textContent=t("words")(activeWordCount);
   const pagination=el("exam-word-pagination");
   pagination.hidden=activeWordCount<=WORDS_PER_PAGE;
   el("exam-word-page-info").textContent="第 "+wordPage+" / "+totalPages+" 页 · "+(activeWordCount?start+1:0)+"–"+Math.min(start+visible.length,activeWordCount)+" / "+activeWordCount;
   el("exam-word-prev").disabled=wordPage<=1;
   el("exam-word-next").disabled=wordPage>=totalPages;
   if(!visible.length){
    wordList.innerHTML='<div class="exam-state-card">'+esc(el("exam-word-search").value.trim()?t("searchEmpty"):t("none"))+'</div>';
    return;
   }
   wordList.innerHTML=visible.map((item,index)=>{
    const meaning=language==="zh"?(item.meaning_zh||item.meaning_en):(language==="fr"?(item.meaning_fr||item.meaning_en||item.meaning_zh):(item.meaning_en||item.meaning_zh));
    return '<article class="exam-word-row"><span class="exam-word-index">'+(start+index+1)+'</span><div class="exam-word-main"><h3>'+esc(item.word)+(item.part_of_speech?'<span class="exam-word-pos">'+esc(item.part_of_speech)+'</span>':'')+'</h3><p class="exam-word-meaning">'+esc(meaning||'')+'</p>'+(item.example_fr?'<p class="exam-word-example">'+esc(item.example_fr)+(item.example_translation?' · '+esc(item.example_translation):'')+'</p>':'')+(item.topic?'<span class="exam-word-topic">'+esc(item.topic)+'</span>':'')+'</div></article>';
   }).join("");
  }

  async function startCollectionTraining(id){
   const item=collections.find(row=>row.id===id);
   if(!item)return;
   const {data:sessionData,error:sessionError}=await window.lexiqueAuth.getSession();
   const user=sessionData?.session?.user;
   if(sessionError||!user){
    status.textContent=language==="zh"?"请先登录，再开始词书训练。":language==="fr"?"Connectez-vous pour commencer cette collection.":"Please sign in to start this vocabulary book.";
    window.location.href="auth.html?redirect=exam-collections.html";
    return;
   }
   status.textContent=language==="zh"?"正在载入整本词书…":language==="fr"?"Chargement de l’ouvrage…":"Loading the complete vocabulary book…";
   status.textContent=language==="zh"?"正在将词书加入个人词书库…":"Adding this book to your personal library…";
   try{
    const {error:joinError}=await db.from("user_exam_collections").upsert(
     {user_id:user.id,collection_id:item.id,status:"active"},
     {onConflict:"user_id,collection_id",ignoreDuplicates:true}
    );
    if(joinError){
     console.error("Add personal exam collection failed:",joinError);
     if(joinError.code==="42P01"||/user_exam_collections/i.test(joinError.message||"")){
      throw new Error(language==="zh"?"个人词书功能尚未启用，请先完成数据库迁移。":"Personal vocabulary books are not enabled yet. The database migration is required.");
     }
     throw joinError;
    }
    const {data:membership,error:verifyError}=await db.from("user_exam_collections")
     .select("id").eq("user_id",user.id).eq("collection_id",item.id).maybeSingle();
    if(verifyError||!membership)throw verifyError||new Error("Personal book membership could not be verified.");
    const config={mode:"flashcards",focus:"all",category:"all",count:"all",collectionId:item.id,collectionTitle:item.title,collectionLevel:item.level};
    sessionStorage.setItem("lexique_study_session",JSON.stringify(config));
    window.location.href="study-session.html";
   }catch(error){
    console.error("Unable to open collection training:",error);
    status.textContent=error?.message || (language==="zh"?"无法启动训练，请刷新页面后重试。":"Unable to start training. Please refresh and try again.");
   }
  }

  grid.addEventListener("click",event=>{
   const readButton=event.target.closest("[data-open-collection]");
   if(readButton){openCollection(readButton.dataset.openCollection);return;}
   const startButton=event.target.closest("[data-start-collection]");
   if(startButton)startCollectionTraining(startButton.dataset.startCollection);
  });
  ["exam-level-filter","exam-type-filter","exam-search"].forEach(id=>el(id).addEventListener(id==="exam-search"?"input":"change",renderCollections));
  el("exam-word-search").addEventListener("input",()=>{
   wordPage=1;
   window.clearTimeout(wordSearchTimer);
   wordSearchTimer=window.setTimeout(()=>loadCollectionWordPage(),250);
  });
  el("exam-word-prev").addEventListener("click",()=>{
   if(wordPage<=1)return;
   wordPage--;
   loadCollectionWordPage();
  });
  el("exam-word-next").addEventListener("click",()=>{
   const totalPages=Math.max(1,Math.ceil(activeWordCount/WORDS_PER_PAGE));
   if(wordPage>=totalPages)return;
   wordPage++;
   loadCollectionWordPage();
  });
  el("exam-close-detail").addEventListener("click",()=>{
   wordRequestId++;
   detail.hidden=true;
   activeCollection=null;
   activeWords=[];
   activeWordCount=0;
  });
  document.addEventListener("change",event=>{
   if(event.target?.id==="language-select"){
    language=window.lexiqueI18n?.getLanguage?.()||event.target.value||"en";
    updatePlaceholders();renderCollections();if(activeCollection)renderWords();
   }
  });
  updatePlaceholders();
  loadCollections();
 })();
