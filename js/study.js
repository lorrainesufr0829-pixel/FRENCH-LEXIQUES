// =====================================
// LEXIQUE — Multi-mode study + spaced repetition
// =====================================
(() => {
    const $ = id => document.getElementById(id);
    const setup = $("study-setup");
    const isSessionPage = document.body.dataset.studyPage === "session";
    if (!setup && !isSessionPage) return;

    const categorySelect = $("study-category");
    const topicSelect = $("study-topic");
    const topicField = $("study-topic-field");
    const countSelect = $("study-count");
    const modeSelect = $("study-mode");
    const focusSelect = $("study-focus");
    const focusEmptyState = $("study-focus-empty-state");
    const startButton = $("start-study-btn");
    const loadMessage = $("study-load-message");
    let sessionConfig = null;
    try { sessionConfig = JSON.parse(sessionStorage.getItem("lexique_study_session") || "null"); }
    catch (_) { sessionConfig = null; }
    // Restore the saved mode before the setup UI is initialized. Do not reapply it
    // after async vocabulary loading, because that can overwrite a learner selection.
    if (!isSessionPage && modeSelect && sessionConfig?.mode) modeSelect.value = sessionConfig.mode;
    const getMode = () => isSessionPage ? (sessionConfig?.mode || "flashcards") : modeSelect.value;

    function renderCollectionTitle() {
        if (!categorySelect || !sessionConfig?.collectionId) return;
        const option = document.createElement("option");
        option.value = "all";
        option.dataset.noTranslate = "true";
        option.textContent = String(sessionConfig.collectionTitle || "正在加载词书名称…");
        categorySelect.replaceChildren(option);
        categorySelect.value = "all";
        categorySelect.disabled = true;
    }

    async function resolveCollectionTitle() {
        if (!sessionConfig?.collectionId || String(sessionConfig.collectionTitle || "").trim()) return;
        try {
            const { data, error } = await supabaseClient
                .from("exam_collections")
                .select("title")
                .eq("id", sessionConfig.collectionId)
                .maybeSingle();
            if (!error && data?.title) {
                sessionConfig.collectionTitle = data.title;
                sessionStorage.setItem("lexique_study_session", JSON.stringify(sessionConfig));
                renderCollectionTitle();
            }
        } catch (error) {
            console.warn("Collection title lookup failed:", error);
        }
    }

    async function loadExamCollectionTopics() {
        if (!sessionConfig?.collectionId) return [];
        const { data, error } = await supabaseClient
            .from("exam_collection_words")
            .select("topic")
            .eq("collection_id", sessionConfig.collectionId)
            .not("topic", "is", null)
            .order("topic", { ascending: true });
        if (error) throw error;
        return [...new Set((data || [])
            .map(item => String(item.topic || "").trim())
            .filter(Boolean))].sort((a, b) => a.localeCompare(b));
    }

    function populateExamCollectionTopics(topics) {
        if (!topicSelect || !topicField) return;
        topicField.hidden = !sessionConfig?.collectionId;
        topicSelect.replaceChildren();
        const allOption = document.createElement("option");
        allOption.value = "all";
        allOption.textContent = "全部分类";
        topicSelect.appendChild(allOption);
        (topics || []).forEach(topic => {
            const option = document.createElement("option");
            option.value = topic;
            option.textContent = topic;
            topicSelect.appendChild(option);
        });
        const selected = sessionConfig?.topic || "all";
        topicSelect.value = [...topicSelect.options].some(option => option.value === selected)
            ? selected
            : "all";
    }
    const session = $("study-session");
    const complete = $("study-complete");
    const ratingPanel = $("study-rating");
    const ratings = ["again", "hard", "good", "easy"];
    const ratingLabels = { again: "Again", hard: "Hard", good: "Good", easy: "Easy" };

    let vocabulary = [];
    let reviewStates = {};
    let queue = [];
    let currentWord = null;
    let completedCount = 0;
    let sessionTotal = 0;
    let sessionRatings = { again: 0, hard: 0, good: 0, easy: 0 };
    let answerCount = 0;
    let correctCount = 0;
    let startedAt = 0;
    // Keep answer/rating transitions independent from network persistence.
    // A slow review write must never lock the next listening question.
    let ratingLocked = false;
    let reviewSaveQueue = Promise.resolve();
    let reviewSaveFailed = false;
    let sessionFinishing = false;
    let answerLocked = false;
    let scheduleReady = false;
    let preparedCollectionSession = null;
    let setupCollectionWords = [];
    let setupCollectionGroup = 0;
    let setupCollectionGroupSize = 20;
    let setupReviewReady = false;
    let setupReviewError = null;

    const shuffle = items => {
        const copy = [...items];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
    };
    const wordCategories = word => [
        ...(Array.isArray(word.category_names) ? word.category_names : []),
        ...(Array.isArray(word.categories) ? word.categories.map(item => item.name) : []),
        word.category
    ].filter(Boolean).map(String);
    const cleanPronunciationWord = value => String(value ?? "")
        .replace(/[\u00A0\u202F]/g, " ")
        .replace(/[\u200B-\u200D\uFEFF]/g, "")
        .normalize("NFC").trim();
    const normalize = value => String(value || "").trim().toLocaleLowerCase()
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
        .replace(/[’']/g, "'").replace(/[^\p{L}\p{N}' -]/gu, "").replace(/\s+/g, " ");

    function getSchedule(word) {
        return reviewStates[word.id] || null;
    }
    function isDue(word) {
        const state = getSchedule(word);
        if (state) {
            const dueAt = new Date(state.due_at).getTime();
            return Number.isFinite(dueAt) && dueAt <= Date.now();
        }
        // Legacy reviewed words become due on the following local day.
        // Never-studied words must remain new, not enter the review queue.
        if (!word?.last_reviewed_date) return false;
        const now = new Date();
        const today = now.getFullYear() + "-" +
            String(now.getMonth() + 1).padStart(2, "0") + "-" +
            String(now.getDate()).padStart(2, "0");
        return String(word.last_reviewed_date).slice(0, 10) < today;
    }
    function isNew(word) {
        return !getSchedule(word) && !word.last_reviewed_date;
    }
    function isWeak(word) {
        const state = getSchedule(word);
        return state ? Number(state.lapses || 0) > 0 || state.last_rating === "again" || Number(state.ease_factor || 2.5) < 2.1 : false;
    }

    // Supabase projects commonly cap a single response at 1,000 rows.
    // Fetch collection vocabulary in pages so book training always uses the full book.
    async function fetchAllCollectionWords(collectionId) {
        const pageSize = 1000;
        const allWords = [];
        for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await supabaseClient
                .from("exam_collection_words")
                .select("id,word,meaning_zh,meaning_en,meaning_fr,part_of_speech,example_fr,example_translation,topic,sort_order")
                .eq("collection_id", collectionId)
                .order("sort_order", { ascending: true })
                .order("word", { ascending: true })
                .range(offset, offset + pageSize - 1);
            if (error) throw error;
            const page = data || [];
            allWords.push(...page.map(item => ({
                ...item,
                meaning: [item.meaning_zh, item.meaning_en].filter(Boolean).join(" / ") || item.meaning_fr || item.word,
                level: sessionConfig.collectionLevel || "",
                category: item.topic || sessionConfig.collectionTitle || "Exam Collection",
                category_names: [item.topic || sessionConfig.collectionTitle || "Exam Collection"]
            })));
            if (page.length < pageSize) return allWords;
        }
    }

    function mapCollectionWord(item) {
        return {
            ...item,
            meaning: item.meaning || [item.meaning_zh, item.meaning_en].filter(Boolean).join(" / ") || item.meaning_fr || item.word,
            level: sessionConfig.collectionLevel || "",
            category: item.topic || sessionConfig.collectionTitle || "Exam Collection",
            category_names: [item.topic || sessionConfig.collectionTitle || "Exam Collection"]
        };
    }

    async function loadExamCollectionTrainingData() {
        const requestedGroupSize = [10,  20].includes(Number(sessionConfig.count))
            ? Number(sessionConfig.count)
            : null;
        const { data, error } = await supabaseClient.rpc("get_exam_collection_scoped_training_queue", {
            p_collection_id: sessionConfig.collectionId,
            p_requested_group_size: requestedGroupSize,
            p_include_choice_pool: ["choice", "listening"].includes(getMode()),
            p_focus: ["due", "new", "weak"].includes(sessionConfig.focus) ? sessionConfig.focus : "all",
            p_topic: sessionConfig.topic && sessionConfig.topic !== "all" ? sessionConfig.topic : null
        });

        if (!error) {
            const payload = Array.isArray(data) ? data[0] : data;
            const items = Array.isArray(payload?.items) ? payload.items : [];
            const selectedWords = items.map(item => mapCollectionWord(item.word || {}));
            const reviewMap = Object.fromEntries(items
                .filter(item => item.review && item.word?.id)
                .map(item => [item.word.id, item.review]));
            const choiceWords = (Array.isArray(payload?.choicePool) ? payload.choicePool : [])
                .map(mapCollectionWord);
            const vocabularyMap = new Map();
            [...choiceWords, ...selectedWords].forEach(word => {
                if (word?.id) vocabularyMap.set(word.id, word);
            });
            return {
                vocabulary: [...vocabularyMap.values()],
                reviewStates: reviewMap,
                prepared: {
                    queue: selectedWords.map(word => ({ word, retries: 0 })),
                    groupNumber: Number(payload?.groupNumber || 0),
                    due: Number(payload?.dueCount || 0),
                    fresh: Number(payload?.freshCount || 0)
                }
            };
        }

        // Keep compatibility during rollout: if the database migration has not
        // been applied yet, retain the previous complete-book loading path.
        const missingRpc = error.code === "PGRST202" || error.code === "42883"
            || /get_exam_collection_(?:scoped_)?training_queue.*(not found|schema cache)|function .* does not exist/i.test(error.message || "");
        if (!missingRpc) throw error;
        console.warn("Fast exam collection queue RPC is not available yet; using the compatibility loader.", error);
        const [words, reviews] = await Promise.all([
            fetchAllCollectionWords(sessionConfig.collectionId),
            getExamCollectionReviewStates(sessionConfig.collectionId)
        ]);
        return { vocabulary: words, reviewStates: reviews, prepared: null };
    }

    async function loadPersonalSetupReviewStates() {
        const { data: authData, error: authError } = await supabaseClient.auth.getSession();
        const userId = authData?.session?.user?.id;
        if (authError || !userId) throw authError || new Error("Your session has expired.");

        const pageSize = 1000;
        const rows = [];
        for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await supabaseClient
                .from("vocabulary_review_state")
                .select("vocabulary_id,due_at,interval_days,ease_factor,repetitions,lapses,last_rating,last_reviewed_at")
                .eq("user_id", userId)
                .order("vocabulary_id", { ascending: true })
                .range(offset, offset + pageSize - 1);
            if (error) {
                if (error.code === "42P01" || error.code === "PGRST205") throw new Error("STUDY_REVIEW_TABLE_MISSING");
                throw error;
            }
            const page = data || [];
            rows.push(...page);
            if (page.length < pageSize) break;
        }
        return Object.fromEntries(rows.map(row => [row.vocabulary_id, row]));
    }
    async function loadCollectionSetupReviewData() {
        const { data: authData, error: authError } = await supabaseClient.auth.getSession();
        const userId = authData?.session?.user?.id;
        if (authError || !userId) throw authError || new Error("Your session has expired.");

        const pageSize = 1000;
        const words = [];
        for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await supabaseClient
                .from("exam_collection_words")
                .select("id,word,topic,sort_order")
                .eq("collection_id", sessionConfig.collectionId)
                .order("sort_order", { ascending: true })
                .order("word", { ascending: true })
                .range(offset, offset + pageSize - 1);
            if (error) throw error;
            const page = data || [];
            words.push(...page);
            if (page.length < pageSize) break;
        }

        const progressPromise = supabaseClient
            .from("user_exam_collections")
            .select("group_size")
            .eq("user_id", userId)
            .eq("collection_id", sessionConfig.collectionId)
            .maybeSingle();
        const reviewRows = [];
        for (let offset = 0; ; offset += pageSize) {
            const { data, error } = await supabaseClient
                .from("exam_collection_review_state")
                .select("collection_word_id,due_at,interval_days,ease_factor,repetitions,lapses,last_rating,last_reviewed_at")
                .eq("user_id", userId)
                .eq("collection_id", sessionConfig.collectionId)
                .order("collection_word_id", { ascending: true })
                .range(offset, offset + pageSize - 1);
            if (error) {
                if (error.code === "42P01" || error.code === "PGRST205") throw new Error("BOOK_REVIEW_TABLE_MISSING");
                throw error;
            }
            const page = data || [];
            reviewRows.push(...page);
            if (page.length < pageSize) break;
        }
        const progressResult = await progressPromise;
        if (progressResult.error) throw progressResult.error;
        if (!progressResult.data) throw new Error("This book is not in your personal library.");

        const states = Object.fromEntries(reviewRows.map(row => [row.collection_word_id, row]));
        const groupSize = Math.max(1, Math.min(20, Number(progressResult.data.group_size || 20)));
        const firstUnlearnedIndex = words.findIndex(word => !states[word.id]);
        const groupNumber = firstUnlearnedIndex < 0
            ? 0
            : Math.floor(firstUnlearnedIndex / groupSize) + 1;
        return { words, states, groupNumber, groupSize };
    }

    function updateFocusEmptyState() {
        if (!focusEmptyState || !focusSelect || isSessionPage) return;
        focusEmptyState.hidden = false;
        focusEmptyState.classList.remove("is-error");

        if (!setupReviewReady) {
            if (setupReviewError) {
                focusEmptyState.textContent = "暂时无法读取当前范围的复习状态，请刷新页面后重试。";
                focusEmptyState.classList.add("is-error");
            } else {
                focusEmptyState.hidden = true;
            }
            return;
        }

        const focus = focusSelect.value;
        if (!["due", "new", "weak"].includes(focus)) {
            focusEmptyState.hidden = true;
            return;
        }

        let count = 0;
        if (sessionConfig?.collectionId) {
            const selectedTopic = topicSelect?.value || "all";
            const scoped = setupCollectionWords.filter(word => selectedTopic === "all"
                || String(word.topic || "").toLowerCase() === selectedTopic.toLowerCase());
            if (focus === "due") count = scoped.filter(isDue).length;
            if (focus === "weak") count = scoped.filter(isWeak).length;
            if (focus === "new" && setupCollectionGroup > 0) {
                const start = (setupCollectionGroup - 1) * setupCollectionGroupSize;
                const end = setupCollectionGroup * setupCollectionGroupSize;
                const groupWords = setupCollectionWords.slice(start, end);
                count = groupWords.filter(word => isNew(word) && (selectedTopic === "all"
                    || String(word.topic || "").toLowerCase() === selectedTopic.toLowerCase())).length;
            }
        } else {
            const selectedCategory = categorySelect?.value || "all";
            const scoped = vocabulary.filter(word => selectedCategory === "all"
                || wordCategories(word).some(name => name.toLowerCase() === selectedCategory.toLowerCase()));
            if (focus === "due") count = scoped.filter(isDue).length;
            if (focus === "new") count = scoped.filter(isNew).length;
            if (focus === "weak") count = scoped.filter(isWeak).length;
        }

        if (count > 0) {
            focusEmptyState.hidden = true;
            return;
        }
        const messages = {
            due: "暂无到期复习词汇。完成学习后，系统会根据复习计划安排下一次复习。",
            new: "当前范围内没有未学习词汇。你已完成该范围的新词学习。",
            weak: "暂无待强化词汇。当前范围内没有需要额外练习的词汇。"
        };
        focusEmptyState.textContent = messages[focus];
    }

    async function loadStudyVocabulary() {
        renderCollectionTitle();
        if (startButton) startButton.disabled = true;
        if (loadMessage) loadMessage.textContent = isSessionPage
            ? "Loading your vocabulary and review schedule…"
            : "Loading your personal vocabulary…";
        try {
            // The setup screen only needs vocabulary/category data to populate
            // its controls. Load the review schedule once, on the actual session
            // page, instead of fetching the same schedule before and after navigation.
            const collectionMode = Boolean(sessionConfig?.collectionId);
            const titlePromise = resolveCollectionTitle();
            const topicsPromise = collectionMode && !isSessionPage
                ? loadExamCollectionTopics().catch(error => {
                    console.warn("Exam collection categories could not be loaded:", error);
                    return [];
                })
                : Promise.resolve([]);
            const collectionDataPromise = collectionMode && isSessionPage
                ? loadExamCollectionTrainingData()
                : null;
            const setupReviewPromise = !isSessionPage
                ? (collectionMode
                    ? loadCollectionSetupReviewData().then(data => ({ data })).catch(error => ({ error }))
                    : loadPersonalSetupReviewStates().then(data => ({ data })).catch(error => ({ error })))
                : Promise.resolve(null);
            const vocabularyPromise = collectionMode
                ? (isSessionPage ? collectionDataPromise.then(result => result.vocabulary) : Promise.resolve([]))
                : getVocabulary();
            const reviewPromise = isSessionPage
                ? (collectionMode
                    ? collectionDataPromise.then(result => ({
                        data: result.reviewStates,
                        prepared: result.prepared
                    })).catch(error => ({ error }))
                    : getStudyReviewStates().then(data => ({ data })).catch(error => ({ error })))
                : Promise.resolve(null);

            const [loadedVocabulary, reviewResult, , collectionTopics, setupReviewResult] = await Promise.all([
                vocabularyPromise,
                reviewPromise,
                titlePromise,
                topicsPromise,
                setupReviewPromise
            ]);

            vocabulary = (loadedVocabulary || []).filter(word =>
                String(word.word || "").trim() && String(word.meaning || "").trim()
            );

            if (!isSessionPage) {
                // Read-only schedule data powers accurate empty-state hints on the setup screen.
                // Actual scheduling and review writes remain on study-session.html.
                scheduleReady = false;
                if (setupReviewResult?.error) {
                    setupReviewError = setupReviewResult.error;
                    setupReviewReady = false;
                    reviewStates = {};
                } else if (collectionMode) {
                    setupCollectionWords = setupReviewResult?.data?.words || [];
                    setupCollectionGroup = setupReviewResult?.data?.groupNumber || 0;
                    setupCollectionGroupSize = setupReviewResult?.data?.groupSize || 20;
                    reviewStates = setupReviewResult?.data?.states || {};
                    setupReviewReady = true;
                    setupReviewError = null;
                } else {
                    reviewStates = setupReviewResult?.data || {};
                    setupReviewReady = true;
                    setupReviewError = null;
                }
            } else if (reviewResult?.error) {
                const error = reviewResult.error;
                scheduleReady = false;
                reviewStates = {};
                console.warn("Spaced repetition schedule unavailable:", error);
                if (loadMessage) loadMessage.textContent = error.message === "STUDY_REVIEW_TABLE_MISSING"
                    ? "Vocabulary loaded. Run the Supabase migration to activate long-term review scheduling."
                    : error.message === "BOOK_REVIEW_TABLE_MISSING"
                        ? "词书复习计划暂时无法读取，请检查网络连接后刷新页面。"
                        : "Vocabulary loaded, but review schedules could not be retrieved.";
            } else if (isSessionPage) {
                reviewStates = reviewResult?.data || {};
                preparedCollectionSession = collectionMode ? (reviewResult?.prepared || null) : null;
                scheduleReady = true;
            }

            if (categorySelect) {
                populateCategories();
                if (sessionConfig?.collectionId) {
                    renderCollectionTitle();
                    populateExamCollectionTopics(collectionTopics);
                } else {
                    categorySelect.disabled = false;
                    if (sessionConfig?.category) categorySelect.value = sessionConfig.category;
                    if (topicField) topicField.hidden = true;
                }
                if (sessionConfig?.focus) focusSelect.value = sessionConfig.focus;
                if (sessionConfig?.count) countSelect.value = sessionConfig.count;
            }
            updateFocusEmptyState();
            if (loadMessage && isSessionPage && scheduleReady) {
                const selectedCategory = sessionConfig?.category || "all";
                const selectedTopic = sessionConfig?.topic || "all";
                const scopedVocabulary = collectionMode
                    ? vocabulary.filter(word => selectedTopic === "all"
                        || String(word.topic || "").toLowerCase() === selectedTopic.toLowerCase())
                    : vocabulary.filter(word => selectedCategory === "all"
                        || wordCategories(word).some(name => name.toLowerCase() === selectedCategory.toLowerCase()));
                const reviewLabel = sessionConfig?.focus === "weak" ? "weak words" : "due for review";
                const due = collectionMode && preparedCollectionSession
                    ? preparedCollectionSession.due
                    : (sessionConfig?.focus === "weak"
                        ? scopedVocabulary.filter(isWeak).length
                        : scopedVocabulary.filter(isDue).length);
                const fresh = collectionMode && preparedCollectionSession
                    ? preparedCollectionSession.fresh
                    : scopedVocabulary.filter(isNew).length;
                loadMessage.textContent = collectionMode
                    ? (preparedCollectionSession && !preparedCollectionSession.queue.length
                        ? "当前词书/分类范围内没有符合所选学习范围的词汇。"
                        : due + " " + reviewLabel + " · " + fresh + " new in the current Group")
                    : scopedVocabulary.length + " words in selected scope · " + due + " " + reviewLabel;
            } else if (loadMessage && !loadMessage.textContent.startsWith("Vocabulary loaded")) {
                loadMessage.textContent = collectionMode && !isSessionPage
                    ? "词书已就绪，可以开始训练。"
                    : vocabulary.length + " words available";
            }
        } catch (error) {
            console.error("Study vocabulary loading failed:", error);
            if (loadMessage) loadMessage.textContent = "Unable to load vocabulary. Please refresh and try again.";
        } finally {
            if (startButton) {
                const collectionSetupReady = Boolean(sessionConfig?.collectionId) && !isSessionPage;
                startButton.disabled = !collectionSetupReady && vocabulary.length === 0;
            }
        }
    }

    function populateCategories() {
        if (!categorySelect) return;
        const categories = [...new Set(vocabulary.flatMap(wordCategories))].sort((a, b) => a.localeCompare(b));
        const selected = categorySelect.value;
        categorySelect.innerHTML = '<option value="all">All Vocabulary</option>';
        categories.forEach(category => {
            const option = document.createElement("option");
            option.value = category;
            option.textContent = category;
            categorySelect.appendChild(option);
        });
        if (categories.includes(selected)) categorySelect.value = selected;
    }

    async function startSession() {
        if (!isSessionPage) {
            sessionConfig = {
                ...(sessionConfig || {}),
                mode: modeSelect.value,
                focus: focusSelect.value,
                category: categorySelect.value,
                topic: topicSelect?.value || "all",
                count: countSelect.value
            };
            sessionStorage.setItem("lexique_study_session", JSON.stringify(sessionConfig));
            window.location.href = "study-session.html";
            return;
        }
        if (!sessionConfig) {
            window.location.replace("study.html");
            return;
        }
        const collectionMode = Boolean(sessionConfig.collectionId);
        if (collectionMode && !scheduleReady) {
            if (loadMessage) {
                loadMessage.hidden = false;
                loadMessage.textContent = "词书复习计划暂时无法读取，请检查网络连接后刷新页面。";
            }
            return;
        }
        const category = sessionConfig.category || "all";
        const focus = sessionConfig.focus || "all";
        let filtered = collectionMode
            ? vocabulary.filter(word => !sessionConfig.topic || sessionConfig.topic === "all"
                || String(word.topic || "").toLowerCase() === String(sessionConfig.topic).toLowerCase())
            : vocabulary.filter(word => category === "all" || wordCategories(word).some(name => name.toLowerCase() === category.toLowerCase()));
        if (!collectionMode && focus === "due") filtered = filtered.filter(isDue);
        if (!collectionMode && focus === "new") filtered = filtered.filter(isNew);
        if (!collectionMode && focus === "weak") filtered = filtered.filter(isWeak);
        if (getMode() === "choice") {
            filtered = filtered.filter(word => String(word.meaning || "").trim());
            const distinctMeanings = new Set(vocabulary.map(word => normalize(word.meaning)).filter(Boolean));
            if (distinctMeanings.size < 2) {
                if (session) session.hidden = true;
                if (loadMessage) {
                    loadMessage.hidden = false;
                    loadMessage.textContent = "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.";
                }
                return;
            }
        }
        if (getMode() === "listening") {
            const distinctWords = new Set(vocabulary.map(word => normalizeRecallAnswer(word.word)).filter(Boolean));
            if (distinctWords.size < 2) {
                if (session) session.hidden = true;
                if (loadMessage) {
                    loadMessage.hidden = false;
                    loadMessage.textContent = "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.";
                }
                return;
            }
        }
        if (!filtered.length) {
            if (loadMessage) loadMessage.textContent = "No words match this selection. Return to Study and try another category or study focus.";
            else window.location.replace("study.html");
            return;
        }

        if (collectionMode && preparedCollectionSession) {
            queue = preparedCollectionSession.queue.map(item => ({ word: item.word, retries: 0 }));
            sessionConfig.sessionBreakdown = {
                groupNumber: preparedCollectionSession.groupNumber,
                due: preparedCollectionSession.due,
                fresh: preparedCollectionSession.fresh
            };
            if (!queue.length) {
                if (loadMessage) {
                    loadMessage.hidden = false;
                    loadMessage.textContent = "本词书目前没有到期复习词汇或待学新词。请按计划稍后回来复习。";
                }
                return;
            }
        } else if (collectionMode) {
            // Compatibility path used only until the additive queue RPC migration is applied.
            const dueWords = focus === "new" ? [] : filtered
                .filter(word => focus === "weak" ? isWeak(word) : !isNew(word) && isDue(word))
                .sort((a, b) => new Date(getSchedule(a)?.due_at || 0) - new Date(getSchedule(b)?.due_at || 0));
            // Keep Group numbering anchored to the complete book even when
            // the learner narrows the active queue to one topic.
            const orderedBookWords = [...vocabulary].sort((a, b) =>
                Number(a.sort_order || 0) - Number(b.sort_order || 0) || String(a.word).localeCompare(String(b.word))
            );
            let dailyNewLimit = 20;
            let groupNumber = 0;
            let newWords = [];
            try {
                const { data: authData, error: authError } = await supabaseClient.auth.getSession();
                const userId = authData?.session?.user?.id;
                if (authError || !userId) throw authError || new Error("Your session has expired.");
                const { data: bookProgress, error: progressError } = await supabaseClient
                    .from("user_exam_collections")
                    .select("current_group,group_size")
                    .eq("user_id", userId)
                    .eq("collection_id", sessionConfig.collectionId)
                    .maybeSingle();
                if (progressError || !bookProgress) throw progressError || new Error("This book is not in your personal library.");

                // The count selected on study.html is authoritative for the next
                // personal-book Group. "All" keeps the book's existing Group size.
                const requestedGroupSize = Number(sessionConfig.count);
                dailyNewLimit = [10, 20].includes(requestedGroupSize)
                    ? requestedGroupSize
                    : Math.max(1, Math.min(20, Number(bookProgress.group_size || 20)));

                // Re-derive the Group from the first unlearned word whenever the
                // Group size changes, preserving every existing review record.
                const firstUnlearnedIndex = orderedBookWords.findIndex(isNew);
                groupNumber = firstUnlearnedIndex < 0
                    ? 0
                    : Math.floor(firstUnlearnedIndex / dailyNewLimit) + 1;

                if (Number(bookProgress.group_size || 20) !== dailyNewLimit
                    || Number(bookProgress.current_group || 0) !== groupNumber) {
                    const { error: updateError } = await supabaseClient
                        .from("user_exam_collections")
                        .update({ group_size: dailyNewLimit, current_group: groupNumber })
                        .eq("user_id", userId)
                        .eq("collection_id", sessionConfig.collectionId);
                    if (updateError) throw updateError;
                }

                const groupStart = groupNumber > 0 ? (groupNumber - 1) * dailyNewLimit : 0;
                // Resume the remaining unseen words in the current Group.
                newWords = focus === "due" || focus === "weak"
                    ? []
                    : (groupNumber > 0
                        ? orderedBookWords.slice(groupStart, groupStart + dailyNewLimit)
                            .filter(word => filtered.some(item => item.id === word.id) && isNew(word))
                        : []);
            } catch (error) {
                console.error("Load authoritative vocabulary book Group failed:", error);
                if (loadMessage) {
                    loadMessage.hidden = false;
                    loadMessage.textContent = "无法读取或更新这本词书的个人学习进度。请检查网络连接后刷新页面。";
                }
                return;
            }
            const selected = focus === "due" || focus === "weak"
                ? dueWords
                : focus === "new"
                    ? newWords
                    : [...dueWords, ...newWords];
            if (!selected.length) {
                if (loadMessage) {
                    loadMessage.hidden = false;
                    loadMessage.textContent = "本词书目前没有到期复习词汇或待学新词。请按计划稍后回来复习。";
                }
                return;
            }
            queue = selected.map(word => ({ word, retries: 0 }));
            sessionConfig.sessionBreakdown = { groupNumber, due: dueWords.length, fresh: newWords.length };
        } else {
            const amount = sessionConfig.count === "all" ? filtered.length : Number(sessionConfig.count || 20);
            queue = shuffle(filtered).slice(0, amount).map(word => ({ word, retries: 0 }));
        }
        sessionTotal = queue.length;
        completedCount = 0;
        answerCount = 0;
        correctCount = 0;
        sessionRatings = { again: 0, hard: 0, good: 0, easy: 0 };
        reviewSaveQueue = Promise.resolve();
        reviewSaveFailed = false;
        sessionFinishing = false;
        startedAt = Date.now();

        $("session-category-label").textContent = collectionMode
            ? [sessionConfig.collectionTitle || "EXAM COLLECTION",
                sessionConfig.topic && sessionConfig.topic !== "all" ? sessionConfig.topic : ""]
                .filter(Boolean).join(" · ").toUpperCase()
            : (category === "all" ? "ALL VOCABULARY" : category.toUpperCase());
        const modeNames = { flashcards: "Flashcards", choice: "Multiple choice", recall: "Active recall", listening: "Listening" };
        $("session-mode-title").textContent = (modeNames[getMode()] || "Vocabulary practice") +
            (collectionMode && sessionConfig.sessionBreakdown?.groupNumber
                ? " · Group " + sessionConfig.sessionBreakdown.groupNumber
                : "");
        if (collectionMode && loadMessage) loadMessage.hidden = true;
        if (setup) setup.hidden = true;
        complete.hidden = true;
        session.hidden = false;
        renderCard();
    }

    function renderCard() {
        if (!queue.length) return finishSession();
        currentWord = queue[0].word;
        session.classList.toggle("is-new-word", isNew(currentWord));
        const mode = getMode();
        ["flashcards", "choice", "recall", "listening"].forEach(name => $("mode-" + name).hidden = name !== mode);
        $("study-word-level").textContent = currentWord.level || (currentWord.level_names || []).join(" · ") || "VOCABULARY";
        $("study-word-category").textContent = wordCategories(currentWord).join(" · ") || "GENERAL";
        ratingPanel.hidden = true;
        answerLocked = false;
        ratingPanel.querySelectorAll("button").forEach(button => button.disabled = false);
        if (mode === "flashcards") {
            $("study-word").textContent = currentWord.word;
            $("study-meaning").textContent = currentWord.meaning;
            $("study-card-front").hidden = false;
            $("study-card-back").hidden = true;
            $("reveal-answer-btn").hidden = false;
            $("reveal-answer-btn").setAttribute("aria-expanded", "false");
            $("flashcard-feedback").textContent = "";
            $("flashcard-feedback").className = "study-feedback flashcard-feedback";
        } else if (mode === "choice") {
            $("choice-target-word").setAttribute("data-no-translate", "");
            $("choice-target-word").textContent = currentWord.word;
            $("choice-feedback").textContent = "";
            renderChoices(mode);
        } else if (mode === "recall") {
            $("recall-meaning").setAttribute("data-no-translate", "");
            $("recall-meaning").textContent = currentWord.meaning;
            $("study-answer").value = "";
            $("recall-feedback").textContent = "";
            $("recall-feedback").className = "study-feedback recall-feedback";
            $("recall-correct-answer").setAttribute("data-no-translate", "");
            $("recall-correct-answer").textContent = "";
            $("recall-correct-answer").hidden = true;
            $("study-answer").disabled = false;
            $("check-answer-btn").disabled = false;
        } else if (mode === "listening") {
            stopListeningAudio();
            $("listening-feedback").textContent = "";
            $("listening-feedback").className = "study-feedback listening-feedback";
            $("listening-correct-answer").setAttribute("data-no-translate", "");
            $("listening-correct-answer").textContent = "";
            $("listening-correct-answer").hidden = true;
            $("listening-audio-status").textContent = "Preparing pronunciation…";
            if ($("listening-audio-attribution")) { $("listening-audio-attribution").replaceChildren(); $("listening-audio-attribution").hidden = true; }
            $("study-audio-btn").disabled = true;
            $("study-audio-btn").textContent = "Preparing audio…";
            renderChoices(mode);
            prepareListeningAudio(cleanPronunciationWord(currentWord.word));
            prefetchNextListeningAudio();
        }
        const position = Math.min(completedCount + 1, sessionTotal);
        $("study-progress-label").textContent = position + " / " + sessionTotal;
        $("study-progress-fill").style.width = (completedCount / sessionTotal * 100) + "%";
    }

    function renderChoices(mode) {
        const panel = $(mode === "listening" ? "listening-options" : "choice-options");
        let options;

        if (mode === "choice") {
            // Meaning options must be distinct; duplicate translations make the question ambiguous.
            const seenMeanings = new Set();
            const candidates = shuffle([
                currentWord,
                ...shuffle(vocabulary.filter(word => word.id !== currentWord.id))
            ]).filter(word => {
                const meaning = String(word.meaning || "").trim();
                const key = normalize(meaning);
                if (!meaning || !key || seenMeanings.has(key)) return false;
                seenMeanings.add(key);
                return true;
            });
            const correctOption = candidates.find(word => word.id === currentWord.id);
            options = shuffle([
                ...(correctOption ? [correctOption] : []),
                ...candidates.filter(word => word.id !== currentWord.id).slice(0, 3)
            ]);
        } else {
            // Listening choices are unique French headwords, never translations or duplicate spellings.
            const seenWords = new Set();
            const candidates = shuffle([
                currentWord,
                ...shuffle(vocabulary.filter(word => word.id !== currentWord.id))
            ]).filter(word => {
                const key = normalizeRecallAnswer(word.word);
                if (!key || seenWords.has(key)) return false;
                seenWords.add(key);
                return true;
            });
            const correctOption = candidates.find(word => word.id === currentWord.id);
            options = shuffle([
                ...(correctOption ? [correctOption] : []),
                ...candidates.filter(word => word.id !== currentWord.id).slice(0, 3)
            ]);
        }

        panel.innerHTML = "";
        options.forEach((option, index) => {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "study-choice-option";
            button.setAttribute("data-no-translate", "");
            button.dataset.correct = String(option.id === currentWord.id);
            button.setAttribute("aria-pressed", "false");

            if (mode === "choice") {
                const letter = document.createElement("span");
                letter.className = "choice-option-letter";
                letter.textContent = String.fromCharCode(65 + index);
                const meaning = document.createElement("span");
                meaning.className = "choice-option-text";
                meaning.textContent = option.meaning;
                button.append(letter, meaning);
            } else {
                button.textContent = option.word;
            }

            button.addEventListener("click", () => {
                if (answerLocked || button.disabled) return;
                answerLocked = true;
                const correct = option.id === currentWord.id;
                answerCount++;
                if (correct) correctCount++;
                [...panel.children].forEach(item => {
                    item.disabled = true;
                    item.setAttribute("aria-pressed", String(item === button));
                    if (item.dataset.correct === "true") item.classList.add("is-correct");
                });
                if (!correct) button.classList.add("is-incorrect");

                const feedback = $(mode === "listening" ? "listening-feedback" : "choice-feedback");
                feedback.textContent = mode === "choice"
                    ? (correct ? "Correct — well done." : "Not quite. Correct meaning: " + currentWord.meaning)
                    : (correct ? "Correct — well heard." : "Not quite. The word you heard was " + currentWord.word + ".");
                feedback.className = "study-feedback " + (correct ? "is-correct" : "is-incorrect");

                if (mode === "listening") {
                    $("listening-correct-answer").textContent = currentWord.word + " — " + currentWord.meaning;
                    $("listening-correct-answer").hidden = false;
                    $("study-audio-btn").disabled = false;
                    $("study-audio-btn").textContent = "Replay pronunciation";
                }
                ratingPanel.hidden = false;
            });
            panel.appendChild(button);
        });

        panel.hidden = false;
        if (mode === "choice" && options.length < 2) {
            $("choice-feedback").textContent = "There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.";
            $("choice-feedback").className = "study-feedback is-incorrect";
            panel.hidden = true;
            ratingPanel.hidden = true;
        }
    }

    let listeningAudio = null;
    let listeningAudioWord = "";
    let listeningAudioReady = false;
    let listeningAudioRequest = 0;

    function stopListeningAudio() {
        listeningAudioRequest++;
        const audio = listeningAudio;
        // Clear the active reference even if a browser media operation fails.
        listeningAudio = null;
        listeningAudioWord = "";
        listeningAudioReady = false;
        if (!audio) return;
        try {
            if (typeof audio.pause === "function") audio.pause();
            if ("currentTime" in audio) audio.currentTime = 0;
        } catch (error) {
            // Audio cleanup must never prevent rendering the next question or exiting.
            console.warn("Listening audio cleanup failed:", error);
        }
    }

    function renderAudioAttribution(data) {
        const panel = $("listening-audio-attribution");
        if (!panel) return;
        panel.replaceChildren();
        const source = document.createElement("a");
        source.href = data.sourceUrl;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = data.source || "Audio source";
        panel.append("Source: ", source);
        if (data.attribution) panel.append(" · " + data.attribution);
        if (data.license) {
            panel.append(" · ");
            if (data.licenseUrl) {
                const license = document.createElement("a");
                license.href = data.licenseUrl;
                license.target = "_blank";
                license.rel = "noopener noreferrer";
                license.textContent = data.license;
                panel.append(license);
            } else {
                panel.append(data.license);
            }
        }
        panel.hidden = false;
    }

    const listeningAudioAssets = new Map();

    function getListeningAudioAsset(word) {
        const key = cleanPronunciationWord(word);
        if (!key) return Promise.reject(new Error("Invalid pronunciation word."));
        if (listeningAudioAssets.has(key)) return listeningAudioAssets.get(key);
        const assetPromise = (async () => {
            const { data, error } = await supabaseClient.functions.invoke("french-pronunciation", { body: { word: key } });
            if (error) throw error;
            const segments = Array.isArray(data?.audioSegments) ? data.audioSegments : null;
            const missingWords = Array.isArray(data?.missingWords) ? data.missingWords.filter(Boolean) : [];
            if (missingWords.length) {
                throw new Error((data?.error || "A complete human recording is unavailable.") + " Missing: " + missingWords.join(", ") + ".");
            }
            if (segments && segments.some(segment => !segment?.audioUrl)) {
                throw new Error("The phrase recording is incomplete. Tap Retry pronunciation to try again.");
            }
            const urls = segments ? segments.map(segment => segment.audioUrl) : (data?.audioUrl ? [data.audioUrl] : []);
            if (!urls.length) throw new Error(data?.error || "No human pronunciation recording is available.");
            const media = urls.map(url => { const element = new Audio(); element.preload = "auto"; element.src = url; element.load(); return element; });
            let endedHandler = null;
            let playbackSequence = 0;
            const controller = {
                error: null, oncanplay: null, onended: null, onerror: null,
                get currentTime() { return media[0]?.currentTime || 0; },
                set currentTime(value) {
                    const time = Math.max(0, Number(value) || 0);
                    media.forEach(element => {
                        try { element.currentTime = time; } catch (_) { /* Ignore media that is not seekable yet. */ }
                    });
                },
                get readyState() { return media[0]?.readyState || 0; },
                load() { media.forEach(element => element.load()); },
                pause() {
                    playbackSequence++;
                    media.forEach(element => {
                        try { element.pause(); } catch (error) {
                            console.warn("Unable to pause a listening audio segment:", error);
                        }
                        element.onended = null;
                    });
                },
                play() {
                    const sequence = ++playbackSequence;
                    const playAt = index => {
                        if (sequence !== playbackSequence) return Promise.resolve();
                        if (index >= media.length) { endedHandler?.(); return Promise.resolve(); }
                        const element = media[index];
                        element.currentTime = 0;
                        element.onended = () => {
                            if (sequence !== playbackSequence) return;
                            if (index + 1 < media.length) playAt(index + 1);
                            else endedHandler?.();
                        };
                        return element.play();
                    };
                    return playAt(0);
                }
            };
            Object.defineProperty(controller,"oncanplay",{set(handler){media[0].oncanplay=handler;},get(){return media[0].oncanplay;}});
            Object.defineProperty(controller,"onended",{set(handler){endedHandler=handler;},get(){return endedHandler;}});
            Object.defineProperty(controller,"onerror",{set(handler){media.forEach(element=>{element.onerror=()=>{controller.error=element.error||new Error("Audio segment failed to load.");handler?.();};});},get(){return media.find(element=>element.error)?.error||null;}});
            return { data, audio: controller };
        })().catch(error => { listeningAudioAssets.delete(key); throw error; });
        listeningAudioAssets.set(key, assetPromise);
        return assetPromise;
    }

    function prefetchNextListeningAudio() {
        if (getMode() !== "listening" || queue.length < 2) return;
        const nextWord = cleanPronunciationWord(queue[1].word.word);
        if (!nextWord || listeningAudioAssets.has(nextWord)) return;
        // Warm the Edge Function/cache and browser media cache while the
        // learner is answering the current question. Never block the UI.
        getListeningAudioAsset(nextWord).catch(error => {
            console.info("Next-question audio prefetch failed; it will retry when needed.", error);
        });
    }

    async function prepareListeningAudio(word) {
        const requestId = ++listeningAudioRequest;
        const cleanWord = cleanPronunciationWord(word);
        const status = $("listening-audio-status");
        const button = $("study-audio-btn");
        const attribution = $("listening-audio-attribution");
        if (attribution) {
            attribution.replaceChildren();
            attribution.hidden = true;
        }
        button.disabled = true;
        button.textContent = "Preparing audio…";
        status.textContent = "Preparing pronunciation…";

        try {
            const { data, audio } = await getListeningAudioAsset(cleanWord);
            if (requestId !== listeningAudioRequest) return;

            renderAudioAttribution(data);
            listeningAudio = audio;
            listeningAudioWord = cleanWord;
            listeningAudioReady = false;
            let autoPlayAttempted = false;

            const markReady = () => {
                if (requestId !== listeningAudioRequest || listeningAudio !== audio) return;
                listeningAudioReady = true;
                button.disabled = false;
                button.textContent = "Replay pronunciation";
                if (!autoPlayAttempted) {
                    autoPlayAttempted = true;
                    const playback = audio.play();
                    if (playback && typeof playback.then === "function") {
                        playback.then(() => {
                            if (requestId === listeningAudioRequest && listeningAudio === audio) {
                                status.textContent = "Playing pronunciation…";
                            }
                        }).catch(error => {
                            if (requestId !== listeningAudioRequest || listeningAudio !== audio) return;
                            console.info("Automatic audio playback was blocked; manual playback is available.", error);
                            status.textContent = "Audio is ready. Tap Replay pronunciation to listen.";
                        });
                    }
                }
            };

            const markFailed = () => {
                if (requestId !== listeningAudioRequest || listeningAudio !== audio) return;
                listeningAudioReady = false;
                listeningAudioAssets.delete(cleanWord);
                button.disabled = false;
                button.textContent = "Retry pronunciation";
                status.textContent = "The audio file could not be loaded. Tap Retry pronunciation to fetch it again.";
            };

            audio.oncanplay = markReady;
            audio.onended = () => {
                if (requestId !== listeningAudioRequest || listeningAudio !== audio) return;
                const missing = Array.isArray(data.missingWords) && data.missingWords.length ? " No human recording for: " + data.missingWords.join(", ") + "." : "";
                status.textContent = "Listen again or choose the word you heard." + missing;
                button.textContent = "Replay pronunciation";
            };
            audio.onerror = markFailed;

            if (audio.error) {
                markFailed();
            } else if (audio.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
                markReady();
            } else {
                // A prefetched asset may already be downloading; do not reset its src.
                audio.load();
            }
        } catch (error) {
            if (requestId !== listeningAudioRequest) return;
            console.error("French pronunciation service unavailable:", error);
            listeningAudioReady = false;
            button.disabled = false;
            button.textContent = "Retry pronunciation";
            status.textContent = error?.message || "No human recording could be found for this word or phrase. Tap to retry.";
        }
    }

    function speakWord() {
        if (!currentWord || getMode() !== "listening") return;
        const word = cleanPronunciationWord(currentWord.word);
        if (!word) return;
        const status = $("listening-audio-status");
        const button = $("study-audio-btn");
        if (!listeningAudio || listeningAudioWord !== word || !listeningAudioReady) {
            if (!listeningAudioAssets.has(word)) {
                prepareListeningAudio(word);
            } else {
                status.textContent = "Pronunciation is still loading. Please wait until it is ready.";
            }
            return;
        }
        try {
            listeningAudio.currentTime = 0;
            const playback = listeningAudio.play();
            button.textContent = "Replay pronunciation";
            if (playback && typeof playback.catch === "function") {
                playback.catch(error => {
                    console.warn("Audio playback was blocked:", error);
                    listeningAudioReady = true;
                    button.disabled = false;
                    button.textContent = "Replay pronunciation";
                    status.textContent = "The browser blocked automatic playback. Tap Replay pronunciation after checking site sound permissions.";
                });
            }
        } catch (error) {
            console.warn("Audio playback could not start:", error);
            listeningAudioReady = true;
            button.disabled = false;
            button.textContent = "Replay pronunciation";
            status.textContent = "The browser could not start playback. Check site sound permissions, then tap Replay pronunciation.";
        }
    }

    function revealAnswer() {
        if (!currentWord || getMode() !== "flashcards") return;
        $("study-card-back").hidden = false;
        $("reveal-answer-btn").setAttribute("aria-expanded", "true");
        $("reveal-answer-btn").hidden = true;
        ratingPanel.hidden = false;
    }

    function normalizeRecallAnswer(value) {
        return String(value || "").trim().normalize("NFC").toLocaleLowerCase()
            .replace(/[’]/g, "'").replace(/\s+/g, " ");
    }

    function checkRecall() {
        if (!currentWord || answerLocked || $("study-answer").disabled) return;
        answerLocked = true;
        const rawAnswer = $("study-answer").value.trim();
        if (!rawAnswer) {
            $("recall-feedback").textContent = "Enter your French answer first.";
            $("study-answer").focus();
            return;
        }
        // Accents are significant in French spelling; only case, apostrophe style and extra spaces are normalized.
        const correct = normalizeRecallAnswer(rawAnswer) === normalizeRecallAnswer(currentWord.word);
        answerCount++;
        if (correct) correctCount++;
        $("study-answer").disabled = true;
        $("check-answer-btn").disabled = true;
        $("recall-feedback").textContent = correct
            ? "Correct — your spelling is right."
            : "Not quite. Your answer: " + rawAnswer;
        $("recall-feedback").className = "study-feedback recall-feedback " + (correct ? "is-correct" : "is-incorrect");
        $("recall-correct-answer").textContent = correct
            ? "✓ " + currentWord.word
            : "Correct spelling: " + currentWord.word;
        $("recall-correct-answer").hidden = false;
        ratingPanel.hidden = false;
    }

    function rateCard(rating) {
        if (!currentWord || ratingLocked || !ratings.includes(rating)) return;
        ratingLocked = true;
        answerLocked = true;
        const buttons = [...ratingPanel.querySelectorAll("[data-rating]")];
        buttons.forEach(button => button.disabled = true);
        const reviewed = currentWord;
        const current = queue.shift();
        if (rating === "again" && current.retries < 1) {
            current.retries++;
            queue.push(current);
        }
        sessionRatings[rating]++;
        completedCount++;
        currentWord = null;

        // Serialize persistence before rendering. The next question remains
        // immediate, while finish/exit can await the complete write chain.
        reviewSaveQueue = reviewSaveQueue.then(async () => {
            if (sessionConfig?.collectionId) {
                if (scheduleReady) {
                    const state = await saveExamCollectionReview(sessionConfig.collectionId, reviewed, rating);
                    reviewStates[reviewed.id] = state;
                } else {
                    throw new Error("BOOK_REVIEW_TABLE_MISSING");
                }
            } else {
                if (scheduleReady) {
                    const state = await saveSpacedRepetitionReview(reviewed, rating);
                    reviewStates[reviewed.id] = state;
                }
                await recordStudyReview(reviewed, rating);
                if (typeof window.updateProgress === "function") {
                    Promise.resolve(window.updateProgress()).catch(error =>
                        console.warn("Background study progress refresh failed:", error)
                    );
                }
            }
        }).catch(error => {
            console.error("Unable to save study review:", error);
            const message = error.message === "STUDY_REVIEW_TABLE_MISSING"
                ? "Run the Supabase migration before using long-term review scheduling."
                : error.message === "BOOK_REVIEW_TABLE_MISSING"
                    ? "词书复习记录暂时无法保存，请检查网络连接后重试。"
                    : "Could not save this review. Check your connection and try again.";
            reviewSaveFailed = true;
            if (loadMessage) {
                loadMessage.hidden = false;
                loadMessage.textContent = message;
            }
        });
        ratingLocked = false;
        renderCard();
    }

    async function finishSession() {
        if (sessionFinishing) return;
        sessionFinishing = true;
        session.hidden = true;
        complete.hidden = true;
        if (loadMessage) {
            loadMessage.hidden = false;
            loadMessage.textContent = "正在保存本次复习记录…";
        }
        await reviewSaveQueue;
        complete.hidden = false;
        if (loadMessage) loadMessage.hidden = true;
        const total = Object.values(sessionRatings).reduce((sum, value) => sum + value, 0);
        const accuracy = answerCount ? Math.round(correctCount / answerCount * 100) : null;
        const elapsed = Math.max(1, Math.round((Date.now() - startedAt) / 60000));
        $("study-complete-summary").textContent =
            "Ratings: " + ratings.map(key => ratingLabels[key] + " " + sessionRatings[key]).join(" · ") +
            (reviewSaveFailed
                ? ". 部分复习记录保存失败，请检查网络连接后重新训练相关词汇。"
                : (sessionConfig?.collectionId
                    ? ". 词书复习计划已独立保存，个人词库不受影响。"
                    : (scheduleReady ? ". Your next reviews have been scheduled." : ". Run the database migration to save review schedules.")));
        $("study-result-accuracy").textContent = accuracy === null ? "—" : accuracy + "%";
        $("study-result-reviewed").textContent = total;
        $("study-result-time").textContent = elapsed + "m";
        $("study-progress-fill").style.width = "100%";
    }

    async function exitSession() {
        stopListeningAudio();
        await reviewSaveQueue;
        if (reviewSaveFailed) {
            const leave = window.confirm(
                "部分复习记录未能保存。留在此页面可以保留当前训练状态；如果继续离开，未保存的记录将丢失。仍要离开吗？"
            );
            if (!leave) return;
        }
        session.hidden = true;
        complete.hidden = true;
        window.location.href = sessionConfig?.collectionId ? "library.html?tab=books" : "study.html";
    }

    if (startButton) startButton.addEventListener("click", startSession);
    categorySelect?.addEventListener("change", updateFocusEmptyState);
    topicSelect?.addEventListener("change", updateFocusEmptyState);
    focusSelect?.addEventListener("change", updateFocusEmptyState);

    // Training controls exist only on study-session.html. Keep their event
    // bindings off the setup page so initialization can reach loadStudyVocabulary().
    if (isSessionPage) {
        $("reveal-answer-btn")?.addEventListener("click", revealAnswer);
        $("study-audio-btn")?.addEventListener("click", speakWord);
        $("recall-answer-form")?.addEventListener("submit", event => {
            event.preventDefault();
            checkRecall();
        });
        $("exit-study-btn")?.addEventListener("click", exitSession);
        $("study-again-btn")?.addEventListener("click", exitSession);
        ratingPanel?.querySelectorAll("[data-rating]").forEach(button => {
            button.addEventListener("click", () => rateCard(button.dataset.rating));
        });
    }

    document.addEventListener("keydown", event => {
        if (!session || session.hidden || event.repeat || event.target.matches("input, textarea, select")) return;
        if (event.code === "Space" && getMode() === "flashcards" && !$("reveal-answer-btn").hidden) {
            event.preventDefault();
            revealAnswer();
        }
        if (!ratingPanel.hidden && ["1", "2", "3", "4"].includes(event.key)) {
            rateCard(ratings[Number(event.key) - 1]);
        }
    });

    loadStudyVocabulary().then(() => {
        if (isSessionPage && (preparedCollectionSession?.queue.length || (!sessionConfig?.collectionId && vocabulary.length))) {
            startSession();
        }
    });
})();
