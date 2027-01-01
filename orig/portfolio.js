const builds=[
['quadruped-robot.png','Legged mobility · Concept','Quadruped robot','A four-legged design study exploring how leg geometry and chassis proportions affect the space available for each step.'],
['robotic-arm.jpg','Mechatronics · Prototype','Desktop robotic arm','Servo motors move a chain of mechanical links. Each joint changes the position and reach of the gripper.'],
['sherpa-smartwatch.jpg','Wearables · Prototype','S.H.E.R.P.A.',pages.projects[1][1]+' A future version could add voice input.'],
['nix-v1-demo.mp4','Embedded interfaces · Demo','NIX V1','A desktop device uses a small animated face to communicate through expressions. Play the original prototype demonstration.'],
['iot-sensor-board.webp','IoT · Prototype','ESP8266 sensor board','An OLED, an ultrasonic sensor and a motion detector share one board for testing automation ideas before building an enclosure.'],
['smart-waste-bin.jpg','Automation · Prototype','Hands-free waste bin','A proximity sensor detects an approaching hand and triggers the lid. The design is being refined for everyday use.'],
['vajra-aura.jpg','Vajra Tech · Team build','VAJRA AURA','The team combined a mobile base with an articulated upper body for live demonstrations.'],
['robotics-exhibition.jpg','Team showcase · Exhibition','Robotics in public','Rab and his teammates presented their working hardware to visitors and demonstrated how the robot moves.']]
const wins=[
['robotica-26-trophy.jpg','VIT Chennai · 2026','Robotica 26','Rab led the team to second runner-up in the Working Model category at the 7th International Robotics Competition.'],
['national-innovators-first-place.jpg','Senior Future Innovators · 2025','National Innovators Battle','First place in the Senior Future Innovators event.'],
['pace-iit-delhi-appreciation.jpg','PACE IIT Delhi · 2025','Certificate of appreciation','Recognition for contributions to the Artificial Intelligence and Robotic Championship.']]
function gallery(items){return '<div class="gallery">'+items.map(([src,tag,title,copy])=>`<div class="card">${src.endsWith('mp4')?'<video poster="media/nix.jpg" controls playsinline preload="metadata" aria-label="NIX V1 prototype demonstration" src="media/'+src+'"></video>':'<button aria-label="Enlarge '+title+'" class="shot"><img loading="lazy" src="media/'+src+'" alt="'+title+'"><span>↗</span></button>'}<label>${tag}</label><h2>${title}</h2><p>${copy}</p></div>`).join('')+'</div>'}
if(key==='projects'||key==='about'){
const area=document.querySelector('section')
area.classList.add('portfolio')
area.innerHTML=key==='projects'?`<small>Founder portfolio</small><h1>Selected <em>builds</em></h1>${gallery(builds)}<h2 class="divider">More experiments</h2>${pages.projects.slice(2).map(([a,b])=>'<article><h2>'+a+'</h2><p>'+b+'</p></article>').join('')}<a class="cta" href="about.html">Meet the founder ↗</a>`:
`<div class="bio"><img src="media/rab-bansal.jpg" alt="Rab Bansal"><div><small>Founder · Bhramasheel Robotics</small><h1>Rab <em>Bansal</em></h1><p>Rab started building robots in Class 11. His work spans embedded electronics, AI and physical interfaces, from a watch that fits sensor readings on a tiny screen to a robotic arm built around servo motors.</p><p>At Bhramasheel Robotics, he explores how people can interact with machines through movement, gestures and small displays.</p><a class="out" href="https://vajra-flax.vercel.app/" target="_blank" rel="noopener">Full personal portfolio ↗</a></div></div><h2 class="divider">Awards & recognition</h2>${gallery(wins)}<article><h2>Zonal Robotics Competition</h2><p>Rab and his team took first place in 2025.</p></article><article><h2>AI training</h2><p>Rab completed Generative AI Foundations in June 2026, with certificates from upGrad Education and Skill India.</p></article><a class="cta" href="projects.html">Explore projects ↗</a>`
document.body.insertAdjacentHTML('beforeend','<dialog aria-label="Photo viewer"><button aria-label="Close photo">×</button><img></dialog>')
const viewer=document.querySelector('dialog')
viewer.onclick=()=>viewer.close()
document.querySelectorAll('.shot').forEach(el=>el.onclick=()=>{let pic=viewer.querySelector('img');pic.src=el.firstChild.src;pic.alt=el.firstChild.alt;viewer.showModal()})
}
