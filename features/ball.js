export default function init({ THREE, scene, world, player }) {
  const radius = 0.3;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 24, 16),
    new THREE.MeshStandardMaterial({ color: 0x1976d2 }),
  );
  ball.position.set(2, radius, 0);
  ball.castShadow = true;
  scene.add(ball);

  return {};
}
