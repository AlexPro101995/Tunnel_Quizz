
import './style.css'
import * as THREE from 'three'

// 1. Création de la scène 3D
const scene = new THREE.Scene()
scene.background = new THREE.Color(0x080b18)

// 2. Création de la caméra
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
)

camera.position.set(0, 3, 8)
camera.lookAt(0, 0, 0)

// 3. Création du moteur de rendu
const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(window.innerWidth, window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

document.querySelector('#app').appendChild(renderer.domElement)

// 4. Création d'un cube provisoire
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshStandardMaterial({
  color: 0x00d9ff,
  metalness: 0.5,
  roughness: 0.3
})

const cube = new THREE.Mesh(geometry, material)
scene.add(cube)

// 5. Éclairage
const light = new THREE.PointLight(0xffffff, 50)
light.position.set(2, 4, 5)
scene.add(light)

scene.add(new THREE.AmbientLight(0xffffff, 0.5))

// 6. Animation
function animate() {
  requestAnimationFrame(animate)

  cube.rotation.x += 0.01
  cube.rotation.y += 0.01

  renderer.render(scene, camera)
}

animate()

// 7. Adaptation à la taille de la fenêtre
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight
  camera.updateProjectionMatrix()
  renderer.setSize(window.innerWidth, window.innerHeight)
})
