# Base64-decoded assets

This folder contains the assets extracted from `index_under_15m_fixed.html`.

## Folders

- `css/` — decoded CSS with references to the separate image files.
- `javascript/` — the two decoded JavaScript data-URI payloads.
- `images/` — PNGs extracted from the CSS and UnityLoader JavaScript.
- `unityweb/` — exact bytes produced by Base64-decoding the five Unity resource data URIs.
- `unity-uncompressed/` — additional gzip-decompressed versions of the gzip-wrapped Unity resources.
- `unity-data-archive/` — the nine individual files unpacked from `slope.data.unityweb`.
- `config/` — readable Unity config JSON with resource values replaced by extracted file paths.
- `raw/` — the gzip bytes produced by decoding the outer `atob()` Base64 string.
- `MANIFEST.json` — byte counts, SHA-256 hashes, and extraction notes.

## Important notes

The `*.unityweb` files preserve the original Base64-decoded bytes. The extra files in `unity-uncompressed/` are provided for easier inspection; they are not replacements for the original `.unityweb` wrappers when using UnityLoader.

The original config referenced `slope_code.unityweb` through `asmCodeUrl`, but that resource was not embedded in the supplied HTML as Base64, so it cannot be extracted from this source.

The JavaScript loader is preserved as decoded source; its inline image URLs have been replaced with paths in `images/`. Those paths are intended to resolve from an HTML page at the project root.
