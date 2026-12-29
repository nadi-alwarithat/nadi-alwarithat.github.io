# Alwarithat Educational Club website

**[nadi-alwarithat.github.io](https://nadi-alwarithat.github.io)**

- `js/` is the code: `fb` database, `state` roles and values, `util` calculations, `nav` navigation, `stage` opening scene (written into `index.html`), `auth` sign-in and registration, `logo` the drawn logo, `student` student pages, `sec` sections and meetings, `lead` management, `money` finance, `club` activities, competitions and the honor board, `plan` plan, memorization and reports, `image` shareable images, `fix` the manager's corrections to a supervisor's work, `my` the supervisor's direct pages, `run` topic checklist and photos, `card` membership card, `reqs` requests to edit details, `main` startup, announcements and account, `him` masculine wording for the system admin and the foundation manager.
- `css/app.css` holds the styles. `firestore.rules` holds the security rules: paste them into Firebase, and test any change to them first.
- `node tools/build.mjs` bundles the files into `app/` and stamps the build number before every upload.
- Never put a file containing student data here, including the `warithat-backup-*.json` backup: this repository is public. All data lives in Firebase only.
