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

  async function loadPersonalBooks() {
    const host = $("personal-books-list");
    if (!host || host.dataset.loaded === "true") return;
    host.textContent = "正在加载你的词书…";
    try {
      const user = await getUser();
      if (!user) { host.textContent = "请先登录，查看个人词书。"; return; }
      const { data, error } = await db.from("user_exam_collections")
        .select("collection_id,status,current_group,group_size,last_studied_at,exam_collections(id,title,level,word_count,description,version_number)")
        .eq("user_id", user.id).order("added_at", { ascending: false });
      if (error) throw error;
      const books = (data || []).filter(row => row.exam_collections);
      $("personal-books-count").textContent = books.length + " 本";
      host.dataset.loaded = "true";
      if (!books.length) { host.textContent = "你还没有加入词书。可以前往“公共词书”选择一本开始学习。"; return; }
      host.innerHTML = books.map(row => {
        const book = row.exam_collections;
        const group = Number(row.current_group || 0);
        return '<article class="vocabulary-book-row"><div><h3 data-no-translate>' + esc(book.title) + '</h3><p><span data-no-translate>' + esc(book.level) + '</span> · ' + Number(book.word_count || 0) + ' 词 · ' + (group ? '当前 Group ' + group : '尚未开始训练') + (row.group_size ? ' · 每组 ' + Number(row.group_size) + ' 词' : '') + '</p></div><button type="button" data-train-book="' + esc(book.id) + '" data-title="' + esc(book.title) + '" data-level="' + esc(book.level) + '">继续训练</button></article>';
      }).join("");
    } catch (error) {
      console.error("Load personal vocabulary books failed:", error);
      host.textContent = "个人词书加载失败。请确认个人词书数据库迁移已部署。";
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
      mode: "flashcards", focus: "all", category: "all", count: "all",
      collectionId: bookId, collectionTitle: title, collectionLevel: level
    }));
    window.location.href = "study-session.html";
  }

  tabs.forEach(tab => tab.addEventListener("click", () => activate(tab.dataset.vocabTab)));
  $("public-book-level")?.addEventListener("change", renderPublicBooks);
  $("public-book-search")?.addEventListener("input", renderPublicBooks);
  document.addEventListener("click", event => {
    const add = event.target.closest("[data-add-book]");
    if (add) {
      const book = publicBooks.find(item => item.id === add.dataset.addBook);
      if (book) startBook(book.id, book.title, book.level, true);
    }
    const train = event.target.closest("[data-train-book]");
    if (train) startBook(train.dataset.trainBook, train.dataset.title, train.dataset.level, false);
  });
  const initial = new URLSearchParams(location.search).get("tab");
  activate(["words", "books", "public"].includes(initial) ? initial : "words");
})();