// LEXIQUE interface language controller
(() => {
  const dictionaries = {
    zh: {
      "French Vocabulary Learning Platform":"法语词汇学习平台",
      "Words Learned":"已掌握词汇","Today's Review":"今日复习","Memory Streak":"连续学习","Level":"学习等级",
      "HOME":"首页","LIBRARY":"词库","EXAM COLLECTIONS":"考试词书","STUDY":"学习","IMPORT":"导入","STATISTICS":"学习统计","SETTINGS":"设置",
      "Today's Featured Word":"今日精选词汇","Category:":"分类：",
      "Settings":"设置","Appearance":"外观","Language":"语言","Display":"显示","Learning":"学习",
      "Synchronization":"数据同步","Library":"词库","About":"关于","Theme":"主题","Light":"浅色","Dark":"深色",
      "Accent Color":"主题颜色","Green":"绿色","Blue":"蓝色","Purple":"紫色","Orange":"橙色",
      "English Font":"英文字体","French Font":"法文字体","Chinese Font":"中文字体",
      "Interface Language":"界面语言","English":"English","Français":"Français","中文":"简体中文",
      "Show IPA":"显示国际音标","Show Part of Speech":"显示词性","Show Example Sentence":"显示例句",
      "Card Density":"卡片密度","Comfortable":"舒适","Compact":"紧凑","Daily Goal":"每日目标",
      "Review Reminder":"复习提醒","On":"开启","Off":"关闭","Review Order":"复习顺序",
      "Newest First":"最新优先","Oldest First":"最早优先","Random":"随机",
      "Cloud Status":"云端状态","Connected":"已连接","Last Sync":"上次同步","Sync Now":"立即同步",
      "Import Vocabulary":"导入词汇","Export Vocabulary":"导出词汇","Download Backup":"下载备份",
      "Version":"版本","Vocabulary":"词汇量","Platform":"平台","Developer":"开发者",
      "Learning Statistics":"学习统计","YOUR LEARNING OVERVIEW":"学习概览","A clear view of your vocabulary progress.":"清晰了解你的词汇学习进度。",
      "Total Vocabulary":"词汇总量","Words Mastered":"已掌握词汇","Mastery Progress":"掌握进度",
      "Words stored in your Library":"词库中保存的单词","Words rated Easy at least once":"至少被标记为 Easy 一次的单词",
      "YOUR COLLECTION":"你的词库","Vocabulary Distribution":"词汇分布","Based on your Library":"根据你的词库统计",
      "By Level":"按等级","By Category":"按分类","DAILY PRACTICE":"每日练习","Learning Activity":"学习活动",
      "Reviewed Today":"今日复习","Mastered Today":"今日掌握","Current Streak":"连续学习",
      "Unique words reviewed today":"今日复习的不重复单词","New words marked as mastered":"今日新标记为掌握的单词",
      "Consecutive days of learning":"连续学习天数","No vocabulary recorded yet.":"尚未记录词汇。",
      "Statistics could not be loaded. Please refresh the page.":"无法加载统计数据，请刷新页面。",
      "YOUR DAILY PRACTICE":"每日练习","Build lasting vocabulary, one word at a time.":"每天积累词汇，稳步提升。",
      "Ready to study?":"准备好开始学习了吗？","Choose a collection and set the length of your session.":"选择词汇分类并设置本次学习数量。",
      "Collection":"词汇分类","All Vocabulary":"全部词汇","Words per session":"本次学习数量",
      "10 words":"10 个单词","20 words":"20 个单词","All available words":"全部可用单词",
      "Start studying":"开始学习","Loading your vocabulary…":"正在加载词汇…",
      "No vocabulary yet. Add words in Import to begin.":"词库为空，请先前往导入页面添加词汇。",
      "Unable to load vocabulary. Please refresh and try again.":"无法加载词汇，请刷新页面重试。",
      "STUDY":"学习","Flashcards":"单词卡","Exit session":"退出本次学习","FRENCH WORD":"法语单词",
      "Reveal meaning":"显示释义","MEANING":"释义","How well did you remember this word?":"你对这个单词的记忆程度如何？",
      "Again":"重学","Hard":"困难","Good":"良好","Easy":"简单","Your rating guides the next card in this session.":"你的评价将用于安排本次学习。",
      "SESSION COMPLETE":"本次学习完成","Well done.":"做得好！","Study again":"再次学习",
      "Import and organize your vocabulary database.":"导入并整理你的词汇库。",
      "Add New Vocabulary":"添加新词汇","Create a new vocabulary entry manually.":"手动创建一条词汇记录。",
      "Word":"单词","Meaning":"释义","Select Category":"选择分类","Select Level":"选择等级","+ Add Word":"添加单词",
      "Upload Vocabulary File":"上传词汇文件","Upload your vocabulary list to add new words into LEXIQUE.":"上传词汇表，将新单词添加到 LEXIQUE。",
      "+ Choose Vocabulary File":"选择词汇文件","Supported formats:":"支持的格式：","Required Data Format":"所需数据格式",
      "Your file should include the following fields:":"文件应包含以下字段：","Import History":"导入历史","No recent imports.":"暂无导入记录。",
      "Search vocabulary...":"搜索词汇…","Vocabulary List":"词汇列表","All Vocabulary":"全部词汇",
      "Business French":"商务法语","Legal French":"法律法语","Daily French":"日常法语","Exam Collections":"考试词书",
      "Unable to load vocabulary. Please refresh and try again.":"无法加载词汇，请刷新页面重试。",
      "No words found in this category.":"此分类下没有单词。",
      "DAILY TARGET":"每日目标","Daily Learning Goal":"每日学习目标","Daily learning goal progress":"每日学习目标进度",
      "WORDS":"个单词","Words":"个单词","completed":"已完成","% completed":"% 已完成",
      "READING PRACTICE":"阅读练习","Daily Reading":"每日阅读","One carefully selected article from France 24, chosen for B2–C1 learners.":"精选一篇适合 B2–C1 学习者的 France 24 文章。",
      "Today's article will appear here":"今日文章将在此显示","A daily selection focused on society, politics, education and international affairs.":"每日精选内容聚焦社会、政治、教育与国际事务。",
      "Daily article selection is being prepared.":"今日文章正在准备中。",
      "LISTENING PRACTICE":"听力练习","Daily Listening":"每日听力","A selected RFI podcast episode, preferably with a French transcript.":"精选一期 RFI 播客，优先选择附有法语文本的节目。",
      "Today's listening episode will appear here":"今日听力节目将在此显示","Selections will prioritize B2–C1 topics and episodes with an accompanying transcript.":"优先选择适合 B2–C1 水平且附有文字稿的节目。",
      "Daily podcast selection is being prepared.":"今日播客正在准备中。",
      "All Vocabulary":"全部词汇","Vocabulary":"词汇","Search vocabulary...":"搜索词汇…","Search vocabulary…":"搜索词汇…",
      "Words":"个单词","No words match your search in this category.":"此分类中没有符合搜索条件的单词。",
      "There are no words in this category yet.":"此分类下暂时没有单词。",
      "Loading vocabulary…":"正在加载词汇…","No vocabulary recorded yet.":"尚未记录词汇。",
      "Unable to load vocabulary. Please refresh the page.":"无法加载词汇，请刷新页面。",
      "No vocabulary is available for study.":"目前没有可供学习的词汇。",
      "There are no words in this collection yet.":"此词汇分类下暂时没有单词。",
      "Your review could not be synced. Please try again.":"复习记录同步失败，请重试。",
      "Your review was not saved. Please check your connection and try again.":"复习记录未能保存，请检查网络连接后重试。",
      "You reviewed ":"你本次复习了 "," cards. ":" 张卡片。"," again · ":" 个重学 · "," hard · ":" 个困难 · "," good · ":" 个良好 · "," easy.":" 个简单。",
      "ALL VOCABULARY":"全部词汇","VOCABULARY":"词汇","GENERAL":"通用",
      "CURRENT LEARNING PATH":"当前学习路径","French proficiency goal":"法语能力目标",
      "Words stored in your Library":"词库中保存的单词数量","Words rated Easy at least once":"至少被标记为“简单”一次的单词数量",
      "Unique words reviewed today":"今日复习的不重复单词数","New words marked as mastered":"今日新标记为已掌握的单词数",
      "Consecutive days of learning":"连续学习天数","0 days":"0 天","1 day":"1 天"," days":" 天"," day":" 天",
      "0 Days":"0 天"," Days":" 天"," Words":" 个单词",
      "Ready to study?":"准备好开始学习了吗？","Choose a collection and set the length of your session.":"选择词汇分类并设置本次学习数量。",
      "Collection":"词汇分类","Words per session":"本次学习数量","Start studying":"开始学习",
      "Flashcards":"单词卡","Exit session":"退出本次学习","FRENCH WORD":"法语单词","Reveal meaning":"显示释义","MEANING":"释义",
      "How well did you remember this word?":"你对这个单词的记忆程度如何？","Again":"重学","Hard":"困难","Good":"良好","Easy":"简单",
      "Your rating guides the next card in this session.":"你的评价将用于安排本次学习。","SESSION COMPLETE":"本次学习完成","Well done.":"做得好！","Study again":"再次学习",
      "Import and organize your vocabulary database.":"导入并整理你的词汇库。",
      "Add New Vocabulary":"添加新词汇","Create a new vocabulary entry manually.":"手动创建一条词汇记录。",
      "Word":"单词","Meaning":"释义","Select Category":"选择分类","Select Level":"选择等级","+ Add Word":"添加单词",
      "Upload Vocabulary File":"上传词汇文件","Upload your vocabulary list to add new words into LEXIQUE.":"上传词汇表，将新单词添加到 LEXIQUE。",
      "+ Choose Vocabulary File":"选择词汇文件","Supported formats:":"支持的文件格式：","Required Data Format":"所需数据格式",
      "Your file should include the following fields:":"文件应包含以下字段：","Import History":"导入历史","No recent imports.":"暂无导入记录。",
      "YOUR LEARNING OVERVIEW":"学习概览","A clear view of your vocabulary progress.":"清晰了解你的词汇学习进度。",
      "Total Vocabulary":"词汇总量","Words Mastered":"已掌握词汇","Mastery Progress":"掌握进度",
      "YOUR COLLECTION":"你的词库","Vocabulary Distribution":"词汇分布","Based on your Library":"根据你的词库统计",
      "By Level":"按等级","By Category":"按分类","DAILY PRACTICE":"每日练习","Learning Activity":"学习活动",
      "Reviewed Today":"今日复习","Mastered Today":"今日掌握","Current Streak":"连续学习",
      "Statistics could not be loaded. Please refresh the page.":"无法加载学习统计，请刷新页面。",
      "Settings":"设置","Appearance":"外观","Language":"语言","Display":"显示","Learning":"学习",
      "Synchronization":"数据同步","Library":"词库","About":"关于","Theme":"主题","Light":"浅色","Dark":"深色",
      "Accent Color":"主题颜色","Green":"绿色","Blue":"蓝色","Purple":"紫色","Orange":"橙色",
      "English Font":"英文字体","French Font":"法文字体","Chinese Font":"中文字体",
      "Interface Language":"界面语言","Show IPA":"显示国际音标","Show Part of Speech":"显示词性","Show Example Sentence":"显示例句",
      "Card Density":"卡片密度","Comfortable":"舒适","Compact":"紧凑","Daily Goal":"每日目标",
      "Review Reminder":"复习提醒","On":"开启","Off":"关闭","Review Order":"复习顺序",
      "Newest First":"最新优先","Oldest First":"最早优先","Random":"随机",
      "Cloud Status":"云端状态","Connected":"已连接","Last Sync":"上次同步","Sync Now":"立即同步",
      "Import Vocabulary":"导入词汇","Export Vocabulary":"导出词汇","Download Backup":"下载备份",
      "Version":"版本","Platform":"平台","Developer":"开发者","Account":"账户",
      "Welcome to LEXIQUE":"欢迎使用 LEXIQUE","Sign in to access your personal vocabulary library and learning progress.":"登录以访问个人词库和学习进度。",
      "Log in":"登录","Sign up":"注册","Email":"电子邮箱","Password":"密码","Create account":"创建账户",
      "Forgot password?":"忘记密码？","Back to Home":"返回首页","Signing in...":"正在登录…",
      "Login successful. Redirecting...":"登录成功，正在跳转…","Creating your account...":"正在创建账户…",
      "Account created. Redirecting...":"账户创建成功，正在跳转…",
      "Account created. Please check your email and confirm your address before logging in.":"账户已创建。请检查邮箱并完成验证后再登录。",
      "Enter your email address first, then select Forgot password.":"请先输入电子邮箱，再点击“忘记密码”。",
      "Sending password reset email...":"正在发送密码重置邮件…",
      "If an account exists for this address, a password reset email has been sent.":"如果该邮箱对应的账户存在，密码重置邮件已发送。",
      "LOG IN / SIGN UP":"登录 / 注册","SIGNED IN":"已登录","LOG OUT":"退出登录","LOGGING OUT…":"正在退出…","Signed in":"已登录",
      "新增 ":"新增 "," 个单词":" 个单词","已有单词 ":"已有单词 ","添加分类关联 ":"添加分类关联 ",
      "导入完成：":"导入完成：","导入失败，请确认文件格式、登录状态及 Supabase 数据库权限。":"导入失败，请确认文件格式、登录状态及数据库权限。",
      "Daily Featured Word": "每日精选词汇",
      "Daily Reading": "每日阅读",
      "Daily Listening": "每日听力",
      "One carefully selected article from France 24, chosen for B2–C1 learners.": "精选一篇适合 B2–C1 学习者的 France 24 文章。",
      "Today's article will appear here": "今日文章将在此显示",
      "A daily selection focused on society, politics, education and international affairs.": "每日精选内容聚焦社会、政治、教育与国际事务。",
      "Daily article selection is being prepared.": "今日文章正在准备中。",
      "A selected RFI podcast episode, preferably with a French transcript.": "精选一期 RFI 播客，优先选择附有法语文本的节目。",
      "Today's listening episode will appear here": "今日听力节目将在此显示",
      "Selections will prioritize B2–C1 topics and episodes with an accompanying transcript.": "优先选择适合 B2–C1 水平且附有文字稿的节目。",
      "Daily podcast selection is being prepared.": "今日播客正在准备中。",
      "DAILY TARGET": "每日目标",
      "Daily Learning Goal": "每日学习目标",
      "Daily learning goal progress": "每日学习目标进度",
      "WORDS": "个单词",
      "0% completed": "已完成 0%",
      "LEARN": "学习",
      "BY DOING": "实践",
      "LEXIQUE PRESENTS · YOUR DAILY PRACTICE": "LEXIQUE 呈现 · 每日练习",
      "VOCABULARY": "词汇",
      "TRAINING!": "训练！",
      "One session. A handful of words. A stronger French vocabulary.": "一次训练，掌握一组词汇，让法语词汇量更进一步。",
      "THINK": "思考",
      "REMEMBER": "记忆",
      "MASTER": "掌握",
      "MISSION CONTROL": "训练设置",
      "SET YOUR SESSION": "设置本次训练",
      "Ready for a new challenge?": "准备迎接新的挑战了吗？",
      "Choose what to practise and how many words to take on.": "选择训练内容和本次练习的单词数量。",
      "Training mode": "训练模式",
      "Flashcards · Recognition": "单词卡 · 识记",
      "Multiple choice": "选择释义",
      "Active recall · Type the word": "主动回忆 · 根据释义写单词",
      "Listening · Identify the word": "听音选词",
      "Study focus": "学习范围",
      "All words": "全部单词",
      "Due for review": "待复习",
      "New words": "新词",
      "Needs practice": "需要加强",
      "Collection": "词汇分类",
      "All Vocabulary": "全部词汇",
      "Words per session": "本次学习数量",
      "10 words": "10 个单词",
      "20 words": "20 个单词",
      "All available words": "全部可用单词",
      "START TRAINING": "开始训练",
      "Loading your vocabulary…": "正在加载词汇…",
      "Search vocabulary": "搜索词汇",
      "Search vocabulary...": "搜索词汇…",
      "Vocabulary List": "词汇列表",
      "0 Words": "0 个单词",
      "Words": "个单词",
      "Days": "天",
      "0 Days": "0 天",
      "0 days": "0 天",
      " days": " 天",
      " day": " 天",
      "Enter your French answer first.": "请先输入法语答案。",
      "Correct — your spelling is right.": "正确！拼写无误。",
      "Not quite. Your answer: ": "不完全正确。你的答案：",
      "Correct spelling: ": "正确拼写：",
      "Correct — well done.": "回答正确，做得好！",
      "Not quite. Correct meaning: ": "不完全正确。正确释义：",
      "Correct — well heard.": "听辨正确！",
      "Not quite. The word you heard was ": "不完全正确。你听到的单词是",
      "There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.": "词库中不同的释义不足，暂时无法生成选择题。",
      "Preparing audio…": "正在准备音频…",
      "Preparing pronunciation…": "正在准备发音…",
      "Replay pronunciation": "重新播放发音",
      "Playing pronunciation…": "正在播放发音…",
      "Audio is ready. Tap Replay pronunciation to listen.": "音频已准备好，点击“重新播放发音”即可收听。",
      "Listen again or choose the word you heard.": "可以再次收听，或选择你听到的单词。",
      "The audio file could not be loaded. Please check the Supabase Storage bucket.": "音频文件加载失败，请检查 Supabase Storage 存储桶。",
      "Audio unavailable": "音频不可用",
      "No French audio could be found for this word.": "未能找到该单词的法语发音。",
      "Pronunciation is still loading. Please wait until it is ready.": "发音仍在加载，请稍候。",
      "The browser blocked audio playback. Check site sound permissions and try again.": "浏览器阻止了音频播放，请检查网站声音权限后重试。",
      "The browser could not start audio playback. Check site sound permissions.": "浏览器无法启动音频播放，请检查网站声音权限。",
      "Could not save this review. Check your connection and try again.": "复习记录保存失败，请检查网络连接后重试。",
      "Run the Supabase migration before using long-term review scheduling.": "使用长期复习计划前，请先运行 Supabase 数据库迁移。",
      "Ratings: ": "评价统计：",
      ". Your next reviews have been scheduled.": "。已安排后续复习。",
      ". Run the database migration to save review schedules.": "。请运行数据库迁移以保存复习计划。",
      "Exit session": "退出本次学习",
      "FRENCH WORD": "法语单词",
      "Reveal meaning": "显示释义",
      "MEANING": "释义",
      "How well did you remember this word?": "你对这个单词的记忆程度如何？",
      "Again": "重学",
      "Hard": "困难",
      "Good": "良好",
      "Easy": "简单",
      "Your rating guides the next card in this session.": "你的评价将用于安排本次学习。",
      "SESSION COMPLETE": "本次学习完成",
      "Well done.": "做得好！",
      "Study again": "再次学习",
      "Welcome to LEXIQUE": "欢迎使用 LEXIQUE",
      "Sign in to access your personal vocabulary library and learning progress.": "登录以访问个人词库和学习进度。",
      "Log in": "登录",
      "Sign up": "注册",
      "Email": "电子邮箱",
      "Password": "密码",
      "Create account": "创建账户",
      "Forgot password?": "忘记密码？",
      "Back to Home": "返回首页",
      "Signing in...": "正在登录…",
      "Login successful. Redirecting...": "登录成功，正在跳转…",
      "Creating your account...": "正在创建账户…",
      "Account created. Redirecting...": "账户创建成功，正在跳转…",
      "Account created. Please check your email and confirm your address before logging in.": "账户已创建。请检查邮箱并完成验证后再登录。",
      "Enter your email address first, then select Forgot password.": "请先输入电子邮箱，再点击“忘记密码”。",
      "Sending password reset email...": "正在发送密码重置邮件…",
      "If an account exists for this address, a password reset email has been sent.": "如果该邮箱对应的账户存在，密码重置邮件已发送。",
      "关闭提示": "关闭提示",
      "该单词已存在；保存时会为它添加所选分类。": "该单词已存在；保存时会为它添加所选分类。",
      "暂时无法查重，请检查网络后重试。": "暂时无法查重，请检查网络后重试。",
      "先补充完整信息哦！": "先补充完整信息哦！",
      "请填写单词和释义。": "请填写单词和释义。",
      "成功！离大师又进一步！": "成功！离大师又进一步！",
      "分类已更新！": "分类已更新！",
      "这个单词已经在词库中，所选分类无需重复添加。": "这个单词已经在词库中，所选分类无需重复添加。",
      "再检查一下！": "再检查一下！",
      "请确认单词和释义都已填写。": "请确认单词和释义都已填写。",
      "哎呀，保存没有成功！": "哎呀，保存没有成功！",
      "请检查网络连接或稍后重试。": "请检查网络连接或稍后重试。",
      "文件读取组件暂不可用！": "文件读取组件暂不可用！",
      "请刷新页面后重试。": "请刷新页面后重试。",
      "这次导入遇到一点小麻烦！": "这次导入遇到一点小麻烦！",
      "请确认文件格式、登录状态及网络连接后重试。": "请确认文件格式、登录状态及网络连接后重试。",
    },
    fr: {
      "French Vocabulary Learning Platform":"Plateforme d’apprentissage du vocabulaire français",
      "Words Learned":"Mots maîtrisés","Today's Review":"Révisions du jour","Memory Streak":"Série d’apprentissage","Level":"Niveau",
      "HOME":"ACCUEIL","LIBRARY":"LEXIQUE","EXAM COLLECTIONS":"COLLECTIONS D’EXAMEN","STUDY":"APPRENTISSAGE","IMPORT":"IMPORTER","STATISTICS":"STATISTIQUES","SETTINGS":"PARAMÈTRES",
      "Today's Featured Word":"Mot du jour","Settings":"Paramètres","Appearance":"Apparence","Language":"Langue","Display":"Affichage",
      "Learning":"Apprentissage","Synchronization":"Synchronisation","Library":"Lexique","About":"À propos",
      "Theme":"Thème","Light":"Clair","Dark":"Sombre","Accent Color":"Couleur d’accentuation",
      "English Font":"Police anglaise","French Font":"Police française","Chinese Font":"Police chinoise",
      "Interface Language":"Langue de l’interface","Show IPA":"Afficher l’API","Show Part of Speech":"Afficher la catégorie grammaticale",
      "Show Example Sentence":"Afficher les exemples","Card Density":"Densité des cartes","Comfortable":"Aérée","Compact":"Compacte",
      "Daily Goal":"Objectif quotidien","Review Reminder":"Rappel de révision","On":"Activé","Off":"Désactivé",
      "Review Order":"Ordre de révision","Newest First":"Les plus récents d’abord","Oldest First":"Les plus anciens d’abord","Random":"Aléatoire",
      "Cloud Status":"État du cloud","Connected":"Connecté","Last Sync":"Dernière synchronisation","Sync Now":"Synchroniser",
      "Import Vocabulary":"Importer du vocabulaire","Export Vocabulary":"Exporter le vocabulaire","Download Backup":"Télécharger une sauvegarde",
      "Version":"Version","Vocabulary":"Vocabulaire","Platform":"Plateforme","Developer":"Développeur",
      "Learning Statistics":"Statistiques d’apprentissage","YOUR LEARNING OVERVIEW":"VUE D’ENSEMBLE","A clear view of your vocabulary progress.":"Suivez clairement votre progression en vocabulaire.",
      "Total Vocabulary":"Vocabulaire total","Words Mastered":"Mots maîtrisés","Mastery Progress":"Progression de la maîtrise",
      "Words stored in your Library":"Mots enregistrés dans votre lexique","Words rated Easy at least once":"Mots évalués « Facile » au moins une fois",
      "YOUR COLLECTION":"VOTRE COLLECTION","Vocabulary Distribution":"Répartition du vocabulaire","Based on your Library":"Selon votre lexique",
      "By Level":"Par niveau","By Category":"Par catégorie","DAILY PRACTICE":"PRATIQUE QUOTIDIENNE","Learning Activity":"Activité d’apprentissage",
      "Reviewed Today":"Révisés aujourd’hui","Mastered Today":"Maîtrisés aujourd’hui","Current Streak":"Série actuelle",
      "No vocabulary recorded yet.":"Aucun vocabulaire enregistré pour le moment.",
      "YOUR DAILY PRACTICE":"VOTRE PRATIQUE QUOTIDIENNE","Build lasting vocabulary, one word at a time.":"Enrichissez durablement votre vocabulaire, un mot à la fois.",
      "Ready to study?":"Prêt à commencer ?","Choose a collection and set the length of your session.":"Choisissez une collection et la durée de votre séance.",
      "Collection":"Collection","All Vocabulary":"Tout le vocabulaire","Words per session":"Mots par séance",
      "10 words":"10 mots","20 words":"20 mots","All available words":"Tous les mots disponibles",
      "Start studying":"Commencer","Loading your vocabulary…":"Chargement du vocabulaire…",
      "No vocabulary yet. Add words in Import to begin.":"Aucun mot pour le moment. Ajoutez-en dans Importer pour commencer.",
      "Unable to load vocabulary. Please refresh and try again.":"Impossible de charger le vocabulaire. Actualisez la page et réessayez.",
      "Flashcards":"Cartes mémoire","Exit session":"Quitter la séance","FRENCH WORD":"MOT FRANÇAIS",
      "Reveal meaning":"Afficher le sens","MEANING":"SIGNIFICATION","How well did you remember this word?":"Dans quelle mesure avez-vous mémorisé ce mot ?",
      "Again":"À revoir","Hard":"Difficile","Good":"Bien","Easy":"Facile","Your rating guides the next card in this session.":"Votre évaluation détermine la suite de cette séance.",
      "SESSION COMPLETE":"SÉANCE TERMINÉE","Well done.":"Bravo !","Study again":"Recommencer",
      "Import and organize your vocabulary database.":"Importez et organisez votre base de vocabulaire.",
      "Add New Vocabulary":"Ajouter du vocabulaire","Create a new vocabulary entry manually.":"Créer manuellement une entrée de vocabulaire.",
      "Word":"Mot","Meaning":"Signification","Select Category":"Choisir une catégorie","Select Level":"Choisir un niveau","+ Add Word":"Ajouter le mot",
      "Upload Vocabulary File":"Importer un fichier de vocabulaire","Upload your vocabulary list to add new words into LEXIQUE.":"Importez votre liste pour ajouter des mots dans LEXIQUE.",
      "+ Choose Vocabulary File":"Choisir un fichier","Required Data Format":"Format des données requis",
      "Your file should include the following fields:":"Votre fichier doit contenir les champs suivants :","Import History":"Historique des imports",
      "No recent imports.":"Aucun import récent.","Search vocabulary...":"Rechercher un mot…","Vocabulary List":"Liste de vocabulaire",
      "Business French":"Français des affaires","Legal French":"Français juridique","Daily French":"Français courant","Exam Collections":"Collections d’examen",
      "Daily Featured Word": "Mot du jour",
      "Daily Reading": "Lecture du jour",
      "Daily Listening": "Écoute du jour",
      "One carefully selected article from France 24, chosen for B2–C1 learners.": "Un article de France 24 soigneusement sélectionné pour les apprenants de niveau B2–C1.",
      "Today's article will appear here": "L’article du jour apparaîtra ici",
      "A daily selection focused on society, politics, education and international affairs.": "Une sélection quotidienne consacrée à la société, à la politique, à l’éducation et aux affaires internationales.",
      "Daily article selection is being prepared.": "La sélection de l’article du jour est en préparation.",
      "A selected RFI podcast episode, preferably with a French transcript.": "Un épisode de podcast RFI sélectionné, de préférence avec une transcription française.",
      "Today's listening episode will appear here": "L’épisode du jour apparaîtra ici",
      "Selections will prioritize B2–C1 topics and episodes with an accompanying transcript.": "La sélection privilégiera les sujets de niveau B2–C1 et les épisodes accompagnés d’une transcription.",
      "Daily podcast selection is being prepared.": "La sélection du podcast du jour est en préparation.",
      "DAILY TARGET": "OBJECTIF QUOTIDIEN",
      "Daily Learning Goal": "Objectif d’apprentissage quotidien",
      "Daily learning goal progress": "Progression de l’objectif quotidien",
      "WORDS": "MOTS",
      "0% completed": "0 % terminé",
      "LEARN": "APPRENDRE",
      "BY DOING": "EN PRATIQUANT",
      "LEXIQUE PRESENTS · YOUR DAILY PRACTICE": "LEXIQUE PRÉSENTE · VOTRE PRATIQUE QUOTIDIENNE",
      "VOCABULARY": "VOCABULAIRE",
      "TRAINING!": "ENTRAÎNEMENT !",
      "One session. A handful of words. A stronger French vocabulary.": "Une séance, quelques mots et un vocabulaire français plus riche.",
      "THINK": "RÉFLÉCHIR",
      "REMEMBER": "MÉMORISER",
      "MASTER": "MAÎTRISER",
      "MISSION CONTROL": "CENTRE DE CONTRÔLE",
      "SET YOUR SESSION": "CONFIGUREZ VOTRE SÉANCE",
      "Ready for a new challenge?": "Prêt à relever un nouveau défi ?",
      "Choose what to practise and how many words to take on.": "Choisissez les notions à travailler et le nombre de mots à réviser.",
      "Training mode": "Mode d’entraînement",
      "Flashcards · Recognition": "Cartes mémoire · Reconnaissance",
      "Multiple choice": "Choix multiple",
      "Active recall · Type the word": "Rappel actif · Écrire le mot",
      "Listening · Identify the word": "Compréhension orale · Identifier le mot",
      "Study focus": "Objectif de révision",
      "All words": "Tous les mots",
      "Due for review": "À réviser",
      "New words": "Nouveaux mots",
      "Needs practice": "À renforcer",
      "Collection": "Collection",
      "All Vocabulary": "Tout le vocabulaire",
      "Words per session": "Nombre de mots par séance",
      "10 words": "10 mots",
      "20 words": "20 mots",
      "All available words": "Tous les mots disponibles",
      "START TRAINING": "COMMENCER L’ENTRAÎNEMENT",
      "Loading your vocabulary…": "Chargement du vocabulaire…",
      "Search vocabulary": "Rechercher dans le vocabulaire",
      "Search vocabulary...": "Rechercher un mot…",
      "Vocabulary List": "Liste de vocabulaire",
      "0 Words": "0 mot",
      "Words": "mots",
      "Days": "jours",
      "0 Days": "0 jour",
      "0 days": "0 jour",
      " days": " jours",
      " day": " jour",
      "Enter your French answer first.": "Saisissez d’abord votre réponse en français.",
      "Correct — your spelling is right.": "Correct ! L’orthographe est exacte.",
      "Not quite. Your answer: ": "Pas tout à fait. Votre réponse : ",
      "Correct spelling: ": "Orthographe correcte : ",
      "Correct — well done.": "Bonne réponse ! Bravo.",
      "Not quite. Correct meaning: ": "Pas tout à fait. Sens correct : ",
      "Correct — well heard.": "Bonne réponse ! Vous avez bien entendu.",
      "Not quite. The word you heard was ": "Pas tout à fait. Le mot entendu était ",
      "There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.": "Votre vocabulaire ne contient pas encore assez de définitions distinctes pour créer une question à choix multiple.",
      "Preparing audio…": "Préparation de l’audio…",
      "Preparing pronunciation…": "Préparation de la prononciation…",
      "Replay pronunciation": "Réécouter la prononciation",
      "Playing pronunciation…": "Lecture de la prononciation…",
      "Audio is ready. Tap Replay pronunciation to listen.": "L’audio est prêt. Cliquez sur « Réécouter la prononciation » pour l’écouter.",
      "Listen again or choose the word you heard.": "Réécoutez ou choisissez le mot entendu.",
      "The audio file could not be loaded. Please check the Supabase Storage bucket.": "Impossible de charger le fichier audio. Vérifiez le stockage Supabase.",
      "Audio unavailable": "Audio indisponible",
      "No French audio could be found for this word.": "Aucun audio français n’a été trouvé pour ce mot.",
      "Pronunciation is still loading. Please wait until it is ready.": "La prononciation est en cours de chargement. Veuillez patienter.",
      "The browser blocked audio playback. Check site sound permissions and try again.": "Le navigateur a bloqué la lecture audio. Vérifiez les autorisations sonores du site et réessayez.",
      "The browser could not start audio playback. Check site sound permissions.": "Le navigateur n’a pas pu lancer la lecture audio. Vérifiez les autorisations sonores du site.",
      "Could not save this review. Check your connection and try again.": "Impossible d’enregistrer cette révision. Vérifiez votre connexion et réessayez.",
      "Run the Supabase migration before using long-term review scheduling.": "Exécutez la migration Supabase avant d’utiliser la planification des révisions à long terme.",
      "Ratings: ": "Évaluations : ",
      ". Your next reviews have been scheduled.": ". Vos prochaines révisions ont été planifiées.",
      ". Run the database migration to save review schedules.": ". Exécutez la migration de la base de données pour enregistrer le calendrier des révisions.",
      "Exit session": "Quitter la séance",
      "FRENCH WORD": "MOT FRANÇAIS",
      "Reveal meaning": "Afficher le sens",
      "MEANING": "SIGNIFICATION",
      "How well did you remember this word?": "Dans quelle mesure avez-vous mémorisé ce mot ?",
      "Again": "À revoir",
      "Hard": "Difficile",
      "Good": "Bien",
      "Easy": "Facile",
      "Your rating guides the next card in this session.": "Votre évaluation détermine la suite de cette séance.",
      "SESSION COMPLETE": "SÉANCE TERMINÉE",
      "Well done.": "Bravo !",
      "Study again": "Recommencer",
      "Welcome to LEXIQUE": "Bienvenue sur LEXIQUE",
      "Sign in to access your personal vocabulary library and learning progress.": "Connectez-vous pour accéder à votre lexique personnel et à votre progression.",
      "Log in": "Se connecter",
      "Sign up": "S’inscrire",
      "Email": "Adresse e-mail",
      "Password": "Mot de passe",
      "Create account": "Créer un compte",
      "Forgot password?": "Mot de passe oublié ?",
      "Back to Home": "Retour à l’accueil",
      "Signing in...": "Connexion en cours…",
      "Login successful. Redirecting...": "Connexion réussie. Redirection…",
      "Creating your account...": "Création du compte…",
      "Account created. Redirecting...": "Compte créé. Redirection…",
      "Account created. Please check your email and confirm your address before logging in.": "Compte créé. Consultez votre boîte mail et confirmez votre adresse avant de vous connecter.",
      "Enter your email address first, then select Forgot password.": "Saisissez d’abord votre adresse e-mail, puis cliquez sur « Mot de passe oublié ».",
      "Sending password reset email...": "Envoi de l’e-mail de réinitialisation…",
      "If an account exists for this address, a password reset email has been sent.": "Si un compte associé à cette adresse existe, un e-mail de réinitialisation a été envoyé.",
      "关闭提示": "Fermer le message",
      "该单词已存在；保存时会为它添加所选分类。": "Ce mot existe déjà ; la catégorie sélectionnée lui sera associée lors de l’enregistrement.",
      "暂时无法查重，请检查网络后重试。": "Vérification des doublons impossible. Vérifiez votre connexion et réessayez.",
      "先补充完整信息哦！": "Veuillez compléter les informations !",
      "请填写单词和释义。": "Veuillez saisir le mot et sa définition.",
      "成功！离大师又进一步！": "Bravo ! Un pas de plus vers la maîtrise !",
      "分类已更新！": "Catégorie mise à jour !",
      "这个单词已经在词库中，所选分类无需重复添加。": "Ce mot figure déjà dans votre lexique ; aucune association supplémentaire n’est nécessaire.",
      "再检查一下！": "Veuillez vérifier les informations.",
      "请确认单词和释义都已填写。": "Vérifiez que le mot et sa définition sont renseignés.",
      "哎呀，保存没有成功！": "Oups, l’enregistrement a échoué !",
      "请检查网络连接或稍后重试。": "Vérifiez votre connexion ou réessayez plus tard.",
      "文件读取组件暂不可用！": "Le composant de lecture du fichier est indisponible.",
      "请刷新页面后重试。": "Actualisez la page et réessayez.",
      "这次导入遇到一点小麻烦！": "Un petit problème est survenu lors de l’importation !",
      "请确认文件格式、登录状态及网络连接后重试。": "Vérifiez le format du fichier, votre connexion et votre session, puis réessayez.",
    }
  };


  Object.assign(dictionaries.zh, {
    "LEXIQUE - Training Session":"LEXIQUE - 训练课程","LEXIQUE - Library":"LEXIQUE - 词库","LEXIQUE - Study":"LEXIQUE - 学习","LEXIQUE - Import":"LEXIQUE - 导入",
    "Statistics | LEXIQUE":"学习统计 | LEXIQUE","Settings | LEXIQUE":"设置 | LEXIQUE","Account | LEXIQUE":"账户 | LEXIQUE",
    "Study training setup":"学习训练设置","Study session highlights":"学习环节重点","Account actions":"账户操作",
    "Search vocabulary":"搜索词汇","Search vocabulary":"搜索词汇","0 Words":"0 个单词","0 Days":"0 天"
  });
  Object.assign(dictionaries.fr, {
    "LEXIQUE - Training Session":"LEXIQUE - Séance d’entraînement","LEXIQUE - Library":"LEXIQUE - Lexique","LEXIQUE - Study":"LEXIQUE - Apprentissage","LEXIQUE - Import":"LEXIQUE - Importer",
    "Statistics | LEXIQUE":"Statistiques | LEXIQUE","Settings | LEXIQUE":"Paramètres | LEXIQUE","Account | LEXIQUE":"Compte | LEXIQUE",
    "Study training setup":"Configuration de l’entraînement","Study session highlights":"Points clés de la séance","Account actions":"Actions du compte"
  });


  Object.assign(dictionaries.zh, {
  "Daily Featured Word": "每日精选词汇",
  "Daily Reading": "每日阅读",
  "Daily Listening": "每日听力",
  "Supported formats:": "支持的格式：",
  "Excel (.xlsx) / CSV (.csv)": "Excel（.xlsx）/ CSV（.csv）",
  "Required Data Format": "所需数据格式",
  "Your file should include the following fields:": "文件应包含以下字段：",
  "Import History": "导入历史",
  "No recent imports.": "暂无导入记录。",
  "Search vocabulary": "搜索词汇",
  "Search vocabulary...": "搜索词汇…",
  "Vocabulary List": "词汇列表",
  "All Vocabulary": "全部词汇",
  "Business French": "商务法语",
  "Legal French": "法律法语",
  "Daily French": "日常法语",
  "French proficiency goal": "法语能力目标",
  "Words stored in your Library": "词库中保存的单词",
  "Words rated Easy at least once": "至少被标记为 Easy 一次的单词",
  "Mastery Progress": "掌握进度",
  "Total Vocabulary": "词汇总量",
  "Words Mastered": "已掌握词汇",
  "Based on your Library": "根据你的词库统计",
  "By Level": "按等级",
  "By Category": "按分类",
  "Learning Activity": "学习活动",
  "Reviewed Today": "今日复习",
  "Mastered Today": "今日掌握",
  "Current Streak": "连续学习",
  "Unique words reviewed today": "今日复习的不重复单词",
  "New words marked as mastered": "今日新标记为掌握的单词",
  "Consecutive days of learning": "连续学习天数",
  "Appearance": "外观",
  "Display": "显示",
  "Learning": "学习",
  "Synchronization": "数据同步",
  "About": "关于",
  "Theme": "主题",
  "Light": "浅色",
  "Dark": "深色",
  "Accent Color": "主题颜色",
  "Green": "绿色",
  "Blue": "蓝色",
  "Purple": "紫色",
  "Orange": "橙色",
  "English Font": "英文字体",
  "French Font": "法文字体",
  "Chinese Font": "中文字体",
  "Interface Language": "界面语言",
  "Show IPA": "显示国际音标",
  "Show Part of Speech": "显示词性",
  "Show Example Sentence": "显示例句",
  "Card Density": "卡片密度",
  "Comfortable": "舒适",
  "Compact": "紧凑",
  "Daily Goal": "每日目标",
  "Review Reminder": "复习提醒",
  "On": "开启",
  "Off": "关闭",
  "Review Order": "复习顺序",
  "Newest First": "最新优先",
  "Oldest First": "最早优先",
  "Random": "随机",
  "Cloud Status": "云端状态",
  "Connected": "已连接",
  "Last Sync": "上次同步",
  "Sync Now": "立即同步",
  "Import Vocabulary": "导入词汇",
  "Export Vocabulary": "导出词汇",
  "Download Backup": "下载备份",
  "Version": "版本",
  "Platform": "平台",
  "Developer": "开发者",
  "Account": "账户"
});
  Object.assign(dictionaries.fr, {
  "Daily Featured Word": "Mot du jour",
  "Daily Reading": "Lecture du jour",
  "Daily Listening": "Écoute du jour",
  "Supported formats:": "Formats acceptés :",
  "Excel (.xlsx) / CSV (.csv)": "Excel (.xlsx) / CSV (.csv)",
  "Required Data Format": "Format de données requis",
  "Your file should include the following fields:": "Votre fichier doit contenir les champs suivants :",
  "Import History": "Historique des importations",
  "No recent imports.": "Aucune importation récente.",
  "Search vocabulary": "Rechercher dans le vocabulaire",
  "Search vocabulary...": "Rechercher un mot…",
  "Vocabulary List": "Liste de vocabulaire",
  "All Vocabulary": "Tout le vocabulaire",
  "Business French": "Français des affaires",
  "Legal French": "Français juridique",
  "Daily French": "Français courant",
  "French proficiency goal": "Objectif de niveau en français",
  "Words stored in your Library": "Mots enregistrés dans votre lexique",
  "Words rated Easy at least once": "Mots évalués « Facile » au moins une fois",
  "Mastery Progress": "Progression de la maîtrise",
  "Total Vocabulary": "Vocabulaire total",
  "Words Mastered": "Mots maîtrisés",
  "Based on your Library": "Selon votre lexique",
  "By Level": "Par niveau",
  "By Category": "Par catégorie",
  "Learning Activity": "Activité d’apprentissage",
  "Reviewed Today": "Révisés aujourd’hui",
  "Mastered Today": "Maîtrisés aujourd’hui",
  "Current Streak": "Série actuelle",
  "Unique words reviewed today": "Nombre de mots différents révisés aujourd’hui",
  "New words marked as mastered": "Nouveaux mots marqués comme maîtrisés aujourd’hui",
  "Consecutive days of learning": "Nombre de jours consécutifs d’apprentissage",
  "Appearance": "Apparence",
  "Display": "Affichage",
  "Learning": "Apprentissage",
  "Synchronization": "Synchronisation",
  "About": "À propos",
  "Theme": "Thème",
  "Light": "Clair",
  "Dark": "Sombre",
  "Accent Color": "Couleur d’accentuation",
  "Green": "Vert",
  "Blue": "Bleu",
  "Purple": "Violet",
  "Orange": "Orange",
  "English Font": "Police anglaise",
  "French Font": "Police française",
  "Chinese Font": "Police chinoise",
  "Interface Language": "Langue de l’interface",
  "Show IPA": "Afficher l’API",
  "Show Part of Speech": "Afficher la catégorie grammaticale",
  "Show Example Sentence": "Afficher les exemples",
  "Card Density": "Densité des cartes",
  "Comfortable": "Aérée",
  "Compact": "Compacte",
  "Daily Goal": "Objectif quotidien",
  "Review Reminder": "Rappel de révision",
  "On": "Activé",
  "Off": "Désactivé",
  "Review Order": "Ordre de révision",
  "Newest First": "Les plus récents d’abord",
  "Oldest First": "Les plus anciens d’abord",
  "Random": "Aléatoire",
  "Cloud Status": "État du cloud",
  "Connected": "Connecté",
  "Last Sync": "Dernière synchronisation",
  "Sync Now": "Synchroniser",
  "Import Vocabulary": "Importer du vocabulaire",
  "Export Vocabulary": "Exporter le vocabulaire",
  "Download Backup": "Télécharger une sauvegarde",
  "Version": "Version",
  "Platform": "Plateforme",
  "Developer": "Développeur",
  "Account": "Compte"
});


  Object.assign(dictionaries.zh, {
  "FOCUS MODE": "专注模式",
  "Back to Study setup": "返回学习设置",
  "ALL VOCABULARY": "全部词汇",
  "Flashcards": "单词卡",
  "Vocabulary practice": "词汇练习",
  "CHOOSE THE CORRECT MEANING": "选择正确释义",
  "Select the Chinese meaning that best matches this French word.": "选择与该法语单词最匹配的中文释义。",
  "WRITE THE FRENCH WORD": "写出法语单词",
  "Read the Chinese meaning and write the French word from memory.": "阅读中文释义，并凭记忆写出对应的法语单词。",
  "Your answer in French": "你的法语答案",
  "Check answer": "检查答案",
  "LISTEN AND IDENTIFY THE FRENCH WORD": "听音并辨认法语单词",
  "Play pronunciation": "播放发音",
  "Listen carefully. The French word will not appear until you answer.": "请仔细听，在作答前不会显示法语单词。",
  "Which French word did you hear?": "你听到的是哪个法语单词？",
  "Meaning choices": "释义选项",
  "French word choices": "法语单词选项",
  "Accuracy": "正确率",
  "Reviewed": "已复习",
  "Time": "用时",
  "Back to Study": "返回学习页面",
  "You have finished this study session.": "你已完成本次学习。",
  "Try to recall the meaning before revealing the answer.": "请先回忆单词释义，再显示答案。",
  "Flashcard practice": "单词卡练习",
  "Multiple choice practice": "选择题练习",
  "Active recall practice": "主动回忆练习",
  "Listening comprehension practice": "听力理解练习",
  "How well did you remember this word?": "你对这个单词的记忆程度如何？",
  "Your rating guides the next card in this session.": "你的评价将用于安排本次学习。",
  "Loading your personal vocabulary and review schedule…": "正在加载个人词库和复习计划…",
  "Vocabulary loaded. Run the Supabase migration to activate long-term review scheduling.": "词汇已加载。请运行 Supabase 数据库迁移以启用长期复习计划。",
  "Vocabulary loaded, but review schedules could not be retrieved.": "词汇已加载，但无法获取复习计划。",
  "words available": "个可用单词",
  "Unable to load vocabulary. Please refresh and try again.": "无法加载词汇，请刷新页面重试。",
  "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.": "选择释义模式至少需要两条释义不同的词汇记录。请添加更多单词后重试。",
  "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.": "听音选词模式至少需要两个不同的法语单词。请添加更多单词后重试。",
  "No words match this selection. Return to Study and try another category or study focus.": "没有符合当前条件的单词。请返回学习页面，更换分类或学习范围。",
  "Source: ": "来源：",
  "Audio source": "音频来源",
  "Preparing audio…": "正在准备音频…",
  "Preparing pronunciation…": "正在准备发音…",
  "Replay pronunciation": "重新播放发音",
  "Playing pronunciation…": "正在播放发音…",
  "Audio is ready. Tap Replay pronunciation to listen.": "音频已准备好，点击“重新播放发音”即可收听。",
  "Listen again or choose the word you heard.": "可以再次收听，或选择你听到的单词。",
  "The audio file could not be loaded. Please check the Supabase Storage bucket.": "音频文件加载失败，请检查 Supabase Storage 存储桶。",
  "Audio unavailable": "音频不可用",
  "No French audio could be found for this word.": "未能找到该单词的法语发音。",
  "Pronunciation is still loading. Please wait until it is ready.": "发音仍在加载，请稍候。",
  "Enter your French answer first.": "请先输入法语答案。",
  "Correct — your spelling is right.": "正确！拼写无误。",
  "Correct — well done.": "回答正确，做得好！",
  "Correct — well heard.": "听辨正确！"
});
  Object.assign(dictionaries.fr, {
  "FOCUS MODE": "MODE CONCENTRATION",
  "Back to Study setup": "Retour à la configuration",
  "ALL VOCABULARY": "TOUT LE VOCABULAIRE",
  "Flashcards": "Cartes mémoire",
  "Vocabulary practice": "Entraînement au vocabulaire",
  "CHOOSE THE CORRECT MEANING": "CHOISISSEZ LA BONNE SIGNIFICATION",
  "Select the Chinese meaning that best matches this French word.": "Sélectionnez la définition chinoise correspondant le mieux à ce mot français.",
  "WRITE THE FRENCH WORD": "ÉCRIVEZ LE MOT FRANÇAIS",
  "Read the Chinese meaning and write the French word from memory.": "Lisez la définition chinoise et écrivez le mot français de mémoire.",
  "Your answer in French": "Votre réponse en français",
  "Check answer": "Vérifier la réponse",
  "LISTEN AND IDENTIFY THE FRENCH WORD": "ÉCOUTEZ ET IDENTIFIEZ LE MOT FRANÇAIS",
  "Play pronunciation": "Écouter la prononciation",
  "Listen carefully. The French word will not appear until you answer.": "Écoutez attentivement. Le mot français ne s’affichera qu’après votre réponse.",
  "Which French word did you hear?": "Quel mot français avez-vous entendu ?",
  "Meaning choices": "Choix de définitions",
  "French word choices": "Choix de mots français",
  "Accuracy": "Précision",
  "Reviewed": "Révisés",
  "Time": "Durée",
  "Back to Study": "Retour à l’apprentissage",
  "You have finished this study session.": "Vous avez terminé cette séance.",
  "Try to recall the meaning before revealing the answer.": "Essayez de retrouver le sens avant d’afficher la réponse.",
  "Flashcard practice": "Exercice avec cartes mémoire",
  "Multiple choice practice": "Exercice à choix multiple",
  "Active recall practice": "Exercice de rappel actif",
  "Listening comprehension practice": "Exercice de compréhension orale",
  "How well did you remember this word?": "Dans quelle mesure avez-vous mémorisé ce mot ?",
  "Your rating guides the next card in this session.": "Votre évaluation détermine la suite de cette séance.",
  "Loading your personal vocabulary and review schedule…": "Chargement de votre vocabulaire personnel et du calendrier des révisions…",
  "Vocabulary loaded. Run the Supabase migration to activate long-term review scheduling.": "Vocabulaire chargé. Exécutez la migration Supabase pour activer la planification des révisions à long terme.",
  "Vocabulary loaded, but review schedules could not be retrieved.": "Vocabulaire chargé, mais impossible de récupérer le calendrier des révisions.",
  "Unable to load vocabulary. Please refresh and try again.": "Impossible de charger le vocabulaire. Actualisez la page et réessayez.",
  "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.": "Le choix multiple nécessite au moins deux entrées avec des définitions différentes. Ajoutez des mots, puis réessayez.",
  "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.": "La compréhension orale nécessite au moins deux mots français différents. Ajoutez des mots, puis réessayez.",
  "No words match this selection. Return to Study and try another category or study focus.": "Aucun mot ne correspond à cette sélection. Revenez à l’apprentissage et choisissez une autre catégorie ou un autre objectif.",
  "Source: ": "Source : ",
  "Audio source": "Source audio",
  "Preparing audio…": "Préparation de l’audio…",
  "Preparing pronunciation…": "Préparation de la prononciation…",
  "Replay pronunciation": "Réécouter la prononciation",
  "Playing pronunciation…": "Lecture de la prononciation…",
  "Audio is ready. Tap Replay pronunciation to listen.": "L’audio est prêt. Cliquez sur « Réécouter la prononciation » pour l’écouter.",
  "Listen again or choose the word you heard.": "Réécoutez ou choisissez le mot entendu.",
  "The audio file could not be loaded. Please check the Supabase Storage bucket.": "Impossible de charger le fichier audio. Vérifiez le stockage Supabase.",
  "Audio unavailable": "Audio indisponible",
  "No French audio could be found for this word.": "Aucun audio français n’a été trouvé pour ce mot.",
  "Pronunciation is still loading. Please wait until it is ready.": "La prononciation est en cours de chargement. Veuillez patienter.",
  "Enter your French answer first.": "Saisissez d’abord votre réponse en français.",
  "Correct — your spelling is right.": "Correct ! L’orthographe est exacte.",
  "Correct — well done.": "Bonne réponse ! Bravo.",
  "Correct — well heard.": "Bonne réponse ! Vous avez bien entendu."
});


  Object.assign(dictionaries.zh, {
  "French Vocabulary Learning Platform": "法语词汇学习平台",
  "Words Learned": "已学习词汇",
  "Today's Review": "今日复习",
  "Memory Streak": "连续学习",
  "Level": "当前等级",
  "HOME": "首页",
  "LIBRARY": "词库",
  "STUDY": "学习",
  "IMPORT": "导入",
  "STATISTICS": "统计",
  "SETTINGS": "设置",
  "Daily Featured Word": "每日精选词汇",
  "Persistent, persevering": "坚持不懈的；锲而不舍的",
  "Category: DALF C1 Vocabulary": "分类：DALF C1 词汇",
  "READING PRACTICE": "阅读练习",
  "LISTENING PRACTICE": "听力练习",
  "DAILY TARGET": "每日目标",
  "WORDS": "个单词",
  "Daily Learning Goal": "每日学习目标",
  "Daily learning goal progress": "每日学习目标进度",
  "0% completed": "已完成 0%",
  "YOUR LEARNING OVERVIEW": "学习概览",
  "Learning Statistics": "学习统计",
  "A clear view of your vocabulary progress.": "清晰了解你的词汇学习进度。",
  "CURRENT LEARNING PATH": "当前学习路径",
  "French proficiency goal": "法语能力目标",
  "Total Vocabulary": "词汇总量",
  "Words stored in your Library": "词库中保存的单词数量",
  "Words Mastered": "已掌握词汇",
  "Words rated Easy at least once": "至少被标记为“简单”一次的单词",
  "Mastery Progress": "掌握进度",
  "YOUR COLLECTION": "你的词库",
  "Vocabulary Distribution": "词汇分布",
  "Based on your Library": "根据你的词库统计",
  "By Level": "按等级",
  "By Category": "按分类",
  "DAILY PRACTICE": "每日练习",
  "Learning Activity": "学习活动",
  "Reviewed Today": "今日复习",
  "Mastered Today": "今日掌握",
  "Current Streak": "连续学习",
  "Unique words reviewed today": "今日复习的不重复单词数",
  "New words marked as mastered": "今日新标记为已掌握的单词数",
  "Consecutive days of learning": "连续学习天数",
  "3,000 mastered words": "3,000 个已掌握单词",
  "Import and organize your vocabulary database.": "导入并整理你的词汇库。",
  "Add New Vocabulary": "添加新词汇",
  "Create a new vocabulary entry manually.": "手动创建一条词汇记录。",
  "Word": "单词",
  "Meaning": "释义",
  "Select Category": "选择分类",
  "Select Level": "选择等级",
  "+ Add Word": "添加单词",
  "Upload Vocabulary File": "上传词汇文件",
  "Upload your vocabulary list to add new words into LEXIQUE.": "上传词汇表，将新单词添加到 LEXIQUE。",
  "+ Choose Vocabulary File": "选择词汇文件",
  "Supported formats:": "支持的文件格式：",
  "Excel (.xlsx) / CSV (.csv)": "Excel（.xlsx）/ CSV（.csv）",
  "Required Data Format": "所需数据格式",
  "Your file should include the following fields:": "文件应包含以下字段：",
  "Import History": "导入历史",
  "No recent imports.": "暂无导入记录。",
  "Settings": "设置",
  "Appearance": "外观",
  "Theme": "主题",
  "Light": "浅色",
  "Dark": "深色",
  "Accent Color": "主题颜色",
  "Green": "绿色",
  "Blue": "蓝色",
  "Purple": "紫色",
  "Orange": "橙色",
  "English Font": "英文字体",
  "French Font": "法文字体",
  "Chinese Font": "中文字体",
  "Language": "语言",
  "Interface Language": "界面语言",
  "Display": "显示",
  "Show IPA": "显示国际音标",
  "Show Part of Speech": "显示词性",
  "Show Example Sentence": "显示例句",
  "Card Density": "卡片密度",
  "Comfortable": "舒适",
  "Compact": "紧凑",
  "Learning": "学习",
  "Daily Goal": "每日目标",
  "Review Reminder": "复习提醒",
  "On": "开启",
  "Off": "关闭",
  "Review Order": "复习顺序",
  "Newest First": "最新优先",
  "Oldest First": "最早优先",
  "Random": "随机",
  "Synchronization": "数据同步",
  "Cloud Status": "云端状态",
  "Connected": "已连接",
  "Last Sync": "上次同步",
  "Sync Now": "立即同步",
  "Library": "词库",
  "Import Vocabulary": "导入词汇",
  "Export Vocabulary": "导出词汇",
  "Download Backup": "下载备份",
  "About": "关于",
  "Version": "版本",
  "Vocabulary": "词汇量",
  "Platform": "平台",
  "Developer": "开发者",
  "YOUR DAILY PRACTICE": "每日练习",
  "Build lasting vocabulary, one word at a time.": "每天积累词汇，逐步夯实基础。",
  "Ready to study?": "准备好开始学习了吗？",
  "Choose a collection and set the length of your session.": "选择词汇分类并设置本次学习数量。",
  "Collection": "词汇分类",
  "All Vocabulary": "全部词汇",
  "Words per session": "本次学习数量",
  "10 words": "10 个单词",
  "20 words": "20 个单词",
  "All available words": "全部可用单词",
  "Start studying": "开始学习",
  "Loading your vocabulary…": "正在加载词汇…",
  "No vocabulary yet. Add words in Import to begin.": "词库为空，请先前往导入页面添加词汇。",
  "LEARN": "学习",
  "BY DOING": "实践",
  "LEXIQUE PRESENTS · YOUR DAILY PRACTICE": "LEXIQUE 呈现 · 每日练习",
  "VOCABULARY": "词汇",
  "TRAINING!": "训练！",
  "One session. A handful of words. A stronger French vocabulary.": "一次训练，掌握一组词汇，让法语词汇量更进一步。",
  "THINK": "思考",
  "REMEMBER": "记忆",
  "MASTER": "掌握",
  "MISSION CONTROL": "训练设置",
  "SET YOUR SESSION": "设置本次训练",
  "Ready for a new challenge?": "准备迎接新的挑战了吗？",
  "Choose what to practise and how many words to take on.": "选择训练内容和本次练习的单词数量。",
  "Training mode": "训练模式",
  "Flashcards · Recognition": "单词卡 · 识记",
  "Multiple choice": "选择释义",
  "Active recall · Type the word": "主动回忆 · 根据释义写单词",
  "Listening · Identify the word": "听音选词",
  "Study focus": "学习范围",
  "All words": "全部单词",
  "Due for review": "待复习",
  "New words": "新词",
  "Needs practice": "需要加强",
  "START TRAINING": "开始训练",
  "FOCUS MODE": "专注模式",
  "Back to Study setup": "返回学习设置",
  "ALL VOCABULARY": "全部词汇",
  "Flashcards": "单词卡",
  "Vocabulary practice": "词汇练习",
  "CHOOSE THE CORRECT MEANING": "选择正确释义",
  "Select the Chinese meaning that best matches this French word.": "选择与该法语单词最匹配的中文释义。",
  "WRITE THE FRENCH WORD": "写出法语单词",
  "Read the Chinese meaning and write the French word from memory.": "阅读中文释义，并凭记忆写出对应的法语单词。",
  "Your answer in French": "你的法语答案",
  "Check answer": "检查答案",
  "LISTEN AND IDENTIFY THE FRENCH WORD": "听音并辨认法语单词",
  "Play pronunciation": "播放发音",
  "Listen carefully. The French word will not appear until you answer.": "请仔细听，在作答前不会显示法语单词。",
  "Which French word did you hear?": "你听到的是哪个法语单词？",
  "Meaning choices": "释义选项",
  "French word choices": "法语单词选项",
  "Accuracy": "正确率",
  "Reviewed": "已复习",
  "Time": "用时",
  "Back to Study": "返回学习页面",
  "You have finished this study session.": "你已完成本次学习。",
  "Try to recall the meaning before revealing the answer.": "请先回忆单词释义，再显示答案。",
  "Flashcard practice": "单词卡练习",
  "Multiple choice practice": "选择题练习",
  "Active recall practice": "主动回忆练习",
  "Listening comprehension practice": "听力理解练习",
  "How well did you remember this word?": "你对这个单词的记忆程度如何？",
  "Your rating guides the next card in this session.": "你的评价将用于安排本次学习。",
  "Exit session": "退出本次学习",
  "FRENCH WORD": "法语单词",
  "Reveal meaning": "显示释义",
  "MEANING": "释义",
  "SESSION COMPLETE": "本次学习完成",
  "Well done.": "做得好！",
  "Study again": "再次学习",
  "Welcome to LEXIQUE": "欢迎使用 LEXIQUE",
  "Sign in to access your personal vocabulary library and learning progress.": "登录以访问个人词库和学习进度。",
  "Log in": "登录",
  "Sign up": "注册",
  "Email": "电子邮箱",
  "Password": "密码",
  "Create account": "创建账户",
  "Forgot password?": "忘记密码？",
  "Back to Home": "返回首页",
  "Signing in...": "正在登录…",
  "Login successful. Redirecting...": "登录成功，正在跳转…",
  "Creating your account...": "正在创建账户…",
  "Account created. Redirecting...": "账户创建成功，正在跳转…",
  "Account created. Please check your email and confirm your address before logging in.": "账户已创建。请检查邮箱并完成验证后再登录。",
  "Enter your email address first, then select Forgot password.": "请先输入电子邮箱，再点击“忘记密码”。",
  "Sending password reset email...": "正在发送密码重置邮件…",
  "If an account exists for this address, a password reset email has been sent.": "如果该邮箱对应的账户存在，密码重置邮件已发送。",
  "LOG IN / SIGN UP": "登录 / 注册",
  "SIGNED IN": "已登录",
  "LOG OUT": "退出登录",
  "LOGGING OUT…": "正在退出…",
  "Account actions": "账户操作",
  "Study training setup": "学习训练设置",
  "Study session highlights": "学习环节重点",
  "Search vocabulary": "搜索词汇",
  "Search vocabulary...": "搜索词汇…",
  "Vocabulary List": "词汇列表",
  "0 Words": "0 个单词",
  "0 Days": "0 天",
  "0 days": "0 天",
  "1 day": "1 天",
  " days": " 天",
  " day": " 天",
  "Business French": "商务法语",
  "Legal French": "法律法语",
  "Daily French": "日常法语",
  "DELF A1": "DELF A1",
  "DELF A2": "DELF A2",
  "DELF B1": "DELF B1",
  "DELF B2": "DELF B2",
  "DALF C1": "DALF C1",
  "DALF C2": "DALF C2",
  "Unable to load vocabulary. Please refresh and try again.": "无法加载词汇，请刷新页面重试。",
  "No words found in this category.": "此分类下没有单词。",
  "No words match your search in this category.": "此分类中没有符合搜索条件的单词。",
  "There are no words in this category yet.": "此分类下暂时没有单词。",
  "No vocabulary recorded yet.": "尚未记录词汇。",
  "Statistics could not be loaded. Please refresh the page.": "无法加载学习统计，请刷新页面。",
  "Not quite. Your answer: ": "不完全正确。你的答案：",
  "Correct spelling: ": "正确拼写：",
  "Correct — your spelling is right.": "正确！拼写无误。",
  "Not quite. Correct meaning: ": "不完全正确。正确释义：",
  "Correct — well done.": "回答正确，做得好！",
  "Correct — well heard.": "听辨正确！",
  "Not quite. The word you heard was ": "不完全正确。你听到的单词是",
  "Enter your French answer first.": "请先输入法语答案。",
  "Loading your personal vocabulary and review schedule…": "正在加载个人词库和复习计划…",
  "Vocabulary loaded. Run the Supabase migration to activate long-term review scheduling.": "词汇已加载。请运行 Supabase 数据库迁移以启用长期复习计划。",
  "Vocabulary loaded, but review schedules could not be retrieved.": "词汇已加载，但无法获取复习计划。",
  "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.": "选择释义模式至少需要两条释义不同的词汇记录。请添加更多单词后重试。",
  "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.": "听音选词模式至少需要两个不同的法语单词。请添加更多单词后重试。",
  "No words match this selection. Return to Study and try another category or study focus.": "没有符合当前条件的单词。请返回学习页面，更换分类或学习范围。",
  "Preparing audio…": "正在准备音频…",
  "Preparing pronunciation…": "正在准备发音…",
  "Replay pronunciation": "重新播放发音",
  "Playing pronunciation…": "正在播放发音…",
  "Audio is ready. Tap Replay pronunciation to listen.": "音频已准备好，点击“重新播放发音”即可收听。",
  "Listen again or choose the word you heard.": "可以再次收听，或选择你听到的单词。",
  "The audio file could not be loaded. Please check the Supabase Storage bucket.": "音频文件加载失败，请检查 Supabase Storage 存储桶。",
  "Audio unavailable": "音频不可用",
  "No French audio could be found for this word.": "未能找到该单词的法语发音。",
  "Pronunciation is still loading. Please wait until it is ready.": "发音仍在加载，请稍候。",
  "The browser blocked audio playback. Check site sound permissions and try again.": "浏览器阻止了音频播放，请检查网站声音权限后重试。",
  "The browser could not start audio playback. Check site sound permissions.": "浏览器无法启动音频播放，请检查网站声音权限。",
  "Ratings: ": "评价统计：",
  ". Your next reviews have been scheduled.": "。已安排后续复习。",
  ". Run the database migration to save review schedules.": "。请运行数据库迁移以保存复习计划。"
});
  Object.assign(dictionaries.fr, {
  "French Vocabulary Learning Platform": "Plateforme d’apprentissage du vocabulaire français",
  "Words Learned": "Mots appris",
  "Today's Review": "Révisions du jour",
  "Memory Streak": "Série d’apprentissage",
  "Level": "Niveau",
  "HOME": "ACCUEIL",
  "LIBRARY": "LEXIQUE",
  "STUDY": "APPRENTISSAGE",
  "IMPORT": "IMPORTER",
  "STATISTICS": "STATISTIQUES",
  "SETTINGS": "PARAMÈTRES",
  "Daily Featured Word": "Mot du jour",
  "Persistent, persevering": "Persévérant, tenace",
  "Category: DALF C1 Vocabulary": "Catégorie : vocabulaire DALF C1",
  "READING PRACTICE": "EXERCICE DE LECTURE",
  "LISTENING PRACTICE": "EXERCICE D’ÉCOUTE",
  "DAILY TARGET": "OBJECTIF QUOTIDIEN",
  "WORDS": "MOTS",
  "Daily Learning Goal": "Objectif d’apprentissage quotidien",
  "Daily learning goal progress": "Progression de l’objectif quotidien",
  "0% completed": "0 % terminé",
  "YOUR LEARNING OVERVIEW": "VOTRE PROGRESSION",
  "Learning Statistics": "Statistiques d’apprentissage",
  "A clear view of your vocabulary progress.": "Une vue d’ensemble de votre progression en vocabulaire.",
  "CURRENT LEARNING PATH": "PARCOURS D’APPRENTISSAGE ACTUEL",
  "French proficiency goal": "Objectif de niveau en français",
  "Total Vocabulary": "Vocabulaire total",
  "Words stored in your Library": "Mots enregistrés dans votre lexique",
  "Words Mastered": "Mots maîtrisés",
  "Words rated Easy at least once": "Mots évalués « Facile » au moins une fois",
  "Mastery Progress": "Progression de la maîtrise",
  "YOUR COLLECTION": "VOTRE LEXIQUE",
  "Vocabulary Distribution": "Répartition du vocabulaire",
  "Based on your Library": "Selon votre lexique",
  "By Level": "Par niveau",
  "By Category": "Par catégorie",
  "DAILY PRACTICE": "PRATIQUE QUOTIDIENNE",
  "Learning Activity": "Activité d’apprentissage",
  "Reviewed Today": "Révisés aujourd’hui",
  "Mastered Today": "Maîtrisés aujourd’hui",
  "Current Streak": "Série actuelle",
  "Unique words reviewed today": "Mots différents révisés aujourd’hui",
  "New words marked as mastered": "Nouveaux mots marqués comme maîtrisés",
  "Consecutive days of learning": "Nombre de jours consécutifs d’apprentissage",
  "3,000 mastered words": "3 000 mots maîtrisés",
  "Import and organize your vocabulary database.": "Importez et organisez votre base de vocabulaire.",
  "Add New Vocabulary": "Ajouter du vocabulaire",
  "Create a new vocabulary entry manually.": "Créer manuellement une nouvelle entrée de vocabulaire.",
  "Word": "Mot",
  "Meaning": "Définition",
  "Select Category": "Choisir une catégorie",
  "Select Level": "Choisir un niveau",
  "+ Add Word": "+ Ajouter un mot",
  "Upload Vocabulary File": "Importer un fichier de vocabulaire",
  "Upload your vocabulary list to add new words into LEXIQUE.": "Importez votre liste de vocabulaire pour ajouter des mots dans LEXIQUE.",
  "+ Choose Vocabulary File": "+ Choisir un fichier de vocabulaire",
  "Supported formats:": "Formats acceptés :",
  "Excel (.xlsx) / CSV (.csv)": "Excel (.xlsx) / CSV (.csv)",
  "Required Data Format": "Format de données requis",
  "Your file should include the following fields:": "Votre fichier doit contenir les champs suivants :",
  "Import History": "Historique des importations",
  "No recent imports.": "Aucune importation récente.",
  "Settings": "Paramètres",
  "Appearance": "Apparence",
  "Theme": "Thème",
  "Light": "Clair",
  "Dark": "Sombre",
  "Accent Color": "Couleur d’accentuation",
  "Green": "Vert",
  "Blue": "Bleu",
  "Purple": "Violet",
  "Orange": "Orange",
  "English Font": "Police anglaise",
  "French Font": "Police française",
  "Chinese Font": "Police chinoise",
  "Language": "Langue",
  "Interface Language": "Langue de l’interface",
  "Display": "Affichage",
  "Show IPA": "Afficher l’API",
  "Show Part of Speech": "Afficher la catégorie grammaticale",
  "Show Example Sentence": "Afficher les exemples",
  "Card Density": "Densité des cartes",
  "Comfortable": "Aérée",
  "Compact": "Compacte",
  "Learning": "Apprentissage",
  "Daily Goal": "Objectif quotidien",
  "Review Reminder": "Rappel de révision",
  "On": "Activé",
  "Off": "Désactivé",
  "Review Order": "Ordre de révision",
  "Newest First": "Les plus récents d’abord",
  "Oldest First": "Les plus anciens d’abord",
  "Random": "Aléatoire",
  "Synchronization": "Synchronisation",
  "Cloud Status": "État du cloud",
  "Connected": "Connecté",
  "Last Sync": "Dernière synchronisation",
  "Sync Now": "Synchroniser",
  "Library": "Lexique",
  "Import Vocabulary": "Importer du vocabulaire",
  "Export Vocabulary": "Exporter le vocabulaire",
  "Download Backup": "Télécharger une sauvegarde",
  "About": "À propos",
  "Version": "Version",
  "Vocabulary": "Vocabulaire",
  "Platform": "Plateforme",
  "Developer": "Développeur",
  "YOUR DAILY PRACTICE": "VOTRE PRATIQUE QUOTIDIENNE",
  "Build lasting vocabulary, one word at a time.": "Enrichissez durablement votre vocabulaire, un mot à la fois.",
  "Ready to study?": "Prêt à commencer ?",
  "Choose a collection and set the length of your session.": "Choisissez une collection et définissez la durée de votre séance.",
  "Collection": "Collection",
  "All Vocabulary": "Tout le vocabulaire",
  "Words per session": "Nombre de mots par séance",
  "10 words": "10 mots",
  "20 words": "20 mots",
  "All available words": "Tous les mots disponibles",
  "Start studying": "Commencer à étudier",
  "Loading your vocabulary…": "Chargement du vocabulaire…",
  "No vocabulary yet. Add words in Import to begin.": "Votre lexique est vide. Ajoutez des mots dans la section Importer pour commencer.",
  "LEARN": "APPRENDRE",
  "BY DOING": "EN PRATIQUANT",
  "LEXIQUE PRESENTS · YOUR DAILY PRACTICE": "LEXIQUE PRÉSENTE · VOTRE PRATIQUE QUOTIDIENNE",
  "VOCABULARY": "VOCABULAIRE",
  "TRAINING!": "ENTRAÎNEMENT !",
  "One session. A handful of words. A stronger French vocabulary.": "Une séance, quelques mots et un vocabulaire français plus riche.",
  "THINK": "RÉFLÉCHIR",
  "REMEMBER": "MÉMORISER",
  "MASTER": "MAÎTRISER",
  "MISSION CONTROL": "CENTRE DE CONTRÔLE",
  "SET YOUR SESSION": "CONFIGUREZ VOTRE SÉANCE",
  "Ready for a new challenge?": "Prêt à relever un nouveau défi ?",
  "Choose what to practise and how many words to take on.": "Choisissez les notions à travailler et le nombre de mots à réviser.",
  "Training mode": "Mode d’entraînement",
  "Flashcards · Recognition": "Cartes mémoire · Reconnaissance",
  "Multiple choice": "Choix multiple",
  "Active recall · Type the word": "Rappel actif · Écrire le mot",
  "Listening · Identify the word": "Compréhension orale · Identifier le mot",
  "Study focus": "Objectif de révision",
  "All words": "Tous les mots",
  "Due for review": "À réviser",
  "New words": "Nouveaux mots",
  "Needs practice": "À renforcer",
  "START TRAINING": "COMMENCER L’ENTRAÎNEMENT",
  "FOCUS MODE": "MODE CONCENTRATION",
  "Back to Study setup": "Retour à la configuration",
  "ALL VOCABULARY": "TOUT LE VOCABULAIRE",
  "Flashcards": "Cartes mémoire",
  "Vocabulary practice": "Entraînement au vocabulaire",
  "CHOOSE THE CORRECT MEANING": "CHOISISSEZ LA BONNE SIGNIFICATION",
  "Select the Chinese meaning that best matches this French word.": "Sélectionnez la définition chinoise correspondant le mieux à ce mot français.",
  "WRITE THE FRENCH WORD": "ÉCRIVEZ LE MOT FRANÇAIS",
  "Read the Chinese meaning and write the French word from memory.": "Lisez la définition chinoise et écrivez le mot français de mémoire.",
  "Your answer in French": "Votre réponse en français",
  "Check answer": "Vérifier la réponse",
  "LISTEN AND IDENTIFY THE FRENCH WORD": "ÉCOUTEZ ET IDENTIFIEZ LE MOT FRANÇAIS",
  "Play pronunciation": "Écouter la prononciation",
  "Listen carefully. The French word will not appear until you answer.": "Écoutez attentivement. Le mot français ne s’affichera qu’après votre réponse.",
  "Which French word did you hear ?": "Quel mot français avez-vous entendu ?",
  "Which French word did you hear?": "Quel mot français avez-vous entendu ?",
  "Meaning choices": "Choix de définitions",
  "French word choices": "Choix de mots français",
  "Accuracy": "Précision",
  "Reviewed": "Révisés",
  "Time": "Durée",
  "Back to Study": "Retour à l’apprentissage",
  "You have finished this study session.": "Vous avez terminé cette séance.",
  "Try to recall the meaning before revealing the answer.": "Essayez de retrouver le sens avant d’afficher la réponse.",
  "Flashcard practice": "Exercice avec cartes mémoire",
  "Multiple choice practice": "Exercice à choix multiple",
  "Active recall practice": "Exercice de rappel actif",
  "Listening comprehension practice": "Exercice de compréhension orale",
  "How well did you remember this word?": "Dans quelle mesure avez-vous mémorisé ce mot ?",
  "Your rating guides the next card in this session.": "Votre évaluation détermine la suite de cette séance.",
  "Exit session": "Quitter la séance",
  "FRENCH WORD": "MOT FRANÇAIS",
  "Reveal meaning": "Afficher le sens",
  "MEANING": "SIGNIFICATION",
  "SESSION COMPLETE": "SÉANCE TERMINÉE",
  "Well done.": "Bravo !",
  "Study again": "Recommencer",
  "Welcome to LEXIQUE": "Bienvenue sur LEXIQUE",
  "Sign in to access your personal vocabulary library and learning progress.": "Connectez-vous pour accéder à votre lexique personnel et à votre progression.",
  "Log in": "Se connecter",
  "Sign up": "S’inscrire",
  "Email": "Adresse e-mail",
  "Password": "Mot de passe",
  "Create account": "Créer un compte",
  "Forgot password?": "Mot de passe oublié ?",
  "Back to Home": "Retour à l’accueil",
  "Signing in...": "Connexion en cours…",
  "Login successful. Redirecting...": "Connexion réussie. Redirection…",
  "Creating your account...": "Création du compte…",
  "Account created. Redirecting...": "Compte créé. Redirection…",
  "Account created. Please check your email and confirm your address before logging in.": "Compte créé. Consultez votre boîte mail et confirmez votre adresse avant de vous connecter.",
  "Enter your email address first, then select Forgot password.": "Saisissez d’abord votre adresse e-mail, puis cliquez sur « Mot de passe oublié ».",
  "Sending password reset email...": "Envoi de l’e-mail de réinitialisation…",
  "If an account exists for this address, a password reset email has been sent.": "Si un compte associé à cette adresse existe, un e-mail de réinitialisation a été envoyé.",
  "LOG IN / SIGN UP": "CONNEXION / INSCRIPTION",
  "SIGNED IN": "CONNECTÉ",
  "LOG OUT": "SE DÉCONNECTER",
  "LOGGING OUT…": "DÉCONNEXION…",
  "Account actions": "Actions du compte",
  "Study training setup": "Configuration de l’entraînement",
  "Study session highlights": "Points clés de la séance",
  "Search vocabulary": "Rechercher dans le vocabulaire",
  "Search vocabulary...": "Rechercher un mot…",
  "Vocabulary List": "Liste de vocabulaire",
  "0 Words": "0 mot",
  "0 Days": "0 jour",
  "0 days": "0 jour",
  "1 day": "1 jour",
  " days": " jours",
  " day": " jour",
  "Business French": "Français des affaires",
  "Legal French": "Français juridique",
  "Daily French": "Français courant",
  "Unable to load vocabulary. Please refresh and try again.": "Impossible de charger le vocabulaire. Actualisez la page et réessayez.",
  "No words found in this category.": "Aucun mot dans cette catégorie.",
  "No words match your search in this category.": "Aucun mot ne correspond à votre recherche dans cette catégorie.",
  "There are no words in this category yet.": "Cette catégorie ne contient pas encore de mots.",
  "No vocabulary recorded yet.": "Aucun vocabulaire n’a encore été enregistré.",
  "Statistics could not be loaded. Please refresh the page.": "Impossible de charger les statistiques. Actualisez la page.",
  "Not quite. Your answer: ": "Pas tout à fait. Votre réponse : ",
  "Correct spelling: ": "Orthographe correcte : ",
  "Correct — your spelling is right.": "Correct ! L’orthographe est exacte.",
  "Not quite. Correct meaning: ": "Pas tout à fait. Sens correct : ",
  "Correct — well done.": "Bonne réponse ! Bravo.",
  "Correct — well heard.": "Bonne réponse ! Vous avez bien entendu.",
  "Not quite. The word you heard was ": "Pas tout à fait. Le mot entendu était ",
  "Enter your French answer first.": "Saisissez d’abord votre réponse en français.",
  "Loading your personal vocabulary and review schedule…": "Chargement de votre vocabulaire personnel et du calendrier des révisions…",
  "Vocabulary loaded. Run the Supabase migration to activate long-term review scheduling.": "Vocabulaire chargé. Exécutez la migration Supabase pour activer la planification des révisions à long terme.",
  "Vocabulary loaded, but review schedules could not be retrieved.": "Vocabulaire chargé, mais impossible de récupérer le calendrier des révisions.",
  "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.": "Le choix multiple nécessite au moins deux entrées avec des définitions différentes. Ajoutez des mots, puis réessayez.",
  "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.": "La compréhension orale nécessite au moins deux mots français différents. Ajoutez des mots, puis réessayez.",
  "No words match this selection. Return to Study and try another category or study focus.": "Aucun mot ne correspond à cette sélection. Revenez à l’apprentissage et choisissez une autre catégorie ou un autre objectif.",
  "Preparing audio…": "Préparation de l’audio…",
  "Preparing pronunciation…": "Préparation de la prononciation…",
  "Replay pronunciation": "Réécouter la prononciation",
  "Playing pronunciation…": "Lecture de la prononciation…",
  "Audio is ready. Tap Replay pronunciation to listen.": "L’audio est prêt. Cliquez sur « Réécouter la prononciation » pour l’écouter.",
  "Listen again or choose the word you heard.": "Réécoutez ou choisissez le mot entendu.",
  "The audio file could not be loaded. Please check the Supabase Storage bucket.": "Impossible de charger le fichier audio. Vérifiez le stockage Supabase.",
  "Audio unavailable": "Audio indisponible",
  "No French audio could be found for this word.": "Aucun audio français n’a été trouvé pour ce mot.",
  "Pronunciation is still loading. Please wait until it is ready.": "La prononciation est en cours de chargement. Veuillez patienter.",
  "Ratings: ": "Évaluations : ",
  ". Your next reviews have been scheduled.": ". Vos prochaines révisions ont été planifiées.",
  ". Run the database migration to save review schedules.": ". Exécutez la migration de la base de données pour enregistrer le calendrier des révisions."
});


  Object.assign(dictionaries.zh, {
    "Statistics | Lexique":"学习统计 | LEXIQUE",
    "LEXIQUE - Training Session":"LEXIQUE - 训练课程",
    "Active recall":"主动回忆",
    "Listening":"听力",
    "BUSINESS FRENCH":"商务法语",
    "LEGAL FRENCH":"法律法语",
    "DAILY FRENCH":"日常法语",
    "GENERAL":"通用",
    "Study session highlights":"学习环节重点",
    "Study training setup":"学习训练设置"
  });
  Object.assign(dictionaries.fr, {
    "Statistics | Lexique":"Statistiques | LEXIQUE",
    "Active recall":"Rappel actif",
    "Listening":"Compréhension orale",
    "BUSINESS FRENCH":"FRANÇAIS DES AFFAIRES",
    "LEGAL FRENCH":"FRANÇAIS JURIDIQUE",
    "DAILY FRENCH":"FRANÇAIS COURANT",
    "GENERAL":"GÉNÉRAL"
  });


  Object.assign(dictionaries.zh, {
  "🎨 Appearance": "🎨 外观",
  "🌐 Language": "🌐 语言",
  "🖥 Display": "🖥 显示",
  "📚 Learning": "📚 学习",
  "☁ Synchronization": "☁ 数据同步",
  "💾 Library": "💾 词库",
  "ℹ About": "ℹ 关于",
  "🟢 Connected": "🟢 已连接",
  "/ STUDY": "/ 学习",
  "← Back to Home": "← 返回首页",
  "/ 3,000 mastered words": "/ 3,000 个已掌握单词",
  "Loading vocabulary…": "正在加载词汇…"
});
  Object.assign(dictionaries.fr, {
  "🎨 Appearance": "🎨 Apparence",
  "🌐 Language": "🌐 Langue",
  "🖥 Display": "🖥 Affichage",
  "📚 Learning": "📚 Apprentissage",
  "☁ Synchronization": "☁ Synchronisation",
  "💾 Library": "💾 Lexique",
  "ℹ About": "ℹ À propos",
  "🟢 Connected": "🟢 Connecté",
  "/ STUDY": "/ APPRENTISSAGE",
  "← Back to Home": "← Retour à l’accueil",
  "/ 3,000 mastered words": "/ 3 000 mots maîtrisés",
  "Loading vocabulary…": "Chargement du vocabulaire…"
});

  const storageKey = "lexique_language";
  dictionaries.en = { ...(dictionaries.en || {}), ...{"关闭提示":"Close message","该单词已存在；保存时会为它添加所选分类。":"This word already exists; the selected category will be linked when saved.","暂时无法查重，请检查网络后重试。":"Duplicate check unavailable. Check your connection and try again.","先补充完整信息哦！":"Please complete the information!","请填写单词和释义。":"Enter both the word and its meaning.","成功！离大师又进一步！":"Success! One step closer to mastery!","分类已更新！":"Category updated!","这个单词已经在词库中，所选分类无需重复添加。":"This word is already in your library; no additional category link was needed.","再检查一下！":"Please check again.","请确认单词和释义都已填写。":"Make sure both the word and meaning are filled in.","哎呀，保存没有成功！":"Oops, saving failed!","请检查网络连接或稍后重试。":"Check your connection or try again later.","文件读取组件暂不可用！":"The file reader is currently unavailable.","请刷新页面后重试。":"Refresh the page and try again.","这次导入遇到一点小麻烦！":"There was a small problem importing this file!","请确认文件格式、登录状态及网络连接后重试。":"Check the file format, sign-in status and connection, then try again."} };

  Object.assign(dictionaries.en, {
  "Écrivez le mot en français…": "Write the French word…",
  "Invalid login credentials": "The email or password is incorrect.",
  "Email not confirmed": "Please confirm your email address before signing in.",
  "User already registered": "An account with this email already exists.",
  "Password should be at least 6 characters": "Password must contain at least 6 characters.",
  "Unable to validate email address: invalid format": "Please enter a valid email address.",
  "Email rate limit exceeded": "Too many email requests. Please try again later."
});
  Object.assign(dictionaries.zh, {
  "Écrivez le mot en français…": "请用法语写出单词…",
  "Invalid login credentials": "邮箱或密码错误。",
  "Email not confirmed": "请先验证邮箱，再登录。",
  "User already registered": "该邮箱已注册账户。",
  "Password should be at least 6 characters": "密码至少需要 6 个字符。",
  "Unable to validate email address: invalid format": "请输入有效的电子邮箱地址。",
  "Email rate limit exceeded": "邮箱请求次数过多，请稍后重试。"
});
  Object.assign(dictionaries.fr, {
  "Écrivez le mot en français…": "Écrivez le mot en français…",
  "Invalid login credentials": "Adresse e-mail ou mot de passe incorrect.",
  "Email not confirmed": "Veuillez confirmer votre adresse e-mail avant de vous connecter.",
  "User already registered": "Un compte existe déjà avec cette adresse e-mail.",
  "Password should be at least 6 characters": "Le mot de passe doit comporter au moins 6 caractères.",
  "Unable to validate email address: invalid format": "Veuillez saisir une adresse e-mail valide.",
  "Email rate limit exceeded": "Trop de demandes par e-mail. Veuillez réessayer plus tard."
});

  // Complete interface-language coverage for keys previously present in only one dictionary.
  Object.assign(dictionaries.fr, {
    "Category:": "Catégorie :",
    "English": "English",
    "Français": "Français",
    "中文": "中文",
    "completed": "terminé",
    "% completed": "% terminé",
    "Search vocabulary…": "Rechercher dans le vocabulaire…",
    "Unable to load vocabulary. Please refresh the page.": "Impossible de charger le vocabulaire. Actualisez la page et réessayez.",
    "No vocabulary is available for study.": "Aucun vocabulaire n’est disponible pour l’apprentissage.",
    "There are no words in this collection yet.": "Cette collection ne contient pas encore de mots.",
    "Your review could not be synced. Please try again.": "Votre révision n’a pas pu être synchronisée. Veuillez réessayer.",
    "Your review was not saved. Please check your connection and try again.": "Votre révision n’a pas été enregistrée. Vérifiez votre connexion et réessayez.",
    "You reviewed ": "Vous avez révisé ",
    " cards. ": " cartes. ",
    " again · ": " à revoir · ",
    " hard · ": " difficiles · ",
    " good · ": " bonnes · ",
    " easy.": " faciles.",
    " Days": " jours",
    " Words": " mots",
    "Signed in": "Connecté",
    "新增 ": "Ajout de ",
    " 个单词": " mots",
    "已有单词 ": "Mots déjà présents : ",
    "添加分类关联 ": "Associations de catégories ajoutées : ",
    "导入完成：": "Importation terminée : ",
    "导入失败，请确认文件格式、登录状态及 Supabase 数据库权限。": "Échec de l’importation. Vérifiez le format du fichier, votre session et les autorisations de la base de données Supabase.",
    "words available": "mots disponibles",
    "DELF A1": "DELF A1",
    "DELF A2": "DELF A2",
    "DELF B1": "DELF B1",
    "DELF B2": "DELF B2",
    "DALF C1": "DALF C1",
    "DALF C2": "DALF C2"
  });
  Object.assign(dictionaries.zh, {
    "Which French word did you hear ?": "你听到的是哪个法语单词？"
  });


  // Site-wide coverage for the landing, reading and administrator interfaces.
  // Only fixed interface copy is included here; learner-authored content is excluded.
  Object.assign(dictionaries.en, {
    "主导航":"Main navigation","学习功能":"Learning features","学习路径":"Learning path","登录 / 注册":"Log in / Sign up",
    "每一个词，":"Every word,","都是表达的开始。":"is the beginning of expression.","从理解一个词，到自然地使用它。LEXIQUE 帮助你建立自己的法语词汇库、开展有目标的练习，并看见每一步真实的进步。":"From understanding a word to using it naturally, LEXIQUE helps you build your own French vocabulary, practise with purpose and see your progress at every step.",
    "开始学习":"Start learning","探索学习功能":"Explore learning features","平台学习范围":"Learning levels and pathways","CEFR 学习级别":"CEFR levels","循序备考":"Structured exam preparation","进阶表达":"Advanced expression","智能学习辅助":"AI learning support",
    "让词汇学习更有方向":"Give your vocabulary learning direction","把积累、练习与复盘放在同一个学习空间，不再让学过的词散落在笔记和记忆里。":"Bring vocabulary building, practice and review together in one learning space instead of scattering what you learn across notes and memory.",
    "个人词汇库":"Personal vocabulary library","整理、分类并管理自己的法语词汇，逐步建立适合自己的知识体系。":"Organize, categorize and manage your French vocabulary to build a knowledge system that works for you.",
    "有目标的练习":"Purposeful practice","通过词卡与复习训练巩固记忆，让认识的词逐渐变成能够主动使用的词。":"Strengthen your memory with flashcards and review, turning familiar words into words you can actively use.",
    "学习进度追踪":"Learning progress tracking","记录学习与复习情况，观察词汇积累和阶段目标的完成进度。":"Track study and review activity and monitor vocabulary growth and progress toward your goals.",
    "阅读与听力输入":"Reading and listening","结合时事、社会与文化主题，在真实语境中接触更自然的法语表达。":"Explore current affairs, society and culture to encounter natural French in authentic contexts.",
    "DELF / DALF 词汇":"DELF / DALF vocabulary","围绕不同语言水平组织词汇，支持从基础积累到高级表达的持续提升。":"Vocabulary organized by proficiency level, supporting progress from foundational knowledge to advanced expression.",
    "AI 智能学习助手":"AI learning assistant","在学习过程中获得词汇理解与练习辅助，让遇到的问题更容易得到解释。":"Get help understanding vocabulary and practising as you learn, with explanations when questions arise.",
    "从 A1 出发，":"Start at A1,","走向 C2。":"and progress to C2.","无论你正在打基础，还是准备挑战 DALF，LEXIQUE 都为不同阶段的词汇积累提供清晰的组织方式。":"Whether you are building your foundations or preparing for the DALF, LEXIQUE organizes vocabulary learning for every stage.",
    "今天，就从一个新词开始。":"Start today with one new word.","进入 LEXIQUE，建立你的词汇库，继续自己的法语学习旅程。":"Enter LEXIQUE, build your vocabulary library and continue your French-learning journey.","进入 LEXIQUE":"Enter LEXIQUE",
    "管理员身份验证":"Administrator verification","正在检查登录状态……":"Checking sign-in status…","登录管理员账户":"Sign in to the administrator account","管理员平台":"Administrator platform",
    "所有内容与系统管理入口已集中在这里。选择要调整的项目即可进入对应工作区。":"All content and system-management tools are gathered here. Select an item to open its workspace.",
    "词书与考试词汇管理":"Vocabulary books and exam vocabulary","创建词书、编辑已有词书、导入整本词汇 CSV，并管理发布状态。":"Create and edit vocabulary books, import complete CSV word lists and manage publication status.",
    "进入词书管理 →":"Open vocabulary management →","每日阅读内容管理":"Daily reading management","创建和编辑每日阅读材料、词汇注释及发布状态。":"Create and edit daily reading materials, vocabulary notes and publication status.",
    "进入阅读管理 →":"Open reading management →","AI 访问权限管理":"AI access management","检查 AI 服务访问配置，设置或更新学习者使用的 AI 专属口令。":"Check AI service access settings and set or update the dedicated password used by learners.",
    "进入 AI 权限设置 →":"Open AI access settings →","更新日志审核与发布":"Release notes review and publishing","审核自动生成的更新草稿、编辑公开说明，并发布或撤回记录。":"Review automatically generated release-note drafts, edit public descriptions, and publish or withdraw entries.",
    "进入更新日志管理 →":"Open release-note management →","当前账户没有管理员权限。请切换至管理员账户。":"This account does not have administrator privileges. Please switch to the administrator account.",
    "暂时无法验证账户，请刷新页面或重新登录。":"Unable to verify the account. Refresh the page or sign in again.",
    "请先登录管理员账户。":"Please sign in to the administrator account.",
    "管理员服务口令":"Administrator service token","检查当前配置":"Check current configuration","设置 / 更新 AI 口令":"Set / update AI password",
    "此页面仅允许 LEXIQUE 管理员账户使用。":"This page is available only to the LEXIQUE administrator account.","返回首页":"Return to home",
    "更新日志 · 人工审核与发布":"Release notes · manual review and publishing","管理员验证":"Administrator verification","正在检查管理员权限……":"Checking administrator permissions…",
    "管理员平台":"Administrator platform","设置":"Settings","首页":"Home","发布规范":"Publishing guidelines","自动生成的草稿仅供核对，不是可直接发布的文案。请确认功能已经部署并测试，再填写面向学习者的说明。":"Automatically generated drafts are for review only and are not ready to publish. Confirm that the feature has been deployed and tested before writing learner-facing notes.",
    "版本号：MAJOR.MINOR.PATCH":"Version: MAJOR.MINOR.PATCH","待审核草稿":"Drafts awaiting review","逐项核对 GitHub 提交证据，编辑公开文案后保存；只有通过校验并确认发布的记录才会对用户可见。":"Check the GitHub evidence for each item and edit the public copy before saving. Only validated and approved entries become visible to users.",
    "刷新记录":"Refresh records","已发布 / 已撤回记录":"Published / withdrawn entries","正在加载……":"Loading…",
    "管理员权限不足。请使用 LEXIQUE 管理员账号登录。":"Administrator access denied. Sign in with the LEXIQUE administrator account.",
    "Exam Collections Administration":"Exam collections administration","ADMIN PLATFORM":"ADMIN PLATFORM","VOCABULARY CENTER":"VOCABULARY CENTER",
    "Administrator access":"Administrator access","Checking administrator permissions…":"Checking administrator permissions…","Log in / switch account":"Log in / switch account",
    "Vocabulary book management":"Vocabulary book management","Choose what you want to do. The editing workspace and book list stay closed until you open them.":"Choose what you want to do. The editing workspace and book list remain closed until you open them.",
    "Create a vocabulary book":"Create a vocabulary book","Set up a new collection and add words manually or import a CSV file.":"Set up a new collection and add words manually or import a CSV file.",
    "Start creating →":"Start creating →","Edit existing books":"Edit existing books","View your saved collections, update their contents, or change publication status.":"View saved collections, update their contents or change publication status.",
    "Manage collections →":"Manage collections →","Back to options":"Back to options","CREATE MODE":"CREATE MODE","Create your first vocabulary book":"Create your first vocabulary book",
    "Only the administrator can create, edit, import or publish exam vocabulary collections. Save as draft first; publish when the content is ready.":"Only the administrator can create, edit, import or publish exam vocabulary collections. Save as a draft first; publish when the content is ready.",
    "Book title *":"Book title *","Subtitle":"Subtitle","Exam level *":"Exam level *","Collection type *":"Collection type *","Publisher / source":"Publisher / source",
    "Cover image URL (optional)":"Cover image URL (optional)","Description":"Description","Display order":"Display order","Publication status":"Publication status",
    "Draft — only visible to admin":"Draft — only visible to admin","Published — visible to all users":"Published — visible to all users","Vocabulary entries":"Vocabulary entries",
    "Add words manually or import a CSV. Required columns: word, meaning_zh. Optional: meaning_en, meaning_fr, part_of_speech, example_fr, example_translation, topic.":"Add words manually or import a CSV. Required columns: word, meaning_zh. Optional: meaning_en, meaning_fr, part_of_speech, example_fr, example_translation and topic.",
    "＋ Add a word":"＋ Add a word","Import CSV":"Import CSV","Download CSV template":"Download CSV template","Search words":"Search words","Search French word or meaning…":"Search French word or meaning…",
    "0 words":"0 words","No words added yet.":"No words added yet.","No matching words found.":"No matching words found.","Save collection":"Save collection","Clear form":"Clear form",
    "Existing vocabulary books":"Existing vocabulary books","Loading…":"Loading…","Daily Reading Administration":"Daily reading administration","Create a reading":"Create a reading",
    "Publish original French learning content or adapted summaries. Do not paste full copyrighted articles.":"Publish original French learning content or adapted summaries. Do not paste full copyrighted articles.",
    "French title *":"French title *","Publication date":"Publication date","English title":"English title","Chinese title":"Chinese title","Level":"Level","Topic":"Topic",
    "French reading text *":"French reading text *","Chinese summary / notes":"Chinese summary / notes","Vocabulary list":"Vocabulary list",
    "Add words one by one. Only the French word and Chinese meaning are required; examples and translations are optional.":"Add words one by one. Only the French word and Chinese meaning are required; examples and translations are optional.",
    "Source name (optional)":"Source name (optional)","Source title":"Source title","Original source URL (optional attribution)":"Original source URL (optional attribution)",
    "Status":"Status","Save":"Save","New / clear":"New / clear","All readings":"All readings","Daily Reading":"Daily Reading","← Home":"← Home","Loading…":"Loading…",
    "Vocabulary":"Vocabulary","Library category":"Library category","Library level":"Library level","Select category":"Select category","Select level":"Select level",
    "Add to my Library":"Add to my Library","Please log in to add words to your personal Library.":"Please log in to add words to your personal Library.",
    "Log in to continue":"Log in to continue","Log in":"Log in","Please select both a category and a level.":"Please select both a category and a level.",
    "Adding…":"Adding…","Added ✓":"Added ✓","Reading not found.":"Reading not found.","This reading is unavailable.":"This reading is unavailable.",
    "Please try again.":"Please try again.","Could not add this word:":"Could not add this word:","Source:":"Source:"
  });
  Object.assign(dictionaries.zh, {
    "Main navigation":"主导航","Learning features":"学习功能","Learning path":"学习路径","Log in / Sign up":"登录 / 注册",
    "Every word,":"每一个词，","is the beginning of expression.":"都是表达的开始。","Start learning":"开始学习","Explore learning features":"探索学习功能",
    "Learning levels and pathways":"学习级别与路径","CEFR levels":"CEFR 学习级别","Structured exam preparation":"循序备考","Advanced expression":"进阶表达","AI learning support":"智能学习辅助",
    "Give your vocabulary learning direction":"让词汇学习更有方向","Personal vocabulary library":"个人词汇库","Purposeful practice":"有目标的练习",
    "Learning progress tracking":"学习进度追踪","Reading and listening":"阅读与听力输入","DELF / DALF vocabulary":"DELF / DALF 词汇","AI learning assistant":"AI 智能学习助手",
    "Start at A1,":"从 A1 出发，","and progress to C2.":"走向 C2。","Start today with one new word.":"今天，就从一个新词开始。","Enter LEXIQUE":"进入 LEXIQUE",
    "Administrator verification":"管理员身份验证","Checking sign-in status…":"正在检查登录状态…","Sign in to the administrator account":"登录管理员账户",
    "Administrator platform":"管理员平台","All content and system-management tools are gathered here. Select an item to open its workspace.":"所有内容与系统管理入口已集中在这里。选择要调整的项目即可进入对应工作区。",
    "Vocabulary books and exam vocabulary":"词书与考试词汇管理","Daily reading management":"每日阅读内容管理","AI access management":"AI 访问权限管理",
    "Release notes review and publishing":"更新日志审核与发布","Return to home":"返回首页","Administrator service token":"管理员服务口令",
    "Check current configuration":"检查当前配置","Set / update AI password":"设置 / 更新 AI 口令","Release notes · manual review and publishing":"更新日志 · 人工审核与发布",
    "Publishing guidelines":"发布规范","Drafts awaiting review":"待审核草稿","Refresh records":"刷新记录","Published / withdrawn entries":"已发布 / 已撤回记录",
    "Exam collections administration":"考试词书管理","Administrator access":"管理员访问","Checking administrator permissions…":"正在检查管理员权限…",
    "Log in / switch account":"登录 / 切换账户","Vocabulary book management":"词书管理","Create a vocabulary book":"创建词书","Edit existing books":"编辑已有词书",
    "Start creating →":"开始创建 →","Manage collections →":"管理词书 →","Back to options":"返回选项","CREATE MODE":"创建模式",
    "Create your first vocabulary book":"创建第一本词书","Book title *":"词书名称 *","Subtitle":"副标题","Exam level *":"考试等级 *",
    "Collection type *":"词书类型 *","Publisher / source":"出版方 / 来源","Cover image URL (optional)":"封面图片链接（可选）","Description":"简介",
    "Display order":"显示顺序","Publication status":"发布状态","Draft — only visible to admin":"草稿 — 仅管理员可见",
    "Published — visible to all users":"已发布 — 所有用户可见","Vocabulary entries":"词汇条目","＋ Add a word":"＋ 添加单词",
    "Import CSV":"导入 CSV","Download CSV template":"下载 CSV 模板","Search words":"搜索单词","Search French word or meaning…":"搜索法语单词或释义…",
    "No words added yet.":"尚未添加单词。","No matching words found.":"没有找到匹配的单词。","Save collection":"保存词书","Clear form":"清空表单",
    "Existing vocabulary books":"现有词书","Loading…":"正在加载…","Daily reading administration":"每日阅读管理","Create a reading":"创建阅读材料",
    "French title *":"法语标题 *","Publication date":"发布日期","English title":"英文标题","Chinese title":"中文标题","French reading text *":"法语阅读原文 *",
    "Chinese summary / notes":"中文摘要 / 注释","Vocabulary list":"词汇表","Source name (optional)":"来源名称（可选）","Source title":"来源标题",
    "Original source URL (optional attribution)":"原文链接（可选，用于注明来源）","Status":"状态","Save":"保存","New / clear":"新建 / 清空",
    "All readings":"全部阅读材料","Daily Reading":"每日阅读","← Home":"← 首页","Vocabulary":"词汇表","Library category":"词库分类","Library level":"词汇等级",
    "Select category":"选择分类","Select level":"选择等级","Add to my Library":"添加到我的词库","Please log in to add words to your personal Library.":"请先登录，再将单词添加到个人词库。",
    "Log in to continue":"登录以继续","Log in":"登录","Please select both a category and a level.":"请选择分类和等级。",
    "Adding…":"正在添加…","Added ✓":"已添加 ✓","Reading not found.":"未找到阅读材料。","This reading is unavailable.":"这篇阅读材料暂不可用。",
    "Please try again.":"请重试。","Source:":"来源："
  });
  Object.assign(dictionaries.fr, {
    "主导航":"Navigation principale","学习功能":"Fonctionnalités d’apprentissage","学习路径":"Parcours d’apprentissage","登录 / 注册":"Connexion / Inscription",
    "每一个词，":"Chaque mot,","都是表达的开始。":"est le début de l’expression.","从理解一个词，到自然地使用它。LEXIQUE 帮助你建立自己的法语词汇库、开展有目标的练习，并看见每一步真实的进步。":"De la compréhension d’un mot à son emploi naturel, LEXIQUE vous aide à constituer votre vocabulaire français, à vous entraîner avec méthode et à suivre vos progrès.",
    "开始学习":"Commencer","探索学习功能":"Découvrir les fonctionnalités","平台学习范围":"Niveaux et parcours d’apprentissage","CEFR 学习级别":"Niveaux du CECRL","循序备考":"Préparation progressive aux examens","进阶表达":"Expression avancée","智能学习辅助":"Accompagnement intelligent",
    "让词汇学习更有方向":"Donner un cap à l’apprentissage du vocabulaire","把积累、练习与复盘放在同一个学习空间，不再让学过的词散落在笔记和记忆里。":"Réunir acquisition, pratique et révision dans un même espace, plutôt que de disperser les mots appris dans des notes et des souvenirs.",
    "个人词汇库":"Bibliothèque de vocabulaire personnelle","整理、分类并管理自己的法语词汇，逐步建立适合自己的知识体系。":"Organisez et classez votre vocabulaire français pour construire progressivement votre propre système de connaissances.",
    "有目标的练习":"Entraînement ciblé","通过词卡与复习训练巩固记忆，让认识的词逐渐变成能够主动使用的词。":"Consolidez votre mémoire grâce aux cartes et aux révisions, jusqu’à pouvoir employer activement les mots appris.",
    "学习进度追踪":"Suivi de la progression","记录学习与复习情况，观察词汇积累和阶段目标的完成进度。":"Suivez vos séances et vos révisions, ainsi que l’évolution de votre vocabulaire et de vos objectifs.",
    "阅读与听力输入":"Lecture et compréhension orale","结合时事、社会与文化主题，在真实语境中接触更自然的法语表达。":"Découvrez un français plus naturel en abordant l’actualité, la société et la culture dans leur contexte.",
    "DELF / DALF 词汇":"Vocabulaire du DELF / DALF","围绕不同语言水平组织词汇，支持从基础积累到高级表达的持续提升。":"Un vocabulaire organisé par niveau pour progresser des bases vers une expression avancée.",
    "AI 智能学习助手":"Assistant d’apprentissage IA","在学习过程中获得词汇理解与练习辅助，让遇到的问题更容易得到解释。":"Obtenez de l’aide pour comprendre le vocabulaire et vous entraîner, avec des explications lorsque vous en avez besoin.",
    "从 A1 出发，":"Partez du niveau A1,","走向 C2。":"et progressez jusqu’au C2.","无论你正在打基础，还是准备挑战 DALF，LEXIQUE 都为不同阶段的词汇积累提供清晰的组织方式。":"Que vous consolidiez vos bases ou prépariez le DALF, LEXIQUE organise l’apprentissage du vocabulaire à chaque étape.",
    "今天，就从一个新词开始。":"Aujourd’hui, commencez par un nouveau mot.","进入 LEXIQUE，建立你的词汇库，继续自己的法语学习旅程。":"Entrez dans LEXIQUE, créez votre bibliothèque de vocabulaire et poursuivez votre parcours en français.",
    "管理员身份验证":"Vérification administrateur","正在检查登录状态……":"Vérification de la connexion…","登录管理员账户":"Se connecter au compte administrateur",
    "管理员平台":"Plateforme d’administration","所有内容与系统管理入口已集中在这里。选择要调整的项目即可进入对应工作区。":"Les outils de gestion du contenu et du système sont regroupés ici. Choisissez un élément pour ouvrir l’espace correspondant.",
    "词书与考试词汇管理":"Gestion des recueils et du vocabulaire d’examen","创建词书、编辑已有词书、导入整本词汇 CSV，并管理发布状态。":"Créez et modifiez des recueils, importez des listes CSV complètes et gérez leur publication.",
    "进入词书管理 →":"Ouvrir la gestion des recueils →","每日阅读内容管理":"Gestion des lectures quotidiennes","创建和编辑每日阅读材料、词汇注释及发布状态。":"Créez et modifiez les lectures quotidiennes, les annotations lexicales et leur statut de publication.",
    "进入阅读管理 →":"Ouvrir la gestion des lectures →","AI 访问权限管理":"Gestion des accès à l’IA","检查 AI 服务访问配置，设置或更新学习者使用的 AI 专属口令。":"Vérifiez la configuration du service IA et définissez ou modifiez le mot de passe réservé aux apprenants.",
    "进入 AI 权限设置 →":"Ouvrir les paramètres d’accès IA →","更新日志审核与发布":"Révision et publication des notes de version","审核自动生成的更新草稿、编辑公开说明，并发布或撤回记录。":"Vérifiez les brouillons générés automatiquement, modifiez les descriptions publiques, puis publiez ou retirez les entrées.",
    "进入更新日志管理 →":"Ouvrir la gestion des notes de version →","当前账户没有管理员权限。请切换至管理员账户。":"Ce compte ne dispose pas des droits d’administration. Veuillez utiliser le compte administrateur.",
    "暂时无法验证账户，请刷新页面或重新登录。":"Impossible de vérifier le compte. Actualisez la page ou reconnectez-vous.",
    "请先登录管理员账户。":"Veuillez vous connecter au compte administrateur.",
    "管理员服务口令":"Jeton de service administrateur","检查当前配置":"Vérifier la configuration actuelle","设置 / 更新 AI 口令":"Définir / modifier le mot de passe IA",
    "此页面仅允许 LEXIQUE 管理员账户使用。":"Cette page est réservée au compte administrateur de LEXIQUE.","返回首页":"Retour à l’accueil",
    "更新日志 · 人工审核与发布":"Notes de version · validation et publication manuelles","管理员验证":"Vérification administrateur","正在检查管理员权限……":"Vérification des droits d’administration…",
    "发布规范":"Règles de publication","待审核草稿":"Brouillons à vérifier","刷新记录":"Actualiser les entrées","已发布 / 已撤回记录":"Entrées publiées / retirées",
    "自动生成的草稿仅供核对，不是可直接发布的文案。请确认功能已经部署并测试，再填写面向学习者的说明。":"Les brouillons générés automatiquement doivent être vérifiés et ne sont pas prêts à être publiés. Confirmez le déploiement et les tests avant de rédiger les informations destinées aux apprenants.",
    "逐项核对 GitHub 提交证据，编辑公开文案后保存；只有通过校验并确认发布的记录才会对用户可见。":"Vérifiez les preuves de chaque commit GitHub et modifiez le texte public avant l’enregistrement. Seules les entrées validées et approuvées seront visibles.",
    "Exam Collections Administration":"Administration des recueils d’examen","Administrator access":"Accès administrateur","Checking administrator permissions…":"Vérification des droits d’administration…",
    "Log in / switch account":"Se connecter / changer de compte","Vocabulary book management":"Gestion des recueils de vocabulaire",
    "Choose what you want to do. The editing workspace and book list stay closed until you open them.":"Choisissez une action. L’espace d’édition et la liste des recueils restent fermés tant que vous ne les ouvrez pas.",
    "Create a vocabulary book":"Créer un recueil de vocabulaire","Set up a new collection and add words manually or import a CSV file.":"Créez un recueil et ajoutez des mots manuellement ou importez un fichier CSV.",
    "Start creating →":"Commencer la création →","Edit existing books":"Modifier les recueils existants","View your saved collections, update their contents, or change publication status.":"Consultez vos recueils, modifiez leur contenu ou changez leur statut de publication.",
    "Manage collections →":"Gérer les recueils →","Back to options":"Retour aux options","CREATE MODE":"MODE CRÉATION",
    "Create your first vocabulary book":"Créez votre premier recueil","Only the administrator can create, edit, import or publish exam vocabulary collections. Save as draft first; publish when the content is ready.":"Seul l’administrateur peut créer, modifier, importer ou publier des recueils de vocabulaire d’examen. Enregistrez d’abord un brouillon, puis publiez lorsque le contenu est prêt.",
    "Book title *":"Titre du recueil *","Subtitle":"Sous-titre","Exam level *":"Niveau d’examen *","Collection type *":"Type de recueil *",
    "Publisher / source":"Éditeur / source","Cover image URL (optional)":"URL de l’image de couverture (facultatif)","Description":"Description",
    "Display order":"Ordre d’affichage","Publication status":"Statut de publication","Draft — only visible to admin":"Brouillon — visible uniquement par l’administrateur",
    "Published — visible to all users":"Publié — visible par tous les utilisateurs","Vocabulary entries":"Entrées de vocabulaire",
    "Add words manually or import a CSV. Required columns: word, meaning_zh. Optional: meaning_en, meaning_fr, part_of_speech, example_fr, example_translation, topic.":"Ajoutez des mots manuellement ou importez un CSV. Colonnes obligatoires : word, meaning_zh. Facultatives : meaning_en, meaning_fr, part_of_speech, example_fr, example_translation et topic.",
    "＋ Add a word":"＋ Ajouter un mot","Import CSV":"Importer un CSV","Download CSV template":"Télécharger le modèle CSV","Search words":"Rechercher des mots",
    "Search French word or meaning…":"Rechercher un mot français ou sa définition…","No words added yet.":"Aucun mot n’a encore été ajouté.",
    "No matching words found.":"Aucun mot correspondant trouvé.","Save collection":"Enregistrer le recueil","Clear form":"Vider le formulaire",
    "Existing vocabulary books":"Recueils de vocabulaire existants","Loading…":"Chargement…","Daily Reading Administration":"Administration des lectures quotidiennes",
    "Create a reading":"Créer une lecture","Publish original French learning content or adapted summaries. Do not paste full copyrighted articles.":"Publiez des contenus pédagogiques originaux en français ou des résumés adaptés. Ne copiez pas d’articles protégés dans leur intégralité.",
    "French title *":"Titre français *","Publication date":"Date de publication","English title":"Titre anglais","Chinese title":"Titre chinois",
    "French reading text *":"Texte de lecture en français *","Chinese summary / notes":"Résumé / notes en chinois","Vocabulary list":"Liste de vocabulaire",
    "Add words one by one. Only the French word and Chinese meaning are required; examples and translations are optional.":"Ajoutez les mots un par un. Seuls le mot français et son sens en chinois sont obligatoires ; les exemples et traductions sont facultatifs.",
    "Source name (optional)":"Nom de la source (facultatif)","Source title":"Titre de la source","Original source URL (optional attribution)":"URL de la source originale (attribution facultative)",
    "Status":"Statut","Save":"Enregistrer","New / clear":"Nouveau / effacer","All readings":"Toutes les lectures",
    "← Home":"← Accueil","Vocabulary":"Vocabulaire","Library category":"Catégorie de la bibliothèque","Library level":"Niveau de la bibliothèque",
    "Select category":"Choisir une catégorie","Select level":"Choisir un niveau","Add to my Library":"Ajouter à ma bibliothèque",
    "Please log in to add words to your personal Library.":"Connectez-vous pour ajouter des mots à votre bibliothèque personnelle.",
    "Log in to continue":"Se connecter pour continuer","Log in":"Se connecter","Please select both a category and a level.":"Veuillez choisir une catégorie et un niveau.",
    "Adding…":"Ajout en cours…","Added ✓":"Ajouté ✓","Reading not found.":"Lecture introuvable.","This reading is unavailable.":"Cette lecture n’est pas disponible.",
    "Please try again.":"Veuillez réessayer.","Source:":"Source :"
  });


  // Dynamic labels and feedback emitted by administrator controllers.
  Object.assign(dictionaries.en, {
    "已发布":"Published","草稿":"Draft","下架":"Unpublish","发布":"Publish","编辑":"Edit","永久删除":"Delete permanently",
    "创建词书":"Create a vocabulary book","编辑词书":"Edit vocabulary book","更新词书":"Update vocabulary book",
    "请先输入管理员服务口令。":"Please enter the administrator service token first.",
    "管理员登录状态已失效，请重新登录。":"The administrator session has expired. Please sign in again.",
    "AI 专属口令已设置。最近更新：":"The dedicated AI password is configured. Last updated: ",
    "尚未设置 AI 专属口令。":"The dedicated AI password has not been configured.",
    "AI 专属口令至少需要 12 个字符。":"The dedicated AI password must contain at least 12 characters.",
    "正在更新…":"Updating…","正在检查…":"Checking…","正在删除……":"Deleting…",
    "草稿已保存。":"Draft saved.","发布成功。发布日期已自动记录。":"Published successfully. The publication date was recorded automatically.",
    "已撤回。":"Withdrawn.","无管理员权限。请使用 LEXIQUE 管理员账号登录。":"Administrator access denied. Sign in with the LEXIQUE administrator account.",
    "目前没有待审核草稿。":"There are no drafts awaiting review.","暂无历史记录。":"There is no history yet.",
    "版本号格式错误。请使用三段式数字，例如 0.9.0，且每段不能有多余前导零。":"Invalid version format. Use three numeric segments, for example 0.9.0, without leading zeroes.",
    "请填写标题、摘要、至少一条更新详情，并选择更新类型。":"Enter a title, summary and at least one detail, then select an update type.",
    "版本号 ":"Version "," 已被另一条记录使用，请检查版本号。":" is already used by another entry. Check the version number.",
    "新版本必须高于当前最新已发布版本 ":"The new version must be higher than the latest published version ",
    "。":" .","版本号格式错误；请填写 MAJOR.MINOR.PATCH，或暂时留空待定。":"Invalid version format. Enter MAJOR.MINOR.PATCH or leave it blank for now.",
    "版本号 ":"Version "," 已被另一条记录使用。":" is already used by another entry.",
    "标题和摘要不能为空。":"The title and summary cannot be empty.","保存失败：":"Save failed: ","加载失败：":"Loading failed: ",
    "确定永久删除「":"Permanently delete “","」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。":"”? This cannot be undone and the entry will no longer appear in review or public release notes.",
    "正在删除……":"Deleting…","删除失败：":"Delete failed: ","刷新记录":"Refresh records",
    "French word *":"French word *","Chinese meaning *":"Chinese meaning *","English meaning":"English meaning","French definition":"French definition",
    "Part of speech":"Part of speech","French example":"French example","Example translation":"Example translation","Topic":"Topic",
    "Word ":"Word ","Remove":"Remove","No vocabulary books yet.":"No vocabulary books yet.","No readings yet.":"No readings yet.",
    "No matching words found.":"No matching words found.","No words added yet. Add entries manually or import a CSV.":"No words added yet. Add entries manually or import a CSV.",
    "No vocabulary added yet. Click “Add a word” to create your list.":"No vocabulary added yet. Click “Add a word” to create your list.",
    "Unable to load collections":"Unable to load collections","Access denied. Sign in with the designated administrator account.":"Access denied. Sign in with the designated administrator account.",
    "Access denied. Log in with the administrator account.":"Access denied. Log in with the administrator account.",
    "Each vocabulary entry needs both a French word and a Chinese meaning.":"Each vocabulary entry needs both a French word and a Chinese meaning.",
    "Delete this reading?":"Delete this reading?","Deleted.":"Deleted.","Published.":"Published.","Saved.":"Saved.",
    "Save failed":"Save failed","Unable to load vocabulary. Please refresh the page.":"Unable to load vocabulary. Please refresh the page.",
    "No vocabulary books yet.":"No vocabulary books yet.","No words added yet.":"No words added yet.",
    "Published":"Published","Draft":"Draft","Unpublish":"Unpublish","Publish":"Publish","Delete permanently":"Delete permanently",
    "Permanently delete":"Permanently delete","Deleting…":"Deleting…","Access denied":"Access denied",
    "Saving…":"Saving…","Please enter a book title":"Please enter a book title",
    "Every word needs a French word and Chinese meaning":"Every word needs a French word and Chinese meaning",
    "Create a reading":"Create a reading","Edit reading":"Edit reading","Create a vocabulary book":"Create a vocabulary book","Edit vocabulary book":"Edit vocabulary book"
  });
  Object.assign(dictionaries.zh, {
    "Published":"已发布","Draft":"草稿","Unpublish":"下架","Publish":"发布","Edit":"编辑","Delete permanently":"永久删除",
    "Create a vocabulary book":"创建词书","Edit vocabulary book":"编辑词书","Update collection":"更新词书",
    "Please enter the administrator service token first.":"请先输入管理员服务口令。",
    "The administrator session has expired. Please sign in again.":"管理员登录状态已失效，请重新登录。",
    "The dedicated AI password is configured. Last updated: ":"AI 专属口令已设置。最近更新：",
    "The dedicated AI password has not been configured.":"尚未设置 AI 专属口令。",
    "The dedicated AI password must contain at least 12 characters.":"AI 专属口令至少需要 12 个字符。",
    "Updating…":"正在更新…","Checking…":"正在检查…","Deleting…":"正在删除…",
    "Draft saved.":"草稿已保存.","Published successfully. The publication date was recorded automatically.":"发布成功。发布日期已自动记录。",
    "Withdrawn.":"已撤回。","Administrator access denied. Sign in with the LEXIQUE administrator account.":"无管理员权限。请使用 LEXIQUE 管理员账号登录。",
    "There are no drafts awaiting review.":"目前没有待审核草稿。","There is no history yet.":"暂无历史记录。",
    "Invalid version format. Use three numeric segments, for example 0.9.0, without leading zeroes.":"版本号格式错误。请使用三段式数字，例如 0.9.0，且每段不能有多余前导零。",
    "Enter a title, summary and at least one detail, then select an update type.":"请填写标题、摘要、至少一条更新详情，并选择更新类型。",
    "Version ":"版本号 "," is already used by another entry. Check the version number.":" 已被另一条记录使用，请检查版本号。",
    "The new version must be higher than the latest published version ":"新版本必须高于当前最新已发布版本 ",
    "Invalid version format. Enter MAJOR.MINOR.PATCH or leave it blank for now.":"版本号格式错误；请填写 MAJOR.MINOR.PATCH，或暂时留空待定。",
    "The title and summary cannot be empty.":"标题和摘要不能为空。","Save failed: ":"保存失败：","Loading failed: ":"加载失败：",
    "Permanently delete “":"确定永久删除「","”? This cannot be undone and the entry will no longer appear in review or public release notes.":"」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。",
    "Delete failed: ":"删除失败：","French word *":"法语单词 *","Chinese meaning *":"中文释义 *","English meaning":"英文释义",
    "French definition":"法语释义","Part of speech":"词性","French example":"法语例句","Example translation":"例句翻译","Topic":"主题",
    "Word ":"单词 ","Remove":"移除","No vocabulary books yet.":"暂无词书。","No readings yet.":"暂无阅读材料。",
    "No words added yet. Add entries manually or import a CSV.":"尚未添加单词。请手动添加条目或导入 CSV。",
    "No vocabulary added yet. Click “Add a word” to create your list.":"尚未添加词汇。点击“添加单词”创建词汇列表。",
    "Access denied. Sign in with the designated administrator account.":"访问被拒绝。请使用指定的管理员账户登录。",
    "Access denied. Log in with the administrator account.":"访问被拒绝。请使用管理员账户登录。",
    "Each vocabulary entry needs both a French word and a Chinese meaning.":"每条词汇都必须填写法语单词和中文释义。",
    "Delete this reading?":"确定删除这篇阅读材料吗？","Deleted.":"已删除。","Published.":"已发布。","Saved.":"已保存。",
    "Save failed":"保存失败","Saving…":"正在保存…","Please enter a book title":"请输入词书标题",
    "Every word needs a French word and Chinese meaning":"每个单词都必须填写法语单词和中文释义"
  });
  Object.assign(dictionaries.fr, {
    "已发布":"Publié","草稿":"Brouillon","下架":"Dépublier","发布":"Publier","编辑":"Modifier","永久删除":"Supprimer définitivement",
    "创建词书":"Créer un recueil de vocabulaire","编辑词书":"Modifier le recueil de vocabulaire","更新词书":"Mettre à jour le recueil",
    "请先输入管理员服务口令。":"Veuillez d’abord saisir le jeton de service administrateur.",
    "管理员登录状态已失效，请重新登录。":"La session administrateur a expiré. Veuillez vous reconnecter.",
    "AI 专属口令已设置。最近更新：":"Le mot de passe dédié à l’IA est configuré. Dernière mise à jour : ",
    "尚未设置 AI 专属口令。":"Le mot de passe dédié à l’IA n’a pas encore été configuré.",
    "AI 专属口令至少需要 12 个字符。":"Le mot de passe dédié à l’IA doit comporter au moins 12 caractères.",
    "正在更新…":"Mise à jour…","正在检查…":"Vérification…","正在删除……":"Suppression…",
    "草稿已保存。":"Brouillon enregistré.","发布成功。发布日期已自动记录。":"Publication réussie. La date de publication a été enregistrée automatiquement.",
    "已撤回。":"Retiré.","无管理员权限。请使用 LEXIQUE 管理员账号登录。":"Accès administrateur refusé. Connectez-vous avec le compte administrateur de LEXIQUE.",
    "目前没有待审核草稿。":"Aucun brouillon en attente de vérification.","暂无历史记录。":"Aucun historique pour le moment.",
    "版本号格式错误。请使用三段式数字，例如 0.9.0，且每段不能有多余前导零。":"Format de version incorrect. Utilisez trois groupes numériques, par exemple 0.9.0, sans zéro initial superflu.",
    "请填写标题、摘要、至少一条更新详情，并选择更新类型。":"Veuillez saisir un titre, un résumé, au moins un détail et choisir un type de mise à jour.",
    "版本号 ":"Version "," 已被另一条记录使用，请检查版本号。":" est déjà utilisé par une autre entrée. Vérifiez le numéro de version.",
    "新版本必须高于当前最新已发布版本 ":"La nouvelle version doit être supérieure à la dernière version publiée ",
    "版本号格式错误；请填写 MAJOR.MINOR.PATCH，或暂时留空待定。":"Format incorrect. Saisissez MAJOR.MINOR.PATCH ou laissez le champ vide pour le moment.",
    "标题和摘要不能为空。":"Le titre et le résumé sont obligatoires.","保存失败：":"Échec de l’enregistrement : ","加载失败：":"Échec du chargement : ",
    "确定永久删除「":"Supprimer définitivement « ","」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。":" » ? Cette action est irréversible et l’entrée n’apparaîtra plus dans les validations ni dans les notes publiques.",
    "删除失败：":"Échec de la suppression : ","French word *":"Mot français *","Chinese meaning *":"Sens en chinois *","English meaning":"Sens en anglais",
    "French definition":"Définition en français","Part of speech":"Catégorie grammaticale","French example":"Exemple en français","Example translation":"Traduction de l’exemple","Topic":"Thème",
    "Word ":"Mot ","Remove":"Retirer","No vocabulary books yet.":"Aucun recueil de vocabulaire pour le moment.","No readings yet.":"Aucune lecture pour le moment.",
    "No words added yet. Add entries manually or import a CSV.":"Aucun mot ajouté. Ajoutez des entrées manuellement ou importez un fichier CSV.",
    "No vocabulary added yet. Click “Add a word” to create your list.":"Aucun vocabulaire ajouté. Cliquez sur « Ajouter un mot » pour créer votre liste.",
    "Access denied. Sign in with the designated administrator account.":"Accès refusé. Connectez-vous avec le compte administrateur désigné.",
    "Access denied. Log in with the administrator account.":"Accès refusé. Connectez-vous avec le compte administrateur.",
    "Each vocabulary entry needs both a French word and a Chinese meaning.":"Chaque entrée doit comporter un mot français et son sens en chinois.",
    "Delete this reading?":"Supprimer cette lecture ?","Deleted.":"Supprimé.","Published.":"Publié.","Saved.":"Enregistré.",
    "Save failed":"Échec de l’enregistrement","Saving…":"Enregistrement…","Please enter a book title":"Veuillez saisir le titre du recueil",
    "Every word needs a French word and Chinese meaning":"Chaque mot doit comporter un mot français et son sens en chinois."
  });


  // Remaining fixed labels on the main learning pages and authentication callback.
  Object.assign(dictionaries.zh, {
    "VOCABULARY CENTER":"词汇中心","WEEKLY TARGET":"每周目标","Weekly Learning Goal":"每周学习目标","MONTHLY TARGET":"每月目标","Monthly Learning Goal":"每月学习目标","An original French reading selection prepared for B2–C1 learners.":"为 B2–C1 学习者准备的原创法语阅读材料。",
    "YOUR LEARNING SPACE":"你的学习空间","TRAINING MODE":"训练模式","SESSION SETTINGS":"学习设置","READY WHEN YOU ARE":"准备就绪，随时开始",
    "Supported formats: Excel (.xlsx) / CSV (.csv)":"支持格式：Excel（.xlsx）/ CSV（.csv）","My Vocabulary Books":"我的词书","Loading personal books…":"正在加载个人词书…",
    "Website Updates":"网站更新","A record of website improvements, fixes and new features. Every entry is reviewed before publication.":"记录网站的改进、修复和新功能。每条更新都会经过审核后发布。",
    "Confirming your email…":"正在确认邮箱…","Please keep this page open while we verify your email address.":"验证邮箱期间，请保持此页面打开。",
    "New password":"新密码","Confirm new password":"确认新密码","Update password":"更新密码","Return to sign in":"返回登录",
    "French Vocabulary Learning Platform":"法语词汇学习平台","Daily Reading":"每日阅读","Loading…":"正在加载…"
  });
  Object.assign(dictionaries.fr, {
    "VOCABULARY CENTER":"CENTRE DE VOCABULAIRE","WEEKLY TARGET":"OBJECTIF HEBDOMADAIRE","Weekly Learning Goal":"Objectif d’apprentissage hebdomadaire","MONTHLY TARGET":"OBJECTIF MENSUEL","Monthly Learning Goal":"Objectif mensuel d’apprentissage",
    "An original French reading selection prepared for B2–C1 learners.":"Un texte de lecture original en français destiné aux apprenants de niveau B2–C1.",
    "YOUR LEARNING SPACE":"VOTRE ESPACE D’APPRENTISSAGE","TRAINING MODE":"MODE D’ENTRAÎNEMENT","SESSION SETTINGS":"PARAMÈTRES DE LA SÉANCE","READY WHEN YOU ARE":"PRÊT QUAND VOUS LE SEREZ",
    "Supported formats: Excel (.xlsx) / CSV (.csv)":"Formats pris en charge : Excel (.xlsx) / CSV (.csv)","My Vocabulary Books":"Mes recueils de vocabulaire","Loading personal books…":"Chargement de vos recueils…",
    "Website Updates":"Actualités du site","A record of website improvements, fixes and new features. Every entry is reviewed before publication.":"Historique des améliorations, corrections et nouvelles fonctionnalités du site. Chaque entrée est vérifiée avant publication.",
    "Confirming your email…":"Confirmation de votre adresse e-mail…","Please keep this page open while we verify your email address.":"Veuillez laisser cette page ouverte pendant la vérification de votre adresse e-mail.",
    "New password":"Nouveau mot de passe","Confirm new password":"Confirmer le nouveau mot de passe","Update password":"Mettre à jour le mot de passe","Return to sign in":"Retour à la connexion",
    "French Vocabulary Learning Platform":"Plateforme d’apprentissage du vocabulaire français","Daily Reading":"Lecture quotidienne","Loading…":"Chargement…"
  });

  Object.assign(dictionaries.en, {
    "LE FRANÇAIS, À VOTRE RYTHME":"French, at your own pace","Un mot après l’autre. À votre rythme.":"One word at a time. At your own pace.",
    "Bonjour":"Hello","Apprenons":"Let's learn","ensemble":"together","UN ESPACE POUR PROGRESSER":"A SPACE TO MAKE PROGRESS",
    "VOTRE PARCOURS":"YOUR LEARNING PATH","PRÊT·E À COMMENCER ?":"READY TO BEGIN?","Apprendre le français, un mot à la fois.":"Learn French, one word at a time.",
    "入门 · Découverte":"Beginner · Discovery","初级 · Survie":"Elementary · Survival","中级 · Seuil":"Intermediate · Threshold",
    "独立 · Avancé":"Upper intermediate · Advanced","高级 · Autonome":"Advanced · Independent","精通 · Maîtrise":"Proficient · Mastery",
    "你好！":"Hello!","管理员服务口令":"Administrator service token","管理员服务口令已设置。":"Administrator service token configured.",
    "创建词书":"Create a vocabulary book","正在加载词汇…":"Loading vocabulary…"
  });
  Object.assign(dictionaries.zh, {
    "French, at your own pace":"法语学习，按照自己的节奏","One word at a time. At your own pace.":"一次一个词，按照自己的节奏。",
    "Hello":"你好","Let's learn":"让我们学习","together":"一起","A SPACE TO MAKE PROGRESS":"一个持续进步的学习空间",
    "YOUR LEARNING PATH":"你的学习路径","READY TO BEGIN?":"准备好开始了吗？","Learn French, one word at a time.":"一次一个词，学习法语。",
    "Beginner · Discovery":"入门 · 发现","Elementary · Survival":"初级 · 生存","Intermediate · Threshold":"中级 · 门槛",
    "Upper intermediate · Advanced":"中高级 · 进阶","Advanced · Independent":"高级 · 自主","Proficient · Mastery":"精通 · 掌握","Hello!":"你好！"
  });
  Object.assign(dictionaries.fr, {
    "LE FRANÇAIS, À VOTRE RYTHME":"LE FRANÇAIS, À VOTRE RYTHME","Un mot après l’autre. À votre rythme.":"Un mot après l’autre. À votre rythme.",
    "Bonjour":"Bonjour","Apprenons":"Apprenons","ensemble":"ensemble","UN ESPACE POUR PROGRESSER":"UN ESPACE POUR PROGRESSER",
    "VOTRE PARCOURS":"VOTRE PARCOURS","PRÊT·E À COMMENCER ?":"PRÊT·E À COMMENCER ?","Apprendre le français, un mot à la fois.":"Apprendre le français, un mot à la fois.",
    "入门 · Découverte":"Débutant · Découverte","初级 · Survie":"Élémentaire · Survie","中级 · Seuil":"Intermédiaire · Seuil",
    "独立 · Avancé":"Intermédiaire avancé · Avancé","高级 · Autonome":"Avancé · Autonome","精通 · Maîtrise":"Maîtrise",
    "你好！":"Bonjour !"
  });


  // Additional administrator form labels, placeholders and release-review copy.
  Object.assign(dictionaries.en, {
    "AI ACCESS CONTROL":"AI ACCESS CONTROL","ADMINISTRATOR SETTINGS":"ADMINISTRATOR SETTINGS","AI 专属访问管理":"AI access management",
    "这里设置的是学习者进入 AI 智能体时使用的共享口令，不是 LEXIQUE 邮箱登录密码，也不是服务器 Session Secret。":"Set the shared password learners use to access the AI agent here. It is not a LEXIQUE email password or the server Session Secret.",
    "输入 Function Secret：LEXIQUE_AI_ACCESS_TOKEN":"Enter Function Secret: LEXIQUE_AI_ACCESS_TOKEN",
    "新的 AI 专属口令（至少 12 位）":"New dedicated AI password (at least 12 characters)","设置供 AI 使用者输入的口令":"Set the password that AI users will enter",
    "更新口令会立即使所有旧 AI 会话失效。普通 LEXIQUE 登录账户不受影响。请勿在公共设备保存管理员服务口令。":"Updating the password immediately invalidates all existing AI sessions. Regular LEXIQUE accounts are unaffected. Do not save the administrator service token on a public device.",
    "AI 专属口令已更新，旧 AI 会话已全部失效。更新时间：":"The dedicated AI password has been updated. All previous AI sessions have been invalidated. Updated: ",
    "Checking permissions…":"Checking permissions…","New word":"New word","例如：enjeu":"e.g. enjeu","例如：重大议题":"e.g. a major issue",
    "Une phrase qui contient ce mot…":"A sentence containing this word…","例句的中文翻译（可选）":"Example translation (Chinese, optional)",
    "版本号（必填）":"Version (required)","格式：MAJOR.MINOR.PATCH；不可重复；新发布版本必须高于最新已发布版本。":"Format: MAJOR.MINOR.PATCH; must be unique; a new release must be higher than the latest published version.",
    "更新类型（必选）":"Update type (required)","更新标题（必填）":"Update title (required)","更新摘要（必填）":"Update summary (required)",
    "公开更新详情（必填；每行一项）":"Public update details (required; one item per line)","用一至两句话说明更新内容及用户价值":"Describe the update and its value to users in one or two sentences",
    "例如 0.9.0":"e.g. 0.9.0","例如：优化每日精选词汇展示":"e.g. Improve the display of the daily featured word",
    "例如：统一法语例句与中文释义的排版样式。":"e.g. Standardize the layout of French examples and Chinese definitions.",
    "不要直接保留文件路径、commit 信息或纯技术操作；请改写成学习者能理解的内容。":"Do not leave file paths, commit details or purely technical changes in the public text. Rewrite them in language learners can understand.",
    "GitHub 变更证据（仅供审核，不会作为公开文案）":"GitHub change evidence (for review only; not part of the public release notes)",
    "文件信息未提供":"File information not provided","检查 GitHub 提交 ↗":"Review GitHub commit ↗","保存草稿":"Save draft",
    "删除记录":"Delete entry","审核通过并发布":"Approve and publish","撤回更新日志":"Withdraw release note","待审核":"Pending review","已发布":"Published","已撤回":"Withdrawn",
    "目前没有待审核草稿。":"There are no drafts awaiting review.","暂无历史记录。":"There is no history yet.",
    "已添加到词库，且已关联所选分类。":"Added to your Library and linked to the selected categories.",
    "该单词已在词库中，已添加所选分类。":"This word was already in your Library; the selected categories have been added.",
    "无法创建或读取词库分类，请检查分类表权限。":"Could not create or retrieve Library categories. Check category-table permissions.",
    "Library categories could not be created or retrieved. Check category table permissions.":"Library categories could not be created or retrieved. Check category table permissions.",
    "The selected categories have been added.":"The selected categories have been added."
  });
  Object.assign(dictionaries.zh, {
    "AI ACCESS CONTROL":"AI 访问控制","ADMINISTRATOR SETTINGS":"管理员设置","AI access management":"AI 专属访问管理",
    "Set the shared password learners use to access the AI agent here. It is not a LEXIQUE email password or the server Session Secret.":"这里设置的是学习者进入 AI 智能体时使用的共享口令，不是 LEXIQUE 邮箱登录密码，也不是服务器 Session Secret。",
    "Enter Function Secret: LEXIQUE_AI_ACCESS_TOKEN":"输入 Function Secret：LEXIQUE_AI_ACCESS_TOKEN",
    "New dedicated AI password (at least 12 characters)":"新的 AI 专属口令（至少 12 位）","Set the password that AI users will enter":"设置供 AI 使用者输入的口令",
    "Updating the password immediately invalidates all existing AI sessions. Regular LEXIQUE accounts are unaffected. Do not save the administrator service token on a public device.":"更新口令会立即使所有旧 AI 会话失效。普通 LEXIQUE 登录账户不受影响。请勿在公共设备保存管理员服务口令。",
    "The dedicated AI password has been updated. All previous AI sessions have been invalidated. Updated: ":"AI 专属口令已更新，旧 AI 会话已全部失效。更新时间：",
    "Checking permissions…":"正在检查权限…","New word":"新单词","e.g. enjeu":"例如：enjeu","e.g. a major issue":"例如：重大议题",
    "A sentence containing this word…":"一个包含该单词的例句…","Example translation (Chinese, optional)":"例句的中文翻译（可选）",
    "Version (required)":"版本号（必填）","Format: MAJOR.MINOR.PATCH; must be unique; a new release must be higher than the latest published version.":"格式：MAJOR.MINOR.PATCH；不可重复；新发布版本必须高于最新已发布版本。",
    "Update type (required)":"更新类型（必选）","Update title (required)":"更新标题（必填）","Update summary (required)":"更新摘要（必填）",
    "Public update details (required; one item per line)":"公开更新详情（必填；每行一项）","Describe the update and its value to users in one or two sentences":"用一至两句话说明更新内容及用户价值",
    "e.g. 0.9.0":"例如 0.9.0","e.g. Improve the display of the daily featured word":"例如：优化每日精选词汇展示",
    "e.g. Standardize the layout of French examples and Chinese definitions.":"例如：统一法语例句与中文释义的排版样式。",
    "Do not leave file paths, commit details or purely technical changes in the public text. Rewrite them in language learners can understand.":"不要直接保留文件路径、commit 信息或纯技术操作；请改写成学习者能理解的内容。",
    "GitHub change evidence (for review only; not part of the public release notes)":"GitHub 变更证据（仅供审核，不会作为公开文案）",
    "File information not provided":"文件信息未提供","Review GitHub commit ↗":"检查 GitHub 提交 ↗","Save draft":"保存草稿",
    "Delete entry":"删除记录","Approve and publish":"审核通过并发布","Withdraw release note":"撤回更新日志","Pending review":"待审核","Published":"已发布","Withdrawn":"已撤回",
    "Added to your Library and linked to the selected categories.":"已添加到词库，且已关联所选分类。",
    "This word was already in your Library; the selected categories have been added.":"该单词已在词库中，已添加所选分类。",
    "Could not create or retrieve Library categories. Check category-table permissions.":"无法创建或读取词库分类，请检查分类表权限。"
  });
  Object.assign(dictionaries.fr, {
    "AI ACCESS CONTROL":"CONTRÔLE D’ACCÈS À L’IA","ADMINISTRATOR SETTINGS":"PARAMÈTRES ADMINISTRATEUR","AI 专属访问管理":"Gestion des accès dédiés à l’IA",
    "这里设置的是学习者进入 AI 智能体时使用的共享口令，不是 LEXIQUE 邮箱登录密码，也不是服务器 Session Secret。":"Définissez ici le mot de passe partagé utilisé par les apprenants pour accéder à l’agent IA. Il ne s’agit ni du mot de passe de connexion LEXIQUE ni du secret de session du serveur.",
    "输入 Function Secret：LEXIQUE_AI_ACCESS_TOKEN":"Saisissez le secret de fonction : LEXIQUE_AI_ACCESS_TOKEN",
    "新的 AI 专属口令（至少 12 位）":"Nouveau mot de passe dédié à l’IA (12 caractères minimum)","设置供 AI 使用者输入的口令":"Définissez le mot de passe utilisé par les utilisateurs de l’IA",
    "更新口令会立即使所有旧 AI 会话失效。普通 LEXIQUE 登录账户不受影响。请勿在公共设备保存管理员服务口令。":"La mise à jour du mot de passe invalide immédiatement toutes les anciennes sessions IA. Les comptes LEXIQUE habituels ne sont pas affectés. Ne conservez pas le jeton administrateur sur un appareil public.",
    "AI 专属口令已更新，旧 AI 会话已全部失效。更新时间：":"Le mot de passe dédié à l’IA a été mis à jour. Toutes les anciennes sessions IA ont été invalidées. Mise à jour : ",
    "Checking permissions…":"Vérification des autorisations…","New word":"Nouveau mot","例如：enjeu":"ex. : enjeu","例如：重大议题":"ex. : enjeu majeur",
    "Une phrase qui contient ce mot…":"Une phrase qui contient ce mot…","例句的中文翻译（可选）":"Traduction chinoise de l’exemple (facultatif)",
    "版本号（必填）":"Version (obligatoire)","格式：MAJOR.MINOR.PATCH；不可重复；新发布版本必须高于最新已发布版本。":"Format : MAJOR.MINOR.PATCH ; la version doit être unique et supérieure à la dernière version publiée.",
    "更新类型（必选）":"Type de mise à jour (obligatoire)","更新标题（必填）":"Titre de la mise à jour (obligatoire)","更新摘要（必填）":"Résumé de la mise à jour (obligatoire)",
    "公开更新详情（必填；每行一项）":"Détails publics (obligatoires ; un élément par ligne)","用一至两句话说明更新内容及用户价值":"Décrivez la mise à jour et son intérêt pour les utilisateurs en une ou deux phrases",
    "例如 0.9.0":"ex. : 0.9.0","例如：优化每日精选词汇展示":"ex. : améliorer l’affichage du mot du jour",
    "例如：统一法语例句与中文释义的排版样式。":"ex. : harmoniser la présentation des exemples français et des définitions chinoises.",
    "不要直接保留文件路径、commit 信息或纯技术操作；请改写成学习者能理解的内容。":"Ne conservez pas les chemins de fichiers, les informations de commit ou les détails purement techniques. Reformulez-les pour qu’ils soient compréhensibles par les apprenants.",
    "GitHub 变更证据（仅供审核，不会作为公开文案）":"Preuves des modifications GitHub (réservées à la vérification, non publiées)",
    "文件信息未提供":"Informations sur le fichier non fournies","检查 GitHub 提交 ↗":"Vérifier le commit GitHub ↗","保存草稿":"Enregistrer le brouillon",
    "删除记录":"Supprimer l’entrée","审核通过并发布":"Valider et publier","撤回更新日志":"Retirer la note de version","待审核":"En attente de validation","已发布":"Publié","已撤回":"Retiré",
    "该单词已在词库中，已添加所选分类。":"Ce mot figurait déjà dans votre bibliothèque ; les catégories choisies ont été ajoutées.",
    "已添加到词库，且已关联所选分类。":"Mot ajouté à votre bibliothèque et associé aux catégories choisies.",
    "无法创建或读取词库分类，请检查分类表权限。":"Impossible de créer ou de récupérer les catégories de la bibliothèque. Vérifiez les autorisations de la table."
  });


  // Navigation, page titles and mixed-language shell labels.
  Object.assign(dictionaries.en, {
    "ADMINISTRATOR PLATFORM · 管理员工作台":"ADMINISTRATOR PLATFORM · ADMIN WORKSPACE",
    "LEXIQUE — Apprendre le français, un mot à la fois":"LEXIQUE — Learn French, one word at a time",
    "ADMIN PLATFORM":"ADMIN PLATFORM","HOME":"HOME","SETTINGS":"SETTINGS","ADMIN ONLY":"ADMIN ONLY",
    "LE FRANÇAIS, À VOTRE RYTHME":"French, at your own pace",
    "Publisher or original editorial source":"Publisher or original editorial source",
    "e.g. Vocabulaire progressif du français – Avancé":"e.g. Vocabulaire progressif du français – Avancé",
    "e.g. Niveau C1":"e.g. Niveau C1",
    "Describe the learning objectives, vocabulary scope and intended learner.":"Describe the learning objectives, vocabulary scope and intended learner.",
    "Previous":"Previous","Next":"Next","MANAGE MODE":"MANAGE MODE","EDIT MODE":"EDIT MODE","CREATE MODE":"CREATE MODE"
  });
  Object.assign(dictionaries.zh, {
    "ADMINISTRATOR PLATFORM · ADMIN WORKSPACE":"管理员平台 · 管理员工作台",
    "LEXIQUE — Learn French, one word at a time":"LEXIQUE — 一次一个词，学习法语",
    "ADMIN PLATFORM":"管理员平台","HOME":"首页","SETTINGS":"设置","ADMIN ONLY":"仅限管理员",
    "Publisher or original editorial source":"出版方或原创编辑来源",
    "e.g. Vocabulaire progressif du français – Avancé":"例如：Vocabulaire progressif du français – Avancé",
    "e.g. Niveau C1":"例如：Niveau C1",
    "Describe the learning objectives, vocabulary scope and intended learner.":"说明学习目标、词汇范围和适用学习者。",
    "Previous":"上一页","Next":"下一页","MANAGE MODE":"管理模式","EDIT MODE":"编辑模式","CREATE MODE":"创建模式"
  });
  Object.assign(dictionaries.fr, {
    "ADMINISTRATOR PLATFORM · 管理员工作台":"PLATEFORME D’ADMINISTRATION · ESPACE ADMINISTRATEUR",
    "LEXIQUE — Apprendre le français, un mot à la fois":"LEXIQUE — Apprendre le français, un mot à la fois",
    "ADMIN PLATFORM":"PLATEFORME D’ADMINISTRATION","HOME":"ACCUEIL","SETTINGS":"PARAMÈTRES","ADMIN ONLY":"ADMINISTRATEUR UNIQUEMENT",
    "Publisher or original editorial source":"Éditeur ou source éditoriale originale",
    "e.g. Vocabulaire progressif du français – Avancé":"ex. : Vocabulaire progressif du français – Avancé",
    "e.g. Niveau C1":"ex. : Niveau C1",
    "Describe the learning objectives, vocabulary scope and intended learner.":"Décrivez les objectifs pédagogiques, le champ lexical et le public visé.",
    "Previous":"Précédent","Next":"Suivant","MANAGE MODE":"MODE GESTION","EDIT MODE":"MODE MODIFICATION","CREATE MODE":"MODE CRÉATION"
  });


  // Release-note editorial guidance and publication workflow labels.
  Object.assign(dictionaries.en, {
    "正在加载……":"Loading…","MAJOR":"MAJOR","MINOR":"MINOR","PATCH":"PATCH",
    "重大架构或不兼容变更，例如 1.2.3 → 2.0.0。":"Major architectural or incompatible changes, e.g. 1.2.3 → 2.0.0.",
    "新增用户可感知功能，例如 0.9.0 → 0.10.0。":"New user-facing features, e.g. 0.9.0 → 0.10.0.",
    "问题修复或细节优化，例如 0.9.0 → 0.9.1。":"Bug fixes or minor improvements, e.g. 0.9.0 → 0.9.1.",
    "LEXIQUE 当前建议从 0.9.0 Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。":"LEXIQUE currently recommends starting at 0.9.0 Beta. A new version is not required for every Git commit; one release may include multiple commits.",
    "标题写用户能理解的变化，不写文件名或技术操作。":"Write titles about changes users can understand, not file names or technical operations.",
    "摘要用一至两句话说明变化及其用户价值。":"Summarize the change and its value to users in one or two sentences.",
    "详情每行写一项，采用“做了什么 + 影响模块 + 用户收益”。":"Write one detail per line using “what changed + affected area + user benefit”.",
    "不得夸大未完成或未经测试的功能，不得公开密钥、用户信息或内部配置。":"Do not exaggerate unfinished or untested features, or disclose keys, user information or internal configuration.",
    "纯文档、注释或内部维护变更通常不需要公开发布。":"Documentation-only, comment-only or internal maintenance changes usually do not need a public release.",
    "发布日期会在正式发布时自动记录。":"The publication date is recorded automatically when a release is published.",
    "新增功能":"New feature","功能优化":"Improvement","问题修复":"Bug fix","安全更新":"Security update","维护更新":"Maintenance update",
    "草稿创建：":"Draft created: ","变更":"Change","确认永久删除「":"Permanently delete “","」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。":"”? This cannot be undone and the entry will no longer appear in review or public release notes.",
    "确认发布 ":"Confirm publication of ","？发布后所有用户都能在设置页面查看。":"? All users will be able to view it in Settings after publication.",
    "确认撤回这条更新日志？":"Confirm withdrawal of this release note?","正在删除……":"Deleting…",
    "Collection unpublished.":"Collection unpublished.","Collection published.":"Collection published.",
    "Permanently delete":"Permanently delete","? This cannot be undone. Books with learners, review history, or a newer version cannot be deleted. You can still unpublish those books.":"? This cannot be undone. Books with learners, review history or a newer version cannot be deleted. You can still unpublish those books."
  });
  Object.assign(dictionaries.zh, {
    "Loading…":"正在加载……","Major architectural or incompatible changes, e.g. 1.2.3 → 2.0.0.":"重大架构或不兼容变更，例如 1.2.3 → 2.0.0。",
    "New user-facing features, e.g. 0.9.0 → 0.10.0.":"新增用户可感知功能，例如 0.9.0 → 0.10.0。",
    "Bug fixes or minor improvements, e.g. 0.9.0 → 0.9.1.":"问题修复或细节优化，例如 0.9.0 → 0.9.1。",
    "LEXIQUE currently recommends starting at 0.9.0 Beta. A new version is not required for every Git commit; one release may include multiple commits.":"LEXIQUE 当前建议从 0.9.0 Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。",
    "Write titles about changes users can understand, not file names or technical operations.":"标题写用户能理解的变化，不写文件名或技术操作。",
    "Summarize the change and its value to users in one or two sentences.":"摘要用一至两句话说明变化及其用户价值。",
    "Write one detail per line using “what changed + affected area + user benefit”.":"详情每行写一项，采用“做了什么 + 影响模块 + 用户收益”。",
    "Do not exaggerate unfinished or untested features, or disclose keys, user information or internal configuration.":"不得夸大未完成或未经测试的功能，不得公开密钥、用户信息或内部配置。",
    "Documentation-only, comment-only or internal maintenance changes usually do not need a public release.":"纯文档、注释或内部维护变更通常不需要公开发布。",
    "The publication date is recorded automatically when a release is published.":"发布日期会在正式发布时自动记录。",
    "New feature":"新增功能","Improvement":"功能优化","Bug fix":"问题修复","Security update":"安全更新","Maintenance update":"维护更新",
    "Draft created: ":"草稿创建：","Change":"变更","Confirm publication of ":"确认发布 ","? All users will be able to view it in Settings after publication.":"？发布后所有用户都能在设置页面查看。",
    "Confirm withdrawal of this release note?":"确认撤回这条更新日志？","Collection unpublished.":"词书已下架。","Collection published.":"词书已发布。"
  });
  Object.assign(dictionaries.fr, {
    "正在加载……":"Chargement…","MAJOR":"MAJEUR","MINOR":"MINEUR","PATCH":"CORRECTIF",
    "重大架构或不兼容变更，例如 1.2.3 → 2.0.0。":"Changements architecturaux majeurs ou incompatibles, par ex. 1.2.3 → 2.0.0.",
    "新增用户可感知功能，例如 0.9.0 → 0.10.0。":"Nouvelles fonctionnalités visibles par les utilisateurs, par ex. 0.9.0 → 0.10.0.",
    "问题修复或细节优化，例如 0.9.0 → 0.9.1。":"Corrections de bugs ou améliorations mineures, par ex. 0.9.0 → 0.9.1.",
    "LEXIQUE 当前建议从 0.9.0 Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。":"LEXIQUE recommande actuellement de commencer par la version bêta 0.9.0. Il n’est pas nécessaire de créer une version pour chaque commit Git ; une version officielle peut regrouper plusieurs commits.",
    "标题写用户能理解的变化，不写文件名或技术操作。":"Le titre doit présenter un changement compréhensible pour les utilisateurs, et non un nom de fichier ou une opération technique.",
    "摘要用一至两句话说明变化及其用户价值。":"Résumez le changement et son intérêt pour les utilisateurs en une ou deux phrases.",
    "详情每行写一项，采用“做了什么 + 影响模块 + 用户收益”。":"Indiquez un élément par ligne selon le modèle « changement + module concerné + bénéfice utilisateur ».",
    "不得夸大未完成或未经测试的功能，不得公开密钥、用户信息或内部配置。":"N’exagérez pas les fonctionnalités inachevées ou non testées et ne divulguez aucune clé, donnée utilisateur ou configuration interne.",
    "纯文档、注释或内部维护变更通常不需要公开发布。":"Les changements limités à la documentation, aux commentaires ou à la maintenance interne ne nécessitent généralement pas de publication publique.",
    "发布日期会在正式发布时自动记录。":"La date de publication est enregistrée automatiquement lors de la publication.",
    "新增功能":"Nouvelle fonctionnalité","功能优化":"Amélioration","问题修复":"Correction de bug","安全更新":"Mise à jour de sécurité","维护更新":"Maintenance",
    "草稿创建：":"Brouillon créé : ","变更":"Modification","确认永久删除「":"Supprimer définitivement « ","」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。":" » ? Cette action est irréversible et l’entrée n’apparaîtra plus dans les validations ni dans les notes publiques.",
    "确认发布 ":"Confirmer la publication de ","？发布后所有用户都能在设置页面查看。":" ? Tous les utilisateurs pourront consulter cette note dans les paramètres après publication.",
    "确认撤回这条更新日志？":"Confirmer le retrait de cette note de version ?","Collection unpublished.":"Recueil dépublié.","Collection published.":"Recueil publié."
  });


  // Final static gaps found by extracting visible text nodes from all newly integrated pages.
  Object.assign(dictionaries.zh, {
    "LEXIQUE — Apprendre le français, un mot à la fois":"LEXIQUE — 一次一个词，学习法语",
    "LE FRANÇAIS, À VOTRE RYTHME":"法语学习，按照自己的节奏","Un mot après l’autre. À votre rythme.":"一次一个词，按照自己的节奏。",
    "Bonjour":"你好","Apprenons":"让我们学习","ensemble":"一起","PRÊT·E À COMMENCER ?":"准备好开始了吗？",
    "Apprendre le français, un mot à la fois.":"一次一个词，学习法语。",
    "Confirming email | LEXIQUE":"确认邮箱 | LEXIQUE","Daily Reading · LEXIQUE":"每日阅读 · LEXIQUE",
    "管理员平台 | LEXIQUE":"管理员平台 | LEXIQUE","AI 访问管理 | LEXIQUE":"AI 访问管理 | LEXIQUE","更新日志审核 · LEXIQUE":"更新日志审核 · LEXIQUE",
    "Exam Collections Admin · LEXIQUE":"考试词书管理 · LEXIQUE","Daily Reading Admin · LEXIQUE":"每日阅读管理 · LEXIQUE",
    "Exam Collections Administration":"考试词书管理","Choose what you want to do. The editing workspace and book list stay closed until you open them.":"选择要执行的操作。编辑工作区和词书列表会在你主动打开前保持关闭。",
    "Set up a new collection and add words manually or import a CSV file.":"创建新词书，并手动添加单词或导入 CSV 文件。",
    "View your saved collections, update their contents, or change publication status.":"查看已保存的词书、更新内容或更改发布状态。",
    "← Back to options":"← 返回选项","Only the administrator can create, edit, import or publish exam vocabulary collections. Save as draft first; publish when the content is ready.":"只有管理员可以创建、编辑、导入或发布考试词书。请先保存为草稿，内容准备就绪后再发布。",
    "Progressive vocabulary":"渐进式词汇","Media & current affairs":"媒体与时事","Exam preparation":"考试备考","Other":"其他",
    "Add words manually or import a CSV. Required columns: word, meaning_zh. Optional: meaning_en, meaning_fr, part_of_speech, example_fr, example_translation, topic.":"手动添加单词或导入 CSV。必填列：word、meaning_zh。可选列：meaning_en、meaning_fr、part_of_speech、example_fr、example_translation、topic。",
    "0 words":"0 个单词","← Previous":"← 上一页","Next →":"下一页 →",
    "Daily Reading Administration":"每日阅读管理","Publish original French learning content or adapted summaries. Do not paste full copyrighted articles.":"发布原创法语学习内容或改编摘要。请勿粘贴受版权保护的完整文章。",
    "Add words one by one. Only the French word and Chinese meaning are required; examples and translations are optional.":"逐个添加词汇。法语单词和中文释义为必填项，例句和翻译为选填项。",
    "Archived":"已归档","设置":"设置","首页":"首页","登录":"登录",
    "版本号：MAJOR.MINOR.PATCH":"版本号：MAJOR.MINOR.PATCH",
    "：重大架构或不兼容变更，例如 1.2.3 → 2.0.0。":"：重大架构或不兼容变更，例如 1.2.3 → 2.0.0。",
    "：新增用户可感知功能，例如 0.9.0 → 0.10.0。":"：新增用户可感知功能，例如 0.9.0 → 0.10.0。",
    "：问题修复或细节优化，例如 0.9.0 → 0.9.1。":"：问题修复或细节优化，例如 0.9.0 → 0.9.1。",
    "LEXIQUE 当前建议从":"LEXIQUE 当前建议从","Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。":"Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。"
  });
  Object.assign(dictionaries.en, {
    "版本号：MAJOR.MINOR.PATCH":"Version: MAJOR.MINOR.PATCH",
    "：重大架构或不兼容变更，例如 1.2.3 → 2.0.0。":": Major architectural or incompatible changes, e.g. 1.2.3 → 2.0.0.",
    "：新增用户可感知功能，例如 0.9.0 → 0.10.0。":": New user-facing features, e.g. 0.9.0 → 0.10.0.",
    "：问题修复或细节优化，例如 0.9.0 → 0.9.1。":": Bug fixes or minor improvements, e.g. 0.9.0 → 0.9.1.",
    "LEXIQUE 当前建议从":"LEXIQUE currently recommends starting at ",
    "Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。":"Beta. A new version is not required for every Git commit; one release may include multiple commits.",
    "管理员平台 | LEXIQUE":"Administrator platform | LEXIQUE","AI 访问管理 | LEXIQUE":"AI access management | LEXIQUE",
    "更新日志审核 · LEXIQUE":"Release notes review · LEXIQUE","登录":"Log in",
    "Exam Collections Admin · LEXIQUE":"Exam collections admin · LEXIQUE","Daily Reading Admin · LEXIQUE":"Daily reading admin · LEXIQUE",
    "进入 LEXIQUE":"Enter LEXIQUE"
  });
  Object.assign(dictionaries.fr, {
    "进入 LEXIQUE":"Entrer dans LEXIQUE","设置":"Paramètres","首页":"Accueil","登录":"Se connecter",
    "版本号：MAJOR.MINOR.PATCH":"Version : MAJOR.MINOR.PATCH",
    "：重大架构或不兼容变更，例如 1.2.3 → 2.0.0。":" : changements architecturaux majeurs ou incompatibles, par ex. 1.2.3 → 2.0.0.",
    "：新增用户可感知功能，例如 0.9.0 → 0.10.0。":" : nouvelles fonctionnalités visibles par les utilisateurs, par ex. 0.9.0 → 0.10.0.",
    "：问题修复或细节优化，例如 0.9.0 → 0.9.1。":" : corrections de bugs ou améliorations mineures, par ex. 0.9.0 → 0.9.1.",
    "LEXIQUE 当前建议从":"LEXIQUE recommande actuellement de commencer par ",
    "Beta 起步；不必为每次 Git 提交单独增加版本号。一个正式版本可以包含多个提交。":"Beta. Il n’est pas nécessaire de créer une version pour chaque commit Git ; une version officielle peut regrouper plusieurs commits.",
    "Confirming email | LEXIQUE":"Confirmation de l’adresse e-mail | LEXIQUE","Daily Reading · LEXIQUE":"Lecture quotidienne · LEXIQUE",
    "管理员平台 | LEXIQUE":"Plateforme d’administration | LEXIQUE","AI 访问管理 | LEXIQUE":"Gestion des accès IA | LEXIQUE",
    "更新日志审核 · LEXIQUE":"Validation des notes de version · LEXIQUE",
    "Exam Collections Admin · LEXIQUE":"Administration des recueils d’examen · LEXIQUE",
    "Daily Reading Admin · LEXIQUE":"Administration des lectures quotidiennes · LEXIQUE",
    "← Back to options":"← Retour aux options","Progressive vocabulary":"Vocabulaire progressif","Media & current affairs":"Médias et actualité",
    "Exam preparation":"Préparation aux examens","Other":"Autre","Archived":"Archivé","Draft":"Brouillon","Published":"Publié",
    "0 words":"0 mot"
  });


  Object.assign(dictionaries.zh, {"MAJOR":"重大版本","MINOR":"次要版本","PATCH":"修订版本"});
  Object.assign(dictionaries.fr, {"← Previous":"← Précédent","Next →":"Suivant →"});

  // Floating AI assistant interface; chat messages themselves remain untranslated.
  Object.assign(dictionaries.en, {
    "打开 LEXIQUE AI 助手":"Open the LEXIQUE AI assistant","LEXIQUE AI 对话侧边栏":"LEXIQUE AI conversation panel","关闭 AI 助手":"Close AI assistant",
    "请先登录 LEXIQUE 账户。":"Please sign in to your LEXIQUE account.","请先登录 LEXIQUE 账户，再使用 AI 智能体。":"Please sign in to your LEXIQUE account before using the AI assistant.",
    "前往登录":"Go to sign in","Bienvenue dans LEXIQUE AI":"Welcome to LEXIQUE AI","Votre assistant personnel":"Your personal assistant",
    "你的 LEXIQUE 账户已登录。请输入 AI 专属口令，开启智能词汇学习。":"Your LEXIQUE account is signed in. Enter the dedicated AI password to start intelligent vocabulary learning.",
    "AI 专属口令":"Dedicated AI password","请输入 AI 使用口令":"Enter the AI access password","验证并开始使用":"Verify and continue",
    "正在验证…":"Verifying…","Bonjour !":"Hello!","我可以结合你的词汇库和学习进度，帮助你安排更有针对性的法语学习。":"I can use your vocabulary library and learning progress to help you plan more targeted French study.",
    "主题词汇推荐":"Thematic vocabulary","请结合我的学习记录，推荐一个适合 B2–C1 的法语主题词汇组。":"Based on my learning history, recommend a French thematic vocabulary set suitable for B2–C1.",
    "词义辨析":"Nuance and meaning","帮我分析 incontournable 的词义、搭配和语境。":"Explain the meaning, collocations and contexts of incontournable.",
    "语境练习":"Contextual practice","根据我的学习水平，给我一道 B2–C1 法语词汇练习。":"Give me a B2–C1 French vocabulary exercise suited to my level.",
    "AI 会根据当前账户授权范围内的学习数据提供建议。":"The AI assistant uses learning data authorized for the current account to provide suggestions.",
    "输入你的法语学习问题…":"Ask your French-learning question…","发送":"Send","Enter 发送 · Shift + Enter 换行":"Enter to send · Shift + Enter for a new line",
    "暂时没有收到回复。":"No response was received.","暂时无法完成请求：":"Unable to complete the request: "
  });
  Object.assign(dictionaries.zh, {
    "Open the LEXIQUE AI assistant":"打开 LEXIQUE AI 助手","LEXIQUE AI conversation panel":"LEXIQUE AI 对话侧边栏","Close AI assistant":"关闭 AI 助手",
    "Please sign in to your LEXIQUE account.":"请先登录 LEXIQUE 账户。","Please sign in to your LEXIQUE account before using the AI assistant.":"请先登录 LEXIQUE 账户，再使用 AI 智能体。",
    "Go to sign in":"前往登录","Welcome to LEXIQUE AI":"Bienvenue dans LEXIQUE AI","Your personal assistant":"Votre assistant personnel",
    "Your LEXIQUE account is signed in. Enter the dedicated AI password to start intelligent vocabulary learning.":"你的 LEXIQUE 账户已登录。请输入 AI 专属口令，开启智能词汇学习。",
    "Dedicated AI password":"AI 专属口令","Enter the AI access password":"请输入 AI 使用口令","Verify and continue":"验证并开始使用",
    "Verifying…":"正在验证…","Hello!":"Bonjour !","I can use your vocabulary library and learning progress to help you plan more targeted French study.":"我可以结合你的词汇库和学习进度，帮助你安排更有针对性的法语学习。",
    "Thematic vocabulary":"主题词汇推荐","Based on my learning history, recommend a French thematic vocabulary set suitable for B2–C1.":"请结合我的学习记录，推荐一个适合 B2–C1 的法语主题词汇组。",
    "Nuance and meaning":"词义辨析","Explain the meaning, collocations and contexts of incontournable.":"帮我分析 incontournable 的词义、搭配和语境。",
    "Contextual practice":"语境练习","Give me a B2–C1 French vocabulary exercise suited to my level.":"根据我的学习水平，给我一道 B2–C1 法语词汇练习。",
    "The AI assistant uses learning data authorized for the current account to provide suggestions.":"AI 会根据当前账户授权范围内的学习数据提供建议。",
    "Ask your French-learning question…":"输入你的法语学习问题…","Send":"发送","Enter to send · Shift + Enter for a new line":"Enter 发送 · Shift + Enter 换行",
    "No response was received.":"暂时没有收到回复。"
  });
  Object.assign(dictionaries.fr, {
    "打开 LEXIQUE AI 助手":"Ouvrir l’assistant LEXIQUE AI","LEXIQUE AI 对话侧边栏":"Panneau de conversation LEXIQUE AI","关闭 AI 助手":"Fermer l’assistant IA",
    "请先登录 LEXIQUE 账户。":"Veuillez vous connecter à votre compte LEXIQUE.","请先登录 LEXIQUE 账户，再使用 AI 智能体。":"Veuillez vous connecter à votre compte LEXIQUE avant d’utiliser l’assistant IA.",
    "前往登录":"Se connecter","Bienvenue dans LEXIQUE AI":"Bienvenue dans LEXIQUE AI","Votre assistant personnel":"Votre assistant personnel",
    "你的 LEXIQUE 账户已登录。请输入 AI 专属口令，开启智能词汇学习。":"Votre compte LEXIQUE est connecté. Saisissez le mot de passe dédié à l’IA pour commencer l’apprentissage intelligent du vocabulaire.",
    "AI 专属口令":"Mot de passe dédié à l’IA","请输入 AI 使用口令":"Saisissez le mot de passe d’accès à l’IA","验证并开始使用":"Vérifier et continuer",
    "正在验证…":"Vérification…","Bonjour !":"Bonjour !","我可以结合你的词汇库和学习进度，帮助你安排更有针对性的法语学习。":"Je peux m’appuyer sur votre bibliothèque de vocabulaire et votre progression pour vous aider à organiser un apprentissage du français plus ciblé.",
    "主题词汇推荐":"Vocabulaire thématique","请结合我的学习记录，推荐一个适合 B2–C1 的法语主题词汇组。":"À partir de mon historique d’apprentissage, proposez un ensemble de vocabulaire thématique en français adapté au niveau B2–C1.",
    "词义辨析":"Nuances de sens","帮我分析 incontournable 的词义、搭配和语境。":"Analysez le sens, les associations lexicales et les contextes d’emploi d’incontournable.",
    "语境练习":"Exercice en contexte","根据我的学习水平，给我一道 B2–C1 法语词汇练习。":"Proposez-moi un exercice de vocabulaire français de niveau B2–C1 adapté à mon niveau.",
    "AI 会根据当前账户授权范围内的学习数据提供建议。":"L’assistant IA formule ses suggestions à partir des données d’apprentissage autorisées pour le compte actuel.",
    "输入你的法语学习问题…":"Posez votre question sur l’apprentissage du français…","发送":"Envoyer","Enter 发送 · Shift + Enter 换行":"Entrée pour envoyer · Maj + Entrée pour un saut de ligne",
    "暂时没有收到回复。":"Aucune réponse n’a été reçue.","暂时无法完成请求：":"Impossible de terminer la demande : "
  });


  // Vocabulary-center status, collection progress and AI request feedback.
  Object.assign(dictionaries.en, {
    "正在加载你的词书…":"Loading your vocabulary books…","请先登录，查看个人词书。":"Please sign in to view your personal vocabulary books.",
    "你还没有加入词书。可以前往“公共词书”选择一本开始学习。":"You have not joined any vocabulary books yet. Visit “Public books” to choose one and start learning.",
    "尚未开始训练":"Training not started","个人词书加载失败。请确认个人词书数据库迁移已部署。":"Could not load personal books. Confirm that the personal-book database migration has been deployed.",
    "正在加载公共词书…":"Loading public vocabulary books…","公共词书暂时无法加载，请稍后重试。":"Public vocabulary books are temporarily unavailable. Please try again later.",
    "没有符合条件的词书。":"No books match your criteria.","无法加入个人词书。请确认数据库迁移已部署。":"Could not add the book to your library. Confirm that the database migration has been deployed.",
    "继续训练":"Continue studying","加入并开始":"Join and start","正在加载…":"Loading…"
  });
  Object.assign(dictionaries.zh, {
    "Loading your vocabulary books…":"正在加载你的词书…","Please sign in to view your personal vocabulary books.":"请先登录，查看个人词书。",
    "You have not joined any vocabulary books yet. Visit “Public books” to choose one and start learning.":"你还没有加入词书。可以前往“公共词书”选择一本开始学习。",
    "Training not started":"尚未开始训练","Could not load personal books. Confirm that the personal-book database migration has been deployed.":"个人词书加载失败。请确认个人词书数据库迁移已部署。",
    "Loading public vocabulary books…":"正在加载公共词书…","Public vocabulary books are temporarily unavailable. Please try again later.":"公共词书暂时无法加载，请稍后重试。",
    "No books match your criteria.":"没有符合条件的词书。","Could not add the book to your library. Confirm that the database migration has been deployed.":"无法加入个人词书。请确认数据库迁移已部署。",
    "Continue studying":"继续训练","Join and start":"加入并开始"
  });
  Object.assign(dictionaries.fr, {
    "正在加载你的词书…":"Chargement de vos recueils…","请先登录，查看个人词书。":"Connectez-vous pour consulter vos recueils personnels.",
    "你还没有加入词书。可以前往“公共词书”选择一本开始学习。":"Vous n’avez encore rejoint aucun recueil. Consultez les « Recueils publics » pour en choisir un et commencer.",
    "尚未开始训练":"Entraînement non commencé","个人词书加载失败。请确认个人词书数据库迁移已部署。":"Impossible de charger les recueils personnels. Vérifiez que la migration de la base de données correspondante est déployée.",
    "正在加载公共词书…":"Chargement des recueils publics…","公共词书暂时无法加载，请稍后重试。":"Les recueils publics sont temporairement indisponibles. Veuillez réessayer plus tard.",
    "没有符合条件的词书。":"Aucun recueil ne correspond à vos critères.","无法加入个人词书。请确认数据库迁移已部署。":"Impossible d’ajouter le recueil à votre bibliothèque. Vérifiez que la migration de la base de données est déployée.",
    "继续训练":"Continuer l’entraînement","加入并开始":"Rejoindre et commencer"
  });


  // Study-session feedback, audio states and collection-specific learning status.
  Object.assign(dictionaries.en, {
    "词书复习计划暂时无法读取，请检查网络连接后刷新页面。":"The vocabulary-book review schedule is unavailable. Check your connection and refresh the page.",
    "无法读取这本词书的个人学习进度。请确认已加入个人词书库，并完成数据库迁移。":"Could not load your progress for this book. Confirm that it has been added to your personal library and that the database migration is complete.",
    "本词书目前没有到期复习词汇或待学新词。请按计划稍后回来复习。":"There are no words due for review or new words to study in this book right now. Return later according to your study schedule.",
    "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.":"Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.",
    "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.":"Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.",
    "No words match this selection. Return to Study and try another category or study focus.":"No words match this selection. Return to Study and try another category or study focus.",
    "There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.":"There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.",
    "Preparing pronunciation…":"Preparing pronunciation…","Preparing audio…":"Preparing audio…","Playing pronunciation…":"Playing pronunciation…",
    "Audio is ready. Tap Replay pronunciation to listen.":"Audio is ready. Tap Replay pronunciation to listen.",
    "Listen again or choose the word you heard.":"Listen again or choose the word you heard.",
    "The audio file could not be loaded. Please check the Supabase Storage bucket.":"The audio file could not be loaded. Please check the Supabase Storage bucket.",
    "Audio unavailable":"Audio unavailable","No French audio could be found for this word.":"No French audio could be found for this word.",
    "Pronunciation is still loading. Please wait until it is ready.":"Pronunciation is still loading. Please wait until it is ready.",
    "The browser blocked audio playback. Check site sound permissions and try again.":"The browser blocked audio playback. Check site sound permissions and try again.",
    "The browser could not start audio playback. Check site sound permissions.":"The browser could not start audio playback. Check site sound permissions.",
    "Enter your French answer first.":"Enter your French answer first.","Correct — well done.":"Correct — well done.","Correct — well heard.":"Correct — well heard.",
    "Multiple choice":"Multiple choice","Active recall":"Active recall","Listening":"Listening","Vocabulary practice":"Vocabulary practice",
    "Audio source":"Audio source","Replay pronunciation":"Replay pronunciation","Vocabulary loaded.":"Vocabulary loaded.",
    "Your session has expired.":"Your session has expired.","This book is not in your personal library.":"This book is not in your personal library."
  });
  Object.assign(dictionaries.zh, {
    "The vocabulary-book review schedule is unavailable. Check your connection and refresh the page.":"词书复习计划暂时无法读取，请检查网络连接后刷新页面。",
    "Could not load your progress for this book. Confirm that it has been added to your personal library and that the database migration is complete.":"无法读取这本词书的个人学习进度。请确认已加入个人词书库，并完成数据库迁移。",
    "There are no words due for review or new words to study in this book right now. Return later according to your study schedule.":"本词书目前没有到期复习词汇或待学新词。请按计划稍后回来复习。",
    "Multiple choice":"选择题","Active recall":"主动回忆","Listening":"听力","Vocabulary practice":"词汇练习",
    "Audio source":"音频来源","Replay pronunciation":"重播发音","Preparing pronunciation…":"正在准备发音…","Preparing audio…":"正在准备音频…",
    "Playing pronunciation…":"正在播放发音…","Audio is ready. Tap Replay pronunciation to listen.":"音频已准备就绪，点击“重播发音”即可收听。",
    "Listen again or choose the word you heard.":"请再次聆听，或选择你听到的单词。",
    "The audio file could not be loaded. Please check the Supabase Storage bucket.":"无法加载音频文件，请检查 Supabase Storage 存储桶。",
    "Audio unavailable":"音频不可用","No French audio could be found for this word.":"未找到该单词的法语音频。",
    "Pronunciation is still loading. Please wait until it is ready.":"发音仍在加载，请稍候。",
    "The browser blocked audio playback. Check site sound permissions and try again.":"浏览器阻止了音频播放，请检查网站声音权限后重试。",
    "The browser could not start audio playback. Check site sound permissions.":"浏览器无法启动音频播放，请检查网站声音权限。",
    "Enter your French answer first.":"请先输入法语答案。","Correct — well done.":"回答正确，做得好！","Correct — well heard.":"听力正确，做得好！",
    "No words match this selection. Return to Study and try another category or study focus.":"没有符合当前选择的单词。请返回学习页面，尝试其他分类或学习重点。",
    "There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.":"你的词库中不同释义还不足以生成选择题。",
    "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.":"选择题模式至少需要两条释义不同的词汇。请添加更多单词后重试。",
    "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.":"听力练习至少需要两个不同的法语单词。请添加更多单词后重试。",
    "Your session has expired.":"你的登录会话已过期。","This book is not in your personal library.":"这本词书不在你的个人词书库中。"
  });
  Object.assign(dictionaries.fr, {
    "词书复习计划暂时无法读取，请检查网络连接后刷新页面。":"Le calendrier de révision du recueil est indisponible. Vérifiez votre connexion et actualisez la page.",
    "无法读取这本词书的个人学习进度。请确认已加入个人词书库，并完成数据库迁移。":"Impossible de charger votre progression pour ce recueil. Vérifiez qu’il a été ajouté à votre bibliothèque personnelle et que la migration de la base de données est terminée.",
    "本词书目前没有到期复习词汇或待学新词。请按计划稍后回来复习。":"Aucun mot à réviser ni nouveau mot à étudier dans ce recueil pour le moment. Revenez plus tard selon votre programme.",
    "Multiple Choice needs at least two vocabulary entries with different saved meanings. Add more words, then try again.":"Le mode QCM nécessite au moins deux entrées de vocabulaire avec des définitions différentes. Ajoutez des mots, puis réessayez.",
    "Listening practice needs at least two different French words in your vocabulary. Add more words, then try again.":"L’exercice d’écoute nécessite au moins deux mots français différents dans votre vocabulaire. Ajoutez des mots, puis réessayez.",
    "No words match this selection. Return to Study and try another category or study focus.":"Aucun mot ne correspond à cette sélection. Retournez à l’apprentissage et choisissez une autre catégorie ou un autre objectif.",
    "There are not enough distinct meanings in your vocabulary for a multiple-choice question yet.":"Votre vocabulaire ne contient pas encore assez de définitions distinctes pour créer une question à choix multiple.",
    "Preparing pronunciation…":"Préparation de la prononciation…","Preparing audio…":"Préparation de l’audio…","Playing pronunciation…":"Lecture de la prononciation…",
    "Audio is ready. Tap Replay pronunciation to listen.":"L’audio est prêt. Cliquez sur « Réécouter la prononciation » pour l’écouter.",
    "Listen again or choose the word you heard.":"Réécoutez ou choisissez le mot que vous avez entendu.",
    "The audio file could not be loaded. Please check the Supabase Storage bucket.":"Impossible de charger le fichier audio. Vérifiez le stockage Supabase Storage.",
    "Audio unavailable":"Audio indisponible","No French audio could be found for this word.":"Aucun audio en français n’a été trouvé pour ce mot.",
    "Pronunciation is still loading. Please wait until it is ready.":"La prononciation est en cours de chargement. Veuillez patienter.",
    "The browser blocked audio playback. Check site sound permissions and try again.":"Le navigateur a bloqué la lecture audio. Vérifiez les autorisations sonores du site et réessayez.",
    "The browser could not start audio playback. Check site sound permissions.":"Le navigateur n’a pas pu démarrer la lecture audio. Vérifiez les autorisations sonores du site.",
    "Enter your French answer first.":"Saisissez d’abord votre réponse en français.","Correct — well done.":"Bonne réponse, bravo !","Correct — well heard.":"Bonne écoute, bravo !",
    "Multiple choice":"Choix multiple","Active recall":"Rappel actif","Listening":"Écoute","Vocabulary practice":"Entraînement lexical",
    "Audio source":"Source audio","Replay pronunciation":"Réécouter la prononciation","Your session has expired.":"Votre session a expiré.",
    "This book is not in your personal library.":"Ce recueil ne figure pas dans votre bibliothèque personnelle."
  });


  Object.assign(dictionaries.en, {
    "切换账户":"Switch account","This word was already in your Library. The selected categories have been added.":"This word was already in your Library. The selected categories have been added.",
    "Supabase is unavailable.":"Supabase is unavailable.","No valid rows found. CSV needs word and meaning_zh columns.":"No valid rows found. The CSV must contain word and meaning_zh columns.",
    "Please enter a book title.":"Please enter a book title.","Every word needs a French word and Chinese meaning.":"Every word needs a French word and Chinese meaning.",
    "Your session has expired. Please log in again.":"Your session has expired. Please log in again.",
    "Unable to verify whether this book has learner progress. Complete the personal-book database migration before editing.":"Unable to verify whether this book has learner progress. Complete the personal-book database migration before editing.",
    "The database did not return the new version ID.":"The database did not return the new version ID.",
    "The database did not return the new collection ID.":"The database did not return the new collection ID.",
    "It is now visible to users.":"It is now visible to users.","It remains a private draft.":"It remains a private draft.",
    "Vocabulary book saved successfully.":"Vocabulary book saved successfully.","Example sentence (French)":"Example sentence (French)",
    "Example translation (Chinese)":"Example translation (Chinese)","Edit reading":"Edit reading"
  });
  Object.assign(dictionaries.zh, {
    "Switch account":"切换账户","This word was already in your Library. The selected categories have been added.":"该单词已在个人词库中，所选分类已添加。",
    "Supabase is unavailable.":"Supabase 暂不可用。","No valid rows found. The CSV must contain word and meaning_zh columns.":"未找到有效记录。CSV 文件必须包含 word 和 meaning_zh 两列。",
    "Please enter a book title.":"请输入词书标题。","Every word needs a French word and Chinese meaning.":"每个单词都必须填写法语单词和中文释义。",
    "Your session has expired. Please log in again.":"登录会话已过期，请重新登录。",
    "Unable to verify whether this book has learner progress. Complete the personal-book database migration before editing.":"无法确认这本词书是否已有学习者进度。请先完成个人词书数据库迁移，再进行编辑。",
    "The database did not return the new version ID.":"数据库未返回新版本 ID。","The database did not return the new collection ID.":"数据库未返回新词书 ID。",
    "It is now visible to users.":"现在所有用户均可查看。","It remains a private draft.":"该词书仍为私有草稿。",
    "Vocabulary book saved successfully.":"词书保存成功。","Example sentence (French)":"例句（法语）","Example translation (Chinese)":"例句翻译（中文）","Edit reading":"编辑阅读材料"
  });
  Object.assign(dictionaries.fr, {
    "切换账户":"Changer de compte","This word was already in your Library. The selected categories have been added.":"Ce mot figurait déjà dans votre bibliothèque ; les catégories choisies ont été ajoutées.",
    "Supabase is unavailable.":"Supabase n’est pas disponible.","No valid rows found. CSV needs word and meaning_zh columns.":"Aucune ligne valide. Le fichier CSV doit contenir les colonnes word et meaning_zh.",
    "Please enter a book title.":"Veuillez saisir le titre du recueil.","Every word needs a French word and Chinese meaning.":"Chaque mot doit comporter un mot français et son sens en chinois.",
    "Your session has expired. Please log in again.":"Votre session a expiré. Veuillez vous reconnecter.",
    "Unable to verify whether this book has learner progress. Complete the personal-book database migration before editing.":"Impossible de vérifier si des apprenants ont déjà progressé dans ce recueil. Terminez la migration de la bibliothèque personnelle avant de le modifier.",
    "The database did not return the new version ID.":"La base de données n’a pas renvoyé l’identifiant de la nouvelle version.",
    "The database did not return the new collection ID.":"La base de données n’a pas renvoyé l’identifiant du nouveau recueil.",
    "It is now visible to users.":"Le recueil est désormais visible par les utilisateurs.","It remains a private draft.":"Le recueil reste un brouillon privé.",
    "Vocabulary book saved successfully.":"Recueil de vocabulaire enregistré.","Example sentence (French)":"Exemple de phrase (français)",
    "Example translation (Chinese)":"Traduction de l’exemple (chinois)","Edit reading":"Modifier la lecture"
  });


  Object.assign(dictionaries.en, {"Une phrase qui contient ce mot…":"A sentence containing this word…"});
  Object.assign(dictionaries.zh, {"Une phrase qui contient ce mot…":"填写一个包含该单词的例句…"});
  const current = () => localStorage.getItem(storageKey) || "en";
  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const lastTranslatedAttributes = new WeakMap();

  function translateDynamicText(value, language) {
    let match;
    if (/^(新增 |已有单词 |添加分类关联 |重复单词 |新增分类关联 |无效记录 |未匹配到分类目录：|未匹配分类：)/.test(value)) {
      const segments = value.replace(/。$/, "").split("；");
      const translatedSegments = segments.map(segment => {
        let item;
        if ((item = segment.match(/^新增 (\d+) 个单词$/))) {
          return language === "zh" ? segment : language === "fr" ? `${item[1]} mots ajoutés` : `${item[1]} words added`;
        }
        if ((item = segment.match(/^已有单词 (\d+) 个$/))) {
          return language === "zh" ? segment : language === "fr" ? `${item[1]} mots déjà présents` : `${item[1]} existing words`;
        }
        if ((item = segment.match(/^添加分类关联 (\d+) 条$/))) {
          return language === "zh" ? segment : language === "fr" ? `${item[1]} associations de catégories ajoutées` : `${item[1]} category links added`;
        }
        if ((item = segment.match(/^重复单词 (\d+) 个$/))) {
          return language === "zh" ? segment : language === "fr" ? `${item[1]} doublons` : `${item[1]} duplicate words`;
        }
        if ((item = segment.match(/^新增分类关联 (\d+) 条$/))) {
          return language === "zh" ? segment : language === "fr" ? `${item[1]} associations de catégories ajoutées` : `${item[1]} new category links`;
        }
        if ((item = segment.match(/^无效记录 (\d+) 条$/))) {
          return language === "zh" ? segment : language === "fr" ? `${item[1]} lignes invalides` : `${item[1]} invalid records`;
        }
        if ((item = segment.match(/^未匹配到分类目录：(.+)$/)) || (item = segment.match(/^未匹配分类：(.+)$/))) {
          return language === "zh" ? segment : language === "fr" ? `Catégories introuvables : ${item[1]}` : `Unmatched categories: ${item[1]}`;
        }
        return segment;
      });
      if (translatedSegments.some((part, index) => part !== segments[index])) {
        const joined = translatedSegments.join(language === "zh" ? "；" : "; ");
        return joined + (value.endsWith("。") ? (language === "zh" ? "。" : ".") : "");
      }
    }
    if ((match = value.match(/^(\d+) (Words|words|Days|days)$/))) {
      const count = Number(match[1]);
      const isDays = match[2].toLowerCase().includes("day");
      if (language === "zh") return isDays ? `${count} 天` : `${count} 个单词`;
      if (language === "fr") return isDays ? `${count} ${count === 1 ? "jour" : "jours"}` : `${count} ${count === 1 ? "mot" : "mots"}`;
    }
    if ((match = value.match(/^(\d+) words available(?: · (\d+) due for review)?$/i))) {
      const words = Number(match[1]);
      const due = match[2] === undefined ? null : Number(match[2]);
      if (language === "zh") return due === null ? `${words} 个可用单词` : `${words} 个可用单词 · ${due} 个待复习`;
      if (language === "fr") return due === null ? `${words} mots disponibles` : `${words} mots disponibles · ${due} à réviser`;
    }
    if ((match = value.match(/^(\d+)% completed$/i))) {
      if (language === "zh") return `已完成 ${match[1]}%`;
      if (language === "fr") return `${match[1]} % terminé`;
    }
    if ((match = value.match(/^(\d+)m$/))) {
      if (language === "zh") return `${match[1]} 分钟`;
      if (language === "fr") return `${match[1]} min`;
    }
    if ((match = value.match(/^Today · (.+)$/))) {
      if (language === "zh") return `今天 · ${match[1]}`;
      if (language === "fr") return `Aujourd’hui · ${match[1]}`;
    }
    if ((match = value.match(/^Not quite\. Your answer: (.*)$/))) {
      if (language === "zh") return `不完全正确。你的答案：${match[1]}`;
      if (language === "fr") return `Pas tout à fait. Votre réponse : ${match[1]}`;
    }
    if ((match = value.match(/^Not quite\. Correct meaning: (.*)$/))) {
      if (language === "zh") return `不完全正确。正确释义：${match[1]}`;
      if (language === "fr") return `Pas tout à fait. Sens correct : ${match[1]}`;
    }
    if ((match = value.match(/^Not quite\. The word you heard was (.*)\.$/))) {
      if (language === "zh") return `不完全正确。你听到的单词是 ${match[1]}。`;
      if (language === "fr") return `Pas tout à fait. Le mot entendu était ${match[1]}.`;
    }
    if ((match = value.match(/^Correct spelling: (.*)$/))) {
      if (language === "zh") return `正确拼写：${match[1]}`;
      if (language === "fr") return `Orthographe correcte : ${match[1]}`;
    }
    if ((match = value.match(/^Ratings: (.*?)(\. Your next reviews have been scheduled\.|\. Run the database migration to save review schedules\.)$/))) {
      const ratings = match[1]
        .replace(/again/gi, language === "zh" ? "重学" : "À revoir")
        .replace(/hard/gi, language === "zh" ? "困难" : "Difficile")
        .replace(/good/gi, language === "zh" ? "良好" : "Bien")
        .replace(/easy/gi, language === "zh" ? "简单" : "Facile");
      const ending = match[2].includes("scheduled")
        ? (language === "zh" ? "。已安排后续复习。" : ". Vos prochaines révisions ont été planifiées.")
        : (language === "zh" ? "。请运行数据库迁移以保存复习计划。" : ". Exécutez la migration de la base de données pour enregistrer le calendrier des révisions.");
      if (language === "zh") return `评价统计：${ratings}${ending}`;
      if (language === "fr") return `Évaluations : ${ratings}${ending}`;
    }

    if ((match = value.match(/^Unable to load collections: (.+)$/))) {
      if (language === "zh") return `无法加载词书：${match[1]}`;
      if (language === "fr") return `Impossible de charger les recueils : ${match[1]}`;
    }
    if ((match = value.match(/^Update failed: (.+)$/))) {
      if (language === "zh") return `更新失败：${match[1]}`;
      if (language === "fr") return `Échec de la mise à jour : ${match[1]}`;
    }
    if ((match = value.match(/^Permanent deletion blocked or failed: (.+)$/))) {
      if (language === "zh") return `永久删除受阻或失败：${match[1]}`;
      if (language === "fr") return `Suppression définitive bloquée ou échouée : ${match[1]}`;
    }
    if ((match = value.match(/^Permanently deleted "(.+)"\.$/))) {
      if (language === "zh") return `已永久删除“${match[1]}”。`;
      if (language === "fr") return `« ${match[1]} » a été supprimé définitivement.`;
    }
    if ((match = value.match(/^Save failed: (.+)$/))) {
      if (language === "zh") return `保存失败：${match[1]}`;
      if (language === "fr") return `Échec de l’enregistrement : ${match[1]}`;
    }
    if ((match = value.match(/^Could not add this word: (.+)$/))) {
      if (language === "zh") return `无法添加此单词：${match[1]}`;
      if (language === "fr") return `Impossible d’ajouter ce mot : ${match[1]}`;
    }
    if ((match = value.match(/^Word (\d+)$/))) {
      if (language === "zh") return `单词 ${match[1]}`;
      if (language === "fr") return `Mot ${match[1]}`;
    }
    if ((match = value.match(/^Page (\d+) \/ (\d+) · Showing (\d+)–(\d+) of (\d+)$/))) {
      if (language === "zh") return `第 ${match[1]} / ${match[2]} 页 · 显示第 ${match[3]}–${match[4]} 项，共 ${match[5]} 项`;
      if (language === "fr") return `Page ${match[1]} / ${match[2]} · Affichage de ${match[3]} à ${match[4]} sur ${match[5]}`;
    }
    if ((match = value.match(/^(\d+) \/ (\d+) words$/))) {
      if (language === "zh") return `${match[1]} / ${match[2]} 个单词`;
      if (language === "fr") return `${match[1]} / ${match[2]} mots`;
    }
    if ((match = value.match(/^(\d+) words$/))) {
      if (language === "zh") return `${match[1]} 个单词`;
      if (language === "fr") return `${match[1]} mots`;
    }

    if ((match = value.match(/^Permanently delete "(.+)"\? This cannot be undone\. Books with learners, review history, or a newer version cannot be deleted\. You can still unpublish those books\.$/))) {
      if (language === "zh") return `确定永久删除“${match[1]}”吗？此操作无法撤销。已有学习者、复习记录或更新版本的词书不能永久删除，但仍可下架。`;
      if (language === "fr") return `Supprimer définitivement « ${match[1]} » ? Cette action est irréversible. Les recueils ayant des apprenants, un historique de révision ou une version plus récente ne peuvent pas être supprimés, mais peuvent être dépubliés.`;
    }
    if ((match = value.match(/^Create failed: (.+)$/))) {
      if (language === "zh") return `创建失败：${match[1]}`;
      if (language === "fr") return `Échec de la création : ${match[1]}`;
    }
    if ((match = value.match(/^Unable to verify administrator session: (.+)$/))) {
      if (language === "zh") return `无法验证管理员会话：${match[1]}`;
      if (language === "fr") return `Impossible de vérifier la session administrateur : ${match[1]}`;
    }
    if ((match = value.match(/^Could not create a new book version: (.+)$/))) {
      if (language === "zh") return `无法创建新版本：${match[1]}`;
      if (language === "fr") return `Impossible de créer une nouvelle version : ${match[1]}`;
    }
    if ((match = value.match(/^The new version was saved, but the previous version could not be unpublished: (.+)$/))) {
      if (language === "zh") return `新版本已保存，但旧版本无法下架：${match[1]}`;
      if (language === "fr") return `La nouvelle version est enregistrée, mais l’ancienne n’a pas pu être dépubliée : ${match[1]}`;
    }
    if ((match = value.match(/^Imported (\d+) vocabulary entries\. Review them before saving\.$/))) {
      if (language === "zh") return `已导入 ${match[1]} 条词汇，请检查后再保存。`;
      if (language === "fr") return `${match[1]} entrées de vocabulaire importées. Vérifiez-les avant l’enregistrement.`;
    }
    if ((match = value.match(/^Saving vocabulary… (\d+) \/ (\d+) entries$/))) {
      if (language === "zh") return `正在保存词汇… ${match[1]} / ${match[2]} 条`;
      if (language === "fr") return `Enregistrement du vocabulaire… ${match[1]} / ${match[2]} entrées`;
    }
    if ((match = value.match(/^Saving collection… Please wait\.$/))) {
      if (language === "zh") return "正在保存词书，请稍候…";
      if (language === "fr") return "Enregistrement du recueil… Veuillez patienter.";
    }
    if ((match = value.match(/^Vocabulary import stopped after (\d+) of (\d+) entries \(batch (\d+)\): (.+)\. You can retry safely; existing entries are matched by collection and word\.$/))) {
      if (language === "zh") return `词汇导入在第 ${match[3]} 批后中止：已处理 ${match[1]} / ${match[2]} 条。错误：${match[4]}。可以安全重试；已有条目会按词书和单词匹配。`;
      if (language === "fr") return `Importation interrompue après ${match[1]} entrées sur ${match[2]} (lot ${match[3]}). Erreur : ${match[4]}. Vous pouvez réessayer ; les entrées existantes sont rapprochées par recueil et mot.`;
    }
    if ((match = value.match(/^Vocabulary was submitted \((\d+) entries\), but final count verification failed: (.+)$/))) {
      if (language === "zh") return `已提交 ${match[1]} 条词汇，但最终数量核验失败：${match[2]}`;
      if (language === "fr") return `${match[1]} entrées ont été envoyées, mais la vérification finale du nombre a échoué : ${match[2]}`;
    }
    if ((match = value.match(/^Vocabulary import verification mismatch: expected (\d+) entries, found (\d+)\. Existing entries were not deleted; retry the save to reconcile\.$/))) {
      if (language === "zh") return `词汇导入核验不一致：预期 ${match[1]} 条，实际 ${match[2]} 条。现有条目未被删除；请重试保存以完成校准。`;
      if (language === "fr") return `Écart lors de la vérification : ${match[1]} entrées attendues, ${match[2]} trouvées. Les entrées existantes n’ont pas été supprimées ; relancez l’enregistrement pour réconcilier les données.`;
    }
    if ((match = value.match(/^Permanently deleted "(.+)"\.$/))) {
      if (language === "zh") return `已永久删除“${match[1]}”。`;
      if (language === "fr") return `« ${match[1]} » a été supprimé définitivement.`;
    }
    if ((match = value.match(/^Collection (unpublished|published)\.$/))) {
      if (language === "zh") return match[1] === "published" ? "词书已发布。" : "词书已下架。";
      if (language === "fr") return match[1] === "published" ? "Recueil publié." : "Recueil dépublié.";
    }

    if ((match = value.match(/^AI 专属口令已设置。最近更新：(.*)$/))) {
      if (language === "en") return `Dedicated AI password configured. Last updated: ${match[1]}`;
      if (language === "fr") return `Mot de passe dédié à l’IA configuré. Dernière mise à jour : ${match[1]}`;
    }
    if ((match = value.match(/^AI 专属口令已更新，旧 AI 会话已全部失效。更新时间：(.*)$/))) {
      if (language === "en") return `Dedicated AI password updated; all previous AI sessions have been invalidated. Updated: ${match[1]}`;
      if (language === "fr") return `Mot de passe dédié à l’IA mis à jour ; toutes les anciennes sessions ont été invalidées. Mise à jour : ${match[1]}`;
    }
    if ((match = value.match(/^请求失败：(.+)$/))) {
      if (language === "en") return `Request failed: ${match[1]}`;
      if (language === "fr") return `Échec de la requête : ${match[1]}`;
    }
    if ((match = value.match(/^版本号 (.+) 已被另一条记录使用，请检查版本号。$/))) {
      if (language === "en") return `Version ${match[1]} is already used by another entry. Check the version number.`;
      if (language === "fr") return `La version ${match[1]} est déjà utilisée par une autre entrée. Vérifiez le numéro de version.`;
    }
    if ((match = value.match(/^新版本必须高于当前最新已发布版本 (.+)。$/))) {
      if (language === "en") return `The new version must be higher than the latest published version ${match[1]}.`;
      if (language === "fr") return `La nouvelle version doit être supérieure à la dernière version publiée ${match[1]}.`;
    }
    if ((match = value.match(/^保存失败：(.+)$/))) {
      if (language === "en") return `Save failed: ${match[1]}`;
      if (language === "fr") return `Échec de l’enregistrement : ${match[1]}`;
    }
    if ((match = value.match(/^删除失败：(.+)$/))) {
      if (language === "en") return `Delete failed: ${match[1]}`;
      if (language === "fr") return `Échec de la suppression : ${match[1]}`;
    }
    if ((match = value.match(/^加载失败：(.+)$/))) {
      if (language === "en") return `Loading failed: ${match[1]}`;
      if (language === "fr") return `Échec du chargement : ${match[1]}`;
    }
    if ((match = value.match(/^确定永久删除「(.+)」吗？删除后无法恢复，也不会再出现在审核或公开更新日志中。$/))) {
      if (language === "en") return `Permanently delete “${match[1]}”? This cannot be undone, and the entry will no longer appear in review or public release notes.`;
      if (language === "fr") return `Supprimer définitivement « ${match[1]} » ? Cette action est irréversible et l’entrée n’apparaîtra plus dans les validations ni dans les notes publiques.`;
    }
    if ((match = value.match(/^确认发布 (.+)「(.+)」？发布后所有用户都能在设置页面查看。$/))) {
      if (language === "en") return `Confirm publication of version ${match[1]}, “${match[2]}”? All users will be able to view it in Settings after publication.`;
      if (language === "fr") return `Confirmer la publication de la version ${match[1]}, « ${match[2]} » ? Tous les utilisateurs pourront la consulter dans les paramètres.`;
    }

    if ((match = value.match(/^(\d+) 本$/))) {
      if (language === "en") return `${match[1]} books`;
      if (language === "fr") return `${match[1]} recueils`;
    }
    if ((match = value.match(/^当前 Group (\d+)$/))) {
      if (language === "zh") return `当前第 ${match[1]} 组`;
      if (language === "fr") return `Groupe actuel ${match[1]}`;
      if (language === "en") return `Current Group ${match[1]}`;
    }
    if ((match = value.match(/^每组 (\d+) 词$/))) {
      if (language === "zh") return `每组 ${match[1]} 个单词`;
      if (language === "fr") return `${match[1]} mots par groupe`;
      if (language === "en") return `${match[1]} words per group`;
    }
    if ((match = value.match(/^(\d+) 词$/))) {
      if (language === "zh") return `${match[1]} 个单词`;
      if (language === "fr") return `${match[1]} mots`;
      if (language === "en") return `${match[1]} words`;
    }
    if ((match = value.match(/^暂时无法完成请求：(.+)$/))) {
      if (language === "en") return `Unable to complete the request: ${match[1]}`;
      if (language === "fr") return `Impossible de terminer la demande : ${match[1]}`;
    }
    if ((match = value.match(/^请求失败（(\d+)）$/))) {
      if (language === "en") return `Request failed (${match[1]})`;
      if (language === "fr") return `Échec de la requête (${match[1]})`;
    }

    if ((match = value.match(/^(\d+) words in this book$/))) {
      if (language === "zh") return `本词书共 ${match[1]} 个单词`;
      if (language === "fr") return `${match[1]} mots dans ce recueil`;
    }
    if ((match = value.match(/^(\d+) due for review$/))) {
      if (language === "zh") return `${match[1]} 个待复习`;
      if (language === "fr") return `${match[1]} à réviser`;
    }
    if ((match = value.match(/^(\d+) new$/))) {
      if (language === "zh") return `${match[1]} 个新词`;
      if (language === "fr") return `${match[1]} nouveaux mots`;
    }
    if ((match = value.match(/^Group (\d+)$/))) {
      if (language === "zh") return `第 ${match[1]} 组`;
      if (language === "fr") return `Groupe ${match[1]}`;
    }

    if ((match = value.match(/^Removed (\d+) duplicate word entr(?:y|ies)\.$/))) {
      if (language === "zh") return `已移除 ${match[1]} 个重复单词。`;
      if (language === "fr") return `${match[1]} doublon(s) supprimé(s).`;
    }
    if ((match = value.match(/^Created a new version\. Existing learners remain on the previous version, which is now unpublished\.(.*)$/))) {
      if (language === "zh") return `已创建新版本。现有学习者仍使用旧版本，旧版本现已下架。${match[1]}`;
      if (language === "fr") return `Une nouvelle version a été créée. Les apprenants actuels restent sur l’ancienne version, désormais dépubliée.${match[1]}`;
    }
    return null;
  }

  function translateCompositeText(value, language) {
    if (!value.includes("·")) return null;
    const parts = value.split("·").map(part => part.trim());
    if (parts.length < 2) return null;
    let changed = false;
    const translated = parts.map(part => {
      const result = dictionaries[language]?.[part] || dictionaries[language]?.[part.toUpperCase()] || translateDynamicText(part, language);
      if (result && result !== part) changed = true;
      return result || part;
    });
    return changed ? translated.join(" · ").trimStart() : null;
  }

  function translateNode(node, language) {
    if (!node || node.nodeType !== Node.TEXT_NODE) return;
    const parent = node.parentElement;
    if (parent?.closest('[data-no-translate], .word-info, #study-word, #study-meaning')) return;

    const currentValue = node.nodeValue;
    if (!originalText.has(node)) originalText.set(node, currentValue);
    let original = originalText.get(node);
    const originalTrimmed = original.trim();
    const isExistingTranslation = Object.values(dictionaries).some(
      dict => dict && dict[originalTrimmed] === currentValue.trim()
    ) || ["en", "fr", "zh"].some(lang => {
      const translated = translateDynamicText(originalTrimmed, lang) || translateCompositeText(originalTrimmed, lang);
      return translated !== null && translated === currentValue.trim();
    });

    if (currentValue.trim() && currentValue.trim() !== originalTrimmed && !isExistingTranslation) {
      original = currentValue;
      originalText.set(node, original);
    }

    const trimmed = original.trim();
    if (!trimmed) return;
    let translated = translateDynamicText(trimmed, language) || dictionaries[language]?.[trimmed] || translateCompositeText(trimmed, language) || trimmed;
    const countMatch = trimmed.match(/^(\\d+) (Words|words|Days|days)$/);
    if (countMatch) {
      const count = Number(countMatch[1]);
      if (language === "zh") translated = `${count}${countMatch[2].toLowerCase().includes("day") ? " 天" : " 个单词"}`;
      if (language === "fr") translated = `${count} ${countMatch[2].toLowerCase().includes("day") ? (count === 1 ? "jour" : "jours") : (count === 1 ? "mot" : "mots")}`;
    }
    const nextValue = original.replace(trimmed, translated);
    if (node.nodeValue !== nextValue) node.nodeValue = nextValue;
  }

  function translateAttributes(element, language) {
    const attrs = ["placeholder", "aria-label", "title", "alt"];
    if (element.matches('input[type="button"], input[type="submit"], input[type="reset"]')) attrs.push("value");
    if (!originalAttributes.has(element)) originalAttributes.set(element, {});
    if (!lastTranslatedAttributes.has(element)) lastTranslatedAttributes.set(element, {});
    const saved = originalAttributes.get(element);
    const last = lastTranslatedAttributes.get(element);
    attrs.forEach(attr => {
      if (!element.hasAttribute(attr)) return;
      const currentValue = element.getAttribute(attr);
      if (saved[attr] === undefined || (last[attr] !== undefined && currentValue !== last[attr])) {
        saved[attr] = currentValue;
      }
      const translated = dictionaries[language]?.[saved[attr]] || saved[attr];
      last[attr] = translated;
      if (currentValue !== translated) element.setAttribute(attr, translated);
    });
  }

  function translateTree(root, language) {
    if (root.nodeType === Node.TEXT_NODE) { translateNode(root, language); return; }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document) return;
    root.childNodes.forEach(child => translateTree(child, language));
    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root, language);
  }
  function applyLanguage(language = current()) {
    const lang = ["en", "fr", "zh"].includes(language) ? language : "en";
    localStorage.setItem(storageKey, lang);
    document.documentElement.lang = lang === "zh" ? "zh-CN" : lang;
    translateTree(document.documentElement, lang);
    if (document.title) {
      const originalTitle = document.documentElement.dataset.lexiqueOriginalTitle || document.title;
      document.documentElement.dataset.lexiqueOriginalTitle = originalTitle;
      document.title = dictionaries[lang]?.[originalTitle] || originalTitle;
    }
    const selector = document.getElementById("language-select");
    if (selector) selector.value = lang;
  }
  window.lexiqueI18n = { applyLanguage, getLanguage: current };
  applyLanguage();
  document.addEventListener("change", event => {
    if (event.target && event.target.id === "language-select") applyLanguage(event.target.value);
  });
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "characterData") translateNode(record.target, current());
      record.addedNodes.forEach(node => translateTree(node, current()));
      if (record.type === "attributes") translateAttributes(record.target, current());
    }
  });
  observer.observe(document.documentElement, { childList: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title", "alt", "value"], subtree: true });
})();