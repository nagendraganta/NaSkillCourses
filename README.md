# NaSkillWeB — Firebase + Razorpay website update

This is the updated static website based on the existing NaSkillWeB design and seven course catalogue. It uses plain HTML, CSS and JavaScript modules. No npm, React or Vite.

## Required setup before testing checkout

1. Open `js/firebase-config.js` and replace all `REPLACE_...` values with the Web App config from the SAME Firebase project used by the NaSkill Android app. Do not paste service-account JSON or any private key here.
2. Enable Email/Password sign-in in Firebase Authentication. Add your website domain to Firebase Authentication > Settings > Authorized domains.
3. The course IDs in `js/courses.js` are `cybersecurity`, `java`, `javascript`, `web-technologies`, `python`, `sql-database`, and `aws-cloud`. For checkout, create corresponding documents with those exact IDs in Firestore collection `goods`, or change each course ID to its real Firestore `goods` document ID. Each document needs the fields used by the Worker, including the authoritative `price`, and should be available (`isAvailable` not false).
4. The browser sends only `{ "productId": course.id }` to the existing Worker. The Worker must fetch the product and price from Firestore itself; never trust a price supplied by the browser.
5. Confirm the deployed Cloudflare Worker allows your website origin in CORS and matches the Flutter code's contract:
   - `POST /create-order`, Bearer Firebase ID token, JSON `{ "productId": "<Firestore goods doc ID>" }`.
   - Response includes `{ "orderId": "...", "keyId": "...", "amount": 12345 }` (amount in paise).
   - `POST /verify-payment`, Bearer Firebase ID token, JSON `{ "razorpay_order_id": "...", "razorpay_payment_id": "...", "razorpay_signature": "..." }`.
   - Successful response includes `{ "success": true, "verified": true }` only after server-side signature verification.
6. Test with Razorpay test mode first. Use HTTPS hosting or VS Code Live Server; ES modules won't work reliably by opening the HTML file directly with `file://`.

## Important
- The Firebase Web API key is public app configuration, not a secret. Protect Firestore with Security Rules. Never expose Razorpay Key Secret, Firebase service-account JSON or Worker secrets in frontend files.
- Website checkout cannot be confirmed until the real Firebase config, Firestore course documents, Worker CORS and endpoint contract are configured and tested.
- Legal pages are starter text. Complete and review your actual business, refund and course-access policies before public launch.
