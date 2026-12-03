const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.static('public'));

app.post("/submit-newsletter", (req, res) => {

    console.log(req.body);
    let submissions = [];
    try {
        const existingData = fs.readFileSync("submissions.json", "utf8");
        submissions = JSON.parse(existingData);
    }
    catch (error) {
        console.log("Error file doesn't exist");
    }
    submissions.push(req.body);
    fs.writeFileSync(path.join(__dirname, "submissions.json"), JSON.stringify(submissions, null, 4));    res.send("Form details received");
});

app.get("/", (req, res) => {
    res.sendFile('index.html', (err)=>{
        if (err)
            console.log(err);
    })
})

app.listen(port, () => {
    console.log(`Thing is listening on port ${port}!`);
})

