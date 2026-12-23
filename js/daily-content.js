/* LEXIQUE — shared, manually curated homepage content.
   Update this file to publish new daily recommendations.
   The word of the day rotates by UTC date, so every visitor sees the same word.
   Add article/audio records when editorial selections are ready; empty slots stay hidden behind a clear status.
*/
(() => {
  "use strict";

  const words = [
    { word:"persévérant", ipa:"/pɛʁ.se.ve.ʁɑ̃/", pos:{en:"adjective",fr:"adjectif",zh:"形容词"},
      meaning:{en:"Showing steady determination despite difficulty.",fr:"Qui continue ses efforts malgré les difficultés.",zh:"坚持不懈的；锲而不舍的"},
      example:"Elle reste persévérante malgré les obstacles.",
      exampleMeaning:{en:"She remains persistent despite the obstacles.",fr:"Elle continue malgré les difficultés.",zh:"尽管困难重重，她依然坚持不懈。"},
      level:"B2",topic:"Personality" },
    { word:"nuancer", ipa:"/ny.ɑ̃.se/", pos:{en:"verb",fr:"verbe",zh:"动词"},
      meaning:{en:"To qualify a statement by adding distinctions or reservations.",fr:"Apporter des distinctions pour rendre une idée moins catégorique.",zh:"使……更有 nuance；对观点作细致区分"},
      example:"Il faut nuancer cette affirmation.",
      exampleMeaning:{en:"This statement needs to be qualified.",fr:"Cette affirmation doit être précisée.",zh:"这一说法需要进一步斟酌。"},
      level:"C1",topic:"Argumentation" },
    { word:"enjeu", ipa:"/ɑ̃.ʒø/", pos:{en:"masculine noun",fr:"nom masculin",zh:"阳性名词"},
      meaning:{en:"A significant issue, stake or challenge at hand.",fr:"Ce qui peut être gagné ou perdu dans une situation.",zh:" enjeux；重大问题；利害关系"},
      example:"L'éducation constitue un enjeu majeur pour la société.",
      exampleMeaning:{en:"Education is a major issue for society.",fr:"L'éducation représente un défi essentiel pour la société.",zh:"教育是社会面临的一项重大议题。"},
      level:"B2",topic:"Society" },
    { word:"incontournable", ipa:"/ɛ̃.kɔ̃.tuʁ.nabl/", pos:{en:"adjective",fr:"adjectif",zh:"形容词"},
      meaning:{en:"Essential; impossible to avoid or overlook.",fr:"Qu'on ne peut éviter ou ignorer.",zh:"不可回避的；必不可少的"},
      example:"La transition écologique est devenue un sujet incontournable.",
      exampleMeaning:{en:"The ecological transition has become an unavoidable topic.",fr:"La transition écologique est désormais un sujet essentiel.",zh:"生态转型已成为一个不可回避的话题。"},
      level:"B2",topic:"Environment" },
    { word:"préconiser", ipa:"/pʁe.kɔ.ni.ze/", pos:{en:"verb",fr:"verbe",zh:"动词"},
      meaning:{en:"To recommend or advocate a particular measure.",fr:"Recommander une mesure ou une solution.",zh:"建议；主张；推荐采取某项措施"},
      example:"Le rapport préconise une réforme en profondeur.",
      exampleMeaning:{en:"The report recommends a far-reaching reform.",fr:"Le rapport recommande une réforme importante.",zh:"报告建议进行一场深层次改革。"},
      level:"C1",topic:"Public policy" },
    { word:"déceler", ipa:"/de.slə/", pos:{en:"verb",fr:"verbe",zh:"动词"},
      meaning:{en:"To detect or identify something not immediately obvious.",fr:"Découvrir quelque chose de difficile à percevoir.",zh:"察觉；发现（不易察觉的事物）"},
      example:"Les chercheurs ont décelé une tendance préoccupante.",
      exampleMeaning:{en:"Researchers detected a worrying trend.",fr:"Les chercheurs ont découvert une tendance inquiétante.",zh:"研究人员发现了一种令人担忧的趋势。"},
      level:"C1",topic:"Analysis" },
    { word:"aboutir", ipa:"/a.bu.tiʁ/", pos:{en:"verb",fr:"verbe",zh:"动词"},
      meaning:{en:"To lead to a result; to reach a successful conclusion.",fr:"Arriver à un résultat ou parvenir au terme d'un processus.",zh:"取得结果；达成；最终导致"},
      example:"Les négociations ont finalement abouti à un accord.",
      exampleMeaning:{en:"The negotiations eventually resulted in an agreement.",fr:"Les négociations ont finalement donné lieu à un accord.",zh:"谈判最终达成了一项协议。"},
      level:"B2",topic:"Current affairs" }
  ];

  // Daily featured word is shared by all learners.
  let featuredWord = null;
  // Keep the personal review algorithm and its result separate from the daily feature.
  let personalReviewWord = null;

  // Daily Reading is loaded from Supabase.
  let article = null;
  const listening = {
    title: {
      fr: "France : l'économie recule / Israël : à quand un nouveau gouvernement ?",
      en: "France: the economy slows / Israel: when will there be a new government?",
      zh: "法国经济出现下滑；以色列何时组建新政府？"
    },
    summary: {
      fr: "Un journal d'actualité internationale consacré notamment à la situation économique en France et à l'actualité politique israélienne. L'épisode comprend une transcription synchronisée et des exercices pédagogiques sur le site de RFI.",
      en: "An international news bulletin covering, among other topics, the economic situation in France and political developments in Israel. A synchronized transcript and learning exercises are available on RFI's website.",
      zh: "本期国际新闻聚焦法国经济形势与以色列政局等话题。RFI 网站提供同步文字稿及配套学习练习。"
    },
    level: "B2–C1",
    publishedAt: "2026-11-27",
    duration: "10 min",
    episodeUrl: "https://rfi.my/DG2g.A",
    transcriptUrl: "https://rfi.my/DG2g.A"
  };

  const copy = {
    en:{
      wordTitle:"Daily Featured Word",readingTitle:"Daily Reading",listeningTitle:"Daily Listening",
      wordIntro:"A shared word selection for all LEXIQUE learners.",
      pronunciation:"Pronunciation",meaning:"Meaning",example:"Example",translation:"Translation",
      level:"LEVEL",topic:"THEME",play:"Play pronunciation",add:"Add to my library",
      readingIntro:"An original French reading selection for B2–C1 learners.",
      listeningIntro:"An editor-selected RFI audio resource for B2–C1 learners.",
      preparing:"The next editorial selection is being prepared.",
      loginToAdd:"Log in to add this word to your library.",added:"Added to your library ✓",alreadyAdded:"This word is already in your library.",addFailed:"Could not add this word. Please try again.",
      openArticle:"Read in LEXIQUE",listen:"Listen to the episode",transcript:"Episode and transcript",
      source:"SOURCE",published:"PUBLISHED",duration:"DURATION",empty:"No selection published yet."
    },
    fr:{
      wordTitle:"Mot du jour",readingTitle:"Lecture du jour",listeningTitle:"Écoute du jour",
      wordIntro:"Un mot commun à tous les apprenants de LEXIQUE.",
      pronunciation:"Prononciation",meaning:"Sens",example:"Exemple",translation:"Traduction",
      level:"NIVEAU",topic:"THÈME",play:"Écouter la prononciation",add:"Ajouter à ma bibliothèque",
      readingIntro:"Un texte français sélectionné pour les niveaux B2–C1.",
      listeningIntro:"Une ressource audio de RFI sélectionnée pour les niveaux B2–C1.",
      preparing:"La prochaine sélection éditoriale est en préparation.",
      loginToAdd:"Connectez-vous pour ajouter ce mot à votre bibliothèque.",added:"Ajouté à votre bibliothèque ✓",alreadyAdded:"Ce mot est déjà dans votre bibliothèque.",addFailed:"Impossible d’ajouter ce mot. Réessayez.",
      openArticle:"Lire dans LEXIQUE",listen:"Écouter l'émission",transcript:"Émission et transcription",
      source:"SOURCE",published:"DATE",duration:"DURÉE",empty:"Aucune sélection n'a encore été publiée."
    },
    zh:{
      wordTitle:"每日精选词汇",readingTitle:"每日阅读",listeningTitle:"每日听力",
      wordIntro:"LEXIQUE 全体学习者共享的每日精选词汇。",
      pronunciation:"音标",meaning:"释义",example:"例句",translation:"例句翻译",
      level:"难度",topic:"主题",play:"播放发音",add:"加入我的词库",
      readingIntro:"为 B2–C1 学习者准备的法语阅读材料。",
      listeningIntro:"人工精选的 RFI 听力材料，适合 B2–C1 学习者。",
      preparing:"下一期人工精选内容正在准备中。",
      loginToAdd:"请先登录，再将这个单词加入个人词库。",added:"已加入我的词库 ✓",alreadyAdded:"这个单词已经在你的词库中了。",addFailed:"添加失败，请稍后重试。",
      openArticle:"站内阅读",listen:"收听节目",transcript:"收听节目并查看文字稿",
      source:"内容来源",published:"发布日期",duration:"时长",empty:"暂未发布本期精选内容。"
    }
  };

  const lang = () => ["en","fr","zh"].includes(window.lexiqueI18n?.getLanguage?.()) ? window.lexiqueI18n.getLanguage() : "en";
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const dateIndex = () => {
    const date = new Date();
    const start = Date.UTC(date.getUTCFullYear(),0,0);
    const day = Math.floor((Date.UTC(date.getUTCFullYear(),date.getUTCMonth(),date.getUTCDate())-start)/86400000);
    return day % words.length;
  };

  function renderWord(language) {
    const item = featuredWord || words[dateIndex()];
    const t = copy[language];
    const root = document.getElementById("daily-featured-word");
    if (!root) return;
    root.innerHTML = `
      <div class="daily-word-topline"><span class="daily-pill">${escapeHtml(item.level)}</span><span class="daily-topic">${escapeHtml(item.topic)}</span></div>
      ${item.recommendationReason ? `<p class="daily-recommendation-reason">${escapeHtml(item.recommendationReason[language] || item.recommendationReason.zh)}</p>` : ""}
      <h3 lang="fr">${escapeHtml(item.word)}</h3>
      <p class="daily-ipa">${escapeHtml(item.ipa)} <span>·</span> ${escapeHtml(item.pos[language])}</p>
      <div class="daily-word-detail"><span class="daily-field-label">${t.meaning}</span><p class="daily-highlight-text">${escapeHtml(item.meaning[language])}</p></div>
      <div class="daily-word-example"><span class="daily-field-label">${t.example} · FRANÇAIS</span><p class="daily-example-french daily-highlight-text" lang="fr">${escapeHtml(item.example)}</p><span class="daily-field-label daily-translation-label">${t.translation}</span><p class="daily-example-translation" lang="${language}">${escapeHtml(item.exampleMeaning[language])}</p></div>
      <div class="daily-card-actions"><button type="button" class="daily-text-button" data-speak-word="${escapeHtml(item.word)}">${t.play}</button></div>
      <div class="daily-library-controls">
        <label>${language === "zh" ? "词汇类别" : language === "fr" ? "Catégorie" : "Category"}
          <select data-library-category><option value="">${language === "zh" ? "选择类别" : "Select category"}</option><option>Business French</option><option>Legal French</option><option>Daily French</option></select>
        </label>
        <label>${language === "zh" ? "学习等级" : language === "fr" ? "Niveau" : "Level"}
          <select data-library-level><option value="">${language === "zh" ? "选择等级" : "Select level"}</option><option>DELF A1</option><option>DELF A2</option><option>DELF B1</option><option>DELF B2</option><option>DALF C1</option><option>DALF C2</option></select>
        </label>
        <button type="button" class="daily-add-button" data-add-word>${t.add}</button>
      </div><p class="daily-add-status" role="status" aria-live="polite"></p>`;
    const speak = root.querySelector("[data-speak-word]");
    const addButton = root.querySelector("[data-add-word]");
    const addStatus = root.querySelector(".daily-add-status");
    addButton?.addEventListener("click", async () => {
      if (addButton.dataset.saved === "true") return;
      const category = root.querySelector("[data-library-category]")?.value || "";
      const level = root.querySelector("[data-library-level]")?.value || "";
      if (!category || !level) {
        addStatus.textContent = language === "zh" ? "请先选择词汇类别和学习等级。" : "Please select both a category and a level.";
        return;
      }
      addButton.disabled = true;
      addButton.textContent = language === "zh" ? "正在添加…" : language === "fr" ? "Ajout…" : "Adding…";
      try {
        const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
        const user = sessionData?.session?.user;
        if (sessionError || !user) {
          addStatus.textContent = t.loginToAdd;
          addButton.textContent = t.add;
          addButton.disabled = false;
          const login = document.createElement("a");
          login.href = "auth.html?redirect=index.html";
          login.textContent = language === "zh" ? "登录" : language === "fr" ? "Se connecter" : "Log in";
          login.className = "daily-login-link";
          addStatus.append(" ", login);
          return;
        }
        const { data: existing, error: lookupError } = await window.supabaseClient
          .from("vocabulary").select("id").eq("user_id", user.id).ilike("word", item.word).limit(1);
        if (lookupError) throw lookupError;
        let vocabularyId;
        if (existing?.length) {
          vocabularyId = existing[0].id;
        } else {
          const { data: inserted, error: insertError } = await window.supabaseClient.from("vocabulary").insert({
            user_id: user.id,
            word: item.word,
            meaning: item.meaning[language] || item.meaning.en || item.meaning.fr
          }).select("id").single();
          if (insertError) throw insertError;
          vocabularyId = inserted.id;
        }
        // The UI may localize collection labels; resolve them to the canonical DB names.
        const categoryNameMap = {
          "日常法语": "Daily French",
          "商务法语": "Business French",
          "法律法语": "Legal French",
          "Français quotidien": "Daily French",
          "Français des affaires": "Business French",
          "Français juridique": "Legal French"
        };
        const categoryName = categoryNameMap[category] || category;
        // Shared categories are seeded by a database migration; the browser only reads them.
        const { data: categoryRows, error: categoryError } = await window.supabaseClient
          .from("vocabulary_categories").select("id,name,category_type").in("name", [categoryName, level]);
        if (categoryError) throw categoryError;
        const categoryId = categoryRows?.find(x => x.name === categoryName && x.category_type === "collection")?.id;
        const levelId = categoryRows?.find(x => x.name === level && x.category_type === "level")?.id;
        if (!categoryId || !levelId) throw new Error("Library categories could not be created or retrieved. Check category table permissions.");
        const links = [{vocabulary_id:vocabularyId,category_id:categoryId},{vocabulary_id:vocabularyId,category_id:levelId}];
        const {error: linkError} = await window.supabaseClient.from("vocabulary_category_links")
          .upsert(links,{onConflict:"vocabulary_id,category_id",ignoreDuplicates:true});
        if (linkError) throw linkError;
        const {data:savedLinks,error:verifyError} = await window.supabaseClient.from("vocabulary_category_links")
          .select("category_id").eq("vocabulary_id",vocabularyId).in("category_id",[categoryId,levelId]);
        if (verifyError) throw verifyError;
        const savedIds = new Set((savedLinks || []).map(x => x.category_id));
        if (!savedIds.has(categoryId) || !savedIds.has(levelId)) throw new Error("Could not verify Library category links.");
        addStatus.textContent = existing?.length
          ? (language === "zh" ? "单词已存在，已补充所选分类 ✓" : "Word already existed; selected categories added ✓")
          : t.added;
        addButton.textContent = language === "zh" ? "已加入 ✓" : "Added ✓";
        addButton.dataset.saved = "true";
      } catch (error) {
        console.error("Add featured word to library failed:", error);
        addStatus.textContent = t.addFailed + " " + (error.message || "");
        addButton.textContent = t.add;
        addButton.disabled = false;
      }
    });
    // Reuse the same pronunciation service as the Study interface.
    // The Edge Function prefers human-recorded Wiktionary / Wikimedia audio,
    // then applies its configured fallback only when no recording is available.
    let dailyAudio = null;
    let dailyAudioWord = "";
    let dailyAudioReady = false;
    let dailyAudioRequest = 0;

    const prepareDailyAudio = async word => {
      const requestId = ++dailyAudioRequest;
      dailyAudio = null;
      dailyAudioWord = "";
      dailyAudioReady = false;
      speak.disabled = true;
      speak.textContent = language === "zh" ? "正在准备真人发音…" : language === "fr" ? "Préparation de l’audio…" : "Preparing audio…";
      addStatus.textContent = "";

      try {
        const { data, error } = await window.supabaseClient.functions.invoke(
          "french-pronunciation",
          { body: { word } }
        );
        if (error) throw error;
        if (!data || typeof data.audioUrl !== "string" || !data.audioUrl) {
          throw new Error(data?.error || "No pronunciation audio is available for this word.");
        }
        const audio = new Audio();
        audio.preload = "auto";
        audio.src = data.audioUrl;
        audio.oncanplay = () => {
          if (requestId !== dailyAudioRequest) return;
          dailyAudio = audio;
          dailyAudioWord = word;
          dailyAudioReady = true;
          speak.disabled = false;
          speak.textContent = t.play;
          if (data.source && data.sourceUrl) {
            addStatus.textContent = (language === "zh" ? "发音来源：" : language === "fr" ? "Source audio : " : "Audio source: ") + data.source;
          }
        };
        audio.onerror = () => {
          if (requestId !== dailyAudioRequest) return;
          dailyAudio = null;
          dailyAudioWord = "";
          dailyAudioReady = false;
          speak.disabled = false;
          speak.textContent = language === "zh" ? "重试发音" : language === "fr" ? "Réessayer" : "Retry pronunciation";
          addStatus.textContent = language === "zh"
            ? "真人录音暂时无法加载，点击按钮重新获取。"
            : language === "fr" ? "Impossible de charger l’enregistrement. Cliquez pour réessayer."
            : "The recording could not be loaded. Tap to fetch it again.";
        };
        audio.load();
        if (audio.error) audio.onerror();
        else if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) audio.oncanplay();
      } catch (error) {
        if (requestId !== dailyAudioRequest) return;
        console.error("Daily word pronunciation service unavailable:", error);
        dailyAudioReady = false;
        speak.disabled = false;
        speak.textContent = language === "zh" ? "重试发音" : language === "fr" ? "Réessayer" : "Retry pronunciation";
        addStatus.textContent = error?.message || (language === "zh" ? "暂时没有可用的法语发音，请点击重试。" : "No French pronunciation is currently available. Tap to retry.");
      }
    };

    speak?.addEventListener("click", async () => {
      const word = String(item.word || "").normalize("NFC").trim();
      if (!dailyAudio || dailyAudioWord !== word || !dailyAudioReady) {
        if (!dailyAudioReady) prepareDailyAudio(word);
        else addStatus.textContent = language === "zh" ? "发音音频仍在准备中，请稍候。" : "Pronunciation audio is still loading. Please wait.";
        return;
      }
      try {
        dailyAudio.currentTime = 0;
        const playback = dailyAudio.play();
        if (playback && typeof playback.catch === "function") {
          playback.catch(error => {
            console.warn("Daily word audio playback was blocked:", error);
            dailyAudioReady = false;
            speak.disabled = false;
            speak.textContent = language === "zh" ? "重试发音" : language === "fr" ? "Réessayer" : "Retry pronunciation";
            addStatus.textContent = language === "zh"
              ? "浏览器阻止了音频播放，请检查网站声音权限后重试。"
              : "The browser blocked audio playback. Check site sound permissions and tap to retry.";
          });
        }
      } catch (error) {
        console.warn("Daily word audio could not start:", error);
        dailyAudioReady = false;
        speak.disabled = false;
        speak.textContent = language === "zh" ? "重试发音" : language === "fr" ? "Réessayer" : "Retry pronunciation";
        addStatus.textContent = language === "zh" ? "无法启动音频播放，请重试。" : "Audio playback could not start. Please retry.";
      }
    });

    if (window.supabaseClient?.functions?.invoke) {
      prepareDailyAudio(String(item.word || "").normalize("NFC").trim());
    } else {
      speak.disabled = true;
      addStatus.textContent = language === "zh"
        ? "发音服务暂不可用，请稍后重试。"
        : "The pronunciation service is currently unavailable.";
    }
  }

  function renderEditorial(rootId, item, type, language) {
    const root = document.getElementById(rootId);
    if (!root) return;
    const t = copy[language];
    const isArticle = type === "article";
    const title = isArticle ? t.readingTitle : t.listeningTitle;
    const intro = isArticle ? t.readingIntro : t.listeningIntro;
    const source = isArticle ? escapeHtml(item.source_name || "LEXIQUE · DAILY READING") : "RFI · PODCASTS";
    const action = isArticle ? t.openArticle : t.listen;
    if (!item) {
      root.innerHTML = `<p class="daily-content-source">${source}</p><h3>${title}</h3><p class="daily-content-description">${intro}</p><p class="daily-content-status">${t.preparing}</p>`;
      return;
    }
    const summary = item.summary?.[language] || item.summary?.en || "";
    const links = isArticle
      ? `<a class="daily-action-link" href="reading.html?id=${encodeURIComponent(item.id)}">${action}</a>`
      : `<div class="daily-card-actions">${item.audioUrl ? `<audio controls preload="none" src="${escapeHtml(item.audioUrl)}"></audio>` : ""}${item.episodeUrl ? `<a class="daily-action-link" href="${escapeHtml(item.episodeUrl)}" target="_blank" rel="noopener noreferrer">${t.listen}</a>` : ""}${item.transcriptUrl ? `<a class="daily-action-link secondary" href="${escapeHtml(item.transcriptUrl)}" target="_blank" rel="noopener noreferrer">${t.transcript}</a>` : ""}</div>`;
    const displayTitle = isArticle ? (({en:item.title_en,fr:item.title,zh:item.title_zh})[language] || item.title) : (item.title?.[language] || item.title?.fr || "");
    const displayDate = item.published_at || item.publishedAt || "";
    root.innerHTML = `<p class="daily-content-source">${source}</p><p class="daily-editorial-meta">${escapeHtml(item.level || "B2–C1")} · ${escapeHtml(displayDate)}${item.duration ? " · "+escapeHtml(item.duration) : ""}</p><h3>${escapeHtml(displayTitle)}</h3><p class="daily-content-description">${escapeHtml(summary)}</p>${links}`;
  }

  function render() {
    const language = lang();
    renderWord(language);
    renderEditorial("daily-reading-entry", article, "article", language);
    renderEditorial("daily-listening-entry", listening, "listening", language);
  }

  async function loadPersonalizedWord() {
    featuredWord = null;
    if (!window.supabaseClient) { render(); return; }
    try {
      const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
      const user = sessionData?.session?.user;
      if (sessionError || !user) {
        featuredWord = words[dateIndex()];
        render();
        return;
      }
      const [vocabularyResult, reviewResult] = await Promise.all([
        window.supabaseClient.from("vocabulary").select("id,word,meaning,is_mastered").eq("user_id", user.id).eq("is_mastered", false),
        window.supabaseClient.from("vocabulary_review_state").select("vocabulary_id,due_at,ease_factor,lapses").eq("user_id", user.id)
      ]);
      if (vocabularyResult.error) throw vocabularyResult.error;
      if (reviewResult.error && !["42P01","PGRST205"].includes(reviewResult.error.code)) throw reviewResult.error;
      const now = Date.now();
      const states = new Map((reviewResult.data || []).map(state => [state.vocabulary_id, state]));
      const weakWords = (vocabularyResult.data || []).map(word => {
        const state = states.get(word.id);
        if (!state) return null;
        const dueTime = new Date(state.due_at).getTime();
        const overdueDays = Number.isFinite(dueTime) ? Math.max(0, (now - dueTime) / 86400000) : 0;
        const ease = Number(state.ease_factor || 2.5);
        const lapses = Number(state.lapses || 0);
        const due = Number.isFinite(dueTime) && dueTime <= now;
        if (!due && lapses === 0 && ease >= 2.3) return null;
        return { word, score: (due ? 5 : 0) + Math.min(overdueDays, 30) * 0.15 + lapses * 2 + Math.max(0, 2.5 - ease) * 3 };
      }).filter(Boolean).sort((a,b) => b.score - a.score);
      // Preserve the existing personal review calculation, but keep it out of the shared daily feature.
      // This result remains available for a future dedicated personal-review module.
      personalReviewWord = weakWords.length && dateIndex() % 3 !== 0 ? weakWords[0].word : null;
      featuredWord = words[dateIndex()];
    } catch (error) {
      console.error("Personalized daily word selection failed; using editorial pool:", error);
      featuredWord = null;
    }
    render();
  }
  async function loadDailyReading() {
    if (!window.supabaseClient) { render(); return; }
    const result = await window.supabaseClient.from("daily_readings").select("id,title,title_en,title_zh,published_at,level,topic,summary_zh,source_name").eq("status","published").order("published_at",{ascending:false}).limit(1);
    if (result.error) { console.error("Daily Reading load failed:", result.error); article=null; }
    else if (result.data && result.data[0]) { const x=result.data[0]; article={...x,summary:{zh:x.summary_zh || "",en:x.summary_zh || "",fr:""}}; }
    else article=null;
    render();
  }
  document.addEventListener("DOMContentLoaded", () => { loadPersonalizedWord(); loadDailyReading(); });
  if (window.supabaseClient?.auth?.onAuthStateChange) {
    window.supabaseClient.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN" || event === "SIGNED_OUT" || event === "TOKEN_REFRESHED") loadPersonalizedWord();
    });
  }
  document.addEventListener("change", event => {
    if (event.target?.id === "language-select") setTimeout(render, 0);
  });
  // i18n can initialize after this file; render once more when its API is ready.
  render();
})();
