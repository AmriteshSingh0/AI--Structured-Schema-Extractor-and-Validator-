import express from "express";
import dotenv from "dotenv";
import { extractPersonfromAi } from "./extractor.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());


app.get("/", (req, res) => {
    res.json({ message: "THE APP IS RUNNING" })
});

app.post("/extract", async (req, res) => {
    const { text } = req.body;


    if (!text || text.trim() === "") {
        return res.status(400).json({ error: "NO text provided , please give proper input" })
    }

    try {

        console.log(`Recived the input now trying to extrct the result ${text} `)

        const result = await extractPersonfromAi(text);

        res.send({
            success: true,
            data: result
        });


    } catch (error) {
        console.log("Extraction Failed", error.message);

        res.status(500).json({
            success: false,
            error: error.message
        })

    }


})


app.listen(PORT, () => {
    console.log(` THE APP IS RUNNING ON PORT ${PORT}`);
})
