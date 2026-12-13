NEET PYQ - Android app (login + dashboard + offline questions)

BEFORE BUILDING: do the Firebase setup (FIREBASE-SETUP.txt), then paste your config into
app/src/main/assets/firebase-config.js. In step 6 add this authorized domain instead of github.io:
    appassets.androidplatform.net

OPTION A - build from your phone (no computer), using GitHub:
 1. Upload this folder's contents to a new GitHub repository (the .github folder must be included).
 2. Open the repo > Actions tab > "Build APK" > Run workflow. Wait about 5 minutes.
 3. Open the finished run > Artifacts > NeetPYQ-apk > download, unzip, open app-debug.apk, allow "install unknown apps".

OPTION B - on a computer: open this folder in Android Studio > Build > Build APK(s).

Questions and pictures are inside the app. Internet is needed only for login, dashboard and syncing.

CHANGE QUESTIONS WITHOUT A NEW APK (GITHUB):
 1. The app reads the question list from the raw file on GitHub:
    https://raw.githubusercontent.com/Ranavanshi/Quiziee_V2/main/app/src/main/assets/data/index.json
    Pictures come from the img/ folder next to it. This works now, with no setup.
 2. To add or remove questions: edit or add the JSON files in
    app/src/main/assets/data/ (and put new pictures in app/src/main/assets/img/), then push to main.
    Keep the count field in data/index.json equal to the number of questions in that paper.
    Allow about 5 minutes for GitHub to serve the new file.
 3. Users get the new questions the next time they open the app. A copy of the last
    download is kept on the phone, so the app also works offline. If GitHub is
    unreachable, the app uses the copy built into the APK. Tap "Save pictures for
    offline use" on the start screen once, so pictures from GitHub show offline too.
 4. Optional: the app also reads https://ranavanshi.github.io/Quiziee_V2/ when it works.
    Turn it on with repo > Settings > Pages > Source: GitHub Actions, then run the
    "Deploy questions to GitHub Pages" workflow. The app no longer needs it.
 5. The repo must be public, because the raw link has no login.
