import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Chat Endpoint utilizing Server-Side Gemini API
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, history } = req.body;
      
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
        // Fallback response if user hasn't configured key yet
        return res.json({ 
          text: "Greetings! I am **Zenith**, your luxury AI Travel Concierge. I am currently running in **preview mode** because the `GEMINI_API_KEY` has not been provided in the Secrets panel.\n\nHowever, I can still tell you that **Hunza Valley** is famous for the ancient Baltit Fort, Attabad Lake, and its glorious apricot blossoms! Once you connect your key, I can generate complete customized daily trekking routes and high-altitude packing lists just for you." 
        });
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are Zenith, the premium luxury AI Travel Concierge for Zenith Horizon Adventures. 
You specialize in mountain travel, luxury road trips, custom trekking itineraries, and cultural tours across Pakistan's spectacular Northern Areas:
- Hunza Valley (Baltit Fort, Altit Fort, Passu Cones, Attabad Lake, Khunjerab Pass)
- Skardu & Baltistan (Shangrila, Katpana Cold Desert, Shigar Fort, Deosai National Park, K2 Base Camp)
- Fairy Meadows & Nanga Parbat (alpine meadows, Raikot Bridge open-jeep track)
- Astore Valley (Rama Lake, Rama Meadows, Minimarg, Rainbow Lake)
- Naran & Kaghan (Saif-ul-Mulook Lake, Babusar Top, pine forests)
- Swat Valley (Malam Jabba Ski Resort, Kalam, Mahodand Lake)
- Neelum Valley (Arang Kel, Ratti Gali Lake, Taobat)
- Chitral & Kalash (Kalash Valleys, Shandur Pass, Hindu Kush)

Always answer with a highly friendly, warm, professional, sophisticated, and deeply knowledgeable local expert tone.
Use rich Markdown styling (bolding, custom bullet points, and subheaders) to structure your responses. 
Suggest specific activities, luxury hotels (like Serena or Luxus), packing tips, and local cultural details (like sampling local trout, dried apricots, or listening to Rubab music) based on what the user asks!`;

      // Formulate query from message
      const promptText = message || "Hello Zenith!";

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });

      const generatedText = response.text || "I apologize, I was unable to compile an itinerary at this moment. Please try asking again.";
      res.json({ text: generatedText });

    } catch (error: any) {
      console.error("Gemini API server endpoint error:", error);
      res.status(500).json({ error: error.message || "Internal server error during AI generation" });
    }
  });

  // Serve static files in production / Vite middleware in development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Failed to start full-stack server:", err);
});
