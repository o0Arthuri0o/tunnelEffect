import "./index.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const w = window.innerWidth;
const h = window.innerHeight;
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(75, w / h, 0.1, 1000);
camera.position.z = 2;
const renderer = new THREE.WebGLRenderer();
renderer.setSize(w, h);
document.body.appendChild(renderer.domElement);

const ctrls = new OrbitControls(camera, renderer.domElement);
ctrls.enableDamping = true;

const quaternion = new THREE.Quaternion();
const twistAmount = 4;
const twistVector = new THREE.Vector3(0, 0, 1);

const geometry = new THREE.BoxGeometry(1, 1, 100, 1, 1, 100);
const pos = geometry.attributes.position;
const count = pos.count;
let curPos = new THREE.Vector3();

const colors = [];
const color = new THREE.Color();
for (let i = 0; i < count; i += 1) {
  curPos.fromBufferAttribute(pos, i);
  quaternion.setFromAxisAngle(twistVector, curPos.z / twistAmount);
  curPos.applyQuaternion(quaternion);
  pos.setXYZ(i, curPos.x, curPos.y, curPos.z);

  color.setHSL(Math.round(curPos.z * 1) * 0.01, 1, Math.abs(curPos.z * 0.02));
  colors.push(color.r, color.g, color.b);
}

geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))

const material = new THREE.MeshStandardMaterial({
  vertexColors: true,
  side: THREE.BackSide,
  flatShading: true,
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const pointLight = new THREE.PointLight(0xffffff, 1);
scene.add(pointLight);

let speed = 0.03;
function update(t) {
  mesh.position.z += speed;
  if (mesh.position.z >= 50 || mesh.position.z < -10) {
    speed *= -1;
  }
}
const tunnel = { mesh, update };

function animate() {
  requestAnimationFrame(animate);
  tunnel.update();
  renderer.render(scene, camera);
  ctrls.update();
}

animate();

function handleWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
window.addEventListener('resize', handleWindowResize, false);
