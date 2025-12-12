const express = require("express");
const fs = require("fs");
const XLSX = require("xlsx");
const path = require("path");

const app = express();
app.use(express.json());
app.use(express.static(".")); // Serve your HTML/CSS/JS files

app.post("/save", (req, res) => {
    const { email, password } = req.body;

    let data = [];

    if (fs.existsSync("data.xlsx")) {
        const workbook = XLSX.readFile("data.xlsx");
        const sheet = workbook.Sheets["Users"];
        data = XLSX.utils.sheet_to_json(sheet);
    }

    data.push({ Email: email, Password: password });

    const newSheet = XLSX.utils.json_to_sheet(data);
    const newBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(newBook, newSheet, "Users");

    XLSX.writeFile(newBook, "data.xlsx");

    res.json({ message: "Saved to Excel!" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
