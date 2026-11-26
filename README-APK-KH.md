# KHQR Pay — ស្ថាបនា APK (Node.js ដំណើរការផ្ទាល់ក្នុងម៉ាស៊ីន)

របៀបធ្វើការ៖ App គឺជា Android WebView (Cordova) ដែលចាប់ផ្ដើម Node.js server
(`nodejs-project/index.js`) **ផ្ទាល់ក្នុងទូរស័ព្ទ** តាមរយៈ plugin
`nodejs-mobile-cordova` រួចបើកគេហទំព័រពី `http://localhost:8088`។
គ្មាន server ក្រៅ ឬ internet ត្រូវការសម្រាប់ដំណើរការទេ (លើកលែងតែហៅទៅ
Bakong Open API ដែលត្រូវការ internet ជានិច្ច)។

## ⚠️ សំខាន់បំផុតមុនផ្ញើឡើង GitHub

ឯកសារ `nodejs-project/.env` មាន **Bakong token ពិត** របស់អ្នក។
`.gitignore` ខាងក្នុង `nodejs-project/` បានដាក់ `.env` ឲ្យមិនត្រូវ commit
ស្រាប់ហើយ — **កុំលុបបន្ទាត់នោះចោល**។ ជំនួសមកវិញ យើងផ្ញើ `.env` ទៅ build
tាមរយៈ **GitHub Secret** (សុវត្ថិភាពជាង)។

## ជំហានទី ១ — បង្កើត repo

1. បង្កើត repository ថ្មីនៅ GitHub (ណែនាំ: **Private**).
2. Push ឯកសារទាំងអស់ក្នុង zip នេះចូល repo:
   ```bash
   git init
   git add .
   git commit -m "KHQR Pay Android shell"
   git branch -M main
   git remote add origin https://github.com/<user>/<repo>.git
   git push -u origin main
   ```

## ជំហានទី ២ — ដាក់ Secret សម្រាប់ .env

1. ទៅ repo → **Settings → Secrets and variables → Actions → New repository secret**.
2. ដាក់ឈ្មោះ: `KHQR_ENV_FILE`
3. ចម្លងមាតិកាទាំងមូលនៃឯកសារ `nodejs-project/.env` (ដែលមាន token ពិត)
   ដាក់ជា Value រួចរក្សាទុក។

## ជំហានទី ៣ — ស្ថាបនា APK

1. ទៅ repo → **Actions → Build KHQR Pay APK → Run workflow** (ឬគ្រាន់តែ
   push commit ថ្មីទៅ `main` វានឹងដំណើរការស្វ័យប្រវត្តិ)។
2. រង់ចាំប្រហែល ៥–១០ នាទី។
3. ពេលចប់ ចូលទៅលទ្ធផលនៃការ run → ផ្នែក **Artifacts** → ទាញយក `khqr-pay-apk`
   (ឯកសារ `.zip` មាន `app-debug.apk` ខាងក្នុង)។
4. បញ្ជូន `app-debug.apk` ទៅទូរស័ព្ទ Android រួចដំឡើង (ត្រូវបើក "អនុញ្ញាត
   ដំឡើងពីប្រភពមិនស្គាល់" ជាមុនសិន)។

## កំណត់ចំណាំ

- នេះជា **debug APK** (សម្រាប់សាកល្បង/ប្រើផ្ទាល់ខ្លួន)។ ប្រសិនបើចង់ដាក់លើ
  Play Store ត្រូវ build ជា **release** និង sign ជាមួយ keystore ផ្ទាល់ខ្លួន
  (មិនមាននៅក្នុង workflow នេះ ព្រោះត្រូវការ keystore សម្ងាត់)។
- `main.js` គ្រាន់តែកំណត់ `PORT=8088` រួច `require('./index.js')` — កូដ
  server ដើមមិនបានកែទេ។
- ប្រសិនបើបើក app ហើយឃើញ "កំពុងចាប់ផ្ដើម…" យូរពេក សូមពិនិត្យថា
  `.env` (តាម GitHub Secret) បានបំពេញគ្រប់អថេរចាំបាច់ (`BAKONG_ACCOUNT_ID`,
  `SHOP_MERCHANT_NAME` ។ល។)។
- ខ្ញុំមិនអាច build/សាកល្បង APK ផ្ទាល់ក្នុងនេះបានទេ ព្រោះ environment នេះ
  គ្មាន Android SDK និង internet — repo + workflow ខាងលើគឺជាវិធីដែល
  verified ច្បាស់លាស់តាម structure របស់ nodejs-mobile-cordova, ប៉ុន្តែ
  សូមសាកល្បង build ម្ដងមើលជាមុន។
