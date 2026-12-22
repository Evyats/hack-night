import * as THREE from 'three';
import { REQUEST_URL } from './config.js';
import { createWorld } from './world.js';
import { createPlayer } from './player.js';
import { createFeatureLoader } from './features.js';

const canvas = document.querySelector('#game');
const status = document.querySelector('#status');
const featureList = document.querySelector('#feature-list');
const requestForm = document.querySelector('#request-form');
const requestInput = document.querySelector('#request-input');
const sendButton = document.querySelector('#send-button');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, 1, 0.1, 150);
scene.add(new THREE.HemisphereLight(0xffffff, 0x567052, 2));
const sun = new THREE.DirectionalLight(0xffffff, 2);
sun.position.set(12, 25, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -55;
sun.shadow.camera.right = 55;
sun.shadow.camera.top = 55;
sun.shadow.camera.bottom = -55;
scene.add(sun);

const world = createWorld(THREE, scene);
const player = createPlayer(THREE, scene, camera, canvas);
const features = createFeatureLoader({
  THREE, scene, world, player,
  onLoaded(title) {
    const item = document.createElement('li');
    item.textContent = title;
    featureList.append(item);
  },
  onError(message) { status.textContent = message; },
});

function resize() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

if (!REQUEST_URL) status.textContent = 'Request system not connected yet';

function playerId() {
  const key = 'hack-night-player-id';
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

requestForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!REQUEST_URL) {
    status.textContent = 'Request system not connected yet';
    return;
  }
  const request = requestInput.value.trim();
  if (!request) return;
  sendButton.disabled = true;
  status.textContent = 'Sending request…';
  try {
    const response = await fetch(REQUEST_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ request, player_id: playerId() }),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    requestInput.value = '';
    status.textContent = 'Request sent';
  } catch (error) {
    status.textContent = 'Request failed: ' + error.message;
  } finally {
    sendButton.disabled = false;
  }
});

const clock = new THREE.Clock();
function frame() {
  requestAnimationFrame(frame);
  const dt = clock.getDelta();
  player.update(dt);
  features.update(dt);
  renderer.render(scene, camera);
}
frame();
