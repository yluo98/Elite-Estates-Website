// GET CONTACT FORM 
const form = document.getElementById("contactForm");
// GET MESSAGE BOARD
const board = document.getElementById("messageBoard");
// GET MESSAGE STATUS
const msgStatus = document.getElementById("status");

// RUN SUBMIT MESSAGE FUNCTION WHENEVER THE FORM IS SUBMITTED
form.addEventListener("submit", submitMessage);

// SUBMIT MESSAGE FUNCTION: COLLECTS USER INFO,
// AND SEND THEM TO THE LOCAL SERVER,
// AND UPDATE THE MESSAGE BOARD.
async function submitMessage(event) {
    // STOP THE FORM FROM REFRESHING WHEN USER HIT SUBMIT LOWKEY ANNOYING TBH
    event.preventDefault();
    // GET THE DATA FROM CONTACT PAGE FORM
    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        comment: document.getElementById("comment").value
    };
    try {
        // SEND USER INFO TO SERVER
        const response = await fetch("/submit-contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        // IF RESPONSE REQUEST NOT OK THROW OUT AN EROR
        if (!response.ok) 
            throw new Error("SERVER RETURNED: " + response.status);
        // CONVERT SERVER RESPONSE TO JAVASCRIPT OBJECT 
        const result = await response.json();
        // DISPLAY CONFIRMATION MSG TO USER
        msgStatus.textContent = result.message;
        // CLEAR FORM AFTER SUBMIT
        form.reset();
        // RELOAD MSG BOARD TO SHOW USER SUBMITTED COMMENT
        loadMessages();
    } catch (err) {
        // CATCH AND DISPLAY ERROR IF ABOVE GOES SIDEWAYS
        console.error(err);
        msgStatus.textContent = "MESSAGE NOT SUBMITTED: " + err.message;
    }
}

// LOAD MESSAGE FUNCTION: RETRIEVES ALL SAVED
// COMMENTS FROM THE LOCAL SERVER
// AND DISPLAY TO THE MESSAGE BOARD
async function loadMessages() {
    try {
        // REQUEST TO FETCH LIST OF COMMENTS FROM SERVER
        const response = await fetch("/comments");
        // CONVERT RECIEVED DATA TO JAVASCRIPT ARRAY
        const comments = await response.json();
        // RESET EXISITING COMMENTS BEFORE DISPLAYING TO BOARD
        board.innerHTML = "";
        // REVERSE ARRAY TO DISPLAY NEWEST COMMENTS FIRST
        // AND TURN THEM INTO LITTLE CARDS FOR MSG BOARD
        comments.reverse().forEach(c => {
            const card = document.createElement("div");
            card.className = "message-card";
            const h3 = document.createElement("h3");
            h3.textContent = c.name;
            const p = document.createElement("p");
            p.textContent = c.comment;
            const small = document.createElement("small");
            small.textContent = c.date;
            card.append(h3, p, small);
            board.appendChild(card);
        });
    } catch (err) {
        // CATCH AND DISPLAY ERROR IF ABOVE GOES SIDEWAYS 
        console.error(err);
    }
}

// LOAD EXISTING COMMENTS AUTOMATICALLY
// WHEN CONTACT PAGE IS OPENED
loadMessages();