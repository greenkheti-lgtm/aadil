# Adil weds Azrah — Nikah invitation website

Single-page Next.js (App Router) invitation site. Static export — kahin bhi host kar sakte ho.

## Chalana (run locally)

```bash
npm install
npm run dev        # http://localhost:3000
```

## Text / details badalna

Saari details ek hi file me hain: **`lib/wedding.ts`**
(names, events, timings, venue, phone numbers, RSVP WhatsApp number, music).

- Haldi/Mehandi aur Bhat ka venue card par nahi likha tha — `venue` + `mapsLink` add kar do agar chahiye.
- RSVP WhatsApp abhi `9414339776` par jaata hai — family se confirm kar lena.
- Music chahiye to `public/music.mp3` daalo aur `music: "/music.mp3"` set karo.

## Personal link har mehmaan ke liye

```
https://your-site.vercel.app/?to=Mr. Richhpal Singh Shekhawat Ji %26 Family
```
Intro aur invitation par mehmaan ka naam dikhega. (`&` ki jagah `%26` likhna.)

## Deploy (Vercel — free)

1. Ye folder GitHub par push karo.
2. vercel.com → *Add New Project* → repo select → Deploy (koi setting nahi chahiye).
3. WhatsApp preview image ke liye Vercel me env var `NEXT_PUBLIC_SITE_URL=https://your-domain` set karo (Vercel domain par apne aap chal jaata hai).

Ya `npm run build` → `out/` folder Netlify / GitHub Pages / kisi bhi static hosting par upload kar do.

## Structure

```
app/            layout (fonts, SEO), page, globals.css, favicon, share image
components/     Intro (rope + lotus), Invite, Events (scrolls), Venue, Family, Rsvp, Closing, FloatingMenu
lib/wedding.ts  ← saara content
public/assets/  illustrations (downloaded template se, optimised .webp)
```
