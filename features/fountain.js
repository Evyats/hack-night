export default function init({ THREE, scene, world, player }) {
  const fountain = new THREE.Group();
  fountain.position.set(3, 0, -5);
  scene.add(fountain);

  const stone = new THREE.MeshLambertMaterial({ color: 0xaaa79f });
  const water = new THREE.MeshLambertMaterial({ color: 0x49aee8 });

  function addMesh(geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    fountain.add(mesh);
    return mesh;
  }

  addMesh(new THREE.CylinderGeometry(1.8, 1.8, 0.35, 32), stone, 0, 0.18, 0);
  addMesh(new THREE.CylinderGeometry(1.55, 1.55, 0.03, 32), water, 0, 0.37, 0);
  const basinRim = addMesh(new THREE.TorusGeometry(1.65, 0.16, 8, 32), stone, 0, 0.4, 0);
  basinRim.rotation.x = Math.PI / 2;

  addMesh(new THREE.CylinderGeometry(0.28, 0.42, 1.45, 16), stone, 0, 1.1, 0);
  addMesh(new THREE.CylinderGeometry(0.82, 0.42, 0.35, 24), stone, 0, 2, 0);
  addMesh(new THREE.CylinderGeometry(0.7, 0.7, 0.03, 24), water, 0, 2.19, 0);
  const bowlRim = addMesh(new THREE.TorusGeometry(0.76, 0.08, 8, 24), stone, 0, 2.2, 0);
  bowlRim.rotation.x = Math.PI / 2;

  const drops = [];
  const dropGeometry = new THREE.SphereGeometry(0.055, 8, 6);
  for (let i = 0; i < 28; i++) {
    drops.push(addMesh(dropGeometry, water, 0, 0, 0));
  }

  let time = 0;
  function update(dt) {
    time += dt;
    drops.forEach((drop, i) => {
      const progress = (time * 0.65 + i / drops.length) % 1;
      const angle = i * 2 * Math.PI / drops.length;
      const radius = 1.4 * progress;
      drop.position.set(
        Math.cos(angle) * radius,
        2.3 + 2 * progress - 3.85 * progress * progress,
        Math.sin(angle) * radius,
      );
    });
  }

  update(0);
  return { update };
}
