// IMPORT EXPRESS FRAMEWORK FOR BACKEND LOCAL SERVER
const express = require("express");
// IMPORT FILE SYSTEM TO READ/WRITE FILES
const fs = require("fs");
// CREATE EXPRESS WEB APPLICATION
const app = express();
// ALLOW WEB APP TO USE JSON FILE
app.use(express.json());
// ALLOW WEB APP TO ACCESS PUBLIC DIR FOLDER FOR BROWSER
app.use(express.static("public"));

// IF "ee.json" DOESN'T EXIST CREATE ONE
// AND INITIALIZE AN EMPTY ARRAY
if (!fs.existsSync("ee.json"))
    fs.writeFileSync("ee.json", "[]");

// POST COMMENT ON CONTACT PAGE
app.post("/submit-contact", (req, res) => {
    // READ EXISITING JSON DATA
    const comments = JSON.parse(fs.readFileSync("ee.json"));
    // CREATE A NEW USER SUBMISSION COMMENT
    const newComment = {
        name: req.body.name,
        email: req.body.email,
        comment: req.body.comment,
        date: new Date().toLocaleString()
    };
    // PUSH NEW COMMENT TO COMMENTS ARRAY
    comments.push(newComment);
    // SAVE THE UPDATED COMMENT ARRAY TO JSON FILE
    fs.writeFileSync(
        "ee.json",
        JSON.stringify(comments, null, 2)
    );
    // SEND REPSONSE TO USER FOR SUCCESSFUL COMMENT SUBMISSION
    res.json({ message: "MESSAGE SUBMITTED :)" });
});

// GET COMMENT FOR CONTACT PAGE MSG BOARD
app.get("/comments", (req, res) => {
    // READ COMMENTS FROM JSON FILE
    const comments = JSON.parse(fs.readFileSync("ee.json"));
    // SEND THE JSON COMMENT ARRAY TO BROWSER
    res.json(comments);
});

// RUN WEB APP SERVER ON LOCALHOST 8080
app.listen(8080, () => {
    console.log("Server running on localhost 8080");
});