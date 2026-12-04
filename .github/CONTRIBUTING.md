# Contributing to Party Quiz

Party Quiz is a Homey SDK 3 application. Contributions should preserve the existing
quiz functionality and keep all administrator pages secure.

## Development

```sh
npm install
npm run build:manifest
npm run check:release
npm run test:unit
npm run test:backup
npm run test:e2e
```

Run changes against both Dutch and English interfaces. Do not commit credentials,
VAPID private keys, player names, password hashes, push subscriptions or private
quiz content.

## Bug reports and feature requests

Use the GitHub issue forms for reproducible bug reports and feature proposals.
Search existing issues before opening a new one.
