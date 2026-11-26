# KHQR Pay — វេបសាយបង្កើត QR ទទួលប្រាក់ Bakong

ដំណើរការ: `npm install` រួច `node index.js` (អាន `.env` ដោយខ្លួនឯង · Panel Apsara ប្រើបានតែម្ដង)

## របៀបប្រើ
1. អ្នកទិញបញ្ចូលទឹកប្រាក់ (USD ឬ រៀល) → ចុច **បង្កើត QR**
2. ស្កេនជាមួយកម្មវិធីធនាគារ → ទំព័រប្តូរទៅ "ទទួលបានការបង់ប្រាក់" ដោយស្វ័យប្រវត្តិ
3. QR ផុតកំណត់តាម `SHOP_EXPIRE_MINUTES` (លំនាំដើម ១០ នាទី)

## ទំព័រ និង API
- `/` ទំព័រសំខាន់ · `/admin` មើលប្រតិបត្តិការ (ត្រូវការ `ADMIN_TOKEN` ≥ ១៦ តួអក្សរ)
- `POST /api/v1/qr` `{amount, currency:"USD"|"KHR", note}` · `GET /api/v1/qr/:id`
- ប្រព័ន្ធផ្ទៀងផ្ទាត់ គណនីអ្នកទទួល + រូបិយប័ណ្ណ + ទឹកប្រាក់ តាម Bakong API មុនកំណត់ថា "បង់រួច"

## .env សំខាន់ៗ
`PORT` (ត្រូវដូច port Apsara), `BAKONG_ACCOUNT_ID`, `BAKONG_TOKEN` (ឬ `BAKONG_EMAIL` សម្រាប់ renew ស្វ័យប្រវត្តិ),
`SHOP_MERCHANT_NAME` (ឈ្មោះដែលបង្ហាញក្នុងកម្មវិធីធនាគារ), `SITE_TITLE`, `ADMIN_TOKEN`

កែរូបរាងវេបសាយ៖ កែ `public/index.html`។

## កាត KHQR (តាម KHQR Branding Guideline)
សមាមាត្រ 20:29 · header 12% · margin ឆ្វេង-ស្តាំ 10% / លើ-ក្រោម 8% · ឈ្មោះ 3% · ទឹកប្រាក់ 6.5% · រូបិយប័ណ្ណ 3% (នៃកម្ពស់កាត) ·
Nunito Sans · align ឆ្វេង · shadow `0 0 16px #000 10%` · ពណ៌ `#E1232E`។ ព័ត៌មានបន្ថែម (ម៉ោង, ចំណាំ, ប៊ូតុង) នៅក្រៅកាត។
**Logo ផ្លូវការ៖** `public/khqr-logo.png` (ពណ៌ស សម្រាប់ header ក្រហម) និង `public/khqr-logo-red.png` (ពណ៌ក្រហម សម្រាប់ផ្ទៃស) — កាត និងរូប PNG ប្រើវាដោយស្វ័យប្រវត្តិ។

**Font:** កាត KHQR (និងវេបសាយទាំងមូល) ប្រើ **Nunito Sans** តាម spec។ ផ្ទុកពី `public/fonts/NunitoSans.ttf` (កុំលុប)។ អក្សរខ្មែរប្រើ Noto Sans Khmer ជំនួស ព្រោះ Nunito Sans គ្មានអក្សរខ្មែរ។
