# World Pulse — News Website

Official website of **World Pulse**, a worldwide news outlet covering news from
every country, breaking updates, and verified crime reports — 24/7, in
**Bangla and English**.

- 🌐 Website: https://worldpulsebd.github.io
- 📘 Facebook: https://www.facebook.com/WorldPulseBD/
- ▶️ YouTube: https://www.youtube.com/@WorldPulseBD
- ✉️ Contact: worldpulsebd@gmail.com

## Structure

- `index.html` — bilingual (বাংলা / English) homepage with search, category
  filters (Crime Report / World News), and a public
  news-submission section
- `reports.json` — published reports, loaded by the homepage
- `logo.png` — World Pulse logo

## Public submissions & approval

Anyone can submit news or a crime report through the form linked from the
website's "খবর পাঠান / Send News" section. Submissions are **private** — they
are never published automatically. Each one is verified first, sensitive
personal details are removed, and only approved reports are added to
`reports.json` and published on the website in Bangla and English.

## Adding an approved report

Add an entry to `reports.json`:

```json
{
  "title": "রিপোর্টের শিরোনাম",
  "title_en": "Report headline in English",
  "category": "crime",
  "date": "১৬ ডিসেম্বর ২০২৬",
  "date_en": "16 December 2026",
  "area": "শহর, দেশ",
  "area_en": "City, Country",
  "summary": "এক-দুই লাইনের সারসংক্ষেপ",
  "summary_en": "One or two line summary in English",
  "image": "",
  "url": ""
}
```

Categories: `crime`, `world`.

Before publishing, every document is reviewed: identities of minor victims and
private details such as phone numbers, national ID numbers, and home addresses
are never published.
