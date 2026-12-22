export default function init({ THREE, scene }) {
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.25, 2, 8),
    new THREE.MeshLambertMaterial({ color: 0x745337 }),
  );
  trunk.position.set(3, 1, -3);
  trunk.castShadow = true;
  scene.add(trunk);

  const leaves = new THREE.Mesh(
    new THREE.ConeGeometry(1.25, 2.8, 8),
    new THREE.MeshLambertMaterial({ color: 0x287a40 }),
  );
  leaves.position.set(3, 3, -3);
  leaves.castShadow = true;
  scene.add(leaves);
}
