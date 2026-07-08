# Element Forge

A small static browser game inspired by Doodle God for GCSE chemistry revision.

Open `index.html` in a browser. Drag two discovered items into the reaction area, or tap two cards and press Combine. Progress is saved in local storage.

For Vercel, import the repository as a static project:

- Framework Preset: Other
- Build Command: leave empty
- Output Directory: `.`

The Lucide browser bundle is vendored in `vendor/lucide.min.js`, so Vercel does not need to serve `node_modules`.

The recipe graph now includes 93 items, moving from GCSE-friendly chemistry into observations, materials, biology, sci-fi tech, and cosmic late-game discoveries.
