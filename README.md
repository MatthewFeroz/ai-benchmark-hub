# Benchmark Atlas

Static prototype for a website that compiles useful AI benchmark leaderboards into one place.

Generated/assisted with Merge Gateway model: `zai/glm-5.2`.

## Files

- `index.html` — landing page and layout
- `styles.css` — visual system and responsive design
- `script.js` — benchmark dataset, search, filtering, cards
- `glm_raw_response.txt` — raw GLM-5.2 response from the first generation attempt; it hit the output cap but confirmed GLM generation worked

## Run locally

```bash
cd /root/ai-benchmark-hub
python3 -m http.server 8000
```

Then open http://localhost:8000
