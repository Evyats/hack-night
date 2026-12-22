export default function init({ THREE, scene, world, player }) {
  const fountain = new THREE.Group();
  fountain.position.set(-3, 0, -4);

  const stone = new THREE.MeshLambertMaterial({ color: 0x999fa1 });
  const waterMaterial = new THREE.MeshPhongMaterial({ color: 0xb5e0ec, shininess: 80 });

  const basin = new THREE.Mesh(new THREE.CylinderGeometry(1.38, 1.38, 0.42, 32), stone);
  basin.position.y = 0.21;
  basin.castShadow = true;
  basin.receiveShadow = true;
  fountain.add(basin);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.13, 8, 32), stone);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.47;
  rim.castShadow = true;
  fountain.add(rim);

  const water = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.26, 0.04, 32), waterMaterial);
  water.position.y = 0.445;
  water.receiveShadow = true;
  fountain.add(water);

  const column = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.28, 0.66, 16), stone);
  column.position.y = 0.78;
  column.castShadow = true;
  fountain.add(column);

  const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.4, 0.14, 16), stone);
  cap.position.y = 1.13;
  cap.castShadow = true;
  fountain.add(cap);

  scene.add(fountain);

  let time = 0;
  return {
    update(dt) {
      time += dt;
      water.position.y = 0.445 + Math.sin(time * 1.5) * 0.02;
    },
  };
}
