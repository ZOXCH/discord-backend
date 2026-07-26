require("dotenv").config();

const express = require("express");
const axios = require("axios");

const app = express();

app.use(express.json());

app.post("/webhook", async (req, res) => {

    const data = req.body;

    try {

        await axios.post(process.env.WEBHOOK, {
            embeds: [{
                title: "🚨 Roblox Alert",
                color: 16711680,
                fields: [
                    {
                        name: "Player",
                        value: data.username
                    },
                    {
                        name: "UserId",
                        value: String(data.userid)
                    }
                ],
                timestamp: new Date()
            }]
        });

        res.send("OK");

    } catch(err) {

        console.log(err);

        res.status(500).send("Error");

    }

});

app.listen(process.env.PORT, () => {

    console.log("Server Started");

});