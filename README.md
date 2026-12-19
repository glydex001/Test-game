# Glyde-X Racing

An open-world driving game for Android. Free roam a whole bay — city, suburbs, coast, mountain pass,
desert, farms and a race circuit — or take on races, time trials, recliner deliveries and good deeds.
No music, no people or animals shown anywhere, no violence: a bump only slows you down.

Presented by **Glyde-X Recliners — Comfort in Motion**.

## Getting the app

Every push to `main` builds a signed APK automatically. Download the newest `GlydeXRacing-v3.N.apk`
from the **Releases** page onto the phone and open it. It installs over the older versions
(same app, same signing key).

## What is in it (v3)

- **Free roam** over about 33 km of road in Glyde Bay: ring expressway, city grid with boulevards,
  the An-Noor suburb, industrial area with the Glyde-X factory, the Glyde-X showroom, the raceway,
  a mountain pass with a summit prayer place, a desert road with an oasis, farms and gravel tracks,
  a lighthouse and four bridges. Stars to collect along every road, places to discover, a mini-map.
- **26 real cars** in five classes, from the VW Kombi and Beetle to the Bugatti Bolide, each with its own
  weight, power, top speed, grip and engine sound; 16 paint colours.
- **Races** against up to five rivals (circuit, city, coast, mountain pass, ring road, desert strip),
  **time trials** (gravel rally, hot lap), **deliveries** (carry a recliner gently — the
  "Comfort in Motion" meter), **good deeds** (Sadaqah run, Jumu'ah on time, water for the travellers)
  and a tour of the four masjids.
- **Everyday traffic** that keeps left, waits behind you and hoots back. Can be switched off.
- **Driving**: a real physics car — suspension on each wheel, tyres that grip and then let go,
  engine and gearbox, air drag, nitro boost — with three help levels (Easy / Normal / Pro).
  Steering wheel, arrows or tilt; GO and STOP on the right, boost and hooter on the left.
  Bluetooth controllers and keyboards work too.
- **Islamic touches**: the travel dua shown (Arabic, how to say it, meaning) before a drive — tap
  *Bismillah — Drive*; the Durood when you pass a masjid; Alhamdulillah / Masha Allah / Subhan Allah
  moments; five skies named after the prayer times (Fajr, Dhuhr, Asr, Maghrib, Isha).
  All masjids face the same way. No churches or temples anywhere. No people or animals are drawn —
  car windows are dark and every car is empty.
- **No music.** Engine, tyres, wind, rain, sea and button sounds only. Sound can be switched off.
- **Phone friendly**: three graphics levels (Cool phone / Balanced / Best), pauses when you leave the
  app or press Back, progress saved on the phone.

## Voice

Without recordings the phone's own voice reads the duas (in Arabic when the phone has an Arabic voice).
To use a real recording instead, add MP3 files named `dua.mp3`, `durood.mp3`, `bismillah.mp3`,
`alhamdulillah.mp3`, `mashaallah.mp3`, `subhanallah.mp3`, `inshaallah.mp3`, `jazakallah.mp3` to
`game/assets/audio/voice/`. A recording always wins over the phone voice.

## Project layout

- `game/` — the game, a [Godot 4.6](https://godotengine.org) project (Mobile renderer, Jolt physics).
  `game/src` is the code, `game/shaders` the materials, `game/assets` pictures, sounds and fonts.
  The world is built by code when a drive starts (`game/src/world`).
- `assets_src/cars/` — the car models, stored compressed. `tools/prep-cars.mjs` unpacks and lightens
  them into `game/assets/cars/` (not kept in git).
- `tools/tune_imports.py` — sets the pictures to phone-friendly compression after the first import.
- `tools/make_audio.py` — makes every sound in the game from maths (no samples, no music).
- `.github/workflows/build-apk.yml` — builds and signs the APK and publishes the release.
- `signing/kidcars.jks` — the app signing key (so updates install over older versions).

To build on a computer: install Godot 4.6.3 and Node 22, then

```
cd tools && npm install && npm run cars
cd .. && godot --headless --path game --import
python3 tools/tune_imports.py game && godot --headless --path game --import
```

and open `game/` in Godot.

## Credits

Car models (CC-BY / MIT, used with attribution):
- Sketchfab, CC BY 4.0, found via github.com/pedrosoandre/carros: "VW Kombi 1969 LowPoly" — Scuderia Morello;
  "1963 Volkswagen Beetle" — aleksey.matveenko; "RENAULT KWID" — rmihir560; "Toyota Corolla (KE80)" — PHAC;
  "Suzuki Swift" — Casacade Models; "Ford Ranger Next-Gen 2023 Sport" — Asadawut.Kaewma;
  "2016 Volkswagen Polo" — BHP3D; "Rolls Royce Cullinan" — NewViStudios; "Porsche 911 GT3" — ChevroletSS;
  "Pagani Huayra [Free]" — Black Snow; "2023 Bugatti Chiron Profilee" — DisneyCars;
  "2020 Koenigsegg Jesko" — Ddiaz Design.
- Ferrari 458 — three.js example asset
- Lamborghini Aventador — github.com/aaronbernath143/3D-car-model (MIT)
- Lamborghini Urus, Peugeot 3008 — github.com/nhunguyendev/Threejs-3D-models-GLTF-loader (Sketchfab, CC-BY)
- Porsche 911 930 Turbo — github.com/UtkarshPathrabe (MIT)
- Aston Martin Valhalla — github.com/Rabby567/3D_Car_Website
- Tesla Model 3 — "Tesla 2018 Model 3" by Ameer Studio on Sketchfab (CC-BY)
- Bugatti Bolide 2024, Ford GT40 Mark II, Tesla Roadster 2020, Dodge Challenger RT, Lancia 037 Stradale —
  vecarz on Sketchfab (CC-BY 4.0)
- Ferrari 599 GTO — Black Snow on Sketchfab (CC-BY 4.0)
- Nissan GT-R R35 — Ciasny on Sketchfab (CC-BY 4.0)

Ground, wall and billboard pictures carried over from v2 (made with Higgsfield). Fonts: Poppins and Amiri
(SIL Open Font License). Built with the Godot Engine (MIT).

The v2 game (three.js in a web view, with the Lenasia street map) is kept in the git history before the
`v3` commits.
