function inboxScreen() {
  const question = sessionStorage.getItem("supportQuestion");

  return `<section class="page">
    ${pageHead("Inbox")}

    <div class="card group">
      ${question ? `
        <div class="row">
          <div class="list-text wrap-anywhere">
            <strong>Your question:</strong>
            <span>${safe(question)}</span>
          </div>
        </div>
        <div class="row">
          <div class="list-text">
            <strong>Message from support:</strong>
            <span>${supportReply(question)}</span>
          </div>
        </div>
      ` : '<div class="row"><span class="muted">Your inbox is empty.</span></div>'}
    </div>
  </section>`;
}

// a simulated reply from support, picked by the words in the question.
// the first topic that matches wins, otherwise a general reply
const SUPPORT_REPLIES = [
  { words: ["cancel", "undo"],
    reply: 'To cancel, open "My Bookings" and press Cancel next to the booking. You can undo it straight away if you change your mind.' },
  { words: ["book", "room", "reserve"],
    reply: 'Open "Book a Room", set how many people, then tap a room. Pick a free time, press "Book This Time", then "Book". Rooms are booked an hour at a time, so book the next slot too for longer. Your bookings show in "My Bookings".' },
  { words: ["busy", "seat", "crowd", "full", "update"],
    reply: 'How busy a space is comes from other students. Open a space and press "Update How Busy" to tell everyone, or "Ask for an Update" if the information is old.' },
  { words: ["walk", "direction", "route", "map", "far", "location"],
    reply: 'Open a space and press "Directions" to see the walking route. Walk times are worked out from your location, which you can change in Settings.' },
  { words: ["password", "sign", "login", "log in", "code", "account"],
    reply: "Sign in with your UEA email. In this prototype no real code is sent: the verification code is always 123456." },
  { words: ["text", "contrast", "colour", "color", "dark", "access", "motion"],
    reply: "Settings has larger text, high contrast, less motion, colour blind modes and a dark theme." },
];

function supportReply(question) {
  const text = question.toLowerCase();
  const topic = SUPPORT_REPLIES.find(t => t.words.some(word => text.includes(word)));
  return topic ? topic.reply : "Thanks for your question. The FAQ in Settings covers the most common ones, and our team will reply here if you need more help.";
}
