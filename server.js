const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  try {
    const { prompt, count = 1 } = req.body;

    const finalPrompt = `
${prompt},
ultra realistic, 8k, cinematic lighting, hyper detailed, sharp focus, masterpiece, professional photography
`;

    const images = [];

    for (let i = 0; i < count; i++) {
      const response = await axios.post(
        "https://api.stability.ai/v2beta/stable-image/generate/core",
        {
          prompt: finalPrompt,
          aspect_ratio: "1:1"
        },
        {
          headers: {
            Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
            Accept: "application/json"
          }
        }
      );

      images.push(response.data.image);
    }

    res.json({ images });

  } catch (err) {
    console.log(err.response?.data || err.message);
    res.status(500).json({ error: "Image generation failed" });
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});