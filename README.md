# Antares Nightly

Automated **nightly** builds of [Antares SQL](https://github.com/antares-sql/antares), built every night from the `develop` branch (only when there are new commits).

> [!WARNING]
> These are **untested** development builds: they may be unstable or lose data. For everyday use, download the stable version from [antares-sql/antares](https://github.com/antares-sql/antares/releases).

## What's here

- Windows installer (NSIS `.exe`), Linux x64 AppImage and macOS `.dmg` for Intel (`x64`) and Apple Silicon (`arm64`), in the [Releases](../../releases).
- macOS builds are not notarized: after the first launch attempt, open them from *System Settings → Privacy & Security → Open Anyway*. They do not auto-update: download each new nightly by hand.
- The latest 10 nightlies; older ones are deleted automatically.

**Antares Nightly** is a separate app from stable and beta: it has its own name, an inverted icon and its own settings. It installs side by side with the stable version and auto-updates only to newer nightlies.

## How it works

The [`nightly.yml`](.github/workflows/nightly.yml) workflow runs every night at 02:00 UTC (or manually from *Actions → Nightly → Run workflow*, with `force` to build even without new commits):

1. compares the `develop` HEAD with the SHA stored in [`last-sha`](last-sha);
2. if it changed, checks out that commit, inverts the icon colors and sets the version to `X.Y.Z-nightly.<run>`;
3. builds Windows, Linux and macOS with a dedicated `appId` and name;
4. publishes the release in this repo and updates `last-sha`. If a platform fails to build, the release comes out without it and says so in the notes: *Re-run failed jobs* on the same run, within a day, adds it.

The build itself lives in the reusable [`build.yml`](.github/workflows/build.yml) workflow.

### Manual builds

[`manual-build.yml`](.github/workflows/manual-build.yml) (*Actions → Manual build → Run workflow*) builds any branch, tag or commit of Antares and attaches the installers to the workflow run as **artifacts**, without creating a release or touching `last-sha`. Manual builds are versioned `X.Y.Z-nightly.0.manual.<run>`, so once installed they auto-update to the next nightly release.

## Reporting bugs

This repo contains no Antares code: report bugs on [antares-sql/antares](https://github.com/antares-sql/antares/issues), including the commit SHA shown in the release notes.
