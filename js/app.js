// =====================================
// LEXIQUE
// Global Progress Controller
// =====================================

// Only initialize progress widgets that are actually present on this page.
// The immersive study session has no global progress widgets, so it should
// not issue progress or learning-goal requests.
function hasProgressWidgets() {
    return Boolean(document.querySelector(
        "#words-learned, #today-review, #memory-streak, #current-level"
    ));
}

function hasLearningGoalWidgets() {
    return Boolean(document.querySelector(
        "#daily-goal-fill, #daily-goal-track, #daily-goal-completed, #daily-goal-target, #daily-goal-caption, " +
        "#weekly-goal-fill, #weekly-goal-track, #weekly-goal-completed, #weekly-goal-target, #weekly-goal-caption, " +
        "#monthly-goal-fill, #monthly-goal-track, #monthly-goal-completed, #monthly-goal-target, #monthly-goal-caption"
    ));
}

// Accept an optional shared snapshot so header progress and goal widgets can
// render from the same user_progress response during a single page refresh.
async function updateProgress(progressSnapshot) {
    if (!hasProgressWidgets()) return;

    try {
        const progress = arguments.length ? progressSnapshot : await getUserProgress();

        if (!progress) {
            document.querySelectorAll("#memory-streak").forEach(el => {
                el.textContent = "0 Days";
            });
            return;
        }

        document.querySelectorAll("#words-learned").forEach(el => {
            el.textContent = progress.mastered_words ?? 0;
        });

        document.querySelectorAll("#today-review").forEach(el => {
            el.textContent = (progress.reviewed_today ?? 0) + " Words";
        });

        document.querySelectorAll("#memory-streak").forEach(el => {
            el.textContent = (progress.streak ?? 0) + " Days";
        });

        // This is the learner's personal target, not an inferred CEFR level.
        document.querySelectorAll("#current-level").forEach(el => {
            el.textContent = "B2 → C1";
        });
    } catch (error) {
        console.error("Progress update failed:", error);
    }
}

window.updateProgress = updateProgress;

// =====================================
// Daily / weekly / monthly goal progress
// Counts distinct vocabulary items reviewed in each period.
// =====================================

async function updateLearningGoals(progressSnapshot) {
    if (!hasLearningGoalWidgets()) return;

    const targets = { daily: 20, weekly: 140, monthly: 600 };
    const today = new Date();
    const dateKey = date => [
        date.getFullYear(),
        String(date.getMonth() + 1).padStart(2, "0"),
        String(date.getDate()).padStart(2, "0")
    ].join("-");

    const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
    const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
    const todayKey = dateKey(today);
    const weekStartKey = dateKey(monday);
    const monthStartKey = dateKey(monthStart);

    let dailyCount = 0;
    let weeklyCount = 0;
    let monthlyCount = 0;

    try {
        const progress = arguments.length ? progressSnapshot : await getUserProgress();
        dailyCount = Number(progress?.reviewed_today || 0);

        const userId = typeof getCurrentUserId === "function" ? await getCurrentUserId() : null;
        if (userId && window.supabaseClient) {
            const { data, error } = await window.supabaseClient
                .from("vocabulary")
                .select("id,last_reviewed_date")
                .eq("user_id", userId)
                .gte("last_reviewed_date", monthStartKey)
                .lte("last_reviewed_date", todayKey);

            if (error) throw error;
            const reviewedDates = (data || []).filter(row => row.last_reviewed_date);
            weeklyCount = reviewedDates.filter(row => row.last_reviewed_date >= weekStartKey).length;
            monthlyCount = reviewedDates.length;
        }
    } catch (error) {
        console.error("Learning goal progress failed:", error);
    }

    const values = { daily: dailyCount, weekly: weeklyCount, monthly: monthlyCount };
    Object.entries(targets).forEach(([period, target]) => {
        const count = Math.min(values[period], target);
        const percent = Math.min(100, Math.round((values[period] / target) * 100));
        const fill = document.getElementById(period + "-goal-fill");
        const track = document.getElementById(period + "-goal-track");
        const completed = document.getElementById(period + "-goal-completed");
        const targetEl = document.getElementById(period + "-goal-target");
        const caption = document.getElementById(period + "-goal-caption");
        if (fill) fill.style.width = percent + "%";
        if (track) track.setAttribute("aria-valuenow", String(count));
        if (completed) completed.textContent = String(values[period]);
        if (targetEl) targetEl.textContent = String(target);
        if (caption) caption.textContent = percent + "% completed";
    });
}

window.updateLearningGoals = updateLearningGoals;

// =====================================
// Cross-page progress synchronization
// =====================================

document.addEventListener("DOMContentLoaded", function () {
    const needsProgress = hasProgressWidgets();
    const needsGoals = hasLearningGoalWidgets();
    if (!needsProgress && !needsGoals) return;

    // A single refresh reads user_progress once and shares that snapshot with
    // both renderers. The lock also prevents overlapping realtime/visibility/
    // interval refreshes from issuing duplicate requests.
    let refreshInProgress = false;
    const refreshVisibleProgress = async function () {
        if (refreshInProgress || document.visibilityState !== "visible") return;
        refreshInProgress = true;

        try {
            const progress = await getUserProgress();
            await Promise.all([
                needsProgress ? updateProgress(progress) : Promise.resolve(),
                needsGoals ? updateLearningGoals(progress) : Promise.resolve()
            ]);
        } catch (error) {
            console.error("Visible progress refresh failed:", error);
        } finally {
            refreshInProgress = false;
        }
    };

    if (window.supabaseClient) {
        window.supabaseClient
            .channel("lexique-user-progress")
            .on(
                "postgres_changes",
                { event: "*", schema: "public", table: "user_progress" },
                refreshVisibleProgress
            )
            .subscribe();
    }

    // Retain the fallback refresh for clients where realtime delivery is missed.
    window.setInterval(refreshVisibleProgress, 30000);
    document.addEventListener("visibilitychange", refreshVisibleProgress);

    refreshVisibleProgress();
});
