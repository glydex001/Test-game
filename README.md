# Glyde-X Racing 🏁

An endless-driving game for Android, made for a 5-year-old. Real car models, real-looking roads and
scenery, no music, no people, no violence — bumps just slow you down. Everything is unlocked from the start.

Presented by **Glyde-X Recliners — Comfort in Motion**.

## Getting the app

Every push to `main` builds a signed APK automatically (see **Actions** / **Releases**).
Download the newest `GlydeXRacing-v1.N.apk` from the Releases page onto the phone and open it.

## Playing

- Landscape only. Steering wheel (drag to turn, springs back), **GO** and **STOP** pedals, 📣 horn, ⚡ boost (on the left, next to the wheel, so it works while the right thumb holds GO), 🎥 changes camera,
  📸 takes a photo (saved to the phone's Pictures/Glyde-X Racing album). The garage has a 🎡/🕹️ switch to use big ◀ ▶ buttons instead of the wheel.
- Driving (v2): a proper tyre model — grip that peaks and then lets go, weight moving to the nose under braking and to the
  tail under power, a six-speed gearbox with real revs (the engine sound follows them, with exhaust pops on hard upshifts),
  speed-sensitive steering, automatic counter-steer and spin protection so a child can still drive it. Turn hard and tap
  STOP at speed to slide the tail out (tyre smoke and skid marks). Brake lights, gear display, and a chase camera on a spring
  that swings out in a slide, pulls back under power and sinks under braking.
- Things to do: ⭐ stars to collect along the road, and missions (collect stars, reach a speed, pass cars, races, speed traps,
  drifts, close passes, combos, drive to a place in Lenasia, deliver a Glyde-X recliner and park it in the bay).
  Stars and missions earn stickers in the 📒 sticker book. Progress is saved on the phone.
- Combo: drifts, close passes, jumps, boost pads, overtakes and speed traps in a row build a combo (×1 up to ×5) that banks
  into stars after a few seconds — a crash loses it.
- Races: 3-2-1-GO against a navy rival car of about the same speed — to a chequered arch 1.4 km ahead on the open roads, or
  through the streets to a place in Lenasia. The rival slows for bends, dodges traffic and keeps it close.
- Speed traps (open roads): drive through the gantry fast for ⭐ / ⭐⭐ / ⭐⭐⭐ (based on your car's top speed).
- Deliveries end in a parking bay with cones at the customer's house: stop in it, lined up, for a parking bonus.
- Garage: swipe through the 26 cars (🐢 gentle ones like the VW Kombi and Beetle up to ⚡ hypercars like the Koenigsegg Jesko) with ‹ ›, pick a colour, pick a world (country / desert / city / snow / **Lenasia**)
  and weather (day / sunset / night / rain), toggle traffic, sound, tilt-to-steer and 🔋 eco mode (30 fps, cooler phone;
  ✨ turns the full graphics back on).
- ❚❚ pauses (also the phone's back button); switching apps pauses automatically.
- Lenasia mode is a free-roam map of the real suburb built from OpenStreetMap data (`app/src/main/assets/www/lenasia.json`,
  made by `game/tools/osm2map.mjs` from an OSM export) with every real building outline from satellite data (`lenasia-bld.json`).
  You start at the Engen garage on Flamingo Street; the mini-map shows streets and landmarks. The Glyde-X showroom stands
  at its real address (1B Louis Industrial Road, Eikenhof), and the masjids, mall entrances and big double-storey houses are
  real 3D models placed on their footprints.
- Grass and sand: the car keeps rolling at a good pace (about half its top speed), a bit slidier, with a gentle rumble. Lenasia streets are drawn wider than the bare tarmac so they are easier to stay on.
- Islamic touches: the travelling dua (Subhanalladhi sakhkhara lana hadha…) is shown and read aloud before every drive — in Arabic when the phone has an Arabic voice — tap **Bismillah** to go; the Durood "Sallallahu alaihi wasallam"
  when you pass a masjid; "Alhamdulillah" when a mission is done.
- Learning for a 5-year-old (🗣️ voice can be switched off in the garage): the phone reads out car names, colours, street names,
  counts the stars, each mission teaches a letter ("M is for Masjid"), and traffic lights teach red = STOP / green = GO
  (a proper stop at a red light earns 5 stars; traffic cars stop at red lights too).
- Boost pads: drive over the glowing ⚡ arrows on the road for a zoom. Yellow jump ramps on the open roads (country / desert / city / snow).
- Lenasia missions stay close by (150–650 m): drive to a place, fetch a recliner from the Glyde-X van and deliver it, race a rival
  to a place, collect the stars on a street, a timed dash — with floating gold arrows along the streets (and a gold line on the mini-map)
  that lead the way. Honk near a car and it beeps back and hurries off.
- Landmark 3D models: masjids, mall entrances, schools, petrol stations, the big double-storey houses and the
  Glyde-X showroom; seven house facade looks.
- Content rule: no churches or temples anywhere in the game — not as models, names, map pins or street names
  (`game/tools/osm2map.mjs` drops them when the map is rebuilt).

## Testing

`cd game && npm install && npm test` (set `CHROME=` to a Chrome binary if needed) runs a touch-input test loop: it opens the game in headless Chrome, presses the real
on-screen controls with emulated fingers (wheel, pedals, buttons, two fingers at once) and checks the car reacts correctly, plus the combo, drifting, speed traps, races and parking.
`node test/look.mjs` and `node test/features.mjs` take full-graphics screenshots.
`npm run shots` takes screenshots of a few setups.

## Project layout

- `app/` — the Android wrapper (a full-screen WebView that runs the game from `app/src/main/assets/www`).
- `game/` — the game's source (Three.js). `game/src` is the code, `game/tools` are the asset-preparation scripts
  (car model pipeline, texture keying, billboards). The playable bundle lives in `app/src/main/assets/www`.
  Rebuild it with `cd game && npm install && npm run build`.
- `signing/kidcars.jks` — the app signing key (so updates install over older versions).

## Credits

Car models (CC-BY / MIT, used with attribution):
- v2 cars (Sketchfab, CC BY 4.0, found via github.com/pedrosoandre/carros): "VW Kombi 1969 LowPoly" — Scuderia Morello; "1963 Volkswagen Beetle" — aleksey.matveenko;
  "RENAULT KWID" — rmihir560; "Toyota Corolla (KE80)" — PHAC; "Suzuki Swift" — Casacade Models; "Ford Ranger Next-Gen 2023 Sport" — Asadawut.Kaewma;
  "2016 Volkswagen Polo" — BHP3D; "Rolls Royce Cullinan" — NewViStudios; "Porsche 911 GT3" — ChevroletSS; "Pagani Huayra [Free]" — Black Snow;
  "2023 Bugatti Chiron Profilee" — DisneyCars; "2020 Koenigsegg Jesko" — Ddiaz Design. Prepared with `game/tools/prep-cars.mjs` (tools/newcars.json).
- Ferrari 458 — three.js example asset
- Lamborghini Aventador — github.com/aaronbernath143/3D-car-model (MIT)
- Lamborghini Urus, Peugeot 3008 — github.com/nhunguyendev/Threejs-3D-models-GLTF-loader (Sketchfab, CC-BY)
- Porsche 911 930 Turbo — github.com/UtkarshPathrabe (MIT)
- Aston Martin Valhalla — github.com/Rabby567/3D_Car_Website
- Tesla Model 3 — "Tesla 2018 Model 3" by Ameer Studio on Sketchfab (CC-BY)
- Bugatti Bolide 2024, Ford GT40 Mark II, Tesla Roadster 2020, Dodge Challenger RT, Lancia 037 Stradale — vecarz on Sketchfab (CC-BY 4.0)
- Ferrari 599 GTO — Black Snow on Sketchfab (CC-BY 4.0)
- Nissan GT-R R35 — Ciasny on Sketchfab (CC-BY 4.0)

Textures, backdrops and the Lenasia landmark 3D models (masjid, mall entrances, school, petrol station, double-storey house, Glyde-X showroom) generated with Higgsfield (nano_banana references → SAM 3 3D), prepared with `game/tools/prep-landmarks.mjs`. Built with three.js.
Lenasia street furniture (traffic lights, stop signs, humps, street names) and suburb boundaries come from OpenStreetMap tags.
Map data © OpenStreetMap contributors, ODbL.
Building footprints in Lenasia from the Google Open Buildings dataset (CC BY 4.0), clipped with `game/tools/clip-buildings.py`.
