function faqSection() {
  return `<section class="page" id="settings-faq">
    ${btn("Settings", { kind: "ghost", icon: "back", href: "#/settings" })}
    ${pageHead("Frequently Asked Questions")}
<div class="card group">

      <details class="row">
        <summary>How do I book a study space?</summary>
        <p>Open study spaces don't need booking, just go. To book a group room, open "Book a Room", set how many people and the day, then tap a room. Pick a free time, press "Book This Time", check the summary and press "Book".</p>
      </details>

      <details class="row">
          <summary>Can I cancel or change my booking?</summary>
          <p>Yes. In "My Bookings", press "Cancel" on the booking. You can undo it straight after. To change the time, cancel it and book the new time in "Book a Room".</p>
      </details>

      <details class="row">
          <summary>What should I do if I encounter technical issues?</summary>
          <p>Send us a query at the bottom of this page, and the reply will show in your Inbox. To start again, go to Settings, then About, then "Reset All App Data".</p>
      </details>

      <details class="row">
          <summary>Are there any fees for using the study spaces?</summary>
          <p>No. Every space and room in StudySpace is free to use and to book.</p>
      </details>

      <details class="row">
          <summary>What are the operating hours for the study spaces?</summary>
          <p>They vary by space. Tap a space on Find to see its opening hours next to the clock.</p>
      </details>
</div>

    <h2>Submit a Query</h2>

    <form id="queryForm" class="form card" onsubmit="submitQuery(event)">
      <label for="message">Your question
        <textarea id="message" name="message" class="input" rows="1"></textarea> 
      </label>
      <button type="submit" class="btn btn-primary">Submit Query</button>
      <div id="responseMessage" role="status"></div>
    </form>
  </section>`;
}

function submitQuery(event) {
  event.preventDefault();

  const question = event.currentTarget.elements.message.value.trim();
  if (!question) {
    document.getElementById("responseMessage").textContent = "Please enter a query.";
    return;
  }

  sessionStorage.setItem("supportQuestion", question);
  sessionStorage.setItem("inboxUnread", "1");
  drawTabs(currentRoute().screen);
  document.getElementById("responseMessage").textContent = "Your query has been submitted. Our support team will get back to you as soon as possible.";
}
