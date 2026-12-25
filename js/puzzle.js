function sizeFor(n){const t=(n-1)/20|0,late=(n-1)%20>9;return[[2,3],[3,4],[4,5],[5,6],[6,8]][t][late?1:0]}
function edgesFor(n,N){const r=rng(n*101+7),sign=()=>r()<.5?1:-1;
 const H=[...Array(N+1)].map((_,y)=>[...Array(N)].map(()=>y&&y<N?sign():0));
 const V=[...Array(N)].map(()=>[...Array(N+1)].map((_,x)=>x&&x<N?sign():0));return{H,V}}
function piecePath(s,m,e){const p=new Path2D();p.moveTo(m,m);
 [[m,m,1,0,e[0]],[m+s,m,0,1,e[1]],[m+s,m+s,-1,0,e[2]],[m,m+s,0,-1,e[3]]].forEach(([x,y,dx,dy,t])=>{
  const P=(a,b)=>[x+dx*a*s+dy*b*s*t,y+dy*a*s-dx*b*s*t];
  if(t){p.lineTo(...P(.38,0));p.bezierCurveTo(...P(.46,.03),...P(.28,.24),...P(.5,.25));p.bezierCurveTo(...P(.72,.24),...P(.54,.03),...P(.62,0))}
  p.lineTo(...P(1,0))});p.closePath();return p}
function makePiece(img,n,N,i,s){const{H,V}=edgesFor(n,N),c=i%N,r=i/N|0,m=s*.3,d=devicePixelRatio||1,el=document.createElement('canvas');
 const path=piecePath(s,m,[H[r][c],V[r][c+1],-H[r+1][c],-V[r][c]]),S=s+2*m;
 el.width=el.height=S*d;el.style.width=el.style.height=S+'px';const x=el.getContext('2d');x.scale(d,d);
 x.save();x.clip(path);x.drawImage(img,m-c*s,m-r*s,s*N,s*N);x.restore();x.strokeStyle='#0007';x.stroke(path);
 return{el,path,i,c,r,m,d}}
