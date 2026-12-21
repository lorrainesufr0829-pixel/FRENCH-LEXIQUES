// =====================================
// Supabase Client
// =====================================

const SUPABASE_URL =
    "https://uccznppecrkdbgykrucx.supabase.co";

const SUPABASE_KEY =
    "sb_publishable_TWW6H1Xuq8gXp1xgDRKSbA_Gq2aNXwA";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: true,
            autoRefreshToken: true,
            detectSessionInUrl: true
        }
    }
);

window.supabaseClient = supabaseClient;
window.LEXIQUE_SUPABASE_URL = SUPABASE_URL;
window.LEXIQUE_SUPABASE_KEY = SUPABASE_KEY;

// =====================================
// Authentication Helpers
// =====================================

function getAuthCallbackUrl() {
    const callback = new URL("auth-callback.html", window.location.href);
    const redirect = new URLSearchParams(window.location.search).get("redirect");
    if (redirect) callback.searchParams.set("redirect", redirect);
    return callback.toString();
}

window.lexiqueAuth = {
    async getSession() {
        return await supabaseClient.auth.getSession();
    },

    async getUser() {
        return await supabaseClient.auth.getUser();
    },

    async signUp(email, password) {
        return await supabaseClient.auth.signUp({
            email: email.trim(),
            password,
            options: {
                emailRedirectTo: getAuthCallbackUrl()
            }
        });
    },

    async resendConfirmation(email) {
        return await supabaseClient.auth.resend({
            type: "signup",
            email: email.trim(),
            options: {
                emailRedirectTo: "https://lorrainesufr0829-pixel.github.io/FRENCH-LEXIQUES/auth-callback.html"
            }
        });
    },

    async signIn(email, password) {
        return await supabaseClient.auth.signInWithPassword({
            email: email.trim(),
            password
        });
    },

    async signOut() {
        return await supabaseClient.auth.signOut();
    },

    async resetPassword(email) {
        return await supabaseClient.auth.resetPasswordForEmail(
            email.trim(),
            {
                redirectTo: window.location.origin
            }
        );
    },

    onAuthStateChange(callback) {
        return supabaseClient.auth.onAuthStateChange(callback);
    }
};

console.log("Supabase client and authentication helpers initialized.");
