# 🍌 BananAI — Philippine Banana Classifier

Offline-capable web app that classifies Philippine banana varieties using your Teachable Machine model.

---

## 📁 Project Structure

```
bananai-v2/
├── index.html          ← App entry point
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── data.js         ← Banana info & guide cards
│   └── app.js          ← Classifier logic
├── model/
│   ├── model.json      ← TF.js model graph
│   ├── weights.bin     ← Trained weights
│   └── metadata.json   ← Class labels
├── serve.py            ← One-click local server
└── README.md
```

---

## 🚀 Running in VS Code

### Option 1 — Python (recommended)
```bash
python serve.py
```
Then open → **http://localhost:8080**

### Option 2 — Live Server extension
1. Install **Live Server** in VS Code
2. Right-click `index.html` → **Open with Live Server**

### Option 3 — Node.js
```bash
npx serve .
```

---

## 📱 Using on Your Phone

1. Run `python serve.py` on your PC
2. Find your PC's local IP (e.g. `192.168.1.10`)
3. Open on your phone: `http://192.168.1.10:8080`
4. Tap **Camera** → phone camera opens directly
5. Or tap **Upload Photo** → file explorer opens

---

## 🍌 Supported Classes

| Label | Filipino Name | Notes |
|-------|--------------|-------|
| `saba` | Cardaba Banana | Angular, starchy cooking banana |
| `lakatan` | Sweet Fragrant Banana | Orange inside, top dessert banana |
| `latundan` | Apple / Silk Banana | Thin skin, mild tangy flesh |
| `red_banana` | Morado / Red Dacca | Maroon peel, sweet dense flesh |
| `pisang_raja` | King Banana | Thick golden skin, intensely sweet |

---

## 🔍 No Banana Detected

If the model's top confidence is below **55%**, or the image doesn't match any known variety, the app shows a **"No Banana Detected"** message instead of a wrong result.

---

## ✈️ Offline Use

After the first load (fonts from Google Fonts), the app works **fully offline**. Model files are local — no internet needed for classification.

---

## 🛠 Troubleshooting

| Problem | Fix |
|---------|-----|
| "Model error" badge | Check all 3 files exist in `/model/` |
| Camera not working | Allow camera permission; use `localhost` or `https` |
| Black camera screen | Click **⟳ Flip** to switch cameras |
| Wrong detections | Ensure photo is clear, well-lit, and banana fills the frame |
