function findScreen(id, mode) {
  const prefs = data.find;
  const open = SPACES.filter(space => space.kind === "open");

  // best matches first, then the rest by how much they're missing
  const best = sortSpaces(open.filter(space => isBestMatch(space, prefs)), prefs);
  const others = sortSpaces(open.filter(space => !isBestMatch(space, prefs)), prefs)
    .sort((a, b) => reasonsNotMatched(a, prefs).length - reasonsNotMatched(b, prefs).length);

  const selected = id ? findSpace(id) : null;
  const going = selected && mode === "go";

  // plus a room if one was opened from my bookings
  const onMap = selected && selected.kind === "room" ? [...open, selected] : open;

  return `
  <div class="find show-${ui.findView}">
    <h1 class="sr-only">Find a Study Space</h1>
    <div class="view-switch">
      ${segmented([{ value: "list", label: `${icon("list", 18)} List` }, { value: "map", label: `${icon("map", 18)} Map` }],
        ui.findView, v => `setFindView('${v}')`, "Show list or map")}
    </div>

    <aside class="find-panel" id="find-panel">
      <div class="panel-top">${toolbar("find")}</div>

      <section aria-label="Results">
        <h2>Best Matches ${badge(best.length)}</h2>
        ${best.length ? best.map(space => resultCard(space, false, id)).join("") : noMatches(open)}

        <h2>Other Spaces ${badge(others.length)}</h2>
        ${others.map(space => resultCard(space, true, id)).join("")}

        <div class="panel-foot">${btn("Need a Room for a Group? Book a Room", { kind: "ghost", icon: "calendarPlus", href: "#/book" })}</div>
      </section>
    </aside>

    <section class="find-map" aria-label="Map">
      ${drawMap({ spaces: onMap, selected: id, route: going ? selected : null })}
      <div class="map-controls">
        ${btn("", { icon: "plus", onclick: "zoomButton(0.7)", ariaLabel: "Zoom in" })}
        ${btn("", { icon: "minus", onclick: "zoomButton(1.4)", ariaLabel: "Zoom out" })}
        ${btn("", { icon: "target", onclick: "resetMapView()", ariaLabel: "Show the whole campus" })}
      </div>
      ${mapKey()}
      <p class="map-credit">© OpenStreetMap contributors</p>
      ${selected ? `<div class="sheet ${ui.entering ? "enter" : ""}" role="region" aria-label="${safe(selected.name)}">${going ? directionsCard(selected) : spaceCard(selected)}</div>` : ""}
    </section>
  </div>`;
}

// best matches show a score, the rest show what they're missing
function resultCard(space, showReasons, selectedId) {
  const label = busyLabel(space);
  const reasons = showReasons ? reasonsNotMatched(space, data.find) : [];
  return `<button class="card list-card ${space.id === selectedId ? "selected" : ""}" onclick="go('#/find/${space.id}')">
    <span class="stripe stripe-${label.colour}" aria-hidden="true"></span>
    <span class="list-text">
      <strong>${space.name}</strong>
      <span class="muted">${space.building} · ${walkMins(space)} min walk</span>
      ${reasons.length ? `<span class="reasons">${icon("alert", 14)} ${reasonsText(reasons)}</span>` : ""}
    </span>
    <span class="list-side">${busyTag(space)}${showReasons ? "" : scoreTag(space)}</span>
  </button>`;
}

// suggests the change that helps most instead of just "nothing found"
function noMatches(spaces) {
  const drop = filterToDrop(spaces, data.find);
  const further = WALK_OPTIONS.find(option => option.min > data.find.maxWalk);
  return emptyState({
    iconName: "search",
    title: "Nothing Has Everything You Asked For",
    text: "Try one of these:",
    actions: `${drop ? btn(`Turn Off "${drop.filter.label}" (${plural(drop.count, "Space")})`, { onclick: `toggleFilter('find', '${drop.filter.id}')` }) : ""}
      ${further ? btn(further.label === "Any" ? "Walk Any Distance" : `Walk Up to ${further.label}`, { onclick: `setWalk('find', ${further.min})` }) : ""}`,
  });
}

// map key
function mapKey() {
  const rows = [["green", "Plenty of Seats"], ["amber", "Some Seats"], ["orange", "Busy"], ["red", "Full"], ["grey", "Not a Match"]];
  return `<div class="map-key" aria-hidden="true">
    ${rows.map(([colour, text]) => `<span><i class="key-dot stripe-${colour}"></i>${text}</span>`).join("")}
  </div>`;
}

