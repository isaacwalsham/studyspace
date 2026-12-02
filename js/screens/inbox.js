function inboxScreen() {
  const question = sessionStorage.getItem("supportQuestion");

  return `<section class="page">
    ${pageHead("Inbox")}

    <div class="card group">
      ${question ? `
        <div class="row">
          <div class="list-text" style="overflow-wrap: anywhere">
            <strong>Your question:</strong>
            <span>${safe(question)}</span>
          </div>
        </div>
        <div class="row">
          <div class="list-text">
            <strong>Message from support:</strong>
            <span>Thanks for your question about booking. Open "Book a Room" and tap a room with a high match score. Pick a free time, press "Book This Time", then "Book". Your booking will show in "My Bookings".</span>
          </div>
        </div>
      ` : '<div class="row"><span class="muted">Your inbox is empty.</span></div>'}       
    </div>
  </section>`;
}                                         
