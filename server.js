const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Rotector proxy online");
});

app.get("/check", async (req, res) => {
    try {
        const id = req.query.id;

        if (!id) {
            return res.status(400).json({
                success: false,
                error: "Missing ID"
            });
        }

        const response = await axios.get(
            `https://api.rotector.com/v1/lookup/roblox/user/${id}`,
            {
                timeout: 10000
            }
        );

        res.json(response.data);

    } catch (err) {
        console.error(err.message);

        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

app.listen(PORT, () => {
    console.log("Server running");
});
