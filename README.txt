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

CHANGE QUESTIONS WITHOUT A NEW APK (GitHub Pages):
 1. GitHub > repo > Settings > Pages > Build and deployment > Source: GitHub Actions.
 2. Repo > Actions tab > "Deploy questions to GitHub Pages" > Run workflow.
 3. After it finishes, the app reads the questions from
    https://ranavanshi.github.io/Quiziee_V2/data/index.json (pictures from img/ next to it).
 4. To add or remove questions: edit or add the JSON files in
    app/src/main/assets/data/ (and put new pictures in app/src/main/assets/img/), then push to main.
    Keep the count field in data/index.json equal to the number of questions in that paper.
 5. Users get the new questions the next time they open the app. A copy of the last
    download is kept on the phone, so the app also works offline. If GitHub Pages is
    unreachable, the app uses the copy built into the APK. Tap "Save pictures for
    offline use" on the start screen once, so pictures opened from Pages show offline too.
 6. The repo must be public (or your plan must allow Pages for private repos).
    Add ranavanshi.github.io as an authorized domain in Firebase if you use login on the web page.
