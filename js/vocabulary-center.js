(() => {
  "use strict";
  const db = window.supabaseClient;
  const tabs = [...document.querySelectorAll("[data-vocab-tab]")];
  const panels = {
    words: document.getElementById("my-words-panel"),
    books: document.getElementById("personal-books-panel"),
    public: document.getElementById("public-books-panel")
  };
  if (!db || !tabs.length) return;
  const $ = id => document.getElementById(id);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  let publicBooks = [];

  function activate(name) {
    tabs.forEach(tab => {
      const active = tab.dataset.vocabTab === name;
      tab.setAttribute("aria-selected", String(active));
      tab.classList.toggle("is-active", active);
    });
    Object.entries(panels).forEach(([key, panel]) => { if (panel) panel.hidden = key !== name; });
    if (name === "books") loadPersonalBooks();
    if (name === "public") loadPublicBooks();
    const url = new URL(window.location.href);
    url.searchParams.set("tab", name);
    history.replaceState(null, "", url);
  }

  async function getUser() {
    const { data, error } = await db.auth.getSession();
    if (error) throw error;
    return data?.session?.user || null;
  }

  async function fetchBookRows(table, columns, collectionId, userId = null) {
    const pageSize = 1000;
    const rows = [];
    for (let offset = 0; ; offset += pageSize) {
      let query = db.from(table).select(columns).eq("collection_id", collectionId).order("id", { ascending: true });
      if (userId) query = query.eq("user_id", userId);
      const { data, error } = await query.range(offset, offset + pageSize - 1);
      if (error) throw error;
      const page = data || [];
      rows.push(...page);
      if (page.length < pageSize) return rows;
    }
  }

  function renderPersonalBookDetails(bookId) {
    const bookData = personalBookDetails.get(bookId);
    const host = document.querySelector('[data-book-vocabulary="' + CSS.escape(bookId) + '"]');
    if (!bookData || !host) return;
    const query = (host.parentElement.querySelector("[data-book-search]")?.value || "").trim().toLocaleLowerCase();
    const status = host.parentElement.querySelector("[data-book-status]")?.value || "all";
    const filtered = bookData.words.filter(word => {
      const learned = bookData.learnedIds.has(word.id);
      const matchesStatus = status === "all" || (status === "learned" ? learned : !learned);
      const searchable = [word.word, word.meaning_zh, word.meaning_en, word.meaning_fr, word.part_of_speech]
        .filter(Boolean).join(" ").toLocaleLowerCase();
      return matchesStatus && (!query || searchable.includes(query));
    });
    host.innerHTML = filtered.length ? filtered.map((word, index) => {
      const learned = bookData.learnedIds.has(word.id);
      const meaning = [word.meaning_zh, word.meaning_en].filter(Boolean).join(" / ") || word.meaning_fr || "暂无释义";
      return '<div class="personal-book-word-row"><span class="personal-book-word-index">' + (index + 1) +
        '</span><div class="personal-book-word-main"><strong data-no-translate>' + esc(word.word) +
        '</strong><span>' + esc(meaning) + '</span></div><span class="personal-book-word-status ' +
        (learned ? 'is-learned' : 'is-unlearned') + '">' + (learned ? '已学' : '待学') + '</span></div>';
    }).join("") : '<p class="personal-book-empty">没有符合条件的词汇。</p>';
    const count = host.parentElement.querySelector("[data-book-filter-count]");
    if (count) count.textContent = filtered.length + " 个词汇";
  }

  const personalBookDetails = new Map();

  async function loadPersonalBookDetails(bookId) {
    const host = document.querySelector('[data-book-vocabulary="' + CSS.escape(bookId) + '"]');
    if (!host || host.dataset.loading === "true") return;
    if (personalBookDetails.has(bookId)) {
      renderPersonalBookDetails(bookId);
      return;
    }
    host.dataset.loading = "true";
    host.textContent = "正在加载词汇明细…";
    try {
      const user = await getUser();
      if (!user) throw new Error("Authentication required");
      const [words, reviews] = await Promise.all([
        fetchBookRows("exam_collection_words",
          "id,word,meaning_zh,meaning_en,meaning_fr,part_of_speech,sort_order",
          bookId),
        fetchBookRows("exam_collection_review_state",
          "collection_word_id,last_reviewed_at,last_rating",
          bookId, user.id)
      ]);
      const learnedIds = new Set(reviews
        .filter(review => review.last_reviewed_at)
        .map(review => review.collection_word_id));
      personalBookDetails.set(bookId, { words, learnedIds });
      delete host.dataset.loading;
      renderPersonalBookDetails(bookId);
    } catch (error) {
      console.error("Load personal vocabulary details failed:", error);
      host.textContent = "词汇明细加载失败，请重新展开重试。";
      delete host.dataset.loading;
    }
  }

  async function loadPersonalBooks() {
    const host = $("personal-books-list");
    if (!host || host.dataset.loaded === "true" || host.dataset.loading === "true") return;
    host.dataset.loading = "true";
    host.textContent = "正在加载你的词书学习进度…";
    try {
      const user = await getUser();
      if (!user) { host.textContent = "请先登录，查看个人词书。"; delete host.dataset.loading; return; }
      const { data, error } = await db.from("user_exam_collections")
        .select("collection_id,status,current_group,group_size,last_studied_at,exam_collections(id,title,level,word_count,description,version_number)")
        .eq("user_id", user.id).order("added_at", { ascending: false });
      if (error) throw error;
      const books = (data || []).filter(row => row.exam_collections);
      $("personal-books-count").textContent = books.length + " 本";
      if (!books.length) {
        host.textContent = "你还没有加入词书。可以前往“公共词书”选择一本开始学习。";
        host.dataset.loaded = "true";
        delete host.dataset.loading;
        return;
      }

      // Use the maintained book word_count and a count-only review query.
      // Full vocabulary rows are fetched only when a learner opens book details.
      const progress = await Promise.all(books.map(async row => {
        const book = row.exam_collections;
        const total = Math.max(0, Number(book.word_count || 0));
        const { count, error: countError } = await db.from("exam_collection_review_state")
          .select("collection_word_id", { count: "exact", head: true })
          .eq("collection_id", book.id)
          .eq("user_id", user.id)
          .not("last_reviewed_at", "is", null);
        if (countError) throw countError;
        const learned = Math.min(total, Math.max(0, Number(count || 0)));
        const percent = total ? Math.round(learned / total * 100) : 0;
        const group = Number(row.current_group || 0);
        return { row, book, learned, total, percent, group, remaining: Math.max(0, total - learned) };
      }));

      host.innerHTML = progress.map(item => {
        const { row, book, learned, total, percent, group, remaining } = item;
        return '<article class="personal-book-progress" data-personal-book="' + esc(book.id) + '">' +
          '<div class="personal-book-progress-heading"><div><h3 data-no-translate>' + esc(book.title) +
          '</h3><p><span data-no-translate>' + esc(book.level || "") + '</span> · ' + total +
          ' 词 · ' + (group ? '当前 Group ' + group : '尚未开始训练') +
          (row.group_size ? ' · 每组 ' + Number(row.group_size) + ' 词' : '') + '</p></div>' +
          '<button type="button" data-train-book="' + esc(book.id) + '" data-title="' + esc(book.title) +
          '" data-level="' + esc(book.level) + '">继续训练</button></div>' +
          '<div class="personal-book-progress-stats"><span><strong>' + learned +
          '</strong> 已学</span><span><strong>' + remaining + '</strong> 待学</span>' +
          '<span><strong>' + percent + '%</strong> 完成度</span></div>' +
          '<div class="personal-book-progress-track" role="progressbar" aria-label="' + esc(book.title) +
          ' 学习进度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent +
          '"><span style="width:' + percent + '%"></span></div>' +
          '<div class="personal-book-detail-toolbar"><button type="button" class="personal-book-toggle" data-toggle-book="' +
          esc(book.id) + '" aria-expanded="false">查看词汇明细</button></div>' +
          '<section class="personal-book-details" data-book-details="' + esc(book.id) + '" hidden>' +
          '<div class="personal-book-detail-filters"><input type="search" data-book-search="' + esc(book.id) +
          '" placeholder="搜索法语单词或中文释义" aria-label="搜索 ' + esc(book.title) + ' 词汇">' +
          '<select data-book-status="' + esc(book.id) + '" aria-label="筛选词汇状态">' +
          '<option value="all">全部词汇</option><option value="learned">已学词汇</option>' +
          '<option value="unlearned">待学词汇</option></select><span data-book-filter-count>' +
          total + ' 个词汇</span></div><div class="personal-book-word-list" data-book-vocabulary="' +
          esc(book.id) + '"></div></section></article>';
      }).join("");
      host.dataset.loaded = "true";
      delete host.dataset.loading;
    } catch (error) {
      console.error("Load personal vocabulary books failed:", error);
      host.textContent = "个人词书学习进度加载失败。请检查词书复习记录表是否已部署，以及当前账号是否有读取权限。";
      delete host.dataset.loading;
    }
  }
  async function loadPublicBooks() {
    const host = $("public-books-list");
    if (!host || host.dataset.loaded === "true") { renderPublicBooks(); return; }
    host.textContent = "正在加载公共词书…";
    try {
      const { data, error } = await db.from("exam_collections")
        .select("id,title,subtitle,description,level,book_type,publisher,word_count,sort_order")
        .eq("is_published", true).order("sort_order").order("title");
      if (error) throw error;
      publicBooks = data || [];
      host.dataset.loaded = "true";
      renderPublicBooks();
    } catch (error) {
      console.error("Load public vocabulary books failed:", error);
      host.textContent = "公共词书暂时无法加载，请稍后重试。";
    }
  }

  function renderPublicBooks() {
    const host = $("public-books-list");
    if (!host || host.dataset.loaded !== "true") return;
    const level = $("public-book-level")?.value || "all";
    const query = ($("public-book-search")?.value || "").trim().toLocaleLowerCase();
    const filtered = publicBooks.filter(book => (level === "all" || book.level === level) &&
      (!query || [book.title, book.subtitle, book.description, book.level, book.publisher].join(" ").toLocaleLowerCase().includes(query)));
    $("public-books-count").textContent = filtered.length + " 本";
    host.innerHTML = filtered.length ? filtered.map(book =>
      '<article class="vocabulary-book-row"><div><h3 data-no-translate>' + esc(book.title) + '</h3><p><span data-no-translate>' + esc(book.level) + '</span> · ' + Number(book.word_count || 0) + ' 词</p><p data-no-translate>' + esc(book.description || "") + '</p></div><button type="button" data-add-book="' + esc(book.id) + '">加入并开始</button></article>'
    ).join("") : '<p>没有符合条件的词书。</p>';
  }

  async function startBook(bookId, title, level, addFirst) {
    const user = await getUser();
    if (!user) { window.location.href = "auth.html?redirect=library.html?tab=public"; return; }
    if (addFirst) {
      const { error } = await db.from("user_exam_collections").upsert(
        { user_id: user.id, collection_id: bookId, status: "active" },
        { onConflict: "user_id,collection_id", ignoreDuplicates: true }
      );
      if (error) { alert("无法加入个人词书。请确认数据库迁移已部署。"); console.error(error); return; }
    }
    sessionStorage.setItem("lexique_study_session", JSON.stringify({
      mode: "flashcards", focus: "all", category: "all", count: "20",
      collectionId: bookId, collectionTitle: title, collectionLevel: level
    }));
    window.location.href = "study.html";
  }

  tabs.forEach(tab => tab.addEventListener("click", () => activate(tab.dataset.vocabTab)));
  $("public-book-level")?.addEventListener("change", renderPublicBooks);
  $("public-book-search")?.addEventListener("input", renderPublicBooks);
  document.addEventListener("input", event => {
    const search = event.target.closest("[data-book-search]");
    if (search) renderPersonalBookDetails(search.dataset.bookSearch);
  });
  document.addEventListener("change", event => {
    const select = event.target.closest("[data-book-status]");
    if (select) renderPersonalBookDetails(select.dataset.bookStatus);
  });
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add-book]");
    if (add) {
      const book = publicBooks.find(item => item.id === add.dataset.addBook);
      if (book) startBook(book.id, book.title, book.level, true);
    }
    const train = event.target.closest("[data-train-book]");
    if (train) startBook(train.dataset.trainBook, train.dataset.title, train.dataset.level, false);
    const toggle = event.target.closest("[data-toggle-book]");
    if (toggle) {
      const bookId = toggle.dataset.toggleBook;
      const section = document.querySelector('[data-book-details="' + CSS.escape(bookId) + '"]');
      if (section) {
        const opening = section.hidden;
        section.hidden = !opening;
        toggle.setAttribute("aria-expanded", String(opening));
        toggle.textContent = opening ? "收起词汇明细" : "查看词汇明细";
        if (opening) loadPersonalBookDetails(bookId);
      }
    }
  });
  const initial = new URLSearchParams(location.search).get("tab");
  activate(["words", "books", "public"].includes(initial) ? initial : "words");
})();