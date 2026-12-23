import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';
import { PointerLockControls } from 'https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/PointerLockControls.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x71858a);
scene.fog = new THREE.Fog(0x71858a, 10, 28);

const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 1.62, 3.5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
document.querySelector('#game').prepend(renderer.domElement);

const controls = new PointerLockControls(camera, renderer.domElement);
const hemi = new THREE.HemisphereLight(0xdde5d9, 0x655d50, 1.5);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffdfb2, 1.35);
sun.position.set(-4, 7, 4);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
scene.add(sun);

const mat = (color, roughness=0.9) => new THREE.MeshStandardMaterial({ color, roughness });
const floorMat = mat(0x9b8971), wallMat = mat(0xd8d2bf), sideWallMat = mat(0xc6c3ae);
const wood = mat(0x806b55), darkWood = mat(0x574b40), linen = mat(0xd8d4c6);
const green = mat(0x71856b), leafMat = mat(0x627d62), ceramic = mat(0xb9b9a8);
const objects = [];
const room = new THREE.Group(); scene.add(room);

function box(parent, name, x,y,z, sx,sy,sz, material, interact=null) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx,sy,sz), material);
  mesh.position.set(x,y,z); mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.name = name; parent.add(mesh);
  if (interact) objects.push({ mesh, ...interact });
  return mesh;
}
function cylinder(parent, x,y,z, r1,r2,h, material, segments=12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,segments), material);
  m.position.set(x,y,z); m.castShadow = true; parent.add(m); return m;
}
function sphere(parent,x,y,z,r,material) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r,12,10),material);
  m.position.set(x,y,z); m.castShadow = true; parent.add(m); return m;
}

// A compact, quiet apartment room.
box(room,'floor',0,-.12,0,8,.24,8,floorMat);
box(room,'back wall',0,2,-4,8,4,.18,wallMat);
box(room,'left wall',-4,2,0,.18,4,8,sideWallMat);
box(room,'right wall',4,2,0,.18,4,8,sideWallMat);
box(room,'ceiling',0,4.08,0,8,.16,8,wallMat);

// Window, dark rainy exterior, sill and wooden frame.
box(room,'window view',0,2.45,-3.88,3.05,1.85,.035,mat(0x526a70));
box(room,'window top',0,3.42,-3.77,3.35,.12,.22,darkWood);
box(room,'window bottom',0,1.48,-3.77,3.35,.12,.22,darkWood);
box(room,'window left',-1.62,2.45,-3.77,.12,1.95,.22,darkWood);
box(room,'window right',1.62,2.45,-3.77,.12,1.95,.22,darkWood);
box(room,'window mullion',0,2.45,-3.73,.055,1.85,.12,darkWood);
box(room,'window sill',0,1.39,-3.58,3.45,.12,.48,wood,{title:'ริมหน้าต่าง',copy:'หยดฝนไหลช้า ๆ บนกระจก เมืองด้านนอกยังค่อย ๆ ตื่นขึ้นมา'});

// Outside silhouettes through the window.
const outside = new THREE.Group(); scene.add(outside);
box(outside,'distant building',-2.6,1.0,-7,1.2,2.3,.4,mat(0x687b79));
box(outside,'distant building',2.7,.8,-7,1.5,1.8,.4,mat(0x71847d));
for(let i=0;i<7;i++){
  const x=-3.3+i*1.05;
  cylinder(outside,x,.6,-6.3,.05,.05,1.2,mat(0x52695e));
  sphere(outside,x,1.35,-6.3,.48,leafMat);
}

// Bed on the left.
box(room,'bed frame',-2.35,.28,-.2,2.15,.38,2.55,wood);
box(room,'mattress',-2.35,.55,-.2,2.08,.22,2.48,linen);
box(room,'blanket',-2.35,.69,.35,2.02,.12,1.35,mat(0xa8b5a3));
box(room,'pillow',-2.35,.72,-1.12,.85,.2,.55,mat(0xe6e0d1));
box(room,'bedside table',-3.45,.48,-1.65,.72,.88,.65,wood);
box(room,'bedside drawer',-3.45,.4,-1.31,.58,.08,.03,darkWood);

