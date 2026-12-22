import { POLL_MS } from './config.js';

export function createFeatureLoader({ THREE, scene, world, player, onLoaded, onError }) {
  const loaded = new Map();
  let polling = false;

  async function poll() {
    if (polling) return;
    polling = true;
    try {
      const response = await fetch('features.json?t=' + Date.now(), { cache: 'no-store' });
      if (!response.ok) throw new Error('Feature registry: HTTP ' + response.status);
      const entries = await response.json();
      if (!Array.isArray(entries)) throw new Error('Feature registry must be an array');

      for (const entry of entries) {
        if (loaded.has(entry.id)) continue;
        try {
          if (!entry.id || !entry.file || !entry.title) throw new Error('Invalid feature entry');
          const url = new URL('../' + entry.file, import.meta.url);
          const module = await import(url.href + '?v=' + Date.now());
          if (typeof module.default !== 'function') throw new Error('Missing default init function');
          const instance = module.default({ THREE, scene, world, player });
          loaded.set(entry.id, { title: entry.title, instance, updateFailed: false });
          onLoaded(entry.title);
        } catch (error) {
          console.error('Feature ' + entry.id + ' failed', error);
          onError('Feature ' + (entry.title || entry.id || 'unknown') + ' failed: ' + error.message);
        }
      }
    } catch (error) {
      console.error('Feature polling failed', error);
      onError('Feature polling failed: ' + error.message);
    } finally {
      polling = false;
    }
  }

  function update(dt) {
    for (const [id, feature] of loaded) {
      if (feature.updateFailed || typeof feature.instance?.update !== 'function') continue;
      try {
        feature.instance.update(dt);
      } catch (error) {
        feature.updateFailed = true;
        console.error('Feature ' + id + ' update failed', error);
        onError('Feature ' + feature.title + ' failed: ' + error.message);
      }
    }
  }

  poll();
  setInterval(poll, POLL_MS);
  return { poll, update };
}
