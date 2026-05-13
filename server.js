const express = require("express");
const axios = require("axios");

const app = express();

const API_KEY = "YOUR_ROTECTOR_KEY";

app.get("/check", async (req, res) => {
    const id = req.query.id;

    if (!id) {
        return res.status(400).json({
            success: false
        });
    }

    try {
        const response = await axios.get(
            `https://api.rotector.com/v1/lookup/roblox/user/${id}`,
            {
                headers: {
                    Authorization: `Bearer ${API_KEY}`
                }
            }
        );

        res.json(response.data);

    } catch (err) {
        res.status(500).json({
            success: false,
            error: "API failed"
        });
    }
});

app.listen(3000, () => {
    console.log("Running");
});