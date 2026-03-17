import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 4000;

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY not set in environment variables");
  process.exit(1);
}

/* ---------------- PROMPT TEMPLATE (Step 1 merged here) ---------------- */

function buildPrompt({ area, rooms }) {
  return `
You are an architect AI.

Generate a professional 2D SVG floor plan.

Rules:
- Output ONLY valid SVG code.
- White background.
- Black walls (stroke-width 4).
- Each room as rectangle.
- Room names centered.
- Simple layout grid.
- Include total area text.

Inputs:
Total Area: ${area} sqft
Rooms JSON: ${JSON.stringify(rooms)}

SVG size: width 900 height 600.

Return ONLY SVG. No markdown. No explanation.
`;
}

/* ---------------- GEMINI CALL ---------------- */

async function callGemini(prompt) {
  const url =
    "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent?key=" +
    GEMINI_API_KEY;

  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }]
      }
    ]
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const json = await res.json();

  if (!json.candidates || !json.candidates.length) {
    throw new Error("No candidates from Gemini");
  }

  return json.candidates[0].content.parts[0].text;
}

/* ---------------- FALLBACK SVG ---------------- */

function fallbackSVG(area) {
  return `
<svg width="900" height="600" xmlns="http://www.w3.org/2000/svg">
<rect x="0" y="0" width="900" height="600" fill="white"/>
<rect x="50" y="50" width="300" height="200" fill="none" stroke="black" stroke-width="4"/>
<rect x="400" y="50" width="300" height="200" fill="none" stroke="black" stroke-width="4"/>
<rect x="50" y="300" width="300" height="200" fill="none" stroke="black" stroke-width="4"/>
<rect x="400" y="300" width="300" height="200" fill="none" stroke="black" stroke-width="4"/>

<text x="200" y="150" text-anchor="middle">Living</text>
<text x="550" y="150" text-anchor="middle">Bedroom</text>
<text x="200" y="420" text-anchor="middle">Kitchen</text>
<text x="550" y="420" text-anchor="middle">Bathroom</text>

<text x="450" y="580" text-anchor="middle">Total Area: ${area} sqft</text>
</svg>`;
}

/* ---------------- IMAGE ENDPOINT ---------------- */

app.get("/floorplan-img", async (req, res) => {
  try {
    const area = Number(req.query.area || 1000);
    const rooms = JSON.parse(req.query.rooms || "{}");

    const prompt = buildPrompt({ area, rooms });

    let svg;

    try {
      svg = await callGemini(prompt);
    } catch (err) {
      console.error("⚠ Gemini failed, using fallback:", err.message);
      svg = fallbackSVG(area);
    }

    const buffer = Buffer.from(svg);

    res.set("Content-Type", "image/svg+xml");
    res.send(buffer);
  } catch (e) {
    console.error(e);
    res.status(500).send("Error generating floorplan");
  }
});

/* ---------------- START SERVER ---------------- */

app.listen(PORT, () => {
  console.log(`✅ Floorplan server running at http://localhost:${PORT}`);
});
