// fake sign in, any @uea.ac.uk email works
function signInScreen() {
  return `<section class="page narrow centre">
    <div class="logo-big">${logo(52)}</div>
    <h1>StudySpace</h1>
    <p class="tagline">Find your perfect study space.</p>

    <form class="card form" onsubmit="signIn(event)">
      <label>UEA Email
        <input id="email" class="input" type="email" autocomplete="email" placeholder="abc12xyz@uea.ac.uk" required>
      </label>
      <div class="password-field">
        <label for="password">Password</label>
        <div class="password-control">
          <input id="password" class="input" type="password" autocomplete="current-password" placeholder="Study47!" required aria-describedby="password-rules">
          <button id="password-toggle" class="btn btn-ghost" type="button" aria-controls="password" aria-label="Show password" onclick="togglePasswordVisibility()">
            ${icon("eye", 16)}<span>Show</span>
          </button>
        </div>
      </div>
      <p id="password-rules" class="small muted">At least 8 characters, with an uppercase letter, a lowercase letter, a number and a symbol.</p>
      <p id="sign-in-error" class="error" role="alert" hidden></p>
      ${btn("Sign In", { kind: "primary", wide: true })}
      <p class="small muted legal-line">By signing in you agree to our <a class="text-link" href="#/terms">Terms and Conditions</a>
        and <a class="text-link" href="#/privacy">Privacy Policy</a>.</p>
    </form>
  </section>`;
}

// first time setup: needs and walking distance
function setupScreen() {
  const prefs = data.find;
  return `<section class="page setup centre">
    <p class="step">Step 3 of 3</p>
    <h1>What Do You Need From a Study Space?</h1>
    <p class="muted">Pick as many as you like. You can change these any time.</p>

    <div class="tile-grid left">${FILTERS.map(filter => {
      const on = prefs.filters.includes(filter.id);
      return `<button class="tile ${on ? "on" : ""}" aria-pressed="${on}" onclick="toggleFilter('find', '${filter.id}')">
        ${icon(filter.icon)}<span>${filter.label}</span>${on ? icon("check", 18) : ""}
      </button>`;
    }).join("")}</div>

    <h2 class="centre-h2">How Far Will You Walk?</h2>
    ${segmented(WALK_OPTIONS.map(o => ({ value: o.min, label: o.label })), prefs.maxWalk, v => `setWalk('find', ${v})`, "Walking distance")}

    ${btn("Show Me Spaces", { kind: "primary", wide: true, onclick: "finishSetup()" })}
  </section>`;
}

function TwoFAscreen() {
 return `<section class="page narrow centre">
    <div class="logo-big">${logo(52)}</div>
    <h1>Verify Your Sign-In</h1>
    <p class="muted">Code sent to <span id="verification-email"></span>.</p>
    <p class="muted">Simulation only. Use 123456 to continue.</p>

    <form class="card form" onsubmit="verify2FA(event)">
      <label for="verification-code">Verification code</label>
      <input id="verification-code" class="input" type="text"
        inputmode="numeric" autocomplete="one-time-code" maxlength="6" required>
      <p id="verification-error" class="error" role="alert" hidden></p>
      ${btn("Verify", { kind: "primary", wide: true })}
      <button type="button" class="btn btn-ghost"
        onclick="ui.pendingEmail = null; render()">Back to Sign In</button>
    </form>
  </section>`;
}