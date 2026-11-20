// Replaces next/dist/build/polyfills/polyfill-module with an empty module.
// Every API it polyfills (Array#at/flat/flatMap, Object.fromEntries/hasOwn, String#trimStart/trimEnd)
// is native in Next 16's supported browsers (Chrome/Edge/Firefox 111+, Safari 16.4+), so on the
// client it is ~14 KiB of dead weight that Lighthouse flags as "Legacy JavaScript".
module.exports = function () {
  return "";
};
