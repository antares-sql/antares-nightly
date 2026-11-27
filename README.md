# Antares Nightly

Build **nightly** automatiche di [Antares SQL](https://github.com/antares-sql/antares), generate ogni notte dal branch `develop` (solo se ci sono commit nuovi).

> [!WARNING]
> Sono build di sviluppo **non testate** e possono essere instabili o perdere dati. Per l'uso quotidiano scarica la versione stabile da [antares-sql/antares](https://github.com/antares-sql/antares/releases).

## Cosa contiene

- Installer Windows (NSIS `.exe`) e AppImage Linux x64, nelle [Releases](../../releases).
- Le ultime 10 nightly; quelle più vecchie vengono eliminate.

**Antares Nightly** è un'app separata dalla stable e dalla beta: ha un nome, un'icona (in negativo) e impostazioni proprie, si installa accanto alla stable e si aggiorna automaticamente solo tra nightly.

## Come funziona

Il workflow [`nightly.yml`](.github/workflows/nightly.yml) gira ogni notte alle 02:00 UTC (o a mano da *Actions → Nightly → Run workflow*, con `force` per buildare anche senza commit nuovi):

1. confronta l'HEAD di `develop` con lo SHA salvato in [`last-sha`](last-sha);
2. se è cambiato, fa checkout di quel commit, inverte i colori delle icone e imposta la versione `X.Y.Z-nightly.<run>`;
3. builda Windows e Linux con `appId` e nome dedicati;
4. pubblica la release in questo repo e aggiorna `last-sha`.

Questo repo non contiene codice di Antares: segnala i bug su [antares-sql/antares](https://github.com/antares-sql/antares/issues), indicando lo SHA del commit riportato nella release.
