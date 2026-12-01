DOLLISH BEAUTY WEBSITE PREVIEW

FILES
- index.html: Website content and sections
- styles.css: Responsive minimal-luxury styling
- script.js: Mobile navigation, service selection, product enquiries and booking enquiry form

HOW TO PREVIEW
1. Extract the ZIP folder.
2. Open index.html in a modern browser. An internet connection is needed for Google Fonts and remote placeholder photography.

BEFORE PUBLISHING
1. Replace the sample/stock photographs with your own Dollish Beauty work and actual hair product photos. Ensure you have permission to use all photos.
2. Confirm current service prices and add product prices, stock details, product specifications and delivery/returns policies.
3. The appointment form currently creates a WhatsApp enquiry; it does not check calendar availability or automatically confirm appointments. For real online scheduling, connect Wix Bookings or another scheduling service.
4. Product enquiry buttons currently open WhatsApp. This is a storefront design preview, not a live shopping cart or payment checkout. Connect a supported e-commerce and payment provider (for example, verify Wix + Paystack availability and compatibility in Ghana) before accepting online payments.
5. Confirm that the WhatsApp number and social links are correct.
6. Add your business address or studio-location instructions, privacy policy, terms, booking policy, cancellation policy and mobile travel fees.
7. To publish, upload the files to a static host or rebuild the design in Wix. The site is not live on a public domain yet.

CONTACT LINKS INCLUDED
WhatsApp/Call: +233 535 889 669
Instagram: @dollish_beauty
TikTok: @dollish_gh
Snapchat: Dollishbyjustyn

NOTE
The website uses external Unsplash image URLs as visual placeholders. Replace them before launch with licensed/owned brand imagery.


OWNER CONTENT EDITOR (SETUP REQUIRED)
- A working browser editor is available at `admin.html`. It saves edits locally and can
  download an updated `cms-data.js` file for publishing. This local mode is not shared
  between devices or browsers.
- The public site is hosted on GitHub Pages. GitHub Pages cannot securely store an owner password or provide protected server-side editing by itself.
- The new `studio/` app uses Sanity Studio for authenticated content editing. Create/sign in to Sanity using the owner's Google account, and turn on Google's 2-Step Verification for that account. Do not put an owner password or API write token in website files.
- Create a Sanity project with a public `production` dataset. The public website uses only the project ID and published marketing content to read from it; private client or payment information must not be stored there.
- Copy `studio/.env.example` to `studio/.env` and put the Sanity project ID there as `SANITY_STUDIO_PROJECT_ID`. The project ID is public configuration, not a password. The `.env` file is ignored by Git.
- From `studio/`, run `npm install` and `npm run deploy`. When prompted, use the Studio hostname `dollishbeauty-admin`; if Sanity says it is already taken, choose another unique name and update `studio/sanity.cli.ts` and `cms-config.js` to match.
- Invite only the owner in Sanity Manage. Set `projectId` in `cms-config.js` to the same project ID, then publish the website changes to GitHub Pages.
- The Studio editor controls homepage copy, contact details, service prices, portfolio captions, and product details. Image fields accept a path in the site (such as `assets/ama.jpg`) or a full image URL.
- Initial website content is prefilled when the `dollishBeautySite` document is first created. Publish that document in the Studio for its content to appear on the public site. Future published edits appear on the site without a website rebuild.
- The previous browser-only content editor has been removed. The CMS configuration and hosted Studio are not active until a Sanity project is created and configured.
- Product cards are enquiries, not a live checkout. Connect an e-commerce/payment provider before taking payments online.
