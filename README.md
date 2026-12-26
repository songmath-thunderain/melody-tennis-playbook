# Melody's tennis playbook

Coaches' cues, shot tips, practice drills and dated lesson notes in a small web app. No build step.

## Put it online
1. Upload every file in this folder to the top level of the repository.
2. Settings > Pages > Source: Deploy from a branch > Branch: `main`, folder `/ (root)` > Save.

## Update it after a lesson
Edit `content.js` only. Add the lesson to the top of `LOG`, put its cues in the matching `SHOTS` section with the date, and update `NOW`.
Mark a drill `src: 'coach'` only when it came from a coach. Anything else is `src: 'added'` and shows as suggested.

## Files
- `content.js`: all the words, drills and swing positions
- `app.js`: pages, swing figure and court animation
- `style.css`: colours and layout
- `sw.js`, `manifest.webmanifest`, icons: home screen app and offline use
- `baloo2.woff2`, `nunitosans.woff2`: fonts (SIL Open Font License)
