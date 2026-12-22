(() => {
    "use strict";

    const tabButtons = document.querySelectorAll("[data-auth-tab]");
    const loginForm = document.getElementById("login-form");
    const signupForm = document.getElementById("signup-form");
    const message = document.getElementById("auth-message");
    const resendButton = document.getElementById("resend-confirmation");
    const AUTH_REQUEST_TIMEOUT_MS = 20000;

    const requestedRedirect = new URLSearchParams(window.location.search).get("redirect");
    const postAuthDestination = window.lexiqueAuthRedirect.resolve(requestedRedirect);
    if (requestedRedirect) window.lexiqueAuthRedirect.remember(postAuthDestination);
    else window.lexiqueAuthRedirect.clearRemembered();

    function redirectAfterAuth() {
        window.lexiqueAuthRedirect.clearRemembered();
        window.location.href = postAuthDestination;
    }

    function translateAuthError(errorMessage) {
        const text = String(errorMessage || "");
        const rules = [
            [/Invalid login credentials/i, "邮箱或密码错误，请检查后重试。"],
            [/Email not confirmed/i, "邮箱尚未验证，请先完成邮箱验证。"],
            [/User already registered/i, "该邮箱已注册，请直接登录。"],
            [/Password should be at least 6 characters/i, "密码至少需要 6 个字符。"],
            [/Unable to validate email address/i, "邮箱地址格式无效，请检查后重试。"],
            [/Email rate limit exceeded/i, "邮件发送过于频繁，请稍后再试。"],
            [/Signup is disabled/i, "当前暂不开放注册，请联系管理员。"],
            [/Network request failed|Failed to fetch|Load failed/i, "网络连接失败，请检查网络后重试。"],
            [/timed out|timeout/i, "请求超时，暂时未收到认证服务器响应。请检查网络后重试；如果已经登录成功，请先刷新页面确认状态。"]
        ];
        const match = rules.find(([pattern]) => pattern.test(text));
        return match ? match[1] : (text || "操作失败，请稍后重试。");
    }

    // Prevent the UI from remaining in a pending state when a browser/network
    // request never settles. This does not cancel the underlying Supabase request.
    async function withAuthTimeout(request) {
        let timeoutId;
        try {
            return await Promise.race([
                request,
                new Promise((_, reject) => {
                    timeoutId = window.setTimeout(
                        () => reject(new Error("Authentication request timed out")),
                        AUTH_REQUEST_TIMEOUT_MS
                    );
                })
            ]);
        } finally {
            if (timeoutId) window.clearTimeout(timeoutId);
        }
    }

    function showMessage(text, isError = false) {
        message.textContent = text;
        message.style.color = isError ? "#c0392b" : "var(--lexique-accent, #1d8f5a)";
    }

    function setButtonPending(button, pending, pendingText, idleText) {
        if (!button) return;
        button.disabled = pending;
        button.textContent = pending ? pendingText : idleText;
    }

    function offerResend() { resendButton.classList.add("visible"); }
    function hideResend() { resendButton.classList.remove("visible"); }

    if (new URLSearchParams(window.location.search).get("confirmed") === "1") {
        showMessage("邮箱已验证成功，现在可以登录。");
    }

    tabButtons.forEach(button => {
        button.addEventListener("click", () => {
            tabButtons.forEach(item => item.classList.toggle("active", item === button));
            loginForm.classList.toggle("active", button.dataset.authTab === "login");
            signupForm.classList.toggle("active", button.dataset.authTab === "signup");
            showMessage("");
        });
    });

    loginForm.addEventListener("submit", async event => {
        event.preventDefault();
        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;
        const submitButton = loginForm.querySelector('button[type="submit"]');

        setButtonPending(submitButton, true, "正在登录…", "登录");
        showMessage("正在登录…");
        try {
            const { error } = await withAuthTimeout(window.lexiqueAuth.signIn(email, password));
            if (error) {
                showMessage(translateAuthError(error.message), true);
                if (/email not confirmed/i.test(error.message || "")) offerResend();
                return;
            }
            hideResend();
            showMessage("登录成功，正在跳转…");
            redirectAfterAuth();
        } catch (error) {
            console.error("LEXIQUE sign-in failed:", error);
            showMessage(translateAuthError(error?.message || error), true);
        } finally {
            setButtonPending(submitButton, false, "正在登录…", "登录");
        }
    });

    signupForm.addEventListener("submit", async event => {
        event.preventDefault();
        const email = document.getElementById("signup-email").value;
        const password = document.getElementById("signup-password").value;
        const submitButton = signupForm.querySelector('button[type="submit"]');

        setButtonPending(submitButton, true, "正在创建账户…", "创建账户");
        showMessage("正在创建账户…");
        try {
            const { data, error } = await withAuthTimeout(window.lexiqueAuth.signUp(email, password));
            if (error) {
                showMessage(translateAuthError(error.message), true);
                return;
            }
            if (data.session) {
                showMessage("账户创建成功，正在跳转…");
                redirectAfterAuth();
            } else {
                document.getElementById("login-email").value = email;
                showMessage("账户创建成功。请检查收件箱及垃圾邮件文件夹，并点击验证邮件中的链接完成验证。如果链接已过期，可点击下方按钮重新发送。");
                offerResend();
            }
        } catch (error) {
            console.error("LEXIQUE sign-up failed:", error);
            showMessage(translateAuthError(error?.message || error), true);
        } finally {
            setButtonPending(submitButton, false, "正在创建账户…", "创建账户");
        }
    });

    resendButton.addEventListener("click", async () => {
        const email = (document.getElementById("login-email").value || document.getElementById("signup-email").value).trim();
        if (!email) {
            showMessage("请先输入邮箱地址。", true);
            return;
        }
        setButtonPending(resendButton, true, "正在发送…", "重新发送验证邮件");
        showMessage("正在重新发送验证邮件…");
        try {
            const { error } = await withAuthTimeout(window.lexiqueAuth.resendConfirmation(email));
            if (error) {
                showMessage(translateAuthError(error.message), true);
                return;
            }
            showMessage("验证邮件已重新发送，请检查收件箱及垃圾邮件文件夹。");
        } catch (error) {
            console.error("LEXIQUE confirmation resend failed:", error);
            showMessage(translateAuthError(error?.message || error), true);
        } finally {
            setButtonPending(resendButton, false, "正在发送…", "重新发送验证邮件");
        }
    });

    document.getElementById("forgot-password").addEventListener("click", async event => {
        event.preventDefault();
        const email = document.getElementById("login-email").value.trim();
        if (!email) {
            showMessage("请先输入邮箱地址，再点击“忘记密码”。", true);
            return;
        }
        showMessage("正在发送密码重置邮件…");
        try {
            const { error } = await withAuthTimeout(window.lexiqueAuth.resetPassword(email));
            if (error) {
                showMessage(translateAuthError(error.message), true);
                return;
            }
            showMessage("如果该邮箱对应的账户存在，密码重置邮件将发送至该邮箱。");
        } catch (error) {
            console.error("LEXIQUE password reset failed:", error);
            showMessage(translateAuthError(error?.message || error), true);
        }
    });
})();
