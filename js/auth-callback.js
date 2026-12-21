(async function () {
      const title = document.getElementById("callback-title");
      const message = document.getElementById("callback-message");
      const link = document.getElementById("callback-link");
      const recoveryForm = document.getElementById("recovery-form");
      const recoveryPassword = document.getElementById("recovery-password");
      const recoveryConfirm = document.getElementById("recovery-password-confirm");
      const recoverySubmit = document.getElementById("recovery-submit");
      const recoveryMessage = document.getElementById("recovery-message");
      const params = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));
      const authError = params.get("error_description") || hashParams.get("error_description") || params.get("error") || hashParams.get("error");
      let passwordRecoveryEvent = false;
      window.lexiqueAuth.onAuthStateChange(event => {
        if (event === "PASSWORD_RECOVERY") passwordRecoveryEvent = true;
      });

      function showError(detail) {
        title.textContent = "Email confirmation could not be completed";
        message.textContent = detail || "The confirmation link may have expired or already been used. Return to sign in and request a new confirmation email.";
        link.hidden = false;
      }

      recoveryForm.addEventListener("submit", async event => {
        event.preventDefault();
        const password = recoveryPassword.value;
        const confirmation = recoveryConfirm.value;
        if (password.length < 6) {
          recoveryMessage.textContent = "Password must contain at least 6 characters.";
          return;
        }
        if (password !== confirmation) {
          recoveryMessage.textContent = "The passwords do not match.";
          recoveryConfirm.focus();
          return;
        }
        recoverySubmit.disabled = true;
        recoveryMessage.textContent = "Updating your password…";
        try {
          const { error } = await window.supabaseClient.auth.updateUser({ password });
          if (error) {
            recoveryMessage.textContent = error.message || "Unable to update the password. Please try again.";
            return;
          }
          recoveryForm.hidden = true;
          title.textContent = "Password updated";
          message.textContent = "Your password has been updated successfully. You can now continue to LEXIQUE.";
          link.href = "index.html";
          link.textContent = "Continue to LEXIQUE";
          link.hidden = false;
        } catch (error) {
          recoveryMessage.textContent = error?.message || "Unable to update the password. Please try again.";
        } finally {
          recoverySubmit.disabled = false;
        }
      });

      if (authError) {
        history.replaceState({}, document.title, window.location.pathname);
        showError(authError.replace(/\+/g, " "));
        return;
      }

      try {
        let result;
        const tokenHash = params.get("token_hash") || hashParams.get("token_hash");
        const type = params.get("type") || hashParams.get("type") || "signup";

        if (tokenHash) {
          result = await window.supabaseClient.auth.verifyOtp({ token_hash: tokenHash, type });
        } else {
          // Supabase JS v2 automatically exchanges PKCE callback codes during client initialization.
          // getSession waits for that initialization to finish.
          result = await window.lexiqueAuth.getSession();
          if (!result.error && !result.data?.session && params.get("code")) {
            result = await window.supabaseClient.auth.exchangeCodeForSession(params.get("code"));
          }
        }

        history.replaceState({}, document.title, window.location.pathname);
        if (result.error) {
          showError(result.error.message);
          return;
        }

        const session = result.data?.session;
        if (session?.user) {
          if (type === "recovery" || passwordRecoveryEvent) {
            title.textContent = "Reset your password";
            message.textContent = "Choose a new password for your LEXIQUE account.";
            recoveryForm.hidden = false;
            link.hidden = true;
            return;
          }
          title.textContent = "Email confirmed successfully";
          message.textContent = "Your email address is verified. You are now signed in and will be redirected to LEXIQUE.";
          const postAuthDestination = window.lexiqueAuthRedirect.consume(params.get("redirect"));
          window.location.replace(postAuthDestination);
          return;
        }

        title.textContent = "Email confirmed";
        message.textContent = "Your email address has been verified. You can now sign in to LEXIQUE.";
        link.hidden = false;
      } catch (error) {
        console.error("LEXIQUE email confirmation callback failed:", error);
        history.replaceState({}, document.title, window.location.pathname);
        showError(error?.message || "An unexpected error occurred while confirming your email.");
      }

    })();
