import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// --- 1. SCENE SETUP ---
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);

// Camera Position
camera.position.set(0, 4, 12); 

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true; 
document.body.appendChild(renderer.domElement);

// --- GRID HELPER ---
const gridHelper = new THREE.GridHelper(50, 50);
scene.add(gridHelper);

// --- 2. LIGHTING ---
const ambientLight = new THREE.AmbientLight(0xffffff, 1.5); 
scene.add(ambientLight);
const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 10, 7);
scene.add(directionalLight);

// --- 3. CONTROLS ---
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; 
controls.target.set(1, 0, -5); 

// --- 4. LOADERS ---
const clock = new THREE.Clock();
const mixers = []; 
const loader = new GLTFLoader();

// === MODEL 1 (DEVIL Z) ===
loader.load(
    'model.glb', 
    function (gltf) {
        const model1 = gltf.scene;
        model1.scale.set(0.65, 0.65, 0.65);
        model1.position.set(0, 0, 0);
        scene.add(model1);

        if (gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model1);
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            mixers.push(mixer);
        }
    },
    undefined,
    function (error) { console.error('Error loading model 1:', error); }
);

// === MODEL 2 (Blackbird 964) ===
loader.load(
    'model2.glb', 
    function (gltf) {
        const model2 = gltf.scene;
        model2.position.set(2, 1.55, -5); 
        scene.add(model2);

        if (gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model2);
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            mixers.push(mixer);
        }
    },
    undefined,
    function (error) { console.error('Error loading model 2:', error); }
);

// === MODEL 3 (GT-R) ===
loader.load(
    'model3.glb', 
    function (gltf) {
        const model3 = gltf.scene;

        model3.scale.set(0.2, 0.2, 0.2);
        model3.position.set(0, 0, -10); 

        // Rotate 180 degrees
        model3.rotation.y = Math.PI; 

        scene.add(model3);

        if (gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model3);
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            mixers.push(mixer);
        }
    },
    undefined,
    function (error) { console.error('Error loading model 3:', error); }
);


// --- 5. ANIMATION LOOP ---
function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    for (const mixer of mixers) {
        mixer.update(delta);
    }
    controls.update();
    renderer.render(scene, camera);
}

animate();

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});