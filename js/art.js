// Original scenes drawn in code; subjects use the device's emoji font.
const SUBJECTS=['🐘','🦁','🦜','🐠','🦏','🐼','🦊','🚗','🚀','🏰','🌻','🦄','🐢','🦉','🐳','🚂','🐯','🦋','🐧','🐉'];
function rng(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function drawArt(c,n){const x=c.getContext('2d'),W=c.width,r=rng(n*7919+13),i=(n-1)%20,h=(n*47)%360;
 const sea=[3,14].includes(i),space=i==8,g=x.createLinearGradient(0,0,0,W);
 g.addColorStop(0,space?'#10123a':sea?'#38bdf8':`hsl(${h},80%,72%)`);g.addColorStop(1,space?'#4b2a7b':sea?'#0c4a6e':`hsl(${(h+60)%360},80%,85%)`);x.fillStyle=g;x.fillRect(0,0,W,W);
 const dot=(a,b,s,col)=>{x.fillStyle=col;x.beginPath();x.arc(a,b,s,0,7);x.fill()};
 for(let k=0;k<30;k++)dot(r()*W,r()*W*.6,(sea||space?r()*5:r()*22)+2,'#ffffff77');
 if(!sea&&!space)for(let k=0;k<3;k++)dot(r()*W,W*(1.15+k*.04),W*(.35+r()*.2),`hsl(${90+r()*60},55%,${45-k*8}%)`);
 const put=(e,a,b,s)=>{x.font=s+'px serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#000';x.fillText(e,a,b)};
 const deco=sea?['🐚','🌿','🫧','🦀']:space?['⭐','🪐','🌙','✨']:['🌴','🌸','🍄','🌲','🌼','🎈','☁️','🍃'];
 for(let k=0;k<14;k++)put(deco[r()*deco.length|0],r()*W,r()*W,W*(.07+r()*.11));
 put(SUBJECTS[i],W*(.35+r()*.3),W*(.45+r()*.2),W*.46);put(SUBJECTS[(i+1+(n/20|0))%20],W*(r()<.5?.18:.82),W*.78,W*.24);
 x.font=`600 ${W*.05}px sans-serif`;x.fillStyle='#fff';x.fillText('BLX '+n,W*.88,W*.05)}
