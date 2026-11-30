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
            <span>Concerning your question about booking study spaces, navigate to "Book a room", click a room with a high suitability rating before clicking on a time and pressing book, you will then get a confirmation in my booking if it was successful.</span>
          </div>
        </div>
      ` : '<div class="row"><span class="muted">Your inbox is empty.</span></div>'}       
    </div>
  </section>`;
}                                         
