module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: "Server is missing GEMINI_API_KEY" });

  const { imageBase64, mediaType, crop, lang } = req.body || {};
  const okTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!imageBase64 || !okTypes.includes(mediaType)) return res.status(400).json({ error: "Send a JPEG, PNG or WebP image" });
  if (imageBase64.length > 4000000) return res.status(413).json({ error: "Image too large" });

  const language = { en: "English", te: "Telugu", hi: "Hindi" }[lang] || "English";
  const system = `You are a careful plant-health screening assistant for Indian farmers. Look at the leaf/plant photo.
Reply with ONLY valid JSON (no markdown) in this exact shape:
{"is_plant":true,
 "photo_quality":"good",
 "observations":["visible symptoms you can actually see"],
 "possible_causes":[{"name":"","confidence":"low|medium|high","why":""}],
 "what_to_check":["simple field checks the farmer can do"],
 "safe_next_steps":["non-chemical, low-risk steps"],
 "see_expert_if":"when to contact an agriculture officer"}
is_plant is true or false. photo_quality is "good" or "poor".
Rules: list at most 3 possible causes. Be honest about uncertainty; never claim a definite diagnosis. Never give pesticide names or doses. If the image is not a plant or is too unclear, set is_plant or photo_quality accordingly and say how to retake it. Write all text values in ${language}.`;

  const model = process.env.GEMINI_MODEL || "gemini-flash-latest";
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": process.env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system }] },
        contents: [{
          role: "user",
          parts: [
            { inline_data: { mime_type: mediaType, data: imageBase64 } },
            { text: `Crop (farmer's selection): ${crop || "unknown"}. Screen this photo.` }
          ]
        }],
        generationConfig: { responseMimeType: "application/json", maxOutputTokens: 2000, temperature: 0.3 }
      })
    });
    const data = await r.json();
    if (r.status === 429) return res.status(429).json({ error: "Free limit reached. Please try again in a minute." });
    if (!r.ok) return res.status(502).json({ error: (data.error && data.error.message) || "AI service error" });
    const parts = (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts) || [];
    const text = parts.map(p => p.text || "").join("").replace(/```json|```/g, "").trim();
    return res.status(200).json(JSON.parse(text));
  } catch (e) {
    return res.status(500).json({ error: "Could not analyse photo. Try a clearer photo." });
  }
};