// the card on the map

// lab 7 fix: icons have words, nothing relies on hover
function featureList(space) {
  const features = [
    ["quiet", NOISE[space.noise - 1]],
    ["plug", space.sockets ? "Sockets" : "No Sockets"],
    ...(space.kind === "open" ? [["food", space.foodAllowed ? "Food Allowed" : "No Food"]] : []),
    ["sun", `${space.lighting} Light`],
    ["monitor", space.screen ? "Shared Screen" : "No Screen"],
    ["pen", space.whiteboard ? "Whiteboard" : "No Whiteboard"],
    ["access", space.accessible ? "Step-Free" : "Stairs Only"],
    ["clock", space.hours],
  ];
  return `<ul class="features">${features.map(([name, text]) => `<li>${icon(name, 16)} ${text}</li>`).join("")}</ul>`;
}

// details card over the map
function spaceCard(space) {
  const reasons = reasonsNotMatched(space, data.find);
  const isRoom = space.kind === "room";

  return `
    <header class="sheet-head">
      <div><h2>${space.name}</h2></div>
      ${busyTag(space, true)}
      ${btn("", { kind: "ghost", icon: "close", href: "#/find", ariaLabel: "Close" })}
    </header>
    ${facts([["building", space.building], ["walk", `${walkMins(space)} min walk`],
      isRoom ? ["people", `Fits ${space.capacity}`] : ["people", `${space.seats} seats`]])}
    <p class="small muted">${icon("refresh", 14)} ${updatedText(space)}</p>
    ${data.pending[space.id] ? notice("info", "Your update is being checked. It'll show here once it's approved.") : ""}

    ${!isRoom && reasons.length ? notice("warn", `Not a match: ${reasons.join(", ")}`) : ""}
    ${!isRoom && !reasons.length && data.find.filters.length ? notice("good", "Has everything you asked for") : ""}

    <p>${space.about}</p>

    <div class="actions">
      ${btn("Directions", { kind: "primary", icon: "walk", href: `#/find/${space.id}/go` })}
      ${isRoom ? btn("Book This Room", { kind: "primary", icon: "calendarPlus", onclick: `startBooking('${space.id}')` }) : ""}
      ${btn("Update How Busy", { icon: "people", onclick: `openReport('${space.id}')` })}
      ${btn("Ask for an Update", { icon: "refresh", onclick: `askForUpdate('${space.id}')` })}
      ${isRoom ? "" : btn("Compare", { icon: "layers", onclick: `startCompare('${space.id}')` })}
    </div>
    ${["orange", "red"].includes(busyLabel(space).colour) ? alternativeBox(space) : ""}
    ${featureList(space)}
    ${isRoom ? "" : scoreBreakdown(space)}`;
}

// when a space is busy, suggest the nearest one with plenty of seats
function alternativeBox(space) {
  const other = nearbyAlternative(space);
  if (!other) return "";
  return `<div class="notice notice-info alt">${icon("info", 18)}
    <span>It's ${busyLabel(space).text.toLowerCase()} here. <strong>${other.name}</strong> has plenty of seats and is ${minsBetween(space, other)} min from ${space.name}.</span>
    ${btn("View", { size: "small", href: `#/find/${other.id}` })}
  </div>`;
}

// fake walk, then asks how busy it is when you arrive
function directionsCard(space) {
  const walking = ui.walk && ui.walk.id === space.id;
  const arrived = walking && ui.walk.progress >= 1;

  if (arrived) {
    return `
      <header class="sheet-head">
        <div><h2>${icon("check", 22)} You've Arrived</h2><p class="muted">${space.name}</p></div>
        ${btn("", { kind: "ghost", icon: "close", href: `#/find/${space.id}`, ariaLabel: "Close" })}
      </header>
      <p>How busy is it right now? Your answer helps everyone else.</p>
      <div class="actions">
        ${btn("Update How Busy", { kind: "primary", icon: "people", onclick: `openReport('${space.id}')` })}
        ${btn("Not Now", { href: `#/find/${space.id}` })}
      </div>`;
  }

  return `
    <header class="sheet-head">
      <div>
        <h2 class="help-head">Directions to ${space.name} ${helpButton("directions")}</h2>
        <p class="muted" id="walk-status">From ${startPlace().name} · ${walkMins(space)} min walk</p>
      </div>
      ${btn("", { kind: "ghost", icon: "close", href: `#/find/${space.id}`, ariaLabel: "Back to details" })}
    </header>
    ${helpTip("directions")}
    <div class="progress" aria-hidden="true"><span id="walk-bar" style="width:${walking ? ui.walk.progress * 100 : 0}%"></span></div>
    <div class="actions">
      ${btn(walking ? "Walking…" : "Start Walking (Simulated)", { kind: "primary", icon: "walk", onclick: `startWalk('${space.id}')`, disabled: walking })}
      ${btn("Back to Details", { href: `#/find/${space.id}` })}
    </div>`;
}

// busyness report

// lab 7 fix: the confirmation stays until done is pressed, people weren't sure it had sent
function reportModal() {
  const space = findSpace(ui.report.id);

  if (ui.report.done) {
    const level = LEVELS[ui.report.level].label;
    const waiting = data.pending[space.id];
    return modalFrame({
      title: waiting ? "Thanks, Your Update Is Being Checked" : "Update Approved",
      iconName: waiting ? "clock" : "check",
      body: waiting
        ? `<p>A moderator is checking your update${waiting.photo ? " and photo" : ""}. ${space.name} will show as <strong>${level}</strong> once it's approved.</p>
          <p class="small muted">You can close this. We'll tell you when it's done. In this prototype the check is simulated.</p>`
        : `<p>${space.name} now shows as <strong>${level}</strong> for everyone.</p>`,
      footer: `${btn("Undo", { onclick: "undoReport()" })}
        ${btn("Change My Answer", { onclick: "changeReport()" })}
        ${btn("Done", { kind: "primary", onclick: "closeModal()" })}`,
    });
  }

  return modalFrame({
    title: `How Busy Is ${space.name}?`,
    body: `<p class="muted help-head">Pick what you can see right now. ${helpButton("report")}</p>
      ${helpTip("report")}
      <div class="levels">${LEVELS.map((level, index) =>
        `<button class="tile ${ui.report.level === index ? "on" : ""}" aria-pressed="${ui.report.level === index}" onclick="pickLevel(${index})">
          <i class="key-dot stripe-${["green", "green", "amber", "orange", "red"][index]}"></i><span>${level.label}</span>
          ${ui.report.level === index ? icon("check", 18) : ""}
        </button>`).join("")}</div>
      ${photoPicker(space)}`,
    footer: `${btn("Cancel", { onclick: "closeModal()" })}
      ${btn("Send Update", { kind: "primary", onclick: "sendReport()", disabled: ui.report.level === null })}`,
  });
}

// optional photo, to back up the update. it's only ever shown on this device
function photoPicker(space) {
  const { photo, photoError } = ui.report;
  return `<h3>Photo (optional)</h3>
    <p class="small muted">A photo helps the moderator check your update. It isn't shared, but please avoid people's faces.</p>
    ${photo
      ? `<div class="photo-preview">
          <img src="${photo}" alt="Your photo of ${safe(space.name)}">
          ${btn("Remove Photo", { size: "small", icon: "close", onclick: "removePhoto()" })}
        </div>`
      : `<label class="btn btn-secondary photo-btn">${icon("camera", 18)}<span>Add a Photo</span>
          <input type="file" accept="image/*" onchange="addPhoto(this)">
        </label>`}
    <p class="error small" role="alert" ${photoError ? "" : "hidden"}>${photoError || ""}</p>`;
}

// compare spaces side by side

// success criterion (i): attributes easy to compare at a glance. one press on
// a space's Compare opens the table straight away, with that space and the
// next best matches, so there's nothing to collect first. spaces can be
// removed or added inside the table
const COMPARE_MAX = 3;

// open spaces in the order the results list shows them: best matches first
function compareCandidates() {
  const prefs = data.find;
  const open = SPACES.filter(space => space.kind === "open");
  const best = sortSpaces(open.filter(space => isBestMatch(space, prefs)), prefs);
  const others = sortSpaces(open.filter(space => !isBestMatch(space, prefs)), prefs);
  return [...best, ...others];
}

function startCompare(id) {
  const next = compareCandidates().filter(space => space.id !== id).map(space => space.id);
  ui.compare = [id, ...next].slice(0, COMPARE_MAX);
  openModal(compareModal);
}

// the table is redrawn, so put focus somewhere sensible for keyboard users
function removeFromCompare(id) {
  ui.compare = ui.compare.filter(other => other !== id);
  refreshModal();
  $("#compare-add")?.focus();
}

function addToCompare(id) {
  if (!id || ui.compare.includes(id) || ui.compare.length >= COMPARE_MAX) return;
  ui.compare.push(id);
  refreshModal();
  ($("#compare-add") || $("#modal-box .compare-done"))?.focus();
}

// a dropdown of the spaces not in the table yet, while there's room for one
function compareAdd() {
  if (ui.compare.length >= COMPARE_MAX) return "";
  const options = compareCandidates().filter(space => !ui.compare.includes(space.id))
    .map(space => `<option value="${space.id}">${space.name}</option>`).join("");
  return `<div class="compare-add">
    <label for="compare-add" class="small"><strong>Add a space</strong></label>
    <select id="compare-add" class="input" onchange="addToCompare(this.value)">
      <option value="">Choose a space</option>${options}
    </select>
  </div>`;
}

// one row per attribute, one column per space. the best value in a row gets
// a "Best" label as well as bold, so it doesn't rely on colour
function compareModal() {
  const spaces = ui.compare.map(findSpace);
  const best = (values, pick) => {
    const target = pick(...values);
    return values.map(value => value === target && values.filter(v => v === target).length < values.length);
  };
  const cell = (text, isBest) => `<td class="${isBest ? "best" : ""}">${text}${isBest ? ` <small class="best-label">Best</small>` : ""}</td>`;
  const row = (label, cells) => `<tr><th scope="row">${label}</th>${cells.join("")}</tr>`;
  const plain = (label, values) => row(label, values.map(value => `<td>${value}</td>`));

  // compare the level the user sees, so two "Plenty of Seats" are both best
  const levels = ["green", "amber", "orange", "red"];
  const busy = spaces.map(space => levels.indexOf(busyLabel(space).colour));
  const walks = spaces.map(walkMins);
  const scores = spaces.map(matchScore);
  const quietest = spaces.map(space => space.noise);
  const busyBest = best(busy, Math.min);
  const walkBest = best(walks, Math.min);
  const scoreBest = best(scores, Math.max);
  const noiseBest = best(quietest, Math.min);
  const yesNo = (value, yes, no) => value ? `${icon("check", 15)} ${yes}` : `<span class="muted">${icon("close", 15)} ${no}</span>`;

  const missing = spaces.map(space => reasonsNotMatched(space, data.find));
  const table = `<div class="compare-scroll"><table class="compare-table">
    <thead><tr><td></td>${spaces.map(space => `<th scope="col">
      <div class="compare-name">
        <a class="text-link" href="#/find/${space.id}" onclick="closeModal()">${space.name}</a>
        ${spaces.length > 1 ? `<button class="btn btn-ghost btn-small btn-icon" aria-label="Remove ${space.name} from the comparison"
          onclick="removeFromCompare('${space.id}')">${icon("close", 14)}</button>` : ""}
      </div>
      <span class="small muted">${space.building}</span></th>`).join("")}</tr></thead>
    <tbody>
      ${row("How Busy", spaces.map((space, i) => cell(busyTag(space), busyBest[i])))}
      ${row("Match Score", spaces.map((space, i) => cell(`${scores[i]}/100`, scoreBest[i])))}
      ${row("Walk", spaces.map((space, i) => cell(`${walks[i]} min`, walkBest[i])))}
      ${row("Noise", spaces.map((space, i) => cell(NOISE[space.noise - 1], noiseBest[i])))}
      ${plain("Light", spaces.map(space => space.lighting))}
      ${plain("Sockets", spaces.map(space => yesNo(space.sockets, "Yes", "No")))}
      ${plain("Food", spaces.map(space => yesNo(space.foodAllowed, "Allowed", "Not allowed")))}
      ${plain("Access", spaces.map(space => yesNo(space.accessible, "Step-free", "Stairs only")))}
      ${plain("Seats", spaces.map(space => space.seats))}
      ${plain("Hours", spaces.map(space => space.hours))}
      ${plain("Your Needs", missing.map(reasons => reasons.length
        ? `<span class="muted">${icon("alert", 15)} ${reasonsText(reasons)}</span>`
        : `${icon("check", 15)} Has everything`))}
    </tbody>
  </table></div>`;

  return modalFrame({
    title: "Compare Spaces",
    iconName: "layers",
    body: `<p class="small muted">Your best matches, side by side. The best in each row is marked. Tap a name to see it on the map.</p>${table}${compareAdd()}`,
    footer: `<button class="btn btn-primary compare-done" onclick="closeModal()"><span>Done</span></button>`,
  });
}
