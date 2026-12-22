# Hack Night sandbox

A small browser sandbox built as a static site. Serve this directory with any static file server, for example `npx serve .`, then open the URL it prints. The site uses Three.js from a CDN, so the browser needs network access to load it.

Move with WASD or the arrow keys. Drag the mouse over the world to rotate the third-person camera. The request box is present, but `REQUEST_URL` is empty until a request service is connected.

## Features

Each feature lives in one ES module at `features/<id>.js` and has this default export:

```js
export default function init({ THREE, scene, world, player }) {
  return {
    update(dt) {
      // Optional per-frame behavior; dt is in seconds.
    },
  };
}
```

Add the file and an entry to `features.json`:

```json
{ "id": "example-tree", "file": "features/example-tree.js", "title": "Tree", "requestedBy": "system" }
```

The registry is an array of these entries. The browser checks it every `POLL_MS` milliseconds (5 seconds by default). New entries load without a page refresh. Each ID loads once per page session. A failed feature is shown in the status line and retried on a later poll.

To connect requests later, set `REQUEST_URL` in `src/config.js`. The form then POSTs JSON containing `request` and a persistent random `player_id` to that URL. This repository does not include a request service.

Run the repository checks with `node --test` in an environment with Node.js. The site itself has no build step or runtime npm dependencies.
