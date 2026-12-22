export function createPlayer(THREE, scene, camera, canvas) {
  const mesh = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.35, 0.9, 4, 8),
    new THREE.MeshLambertMaterial({ color: 0x275fba }),
  );
  body.position.y = 1;
  body.castShadow = true;
  mesh.add(body);
  const face = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.15, 0.05),
    new THREE.MeshLambertMaterial({ color: 0xf2d5a5 }),
  );
  face.position.set(0, 1.35, -0.34);
  mesh.add(face);
  scene.add(mesh);

  const keys = new Set();
  let yaw = 0;
  let pitch = 0.35;
  let dragging = false;
  const moveKeys = new Set(['w', 'a', 's', 'd', 'arrowup', 'arrowleft', 'arrowdown', 'arrowright']);

  window.addEventListener('keydown', (event) => {
    if (event.target instanceof HTMLElement && (event.target.isContentEditable || ['INPUT', 'TEXTAREA'].includes(event.target.tagName))) return;
    const key = event.key.toLowerCase();
    if (moveKeys.has(key)) {
      keys.add(key);
      event.preventDefault();
    }
  });
  window.addEventListener('keyup', (event) => keys.delete(event.key.toLowerCase()));
  window.addEventListener('blur', () => keys.clear());

  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    dragging = true;
    canvas.setPointerCapture(event.pointerId);
  });
  canvas.addEventListener('pointerup', () => { dragging = false; });
  canvas.addEventListener('pointercancel', () => { dragging = false; });
  canvas.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    yaw -= event.movementX * 0.005;
    pitch = THREE.MathUtils.clamp(pitch + event.movementY * 0.005, -0.2, 1.1);
  });

  function update(dt) {
    const forward = Number(keys.has('w') || keys.has('arrowup')) - Number(keys.has('s') || keys.has('arrowdown'));
    const right = Number(keys.has('d') || keys.has('arrowright')) - Number(keys.has('a') || keys.has('arrowleft'));
    if (forward || right) {
      const direction = new THREE.Vector3(
        -Math.sin(yaw) * forward + Math.cos(yaw) * right,
        0,
        -Math.cos(yaw) * forward - Math.sin(yaw) * right,
      ).normalize();
      mesh.position.addScaledVector(direction, Math.min(dt, 0.1) * 5);
      mesh.position.x = THREE.MathUtils.clamp(mesh.position.x, -49, 49);
      mesh.position.z = THREE.MathUtils.clamp(mesh.position.z, -49, 49);
      mesh.rotation.y = Math.atan2(-direction.x, -direction.z);
    }

    const distance = 6;
    const horizontal = Math.cos(pitch) * distance;
    const target = new THREE.Vector3(
      mesh.position.x + Math.sin(yaw) * horizontal,
      mesh.position.y + 1.5 + Math.sin(pitch) * distance,
      mesh.position.z + Math.cos(yaw) * horizontal,
    );
    camera.position.lerp(target, Math.min(1, dt * 10));
    camera.lookAt(mesh.position.x, mesh.position.y + 1, mesh.position.z);
  }

  update(1);
  return { mesh, position: mesh.position, update };
}
