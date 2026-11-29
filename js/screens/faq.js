function faqScreen() {                      /*Allow the user to submit a query before getting a response to their inbox*/
    return `<section class="page">
${pageHead("Frequently Asked Questions")}

<details>
    <summary>How do I book a study space?</summary>
    <p>To book a study space, navigate to the "My Bookings" section and select the desired time slot. Follow the prompts to complete your booking.</p>
</details>

<details>
    <summary>Can I cancel or reschedule my booking?</summary>
    <p>Yes, you can cancel or reschedule your booking by going to the "My Bookings" section and selecting the booking you wish to modify. Follow the instructions provided.</p>
</details>

<details>
    <summary>What should I do if I encounter technical issues?</summary>
    <p>If you experience any technical issues, please contact our support team through the "Settings" section or email us at support@studyspace.com.</p>
</details>

<details>
    <summary>Are there any fees for using the study spaces?</summary>
    <p>Most study spaces are free to use, but some premium locations may have associated fees. Please check the specific location details for more information.</p>
</details>

<details>
    <summary>What are the operating hours for the study spaces?</summary>
    <p>Operating hours vary by location. Please refer to the individual study space listings for their specific hours of operation.</p>
</details>

<h2>Submit a Query</h2>

<form id="queryForm" onsubmit="submitQuery(event)">
    <label for="message">Your question</label>
    <textarea id="message" name="message" required></textarea>
    <button type="submit">Submit Query</button>
    <p id="responseMessage" role="status"></p>
</form>

<p><a href="#/inbox">Open inbox</a></p>
</section>`;
}

function submitQuery(event) {
    event.preventDefault();

    const question = event.currentTarget.elements.message.value.trim();
    if (!question) {
        document.getElementById("responseMessage").textContent = "Enter a question first.";
        return;
    }

    sessionStorage.setItem("supportQuestion", question);
    go("#/inbox");
}
