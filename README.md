# Babita Nayek & Milan Maji — Royal Wedding Invitation

A royal Bengali palace-inspired wedding invitation website for **Babita Nayek & Milan Maji** (*Monday, 22 February 2027 at 7:00 PM IST — Debra, Paschim Medinipur, West Bengal*).

## Project Structure
- `index.html` — Semantic wedding invitation experience (3D seal reveal, hero countdown, story timeline, interactive Bengali Diya & Shankho ritual, event schedule, photo gallery, livestream, Google Maps, RSVP, guestbook, and family details)
- `styles/royal.css` — Luxury design system with automatic daytime/nighttime theme switching (`Surya Ivory` / `Midnight Darbar`)
- `scripts/main.js` — Interactive animations, countdown, RSVP modal, WhatsApp RSVP, blessing composer, and ritual audio/visual triggers
- `scripts/particles.js` — Canvas fireworks, confetti, and falling rose petals engine
- `scripts/audio.js` — Looped playback of *Mangal Rang*
- `vercel.json` — Vercel static deployment caching and `.mp3` streaming headers

## Deploy to Vercel
1. Push this repository to GitHub:
   ```bash
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new), import the GitHub repository, leave **Framework Preset** as **Other** (static HTML/CSS/JS, no build step required), and click **Deploy**.
