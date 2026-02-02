import "dotenv/config.js";
import express from "express";
import multer from "multer";
import { GoogleGenAI } from "@google/genai";

const app = express();
const upload = multer();
const ai = new GoogleGenAI({ aiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = "gemini-2.5-flash";

app.use(express.json());

const PORT = 3000;

app.listen(PORT, () => {console.log(`Server ready on http://localhost:${PORT}`);});

app.post("/generate-text", async (req, res) => {
    const { prompt} = req.body; 

    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
        {
          role: "user",
          parts: [{ text: prompt }]
        }
      ]
        }) 
        res.status(200).json({ result:response.text })
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});

//prompt image 
app.post("/generate-from-image",upload.single("image"), async (req, res) => {
    const { prompt} = req.body; 
    const base64Image = req.file.buffer.toString("base64"); 


    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
        {text: prompt, type: "text"},
        {inlineData: {data: base64Image,mimeType: req.file.mimetype}}
      ]
        }) 
        res.status(200).json({ result:response.text })
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});

//prompt document 
app.post("/generate-from-document",upload.single("document"), async (req, res) => {
    const { prompt} = req.body; 
    const base64Document = req.file.buffer.toString("base64"); 


    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
        {text: prompt ?? "jelaskan ringkasan dari dokumen ini ", type: "text"},
        {inlineData: {data: base64Document,mimeType: req.file.mimetype}}
      ]
        }) 
        res.status(200).json({ result:response.text })
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});

//prompt audio 
app.post("/generate-from-audio",upload.single("Audio"), async (req, res) => {
    const { prompt} = req.body; 
    const base64Document = req.file.buffer.toString("base64"); 


    try {
        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents: [
        {text: prompt ?? "jelaskan ringkasan dari audio ini ", type: "text"},
        {inlineData: {data: base64Document,mimeType: req.file.mimetype}}
      ]
        }) 
        res.status(200).json({ result:response.text })
    } catch (error){
        res.status(500).json({ message: error.message });
    }
});
