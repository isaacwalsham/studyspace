function faqSection() {
  return `<section class="page" id="settings-faq">
    ${btn("Settings", { kind: "ghost", icon: "back", href: "#/settings" })}
    ${pageHead("Frequently Asked Questions")}
<div class="card group">

      <details class="row">
        <summary>How do I book a study space?</summary>
        <p>To book a study space, navigate to the "My Bookings" section and select the desired time slot. Follow the prompts to complete your booking.</p>
      </details>

      <details class="row">
          <summary>Can I cancel or reschedule my booking?</summary>
          <p>Yes, you can cancel or reschedule your booking by going to the "My Bookings" section and selecting the booking you wish to modify. Follow the instructions provided.</p>
      </details>

      <details class="row">
          <summary>What should I do if I encounter technical issues?</summary>
          <p>If you experience any technical issues, please contact our support team through the "Settings" section or email us at support@studyspace.com.</p>
      </details>

      <details class="row">
          <summary>Are there any fees for using the study spaces?</summary>
          <p>Most study spaces are free to use, but some premium locations may have associated fees. Please check the specific location details for more information.</p>
      </details>

      <details class="row">
          <summary>What are the operating hours for the study spaces?</summary>
          <p>Operating hours vary by location. Please refer to the individual study space listings for their specific hours of operation.</p>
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
