# Shraddha & Vinayaka — Chola Era Royal Wedding E-Invite

Interactive, playful South Indian Chola-era wedding web app celebrating **Shraddha & Vinayaka** (19–21 February 2027, Bengaluru).

## Highlights

- **2D Chola Temple Gateway & Zoom-Through Portal**: Carved teakwood & cast-bronze temple double doors swing open and zoom straight through the Brihadeeswarar-inspired gopuram arch into the royal courtyard.
- **Interactive 3D Tanjore Mandapam & Sacred Kuthuvilakku** (`Three.js` / `@react-three/fiber`): 360° orbitable 3D temple shrine with a turquoise lotus pond, swinging bronze bells, Sunrise/Starlit lighting toggle, and 5 clickable sacred wicks.
- **2D & 3D Cartoon Couple Illustrations**: Custom stylized artwork of Shraddha & Vinayaka across Royal Vanakkam, Mehendi (2D Cartoon), Poolside Haldi (2D Cartoon), Starlit Sangeet (3D Pixar-Style Render), and Wedding Muhurtham (Gilded Chola Art).
- **Illustrated Chola Kingdom Map**: Interactive landmark pins with Google Maps navigation for Freshco Parties & Convention Center (Haralur Main Road) and MG Magnus Miraya Greens.
- **Royal Wardrobe Guide, Playful Couple Quiz & Olai Chuvadi RSVP**: Silk colour swatches, customizable trivia, `.ics` & Google Calendar links, live Blessings Wall, and one-tap WhatsApp RSVP/Share.

## Quick Customization

All event times, venue links, dress code swatches, and quiz questions live in a single config file:

- `src/data/weddingConfig.ts`

## Local Development & Audio

```bash
npm install
npm run dev
```

- Place your licensed audio track at `public/audio/rathinamo-female.mp3` (`*.mp3` in `public/audio/` is gitignored by default to avoid committing copyrighted audio to a public repository; when no MP3 is present on a remote host, the app automatically plays a gentle Web Audio Carnatic *Raga Mohanam* veena & tanpura melody).

