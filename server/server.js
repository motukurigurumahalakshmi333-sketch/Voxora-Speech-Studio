const express = require("express");
const cors = require("cors");
const textToSpeech = require("@google-cloud/text-to-speech");
const app = express();
const client = new textToSpeech.TextToSpeechClient();
const PORT = process.env.PORT || 5002;
const languages = { English:"en-US", Hindi:"hi-IN", Gujarati:"gu-IN", Marathi:"mr-IN", Spanish:"es-ES" };
app.use(cors());
app.use(express.json({limit:"1mb"}));
app.get("/api/health", (_req,res) => res.json({success:true,message:"Text-to-Speech API is running",status:"healthy"}));
app.get("/api/voices", async (req,res) => {
  try {
    const [result] = await client.listVoices({languageCode:languages[req.query.language] || "en-US"});
    res.json({success:true,voices:(result.voices || []).map(v=>({name:v.name,languageCodes:v.languageCodes,ssmlGender:v.ssmlGender}))});
  } catch(e) { console.error(e); res.status(500).json({success:false,message:"Unable to load voices. Check Google Cloud authentication."}); }
});
app.post("/api/tts", async (req,res) => {
  try {
    const {text,language,voiceName} = req.body || {};
    if(typeof text!=="string" || !text.trim()) return res.status(400).json({success:false,message:"Please enter some text."});
    if(text.length>500) return res.status(400).json({success:false,message:"Maximum 500 characters allowed."});
    const [result] = await client.synthesizeSpeech({input:{text:text.trim()},voice:{languageCode:languages[language] || "en-US",...(voiceName?{name:voiceName}:{})},audioConfig:{audioEncoding:"MP3"}});
    if(!result.audioContent) throw new Error("No audio returned.");
    res.json({success:true,audioContent:Buffer.from(result.audioContent).toString("base64")});
  } catch(e) { console.error(e); res.status(500).json({success:false,message:"Speech generation failed. Check that the Text-to-Speech API is enabled and Google Cloud credentials are configured."}); }
});
app.listen(PORT,()=>console.log(`Text-to-Speech API running at http://localhost:${PORT}`));
