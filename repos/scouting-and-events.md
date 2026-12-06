# FRC 2713 scouting and event repos

Match scouting capture, scouting transport, and event displays.

## Public repos

- **QRScout** (Config-driven FRC match scouting PWA with QR export, Vite + React 18 + TypeScript + Zustand, public): `../QRScout`. Clone from `https://github.com/FRC2713/QRScout.git` if missing. Read `README.md` (and `CLAUDE.md` if present). Always run `npm run schema` after editing `BaseInputProps.ts` and bump the Zustand `persist` version when changing persisted state shape.
- **hawk-net** (Offline BLE-only peer-to-peer JSON gossip sync library for Android, Kotlin + Room + JitPack, public): `../hawk-net`. Clone from `https://github.com/FRC2713/hawk-net.git` if missing. Consumed via JitPack as `com.github.FRC2713.hawk-net:hawk-net:<tag>`. Read `AGENTS.md`, `README.md`, `PROTOCOL.md`, and `GLOSSARY.md` first. Never create ADRs in this repo.
- **rumble-display** (Nexus-inspired display for current match state at Red Hawk Rumble, TypeScript, public): `../rumble-display`. Clone from `https://github.com/FRC2713/rumble-display.git` if missing.
- **noreaster** (Website for managing teams and alliances at The Nor'easter, TypeScript, public): `../noreaster`. Clone from `https://github.com/FRC2713/noreaster.git` if missing.

## Private repos

These require `FRC2713` GitHub org access. Read each repo's own docs once cloned.

- **2026_scouting_android** (Android scouting app for the 2026 FRC game, private): `../2026_scouting_android`. Remote: `https://github.com/FRC2713/2026_scouting_android.git`.
- **bitscout** (Scouting transport design repo, private): `../bitscout`. Remote: `https://github.com/FRC2713/bitscout.git`.
