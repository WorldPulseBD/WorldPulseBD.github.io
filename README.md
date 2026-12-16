# World Pulse — News Website

Official website of **World Pulse**, a Bengali news outlet covering Bangladesh and
international news, breaking updates, and verified crime reports — 24/7.

- 🌐 Website: https://worldpulsebd.github.io
- 📘 Facebook: https://www.facebook.com/WorldPulseBD/
- ▶️ YouTube: https://www.youtube.com/@WorldPulseBD
- ✉️ Contact: worldpulsebd@gmail.com

## Structure

- `index.html` — homepage with search and category filters (Crime Report / Bangladesh / International)
- `reports.json` — published reports, loaded by the homepage
- `logo.png` — World Pulse logo

## Adding a report

Add an entry to `reports.json`:

```json
{
  "title": "রিপোর্টের শিরোনাম",
  "category": "crime",
  "date": "১৬ ডিসেম্বর ২০২৬",
  "area": "ঢাকা",
  "summary": "এক-দুই লাইনের সারসংক্ষেপ",
  "image": "",
  "url": ""
}
```

Categories: `crime`, `bangladesh`, `international`.

Before publishing, every document is reviewed: identities of minor victims and
private details such as phone numbers, national ID numbers, and home addresses
are never published.
