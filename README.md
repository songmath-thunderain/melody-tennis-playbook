# Melody's tennis playbook

Coaches' cues, shot tips, practice drills and dated lesson notes in a small web app. No build step.

## Put it online
1. Upload every file in this folder to the top level of the repository.
2. Settings > Pages > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save.

## Two versions
- `index.html` is for parents and coaches. `melody.html` opens Melody's version, so each can have its own home screen icon. Both have a button to switch.

## Update it after a lesson
Edit `content.js` only. Add the lesson to the top of `LOG`, put its cues in the matching `SHOTS` section with the date, and update `NOW`. `NOW.plan` is the weekly practice in both versions. Every drill needs an entry in `KID` with the words Melody reads.
Mark a drill `src: 'coach'` only when it came from a coach. Anything else is `src: 'added'` and shows as suggested.

## Files
- `content.js`: all the words, drills and swing positions
- `swing.js`: the swing figure
- `app.js`: pages and court animation
- `style.css`: colours and layout
- `sw.js`, `manifest.webmanifest`, icons: home screen app and offline use
- `baloo2.woff2`, `nunitosans.woff2`: fonts (SIL Open Font License)
