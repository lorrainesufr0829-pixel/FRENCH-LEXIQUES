// =====================================
// LEXIQUE
// Global Progress Controller
// =====================================


// Only initialize progress widgets that are actually present on this page.
// The immersive study session has no header/goal widgets, so querying progress
// there would add database work without updating any visible UI.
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

document.addEventListener("DOMContentLoaded", async function () {
    if (hasProgressWidgets()) await updateProgress();
    if (hasLearningGoalWidgets()) await updateLearningGoals();
});




// =====================================
// Update Header Progress
// =====================================


async function updateProgress(){

    // Some focused pages (notably study-session.html) do not render the
    // global progress header. Avoid a database read when there is no UI to update.
    if (typeof hasProgressWidgets === "function" && !hasProgressWidgets()) return;

    try{


        const progress = await getUserProgress();



        if(!progress){

            // Logged-out visitors have no personal learning streak.
            document
            .querySelectorAll("#memory-streak")
            .forEach(function(el){
                el.textContent = "0 Days";
            });

            console.warn(
                "No user progress found; memory streak reset to zero"
            );

            return;

        }




        // -------------------------------
        // Words Learned
        // -------------------------------

        document
        .querySelectorAll("#words-learned")
        .forEach(function(el){

            el.textContent =
            progress.mastered_words ?? 0;

        });





        // -------------------------------
        // Today's Review
        // -------------------------------

        document
        .querySelectorAll("#today-review")
        .forEach(function(el){

            el.textContent =
            progress.reviewed_today
            + " Words";

        });






        // -------------------------------
        // Memory Streak
        // -------------------------------

        document
        .querySelectorAll("#memory-streak")
        .forEach(function(el){

            el.textContent =
            progress.streak
            + " Days";

        });






        // Current learning path is a personal study target, not an
        // automatically inferred CEFR level from the number of mastered words.
        document
        .querySelectorAll("#current-level")
        .forEach(function(el){
            el.textContent = "B2 → C1";
        });


        console.log(
            "Progress Loaded:",
            progress
        );



    }


    catch(error){


        console.error(
            "Progress update failed:",
            error
        );


    }



}


// =====================================
// Cross-page progress synchronization
// =====================================

window.updateProgress = updateProgress;

document.addEventListener("DOMContentLoaded", function () {
    const needsProgress = hasProgressWidgets();
    const needsGoals = hasLearningGoalWidgets();
    if (!needsProgress && !needsGoals) return;

    const refreshVisibleProgress = function () {
        if (needsProgress) updateProgress();
        if (needsGoals) updateLearningGoals();
    };

    // Realtime updates are useful only on pages that display progress widgets.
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

    // Keep the existing fallback refresh, but never query widgets absent from this page.
    window.setInterval(function () {
        if (document.visibilityState === "visible") refreshVisibleProgress();
    }, 30000);

    document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") refreshVisibleProgress();
    });
});


// =====================================
// Daily / weekly / monthly goal progress
// Counts distinct vocabulary items reviewed in each period.
// =====================================

async function updateLearningGoals() {
    // Goal statistics are only needed on pages that display goal widgets.
    if (typeof hasLearningGoalWidgets === "function" && !hasLearningGoalWidgets()) return;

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
        const progress = await getUserProgress();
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
