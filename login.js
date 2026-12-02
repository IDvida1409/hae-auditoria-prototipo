(function () {
  const nativeApiOrigin = window.Capacitor?.isNativePlatform?.() ? "https://hae-auditoria-prototipo.onrender.com" : "";
  const modal = document.querySelector(".access-modal");
  const title = document.getElementById("access-title");
  const status = document.getElementById("access-status");
  const logo = document.querySelector(".product-logo");
  const defaultLogo = "assets/idvida-boneco.png";
  const masterUsername = "david.souza";
  const isMasterLogin = () => String(forms.login?.elements.username?.value || "").trim().toLowerCase() === masterUsername;
  function applyBranding(branding) {
    logo.classList.remove("is-loading-brand");
    if (isMasterLogin() || !branding?.logoPath) {
      logo.src = defaultLogo;
      logo.alt = "IDvida";
      logo.classList.remove("is-unit-logo");
      return;
    }
    const url = new URL(branding.logoPath, nativeApiOrigin || location.href);
    if (!url.pathname.startsWith("/assets/")) return;
    logo.onerror = () => { logo.onerror = null; logo.src = defaultLogo; logo.alt = "IDvida"; logo.classList.remove("is-loading-brand", "is-unit-logo"); };
    logo.src = url.href;
    logo.alt = branding.name || "Hospital";
    logo.classList.add("is-unit-logo");
  }
  const forms = { login: document.getElementById("login-form"), change: document.getElementById("change-form"), firstAccess: document.getElementById("first-access-form"), passwordReset: document.getElementById("password-reset-form") };
  const firstAccessButton = document.getElementById("first-access-button");
  const firstAccessBack = document.getElementById("first-access-back");
  const firstAccessUser = document.getElementById("first-access-user");
  const passwordResetBack = document.getElementById("password-reset-back");
  const passwordResetUser = document.getElementById("password-reset-user");
  let firstAccessCode = "";
  let firstAccessVerified = false;
  let passwordResetCode = "";
  let passwordResetVerified = false;
  window.addEventListener("pageshow", () => {
    if (!forms.login.hidden) forms.login.reset();
  });
  const icons = () => window.lucide?.createIcons();
  function message(text, success = false) { status.textContent = text; status.classList.toggle("success", success); }
  function setMode(next) {
    Object.entries(forms).forEach(([key, form]) => { form.hidden = key !== next; });
    modal.classList.toggle("changing", next === "change" || next === "passwordReset");
    title.textContent = next === "change" ? "Defina sua nova senha" : next === "firstAccess" ? "Primeiro acesso" : next === "passwordReset" ? "Redefinir senha" : "LOGIN";
    message("");
    forms[next].querySelector("input")?.focus();
  }
  async function api(path, options = {}) {
    const response = await fetch(nativeApiOrigin + "/api/access/" + path, { credentials: nativeApiOrigin ? "include" : "same-origin", ...options,
      headers: { "content-type": "application/json", ...options.headers } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 503) throw new Error("O acesso ainda não foi ativado neste ambiente.");
      throw new Error(data.error || "Não foi possível concluir. Tente novamente.");
    }
    return data;
  }
  function busy(form, value) { form.querySelectorAll("button,input,select").forEach((element) => { element.disabled = value; }); }
  async function submit(form, callback) {
    const values = Object.fromEntries(new FormData(form));
    message(""); busy(form, true);
    let keepBusy = false;
    try { keepBusy = await callback(values) === "navigating"; }
    catch (error) { message(error.message); }
    finally { if (!keepBusy) busy(form, false); }
  }
  forms.login.addEventListener("submit", (event) => {
    event.preventDefault();
    submit(forms.login, async (values) => {
      const data = await api("login", { method: "POST", body: JSON.stringify({ ...values, remember: values.remember === "on" }) });
      applyBranding(data.branding);
      if (data.user.password_reset_pending || data.passwordResetRequired) {
        const username = String(values.username || "").trim().toLowerCase();
        forms.passwordReset.reset();
        forms.passwordReset.elements.username.value = username;
        passwordResetCode = String(values.password || "").trim().toUpperCase();
        passwordResetVerified = false;
        passwordResetUser.hidden = true;
        forms.passwordReset.querySelectorAll(".password-reset-password").forEach((field) => { field.hidden = true; field.querySelector("input").required = false; });
        forms.passwordReset.querySelector(".primary-button span").textContent = "Validar código";
        setMode("passwordReset");
        if (passwordResetCode) forms.passwordReset.elements.code.value = passwordResetCode;
        message("Use seu usuário e o código temporário para criar uma nova senha.");
        return;
      }
      if (data.user.must_change_password) { forms.login.reset(); setMode("change"); return; }
      sessionStorage.setItem("idauditor-user", JSON.stringify(data.user));
      sessionStorage.setItem("idauditor-fresh-login", String(data.user.id || data.user.username || values.username));
      forms.login.querySelector('.primary-button span').textContent = "Entrando...";
      location.replace("/");
      return "navigating";
    });
  });
  forms.change.addEventListener("submit", (event) => {
    event.preventDefault();
    submit(forms.change, async (values) => {
      if (values.password !== values.confirmation) throw new Error("As senhas não coincidem.");
      await api("password", { method: "POST", body: JSON.stringify(values) });
      forms.change.reset(); setMode("login"); message("Senha alterada. Entre novamente.", true);
    });
  });
  firstAccessButton.addEventListener("click", () => {
    firstAccessCode = "";
    firstAccessVerified = false;
    forms.firstAccess.reset();
    firstAccessUser.hidden = true;
    firstAccessUser.textContent = "";
    forms.firstAccess.querySelectorAll(".first-access-password").forEach((field) => { field.hidden = true; field.querySelector("input").required = false; });
    forms.firstAccess.querySelector(".primary-button span").textContent = "Validar código";
    setMode("firstAccess");
  });
  firstAccessBack.addEventListener("click", () => setMode("login"));
  passwordResetBack.addEventListener("click", () => setMode("login"));
  forms.firstAccess.addEventListener("submit", (event) => {
    event.preventDefault();
    submit(forms.firstAccess, async (values) => {
      const code = String(values.code || "").trim().toUpperCase();
      if (!firstAccessVerified) {
        const data = await api("first-access/lookup", { method: "POST", body: JSON.stringify({ code }) });
        firstAccessCode = code;
        firstAccessVerified = true;
        firstAccessUser.hidden = false;
        firstAccessUser.textContent = `Usuário encontrado: ${data.user.username}`;
        forms.firstAccess.querySelectorAll(".first-access-password").forEach((field) => { field.hidden = false; field.querySelector("input").required = true; });
        forms.firstAccess.querySelector(".primary-button span").textContent = "Criar senha e entrar";
        forms.firstAccess.elements.password.focus();
        return;
      }
      if (values.password !== values.confirmation) throw new Error("As senhas não coincidem.");
      const data = await api("first-access/complete", { method: "POST", body: JSON.stringify({ code: firstAccessCode, password: values.password }) });
      applyBranding(data.branding);
      sessionStorage.setItem("idauditor-user", JSON.stringify(data.user));
      sessionStorage.setItem("idauditor-fresh-login", String(data.user.id || data.user.username));
      location.replace("/");
      return "navigating";
    });
  });
  forms.passwordReset.addEventListener("submit", (event) => {
    event.preventDefault();
    submit(forms.passwordReset, async (values) => {
      const username = String(values.username || "").trim().toLowerCase();
      const code = String(values.code || passwordResetCode || "").trim().toUpperCase();
      if (!passwordResetVerified) {
        const data = await api("password-reset/lookup", { method: "POST", body: JSON.stringify({ username, code }) });
        passwordResetCode = code;
        passwordResetVerified = true;
        passwordResetUser.hidden = false;
        passwordResetUser.textContent = `Usuário encontrado: ${data.user.username}`;
        forms.passwordReset.elements.username.readOnly = true;
        forms.passwordReset.elements.code.closest(".field").hidden = true;
        passwordResetUser.hidden = true;
        forms.passwordReset.querySelectorAll(".password-reset-password").forEach((field) => { field.hidden = false; field.querySelector("input").required = true; });
        forms.passwordReset.querySelector(".primary-button span").textContent = "Criar senha e entrar";
        forms.passwordReset.elements.password.focus();
        return;
      }
      if (values.password !== values.confirmation) throw new Error("As senhas não coincidem.");
      const data = await api("password-reset/complete", { method: "POST", body: JSON.stringify({ username, code: passwordResetCode, password: values.password }) });
      applyBranding(data.branding);
      sessionStorage.setItem("idauditor-user", JSON.stringify(data.user));
      sessionStorage.setItem("idauditor-fresh-login", String(data.user.id || data.user.username));
      location.replace("/");
      return "navigating";
    });
  });
  document.getElementById("help-button").addEventListener("click", () => {
    const username = forms.login.elements.username.value.trim();
    if (!username) { message("Informe seu usuário antes de solicitar a redefinição."); forms.login.elements.username.focus(); return; }
    submit(forms.login, async () => {
      const data = await api("forgot-password", { method: "POST", body: JSON.stringify({ username }) });
      message(data.message, true);
    });
  });
  let brandingTimer;
  forms.login.elements.username.addEventListener("input", () => {
    clearTimeout(brandingTimer);
    const username = forms.login.elements.username.value.trim();
    if (username.length < 3 || username.toLowerCase() === masterUsername) {
      logo.src = defaultLogo;
      logo.alt = "IDvida";
      logo.classList.remove("is-loading-brand", "is-unit-logo");
      return;
    }
    logo.classList.add("is-loading-brand");
    brandingTimer = setTimeout(async () => {
      try {
        const data = await api("branding", { method: "POST", body: JSON.stringify({ username }) });
        if (forms.login.elements.username.value.trim() !== username) return;
        if (data.branding) applyBranding(data.branding);
        else { logo.src = defaultLogo; logo.alt = "IDvida"; logo.classList.remove("is-unit-logo"); }
      } catch { /* A marca padrão permanece quando não houver conexão. */ }
      finally { logo.classList.remove("is-loading-brand"); }
    }, 300);
  });
  document.addEventListener("click", (event) => {
    const button = event.target.closest("[data-password-toggle]");
    if (!button) return;
    const input = button.parentElement.querySelector("input");
    const showing = input.type === "password";
    input.type = showing ? "text" : "password";
    button.setAttribute("aria-label", showing ? "Ocultar senha" : "Mostrar senha");
    button.title = button.getAttribute("aria-label");
    button.innerHTML = showing ? '<i data-lucide="eye-off" aria-hidden="true"></i>' : '<i data-lucide="eye" aria-hidden="true"></i>';
    icons();
  });
  api("me").then((data) => {
    if (!data.user.must_change_password && !data.user.password_reset_pending) location.replace("/");
  }).catch(() => {});
  icons();
})();
