# Simoder-SkipIntro

[![Download Latest (Nightly)](https://img.shields.io/github/last-commit/SimCity13-Modders/Simoder-SkipIntro/main?label=Download%20latest%20(nightly)&logo=github)](https://github.com/SimCity13-Modders/Simoder-SkipIntro/archive/refs/heads/main.zip)
[![Download Latest Release](https://img.shields.io/github/v/release/SimCity13-Modders/Simoder-SkipIntro?label=Download%20latest%20release&logo=github)](https://github.com/SimCity13-Modders/Simoder-SkipIntro/releases/latest)
[![Star](https://img.shields.io/github/stars/SimCity13-Modders/Simoder-SkipIntro?style=social)](https://github.com/SimCity13-Modders/Simoder-SkipIntro/stargazers)

**Simoder-SkipIntro** (`simoder.skip_intro`) is a lightweight, sandboxed **Luau** mod for **Simoder** that automatically skips the SimCity startup intro movies (EA / Maxis / expansion logos) and transitions directly toward the main menu.

It automates the **Simoder-Base `intro.skip` UI action** on enable. The skip capability itself stays in Simoder-Base, so the MCP tool `simcity_skip_intro` and the generic `ui-action` transport work without this mod; installing SkipIntro simply makes the skip happen automatically without any agent or user interaction.

## Dependencies & Requirements

- **Runtime**: [Simoder](https://github.com/SimCity13-Modders/Simoder) (`d3d9.dll`) Alpha 0.4.0 or newer.
- **Base Mod**: [Simoder-Base](https://github.com/SimCity13-Modders/Simoder-Base) (`mods/simoder.base`) Alpha 0.4.0 or newer, providing the generic `api.uiActions` facade and the `intro.skip` action.
- No `dev_ui` privileges and no native DLL trust approval are required.

## Installation

1. Install [Simoder](https://github.com/SimCity13-Modders/Simoder) and [Simoder-Base](https://github.com/SimCity13-Modders/Simoder-Base) Alpha 0.4.0.
2. Download `Simoder-SkipIntro` from the **Release** or **Nightly** badge above (or clone this repository).
3. Copy the mod folder into `<SimCity Install>\mods\simoder.skip_intro\`:

```text
<SimCity Install>/
  mods/
    simoder.skip_intro/
      mod.toml
      scripts/
        main.luau
```

4. Launch SimCity, open **Mods → Installed Mods** in the launcher, and click **Enable** on **Skip Intro**.

## How It Works

- On enable, `scripts/main.luau` calls `api.uiActions.set("intro.skip", true)` on the frozen per-mod API table.
- Simoder records the owner-bound UI action; Simoder-Base consumes it and applies the intro-skip behavior in the game page (`mSkipIntroMovie`, `gSessionManager.SetSkipMovie(true)`, `cCurtainUIHandler` bypass, and stopping an already-playing intro).
- When the mod is disabled or reloaded, Simoder revokes that mod's UI actions; the skip request disappears unless another active source (for example the MCP tool) still requests it.
- Pre-Alpha 0.4 builds that still expose the legacy `api.game.setSkipIntro` facade are supported through a compatibility fallback; Alpha 0.4 uses the generic `api.uiActions` path only.

## MCP and Automation

- `simcity_skip_intro` (MCP) requests Base's `intro.skip` action through the generic `ui-action` transport and is available **without** this mod.
- SkipIntro is the automation layer: enabling the mod requests the same Base action automatically, so the intro is skipped without agent or human input.

## Version History

- **1.1.0** — Alpha 0.4 compatibility: automates the Simoder-Base `intro.skip` UI action via `api.uiActions`; legacy `api.game.setSkipIntro` kept only as fallback for older builds.
- **1.0.0** — initial release for Simoder 0.3 using `api.game.setSkipIntro`.
