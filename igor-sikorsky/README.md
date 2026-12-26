# Biography Writer: Igor Sikorsky

Faithful migration of the publicly shared Gemini Canvas activity: https://gemini.google.com/share/a3d55e23ebd1 . The original App.jsx is unchanged. React, Lucide, and Tailwind are bundled locally. It checks the presence of the target past-tense verbs and linking words; it does not assess grammar or factual accuracy. No cloud model, API keys, login, or external runtime resources are required.

To rebuild: extract source.zip, run `npm ci` and `npm run build`. Serve `dist/` on a static host. 
