function inboxScreen() {
    const question = sessionStorage.getItem("supportQuestion");

    return `<section class="page">
        ${pageHead("Inbox")}

        ${question ? `
            <p><strong>Your question:</strong> ${safe(question)}</p>
            <p><strong>Example reply:</strong> Concerning your question about booking study spaces, navigate to "Book a room", click a room with a high suitability rating before clicking on a time and pressing book, you will then get a confirmation in my booking if it was successful.</p>
        ` : "<p>Your inbox is empty.</p>"}

        <a href="#/FAQ">Back to FAQ</a>
    </section>`;
}
