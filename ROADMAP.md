# Bo Sewana (බෝ සෙවණ) roadmap

An easy-to-use Sinhala Buddhist app for people aged 40 and over. Android first, iOS later.

Update this file in every commit that moves a phase forward.

| Phase | Status |
|---|---|
| 1. Foundation | Done |
| 2. Gathas | 4 recordings in, text needs a monk's check |
| 3. Kavi bana and pirith audio | 18 recordings in, more needed |
| 4. Poya days | Done for Android |
| 5. Map and wallpapers | Done for Android |
| 6. Books | Two gatha books done |
| 7. Play Store release | Next |
| 8. iOS | Later |

## 1. Foundation

- [x] Expo app, theme, Sinhala fonts, white for everyone (no dark mode)
- [x] New logo, app icon and white splash screen from the brand kit, with the leaf lifting off the page
- [x] Settings redesigned in cards, with the space each kind of download uses
- [x] The page blurs and darkens behind the open side menu
- [x] Every button at least 48 dp
- [x] Splash screen, drawer, page transitions, home screen
- [x] Bottom bar with four labelled tabs and a play button in the middle, on every page
- [x] Middle button goes home on gatha, kavi bana and pirith pages, where the mini-player has its own play button
- [x] Speed: a shorter logo animation at start, and no ads to load
- [x] Speed: only the cards that change redraw while audio plays, and less work at start
- [x] Bottom bar redesigned: one red button, plain tabs with the open one in red, and a rounded mini-player
- [x] Front page as a masonry grid of eight scenes that fit one screen, with opening and press animations
- [x] A picture for each Poya on the front page and Poya page, changing by date
- [x] Supplied artwork on the front page, compressed from 12 MB to 0.2 MB
- [x] Gatha, kavi bana and book pictures redrawn to match the front page
- [x] Cards and the play icon stay visible even if an animation does not run
- [x] Full redesign: Vesak thorana look, card front page with a greeting, new icon and splash
- [x] Daily gatha and 6.30 am reminder
- [x] Ads turned off for the closed test, with one switch in `src/lib/ads-on.ts`
- [x] AdMob test ads: a labelled banner above the bottom bar, one ad card among the කවි බණ and පිරිත් cards
- [x] Optional video ad in settings that removes all ads for 3 hours
- [x] Firebase Analytics and Crashlytics added
- [x] Analytics uploads accepted by Google
- [ ] See the events in the Firebase dashboard
- [ ] Confirm that a test crash arrives in Crashlytics

## 2. Gathas

- [x] ගාථා page shows only supplied recordings, like කවි බණ: 4 so far, enhanced and compressed, streamed from R2
- [x] Gatha texts with Sinhala meanings, in the two gatha books and the daily gatha
- [x] Text-size buttons that remember the choice
- [x] Sample tone removed
- [ ] Pali and meanings checked by a monk or Pali scholar

## 3. Kavi bana and pirith audio

- [x] Player with play, pause, skip and seek
- [x] Player redesigned as one white page that never scrolls, with cards to match
- [x] Pirith page redesigned: a pirith for today, eight filters, the 12 recorded pirith, and the other 45 marked ළඟදීම
- [x] Supplied pictures for the 12 main pirith
- [x] First 12 pirith recordings, evened out in volume and hosted on Cloudflare R2
- [x] First two kavi bana, by Badulle Samitha Thero, with their own pictures
- [x] Four more kavi bana, by Matale Sumangala, Nawagaththegama Siri Sugatha and Pannipitiye Suseela Theros
- [ ] Permission and credits for the 12 pirith and 6 kavi bana recordings
- [x] Audio and wallpapers from our own address, bosewana.infiax.com
- [x] Carry on from where the listener stopped
- [x] Mini-player above the bottom bar, with a close button
- [x] Download for offline listening
- [x] Background play and lock-screen controls
- [ ] Add licensed recordings of the other 45 pirith

## 4. Poya days

- [x] 2027 Poya dates and next-Poya screen
- [x] Reminder the evening before each Poya day
- [x] Home-screen widget for Android, with the coming Poya's picture behind it
- [ ] Compare the dates with the printed gazette (2493/05)
- [ ] Add 2028 dates once they are gazetted, before December 2027

## 5. Map and wallpapers

- [x] OpenStreetMap of Sri Lanka with 30 well-known Buddhist places and directions
- [x] 13 wallpapers in 4K from R2, uncompressed, with buttons for the home and lock screens
- [ ] Place descriptions checked by someone who knows the history

## 6. Books

- [x] Two gatha books, with text-size buttons (the three bana stories were removed)
- [x] පූජා ගාථා පොත in five chapters, with a contents page
- [x] Pages turn like paper, with the ඊළඟ button or a swipe
- [ ] More books
- [ ] Videos (the front page card says coming soon)

## 7. Play Store release

- [x] Share button for audio, gathas, books and wallpapers, with a web page behind every link
- [x] Play signing key in `docs/.well-known/assetlinks.json`, so shared links open straight in the app
- [x] Share screen closes with a drag down
- [x] Picture cards for sharing, with the verse, the app's name and the link
- [x] Clear downloads in settings
- [x] Privacy, ads, terms, data deletion, contact, credits and about pages in the app, stored on the phone
- [x] Privacy, terms and about in the side menu
- [x] Same pages published at https://bosewana.web.app for Play Console
- [x] Contact email, phone and website
- [x] Security check: no keys in the Git history, no known vulnerable packages, no backup of app data to Google Drive, and no permission to draw over other apps
- [ ] After the closed test: real AdMob IDs and consent message, then ads back on
- [ ] Play data-safety form
- [ ] Test on real phones with people aged 40 and over
- [x] Signed .aab and .apk, checked against Google Play's 16 KB rule
- [x] Store screenshots, feature graphic and promo video, made from the signed app
- [x] Store listing drafted in Play Console in English and Sinhala, with phone and tablet screenshots (text in `store/listing`)
- [x] Upload the .aab to the closed test draft
- [x] Choose countries and testers for the closed test
- [ ] Send the closed test for review, then run it with at least 12 testers for 14 days
- [x] App content forms: content rating (3+), data safety, advertising ID and the rest
- [ ] When ads are turned on: update the Ads, Advertising ID and Data safety forms

## 8. iOS

- [ ] iOS Firebase and AdMob setup
- [ ] iOS build, widget and App Store release

## Future updates

- [ ] More places, with a detailed page for each: pictures, history and how to get there ([#60](https://github.com/harindujayakody/bo-sewana/issues/60))
- [ ] Listening collections of 15 minutes to 8 hours ([#20](https://github.com/harindujayakody/bo-sewana/issues/20))