// Desk and chair near the window.
box(room,'desk top',2.35,1.05,-2.05,1.75,.12,.85,wood,{title:'โต๊ะทำงาน',copy:'สมุดเล่มเดิมยังเปิดค้างไว้ตรงหน้าที่อ่านถึงเมื่อคืน วันนี้ยังไม่ต้องรีบทำอะไรต่อก็ได้'});
box(room,'desk leg',1.62,.5,-2.05,.1,1,.1,darkWood);
box(room,'desk leg',3.08,.5,-2.05,.1,1,.1,darkWood);
box(room,'desk leg',1.62,.5,-1.72,.1,1,.1,darkWood);
box(room,'desk leg',3.08,.5,-1.72,.1,1,.1,darkWood);
box(room,'notebook',2.2,1.14,-2.0,.58,.035,.42,mat(0xe4ddc8));
box(room,'notebook pages',2.2,1.163,-2.0,.53,.012,.37,mat(0xf1ead8));
box(room,'chair seat',2.35,.55,-.95,.85,.12,.8,wood);
box(room,'chair back',2.35,1.02,-.58,.85,.9,.12,wood);

// Warm desk lamp.
cylinder(room,2.95,1.32,-2.05,.16,.2,.08,darkWood);
cylinder(room,2.95,1.58,-2.05,.035,.035,.48,darkWood);
const shade = new THREE.Mesh(new THREE.ConeGeometry(.27,.35,16,1,true), mat(0xd5c59b));
shade.position.set(2.95,1.85,-2.05); shade.rotation.x=Math.PI; room.add(shade);
const lamp = new THREE.PointLight(0xffd69b, 1.8, 4);
lamp.position.set(2.95,1.72,-2.05); room.add(lamp);

// A little plant.
cylinder(room,3.25,.28,.6,.24,.29,.5,ceramic);
for(let i=0;i<5;i++){
  const leaf=sphere(room,3.25+Math.sin(i*1.25)*.22,.75+(i%2)*.15,.6+Math.cos(i*1.25)*.18,.22,leafMat);
  leaf.scale.set(.65,1.7,.55);
}

// Rug and low table.
box(room,'rug',0,.015,.9,2.6,.035,1.7,mat(0xb6a993));
box(room,'low table',-.1,.42,.95,1.15,.12,.65,wood,{title:'โต๊ะกลางห้อง',copy:'แก้วน้ำวางอยู่บนโต๊ะ มีรอยหยดน้ำเกาะด้านนอกเล็กน้อย'});
cylinder(room,-.1,.18,.95,.035,.035,.42,darkWood);
cylinder(room,-.1,.18,1.35,.035,.035,.42,darkWood);
cylinder(room,-.1,.18,.55,.035,.035,.42,darkWood);
cylinder(room,.35,.18,.95,.035,.035,.42,darkWood);
cylinder(room,-.1,.52,.9,.12,.12,.08,mat(0x8d9a92));

// Sleeping cat by the bed.
const cat = new THREE.Group(); room.add(cat);
sphere(cat,-1.45,.32,.9,.28,mat(0xd5c7ad));
sphere(cat,-1.2,.37,.82,.22,mat(0xd5c7ad));
const earMat=mat(0xc8b59a);
const ear1=new THREE.Mesh(new THREE.ConeGeometry(.09,.2,8),earMat); ear1.position.set(-1.31,.57,.72); cat.add(ear1);
const ear2=ear1.clone(); ear2.position.x=-1.08; cat.add(ear2);
sphere(cat,-1.12,.41,.62,.025,mat(0x5a5a4b));
objects.push({mesh:cat,title:'เจ้าเหมียว',copy:'แมวตัวหนึ่งนอนขดอยู่บนพรม หางกระดิกเบา ๆ ตามจังหวะฝน มันดูเหมือนจะยังไม่อยากตื่น'});

// Door on front wall.
box(room,'door',0,1.25,3.91,1.15,2.5,.12,mat(0x8c765e),{title:'ประตูห้อง',copy:'ด้านนอกเงียบกว่าปกติ มีเสียงลิฟต์ดังมาจากปลายทางเดิน'});

