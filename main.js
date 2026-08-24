/**
 * Three.js 3D Medicine Capsule Animation
 * Optimized for mobile and desktop with crisp studio lighting and smooth parallax on bright blue/white theme.
 */

document.addEventListener('DOMContentLoaded', () => {
  const container = document.querySelector('.canvas-3d-wrapper');
  if (!container) return;

  // 1. Scene Setup
  const scene = new THREE.Scene();
  
  // 2. Camera Setup
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
  camera.position.z = 6;

  // 3. Renderer Setup with High Performance & Mobile Optimization
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // 4. Lighting for Ultra-Clean Studio Look on White/Blue Theme
  const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
  scene.add(ambientLight);

  const pointLight1 = new THREE.PointLight(0x2563eb, 3.5, 50);
  pointLight1.position.set(5, 5, 5);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x0ea5e9, 2.5, 50);
  pointLight2.position.set(-5, -5, 3);
  scene.add(pointLight2);

  // 5. Create 3D Medicine Capsule Mesh
  const capsuleGroup = new THREE.Group();

  const materialLeft = new THREE.MeshPhysicalMaterial({
    color: 0x2563eb,
    roughness: 0.12,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transmission: 0.05
  });

  const materialRight = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.15,
    metalness: 0.05,
    clearcoat: 0.9
  });

  const radius = 0.6;
  const length = 1.2;

  const leftGeo = new THREE.SphereGeometry(radius, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2);
  const leftMesh = new THREE.Mesh(leftGeo, materialLeft);
  leftMesh.rotation.x = Math.PI / 2;
  leftMesh.position.z = -length / 4;

  const cylGeo = new THREE.CylinderGeometry(radius, radius, length / 2, 32);
  const cylMesh = new THREE.Mesh(cylGeo, materialLeft);
  cylMesh.rotation.z = Math.PI / 2;

  const rightGeo = new THREE.SphereGeometry(radius, 32, 32, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  const rightMesh = new THREE.Mesh(rightGeo, materialRight);
  rightMesh.rotation.x = Math.PI / 2;
  rightMesh.position.z = length / 4;

  capsuleGroup.add(leftMesh, cylMesh, rightMesh);
  scene.add(capsuleGroup);

  // 6. Interactive Parallax Control
  let mouseX = 0;
  let mouseY = 0;
  let targetRotationX = 0;
  let targetRotationY = 0;

  document.addEventListener('mousemove', (event) => {
    mouseX = (event.clientX - window.innerWidth / 2) / 200;
    mouseY = (event.clientY - window.innerHeight / 2) / 200;
  });

  document.addEventListener('touchmove', (event) => {
    if (event.touches.length > 0) {
      mouseX = (event.touches[0].clientX - window.innerWidth / 2) / 150;
      mouseY = (event.touches[0].clientY - window.innerHeight / 2) / 150;
    }
  }, { passive: true });

  // 7. Render Loop
  let clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const elapsedTime = clock.getElapsedTime();

    capsuleGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

    targetRotationY = elapsedTime * 0.4 + mouseX;
    targetRotationX = Math.sin(elapsedTime * 0.8) * 0.2 + mouseY;

    capsuleGroup.rotation.y += (targetRotationY - capsuleGroup.rotation.y) * 0.05;
    capsuleGroup.rotation.x += (targetRotationX - capsuleGroup.rotation.x) * 0.05;
    capsuleGroup.rotation.z = Math.cos(elapsedTime * 0.5) * 0.1;

    renderer.render(scene, camera);
  }

  animate();

  // 8. Resize Handler
  window.addEventListener('resize', () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
});