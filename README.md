<p align="center">
  <img src="icons/icon.svg" width="64" alt="Quick Search icon">
</p>

# Quick Search

A small browser extension to quickly look up selected text from the right-click menu.

<p align="center">
  <img src="images/demo.png" height="320" alt="Quick Search demo screenshot">
</p>

## Install

It works in Chrome-based browsers and Firefox. The code uses the `chrome.*` extension API, which Firefox also supports.

Download or clone this repository, then:

- **Chrome / Edge / Brave (123+):** open `chrome://extensions`, turn on Developer mode,
  click **Load unpacked** and pick this folder.
- **Firefox (121+):** open `about:debugging#/runtime/this-firefox`, click
  **Load Temporary Add-on** and pick `manifest.json`. It is removed when Firefox closes.

## Privacy

Your custom sites and settings are stored locally in the browser. Selected text is only sent to the site you pick.

## License

[MIT](LICENSE)
