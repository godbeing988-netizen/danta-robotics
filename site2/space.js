const sky=document.createElement('canvas'),ctx=sky.getContext('2d')
sky.width=1200;sky.height=700
let pixels=ctx.createImageData(1200,700),grid=Float32Array.from({length:65536},Math.random)
function noise(x,y){
let i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,k=i+256*j
u*=u*(3-2*u);v*=v*(3-2*v)
return (grid[k&65535]*(1-u)+grid[k+1&65535]*u)*(1-v)+(grid[k+256&65535]*(1-u)+grid[k+257&65535]*u)*v}
for(let y=0;y<700;y++)for(let x=0;x<1200;x++){
let f=0,s=210,a=.55
for(let i=0;i<8;i++){f+=a*noise(x/s+19*i,y/s);s*=.475;a*=.56}
let X=x/1200,Y=y/700,r=Math.abs(Y-.39+.32*(X-.5)+.21*(f-.55)),v=Math.exp(-r*7)*Math.pow(f,3)*240,k=(1200*y+x)*4
pixels.data.set([v*.30+4,v*.62+6,v*.99+16,255],k)}
ctx.putImageData(pixels,0,0)
let ax=0,ay=0,px=0,py=0
addEventListener('pointermove',e=>{ax=e.clientX/innerWidth-.5;ay=e.clientY/innerHeight-.5})
