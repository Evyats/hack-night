export function createWorld(THREE, scene) {
  scene.background = new THREE.Color(0x9dc9ed);
  scene.fog = new THREE.Fog(0x9dc9ed, 55, 110);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshLambertMaterial({ color: 0x7db777 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const grid = new THREE.GridHelper(100, 100, 0x6a9c69, 0x6a9c69);
  grid.position.y = 0.01;
  scene.add(grid);

  const stone = new THREE.MeshLambertMaterial({ color: 0xb7a58d });
  for (const [x, z, width, height] of [[-8, -5, 2, 1.5], [7, -9, 3, 2], [12, 5, 2, 1]]) {
    const prop = new THREE.Mesh(new THREE.BoxGeometry(width, height, width), stone);
    prop.position.set(x, height / 2, z);
    prop.castShadow = true;
    prop.receiveShadow = true;
    scene.add(prop);
  }

  return { ground, size: 100 };
}
