const express = require("express");
const noblox = require("noblox.js");
require("dotenv").config();

const app = express();
app.use(express.json());

const PORT = 3000;
const GROUP_ID = 1234567; // ⬅️ Replace with your actual group ID

// Login bot
(async () => {
    try {
        await noblox.setCookie(process.env.ROBLOSECURITY);
        const user = await noblox.getCurrentUser();
        console.log("Logged in as", user.UserName);
    } catch (err) {
        console.error("Login failed:", err);
    }
})();

// Handle promotion requests
app.post("/promote", async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).send("Missing userId");
    }

    try {
        const newRank = await noblox.promote(GROUP_ID, userId);
        res.status(200).send(`User promoted to rank ${newRank}`);
    } catch (err) {
        console.error(err);
        res.status(500).send("Promotion failed");
    }
});

app.listen(PORT, () => {
    console.log(`Bot running on port ${PORT}`);
});
