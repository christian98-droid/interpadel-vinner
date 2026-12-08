# Interpadel Oslo – vinnerbilder

Opplastingsside for ambassadørene. Bildet lages som story i nettleseren og sendes til Supabase-funksjonen `vinner`, som planlegger det på Interpadel Oslo via Buffer 2 minutter fram (så det kan angres).

- `ansikt/`: ansiktsgjenkjenning som kjører i nettleseren ([@vladmandic/face-api](https://github.com/vladmandic/face-api) 1.7.14, MIT, tiny face detector). Brukes til automatisk utsnitt; bildet sendes ingen steder for dette.
- `manifest.webmanifest`, `sw.js`, `ikon-*.png`: gjør siden installerbar på hjemskjermen.
- Dagens vinnerbaner hentes fra den offentlige Matchi-siden via funksjonen (`?handling=dagens`).