// Rain streaks beyond window.
const rainCount=500, rainPositions=new Float32Array(rainCount*3), rainSpeeds=[];
for(let i=0;i<rainCount;i++){
  rainPositions[i*3]=(Math.random()-.5)*8;
  rainPositions[i*3+1]=Math.random()*5;
  rainPositions[i*3+2]=-5.2-Math.random()*3;
  rainSpeeds.push(.035+Math.random()*.055);
}
const rainGeo=new THREE.BufferGeometry();
rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPositions,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0xc7d8d9,size:.025,transparent:true,opacity:.6}));
scene.add(rain);

// Soft ambient dust motes.
const dustGeo=new THREE.BufferGeometry();
const dustPos=new Float32Array(70*3);
for(let i=0;i<70;i++){dustPos[i*3]=(Math.random()-.5)*7;dustPos[i*3+1]=Math.random()*3;dustPos[i*3+2]=(Math.random()-.5)*7;}
dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({color:0xf3dfb7,size:.018,transparent:true,opacity:.25}));
scene.add(dust);

// Player movement and interaction.
const keys={};
let canMove=true;
const velocity=new THREE.Vector3();
const direction=new THREE.Vector3();
const raycaster=new THREE.Raycaster();
const center=new THREE.Vector2(0,0);
let focused=null;
const prompt=document.querySelector('#prompt');
const promptText=document.querySelector('#prompt-text');
const card=document.querySelector('#story-card');
const cardTitle=document.querySelector('#card-title');
const cardCopy=document.querySelector('#card-copy');

renderer.domElement.addEventListener('click',()=>{ if(!card.classList.contains('hidden')) return; controls.lock(); });
controls.addEventListener('lock',()=>{ document.querySelector('.hint').style.opacity='1'; });
controls.addEventListener('unlock',()=>{ document.querySelector('.hint').style.opacity='.55'; });
addEventListener('keydown',e=>{
  keys[e.code]=true;
  if(e.code==='KeyE' && focused && canMove) showCard(focused);
});
addEventListener('keyup',e=>keys[e.code]=false);

function showCard(item){
  canMove=false; controls.unlock();
  cardTitle.textContent=item.title;
  cardCopy.textContent=item.copy;
  card.classList.remove('hidden');
}
function closeCard(){
  card.classList.add('hidden'); canMove=true;
}
document.querySelector('#close-card').addEventListener('click',closeCard);
document.querySelector('#card-ok').addEventListener('click',closeCard);

function updateMovement(){
  if(!controls.isLocked || !canMove) return;
  direction.set(0,0,0);
  if(keys.KeyW||keys.ArrowUp) direction.z+=1;
  if(keys.KeyS||keys.ArrowDown) direction.z-=1;
  if(keys.KeyA||keys.ArrowLeft) direction.x-=1;
  if(keys.KeyD||keys.ArrowRight) direction.x+=1;
  direction.normalize();
  const speed=0.055;
  controls.moveForward(direction.z*speed);
  controls.moveRight(direction.x*speed);
  camera.position.y=1.62;
  camera.position.x=THREE.MathUtils.clamp(camera.position.x,-3.55,3.55);
  camera.position.z=THREE.MathUtils.clamp(camera.position.z,-3.45,3.55);
}
function updateFocus(){
  raycaster.setFromCamera(center,camera);
  let best=null, bestDistance=2.5;
  for(const item of objects){
    const hits=raycaster.intersectObject(item.mesh,true);
    if(hits.length && hits[0].distance<bestDistance){best=item;bestDistance=hits[0].distance;}
  }
  focused=best;
  if(best){promptText.textContent=best.title;prompt.classList.remove('hidden');}
  else prompt.classList.add('hidden');
}

const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const t=clock.getElapsedTime();
  updateMovement();
  if(controls.isLocked) updateFocus(); else {focused=null;prompt.classList.add('hidden');}
  const p=rainGeo.attributes.position.array;
  for(let i=0;i<rainCount;i++){
    p[i*3+1]-=rainSpeeds[i];
    if(p[i*3+1]<0) p[i*3+1]=5;
  }
  rainGeo.attributes.position.needsUpdate=true;
  cat.rotation.y=Math.sin(t*.7)*.025;
  lamp.intensity=1.65+Math.sin(t*1.7)*.08;
  renderer.render(scene,camera);
}
animate();

addEventListener('resize',()=>{
  camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth,innerHeight);
});
setTimeout(()=>{const l=document.querySelector('#loading');l.classList.add('done');setTimeout(()=>l.remove(),900);},700);
