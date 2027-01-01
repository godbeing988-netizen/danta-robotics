'use strict';
const BUILDS=[
 {img:'media/quadruped-robot.png',tag:'Legged mobility · Concept',title:'Quadruped robot',copy:'A four-legged design study exploring how leg geometry and chassis proportions affect the space available for each step.'},
 {img:'media/robotic-arm.jpg',tag:'Mechatronics · Prototype',title:'Desktop robotic arm',copy:'Servo motors move a chain of mechanical links. Each joint changes the position and reach of the gripper.'},
 {img:'media/sherpa-smartwatch.jpg',tag:'Wearables · Prototype',title:'S.H.E.R.P.A.',copy:'A compact smartwatch prototype built around the ESP32-C3. The current rebuild brings time, compass direction and environmental readings to a 0.96-inch OLED. A future version could add voice input.'},
 {video:'media/nix-v1-demo.mp4',poster:'media/nix.jpg',tag:'Embedded interfaces · Demo',title:'NIX V1',copy:'A desktop device uses a small animated face to communicate through expressions. The original prototype demonstration is below.'},
 {img:'media/iot-sensor-board.webp',tag:'IoT · Prototype',title:'ESP8266 sensor board',copy:'An OLED, an ultrasonic sensor and a motion detector share one board for testing automation ideas before building an enclosure.'},
 {img:'media/smart-waste-bin.jpg',tag:'Automation · Prototype',title:'Hands-free waste bin',copy:'A proximity sensor detects an approaching hand and triggers the lid. The design is being refined for everyday use.'},
 {img:'media/aura-team.jpg',tag:'Team build · Live demo',title:'AURA',copy:'The team combined a mobile base with an articulated upper body for live demonstrations.'},
 {img:'media/robotics-exhibition.jpg',tag:'Team showcase · Exhibition',title:'Robotics in public',copy:'The team presented their working hardware to visitors and demonstrated how the robot moves.'}
];
const WINS=[
 {img:'media/robotica-26-trophy.jpg',tag:'VIT Chennai · 2026',title:'Robotica 26',copy:'Second runner-up in the Working Model category at the 7th International Robotics Competition.'},
 {img:'media/national-innovators-first-place.jpg',tag:'Senior Future Innovators · 2025',title:'National Innovators Battle',copy:'First place in the Senior Future Innovators event.'},
 {img:'media/pace-iit-delhi-appreciation.jpg',tag:'PACE IIT Delhi · 2025',title:'Certificate of appreciation',copy:'Recognition for contributions to the Artificial Intelligence and Robotic Championship.'}
];
const NOTES=[
 {title:'Motion control',copy:'How can eight servos move together without abrupt starts and stops? The humanoid project explores joint timing and gradual changes in position.'},
 {title:'Wearable sensing',copy:'The S.H.E.R.P.A. rebuild explores how to fit several sensors on one shared bus and make their readings legible on a tiny screen.'},
 {title:'Human-machine interaction',copy:'The air mouse explores a practical trade-off. Filtering hand tremor steadies the cursor, but too much filtering makes it feel slow.'}
];
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function card(it){
  const media = it.video
    ? '<video controls playsinline preload="metadata" poster="'+esc(it.poster)+'" aria-label="'+esc(it.title)+' prototype demonstration"><source src="'+esc(it.video)+'" type="video/mp4"></video>'
    : '<button class="thumb" type="button" aria-label="Enlarge '+esc(it.title)+'"><img loading="lazy" src="'+esc(it.img)+'" alt="'+esc(it.title)+'"></button>';
  return '<article class="card">'+media+'<div class="body"><label>'+esc(it.tag)+'</label><h3>'+esc(it.title)+'</h3><p>'+esc(it.copy)+'</p></div></article>';
}
function paint(){
  const b=document.getElementById('builds'), w=document.getElementById('wins'), n=document.getElementById('notes');
  if(b) b.innerHTML=BUILDS.map(card).join('');
  if(w) w.innerHTML=WINS.map(card).join('');
  if(n) n.innerHTML=NOTES.map(x=>'<article class="note"><h3>'+esc(x.title)+'</h3><p>'+esc(x.copy)+'</p></article>').join('');
  const yr=document.getElementById('yr'); if(yr) yr.textContent=new Date().getFullYear();
}
function viewer(){
  const d=document.querySelector('dialog.viewer'); if(!d) return;
  const img=d.querySelector('img');
  document.addEventListener('click',e=>{
    const btn=e.target.closest('.thumb'); if(!btn) return;
    const src=btn.querySelector('img'); if(!src) return;
    img.src=src.src; img.alt=src.alt; d.showModal();
  });
  d.addEventListener('click',()=>d.close());
  d.querySelector('button').addEventListener('click',e=>{e.stopPropagation();d.close();});
}
document.addEventListener('DOMContentLoaded',()=>{paint();viewer();});

window.BUILDS=BUILDS;window.WINS=WINS;window.NOTES=NOTES;
