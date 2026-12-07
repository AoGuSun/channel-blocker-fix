# Channel Blocker (Fixed)

This is a modified build of [Channel Blocker](https://github.com/Time-Machine-Development/Channel-Blocker-Manifest-v3)
(Chrome Web Store ID `nfkmalbckemmklibjddenhnofgnfcdfp`, originally v3.0.5 by Time Machine Development).

It is a local fix for YouTube's 2026 DOM changes and is **not** affiliated with the original author.

## What is fixed

- YouTube 2026 search DOM: `yt-lockup-view-model` cards are now hidden by blocklist and carry the native "X" block button.
- Shelf headers: "Latest from ...", "Latest posts from ..." and "Latest Shorts from ..." shelves are filtered by the blocklist.
- Generic "Shorts" search shelves can be hidden via the **Hide Shorts** settings page (toggle, on by default).
- Compatibility with translation extensions (e.g. 沉浸式翻译): channel names are read from `title`/`alt` attributes so translated visible text cannot break matching.
- Settings page: full English/Chinese UI toggle (follows browser language by default, remembers your choice).

## Installation

1. Open `chrome://extensions` and enable **Developer mode**.
2. Choose **Load unpacked** and select this directory.
3. Disable the Chrome Web Store version to avoid duplicate buttons.

The original 1138-channel blocklist is bundled in `service-worker/builtinChannels.js`, so it works out of the box.

## License

New BSD (3-clause). See [LICENSE.txt](./LICENSE.txt). Original copyright (c) 2024 Time Machine Development.
