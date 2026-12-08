# URL Editor

Edit URLs graphically at component level or whole string.

![demo-video](https://user-images.githubusercontent.com/1829589/77241986-26530000-6c3d-11ea-957c-782a28747034.gif)

`master` branch is deployed to [`url-editor.koharakazuya.net`](https://url-editor.koharakazuya.net/)

## Development

Use Node.js 22.12 or later (`nvm use` selects Node.js 22).

```sh
npm ci
npm start       # Start the Vite development server
npm run lint    # Check TypeScript
npm run build   # Build prerendered HTML, assets, and the offline service worker
npm test        # Run the Cypress specs in Chrome and Firefox
npm audit       # Audit application and development dependencies
```

Amplify publishes the files in `build/`. To check offline behavior locally,
run `npm run build` and then `npm run preview`; Vite does not register the
service worker in development mode.
