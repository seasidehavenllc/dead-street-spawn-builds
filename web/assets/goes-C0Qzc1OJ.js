import"./rolldown-runtime-DBHOpjJR.js";import{n as e}from"./larger-CWqNSqM6.js";import{t}from"./eye-CLWtI5LX.js";import{t as n}from"./share-D7EqpN-2.js";import{t as r}from"./words-Ch1EspAI.js";import{l as i,r as a}from"./box-3F9yGzzD.js";import{t as o}from"./land-afc1uKWJ.js";import{t as s}from"./bodies-DsEwqvvS.js";var c=new Float64Array(3);function turnOf(e,t){let n=Math.cos(c[0]),r=Math.sin(c[0]),i=Math.cos(c[1]),a=Math.sin(c[1]),o=Math.cos(c[2]),s=Math.sin(c[2]);e[t]=i*o+a*r*s,e[t+1]=n*s,e[t+2]=i*r*s-a*o,e[t+3]=a*r*o-i*s,e[t+4]=n*o,e[t+5]=a*s+i*r*o,e[t+6]=a*n,e[t+7]=-r,e[t+8]=i*n}function turned(e,t,n){if(e===null||!worldPosition(e,t))return!1;let r=e.rotation;return c[0]=r===void 0?0:r.x,c[1]=t[4],c[2]=r===void 0?0:r.z,turnOf(n,0),!0}var l=(()=>{let e=!1;return on(`end`,()=>{e=!0}),t=>(...n)=>{e||t(...n)}})(),u=8,d=3,f=32,p=.3075,K=e=>`motionSaid[kept + ${e}u]`,m=new Float32Array(1024),h={motionAsks:m},g=new Map,_=[],tallOf=e=>e.size===void 0?1:e.size.y,v=new Map,y=0,b=-1e9,hears=()=>{y===0&&(I=NaN),y=30},x=new Map,S=[],C=[],w=n.hit,T=1,E=!1,D=1/0,O=0,k=null,A=null,j=null,M=null,N=0,P=0,F=!1,ee=null,te=!1,I=NaN,ne=0,re=0,ie=0,ae=-1,oe=!0,se=null,ce=0,L=null,le,ue=256;function hands(e){if(k!==null&&k!==e.awake){for(let e of v.values())gives(e),ends(e.rides),ends(e.under);v.clear(),R.forEach(gives),R.clear(),g.forEach(gives),g.clear(),C.length=0,_.length=0,S.length=0}k=e.awake,A=e.footsteps,j=e.slots,M=e.astir,ee=e.stirred??null,fe.clear()}function takes(t){let n=x.get(t);if(n!==void 0&&n.length!==0)return n.pop();let r=T;return T+=t,T*4>m.length&&(m=h.motionAsks=e(m,T*4)),r}var nigh=(e,t)=>{let n=j[e.slot];n.motion.stirs.near!==t.at&&(n.motion.stirs.near=t.at),t.near=N,z[10]<z[8]&&(z[8]=z[10])},sends=()=>{O>D&&(gpu.writeBuffer(m,D,O-D),D=1/0,O=0)},blank=(e,t)=>{m.fill(0,e*4,(e+t)*4),D=Math.min(D,e*4),O=Math.max(O,(e+t)*4)};function trodden(e,t){if(t.rig.live===void 0||t.rig.stood.length===0||t.rig.pass===1&&e.at.parent!==null)return!1;let n=g.get(t);if(n===void 0){let r=t.rig.stood.length,i=takes(r);blank(i,r),g.set(t,n={s:t,t:e,at:i,n:r,landed:new Float64Array(r).fill(-1),o:null,done:0,hid:0})}let r=j[t.slot];return r.motion.stirs.feet!==n.at&&(r.motion.stirs.feet=n.at),!0}var rider=(e,t)=>spawn({"motion/near":{rows:t},at:[e,0,0,0]}),ends=e=>{e!==null&&e.motion!==void 0&&destroy(e)};function gives(e){let t=x.get(e.n);t===void 0&&x.set(e.n,t=[]),t.push(e.at)}function rowsEnd(e){if(gives(e),e.s.slot>=0){let t=j[e.s.slot].motion.stirs;t.near===e.at&&(t.near=0)}}function leaves(e){v.delete(e.s),rowsEnd(e),ends(e.rides),ends(e.under),C[e.at]=void 0}var de=new Set,R=new Map,fe=new Map,pe=[0,-1,0],z=[0,0,0,0,0,0,0,0,0,0,0],B=[0,0,0,0],me=1.2,he=new Float64Array(4),V=new Float64Array(7),H=new Float64Array(3),U=new Float64Array(64),W=new Float64Array(64),ge=null,_e=null,G=null,ve=null,ye=null,q=!0,passes=e=>e===ge||e.player!==void 0||e.motion?.body!==void 0,be=1.5,xe=0,firsts=e=>{e.s.rig.pass===xe&&(e.until=Math.max(e.until,time.now+be),q=!0)},footed=e=>{xe=e,R.forEach(firsts)};s.footed=footed,on(`end`,()=>{s.footed===footed&&(s.footed=null)});function floorAt(e,t){let i=H[0],s=H[1],c=H[2],l=ye,u=n.asks,d=n.ground;if(_e=null,u===null){z[0]=e,z[1]=i,z[2]=s,z[3]=c;let o=r.cast===null?-1:r.cast(e,i,s,c,0,-1,0,l),u=a(z,pe,o>0?o:l,passes);u>=0&&(_e=n.hit.thing),J[t]=u===0||o===0?0:u>0?u:o}else{let a=G&&d?.SAID,f=(a||G&&r.cast===null)&&u.START;if(f&&(f[0]=i,f[1]=s,f[2]=c),G?.n!==0&&u.raycast(e,f?void 0:i,f?void 0:s,f?void 0:c,0,-1,0,l,passes,!1,G))_e=n.hit.thing,J[t]=n.hit.distance;else if(G!==null&&d===null)J[t]=o(e,i,s,c,0,-1,0,l,he);else if(G!==null){let n=d.FOUND??he;a&&(a[0]=i,a[1]=s,a[2]=c),J[t]=d.ray(0,e,a?void 0:i,a?0:s,a?0:c,0,-1,0,l,ve,n,!1),n!==he&&(J[t]=n[4])}else J[t]=-1}let f=J[t];J[t]=f<0?-1/0:f>0?s-f:1/0}var Se=.034,Ce=.098,we=.026,Te=.09,Ee=.0115,J=new Float64Array(64);function at(e,t,n,r,i){for(;r<i;r++)H[0]=V[0]+V[2]*U[r]-V[3]*W[r],H[2]=V[1]+V[3]*U[r]+V[2]*W[r],floorAt(n,r),t.includes(_e)||(t[++t[0]]=_e),_e!==null&&!e.on.has(_e)&&stands(e,_e)}var Y=[0,0,0,0,0],De=.6*Te;function fits(e,t,n,r,i){let a=V[4],o=V[5],s=V[6],c=Ee*o,l=n*o,u=r*o,d=i*o,f=-l-c,p=u+c,m=Math.round(1.25*d/c),h=0,g=0,_=0,v=0,y=0,b=!0;for(let n=0;n<e;n++){let e=t[n];if(e<f||e>p)continue;let r=J[n];if(!(Math.abs(r-a)<.3*o)){b=!1;break}h++,g+=e,_+=r,v+=e*e,y+=e*r}if(b&&h>2){let n=(h*y-g*_)/(h*v-g*g),r=(_-n*g)/h,i=0;for(let a=0;a<e;a++){let e=t[a];e>=f&&e<=p&&(i=Math.max(i,Math.abs(J[a]-r-n*e)))}if(i<.008*o&&Math.abs(n)<1){Y[0]=r,Y[1]=0,Y[2]=n,Y[3]=1,Y[4]=(u-l)/2;return}}let x=1/0;Y[3]=0;for(let n=-m;n<=m;n++){let r=-1/0,i=0;for(let a=0;a<e;a++){let e=t[a]-n*c;e<f||e>p||(i++,J[a]>r&&(r=J[a]))}if(!(Math.abs(r-a)<.22*o)||Math.abs(n*c)>d&&!(Math.abs(r-s)<.008*o))continue;let m=0,h=!1,g=NaN,_=0;for(let i=0;i<e;i++){let e=t[i]-n*c;e<f||e>p||J[i]<r-.008*o||(m++,_=e,g!==g&&(g=e),e>-.4*l&&e<.65*u&&(h=!0))}if(!h||m<.45*i)continue;let v=Math.abs(n*c)/o*7.2+Math.abs(r-a)/o*2.7+(1-m/i)*1.2+(Math.abs(r-s)>.008*o?.5:0);v<x&&(x=v,Y[0]=r,Y[1]=n*c,Y[2]=0,Y[3]=1,Y[4]=(g+_)/2)}}var Oe=1.2,bid=e=>{e.bid!==(e.bid=e.s.until)&&(e.until=Math.max(e.until,time.now+Oe),q=!0)},ke=0;function soles(e,t,n,r,i,a,o,c){let l=R.get(t);if(l===void 0){let r=takes(7*n+1);R.set(t,l={s:t,t:e,at:r,n:7*n+1,feet:n,near:0,x:NaN,y:0,z:0,turn:0,until:time.now+be,bid:0,due:!1,dues:new Uint8Array(2*n),lates:new Uint8Array(2*n),by:[],lain:new Float64Array(24*n),on:new Set,told:new Float64Array(2*n),stood:new Float64Array(3*n),vx:0,vy:0,vz:0,ay:0,falls:!1}),blank(r,7*n+1);for(let e=0;e<2*n;e++)l.by.push([0,null,null,null,null])}l.near<N-1&&(l.x=NaN,l.dues.fill(1));let u=time.now-z[5];if(u>1e-4&&l.w!==(l.w=time.now)){if(u>.1||c!==c||l.x!==l.x)l.vx=l.vy=l.vz=l.ay=0;else{let t=(i-l.y)/u,n=(t-l.vy)/u,o=l.told[0]!==0&&(s.aloft===null?l.t.motion?.move?.airborne:s.aloft(e));l.vx=(r-l.x)/u,l.vz=(a-l.z)/u,l.ay=n,l.vy=t;let d=o===void 0?t<-1.2&&n<-3&&n>-40:o,f=(l.at+4*l.feet)*4,p=0,h=0;if(d&&t<1&&t>-60){let e=l.s.rig.high?i:i-c/2,o=Math.max(-40,Math.min(0,n)),s=l.t.at.space;ge=l.t,ve=Math.ceil(time.now),ye=4*c;let u=0,d=0;for(let n=1;n<=4;n++){let i=.0625*n,f=e+t*i+.5*o*i*i,m=r+l.vx*i,g=a+l.vz*i;(n===1||Math.hypot(m-H[0],g-H[2])>.05*c)&&(H[0]=m,H[1]=Math.max(e,f)+.12*c,H[2]=g,floorAt(s,0));let _=J[0],v=f-_;if(_<1/0&&v<=0){p=time.now+u+(d>0?d/(d-v):1)*(i-u),h=_;break}u=i,d=v<1/0?v:0}ge=null}(p!==0||l.falls)&&(l.falls=p!==0,m[f]=p,m[f+1]=h,m[f+2]=0,m[f+3]=p===0?0:1,gpu.writeBuffer(m,f,4))}}return nigh(t,l),Math.abs(r-l.x)<.001&&Math.abs(i-l.y)<.001&&Math.abs(a-l.z)<.001&&Math.abs(o-l.turn)<.001||(Math.abs(r-l.x)<.001&&Math.abs(a-l.z)<.001&&Math.abs(o-l.turn)<.001&&l.on.size===0&&!s.aloft?.(e)&&(l.due=!0,l.dues.fill(1)),l.until=time.now+Oe,l.x=r,l.y=i,l.z=a,l.turn=o),l.due||time.now<l.until}var rowOf=(e,t)=>e.at+(t<e.feet?4*t:4*e.feet+1+3*(t-e.feet)),X=new Float64Array(7),Ae=new Float64Array(9),Z=new Float64Array(3),lies=e=>e===null||!worldPosition(e,X)?!1:(c[0]=X[5],c[1]=X[4],c[2]=X[6],turnOf(Ae,0),!0),into=(e,t,n,r,i)=>{for(let a=0;a<3;a++)e[t+a]=Ae[3*a]*n+Ae[3*a+1]*r+Ae[3*a+2]*i},out=(e,t)=>{for(let n=0;n<3;n++)Z[n]=Ae[n]*e[t]+Ae[3+n]*e[t+1]+Ae[6+n]*e[t+2]},stands=(e,t)=>{e.on.add(t),watch(t,()=>{e.on.delete(t),moves(e,t)})};function moves(e,t){if(R.get(e.s)!==e||e.s.whole)return;let n=lies(t)&&X[0]===e.t.at?.space,r=!1;for(let i=0;i<2*e.feet;i++){let a=e.by[i];if(e.told[i]===0||!a.includes(t))continue;let o=12*i,s=e.lain,c=rowOf(e,i)*4;if(!n||a[0]!==1){e.dues[i]=1,e.due=q=!0;continue}r=!0,out(s,o+3),m[c+4]=Z[0],m[c+6]=Z[2],out(s,o+6),m[c+8]=Z[0],m[c+9]=Z[2],out(s,o);let l=m[c+10]=X[1]+Z[0],u=m[c+5]=X[2]+Z[1],d=m[c+11]=X[3]+Z[2];m[c+7]=1,gpu.writeBuffer(m,c+4,8),i<e.feet&&(e.stood[i*3]=l,e.stood[i*3+1]=d,e.stood[i*3+2]=u),m[c+3]===e.told[i]&&(out(s,o+9),m[c]=l,m[c+1]=d,m[c+2]=Math.atan2(-Z[0],-Z[2]),gpu.writeBuffer(m,c,3))}r&&stands(e,t)}function sole(e,t){let r=e.t,i=r.at,a=rowOf(e,t)*4;if(i===void 0)return;if(!(Math.abs(m[a])+Math.abs(m[a+1])<26e6)){e.told[t]=m[a+3],e.dues[t]=e.lates[t]=0;return}let o=tallOf(r),s=m[a],c=m[a+1],l=m[a+2],u=-Math.sin(l),d=-Math.cos(l),f=Ee*o,p=i.space,h=i.x,g=i.z;{let e=s-h,t=c-g;Math.sqrt(e*e+t*t)<4*o||(h=s,g=c)}let _=e.s.rig.high?i.y:i.y-o/2,v=e.t.motion?.move,y=s-h,b=c-g,x=Math.sqrt(y*y+b*b),S=v!==void 0&&v.step>0?v.step:.25*o;ge=r,ve=Math.ceil(time.now);let C=n.asks===null,w=NaN;ye=S+.3*o;for(let e=Math.max(.1,o/20),t=e;;t+=e){if(n.asks!==null&&!(Math.abs(_-w)+S+.5*o<=me*o)){w=_,G=n.asks.around(p,(h+s)/2,_-me*o,(g+c)/2,_+me*o,x/2+.357*o,passes),C||=G.late;for(let e=0;e<G.n&&!C;e++)C=G.slots[e]===-2||G.slots[e]===-3}if(!(t<x))break;H[0]=h+y*t/x,H[1]=_+S,H[2]=g+b*t/x,floorAt(p,0);let e=J[0];if(!(e>=_-.3*o&&e<=_+S))break;_=e}let T=e.by[t],E=_+.23*o,D=.46*o,O=s-e.stood[t*3],k=c-e.stood[t*3+1];T.fill(0),e.dues[t]=0,V[0]=s,V[1]=c,V[2]=u,V[3]=d,H[1]=E,ye=D,U[0]=-.034*o,U[1]=Ce*o,U[2]=.032*o,U[3]=U[4]=W[0]=W[1]=W[2]=0,W[4]=-(W[3]=-.026*o),at(e,T,p,0,2);let A=(J[1]-J[0])/(.132*o),j=J[0]+A*Se*o,M=0,N=0,P=0,F=!1,te=.008*o;if(Math.abs(j-_)<.22*o&&Math.abs(A)<1&&(at(e,T,p,2,3),Math.abs(J[2]-j-A*.032*o)<te&&(at(e,T,p,3,5),P=(J[4]-J[3])/(2*we*o),F=Math.abs((J[3]+J[4])/2-j)<te&&Math.abs(P)<1)),!F){let r=-.1465*o,i=Math.ceil(.357*o/f)+1;for(let e=0;e<i;e++)U[e]=r+e*f,W[e]=0;let a=.26*o;if(G?.n>0&&(G=n.asks.around(p,s,E-D,c,E,a,passes)),G?.n===0&&!G.scattered&&n.ground?.hollow?.(p,Math.floor(s-a),Math.floor(E-D),Math.floor(c-a),Math.ceil(s+a),Math.ceil(E),Math.ceil(c+a),ve)?J.fill(-1/0,0,i):at(e,T,p,0,i),V[4]=_,V[5]=o,V[6]=e.told[t]!==0&&Math.sqrt(O*O+k*k)<.12*o?e.stood[t*3+2]:NaN,fits(i,U,Se,Ce,Te),F=Y[3]===1,j=Y[0],M=Y[1],A=Y[2],P=0,F){let t=-.0935*o,n=Math.ceil(.187*o/f)+1,r=Y[4];for(let e=0;e<n;e++)U[e]=M+r,W[e]=t+e*f;at(e,T,p,0,n);for(let e=0;e<n;e++)J[e]-=A*r;V[4]=j,V[6]=NaN,fits(n,W,we,we,De),Y[3]&&(j=Y[0],N=Y[1],P=Y[2])}}G=ge=null,(e.lates[t]===1||m[a+7]===-1)&&ee!==null&&(m[a+7]!==(F?1:-1)||F&&Math.abs(m[a+5]-j)>.001)&&(ee[e.s.rig.pass]=time.now),e.lates[t]=+!!C;let I=Math.sqrt(A*A+1+P*P),ne=u*M-d*N,re=d*M+u*N;if(m[a+4]=-(A*u-P*d)/I,m[a+5]=j,m[a+6]=-(A*d+P*u)/I,m[a+7]=F?1:-1,m[a+8]=ne,m[a+9]=re,m[a+10]=s,m[a+11]=c,gpu.writeBuffer(m,a+4,8),e.told[t]=m[a+3],F&&T[0]===1&&lies(T[1])){let n=12*t,r=e.lain;into(r,n,s-X[1],j-X[2],c-X[3]),into(r,n+3,m[a+4],1/I,m[a+6]),into(r,n+6,ne,0,re),into(r,n+9,u,0,d)}else T[++T[0]]=null;F&&t<e.feet&&(e.stood[t*3]=s,e.stood[t*3+1]=c,e.stood[t*3+2]=j)}var je=new Float64Array(9),Q=new Float64Array(512),Me=[],$=0,lined=(e,t,n,r)=>{let i=e.b,a=e.f,o=Me[r>>3]?.passable===!0?e.softs??-1:-1,s=i===void 0||n.x!==a[0]||n.y!==a[1]||n.z!==a[2]||(t.rotation?.y??0)!==a[3]?-1:6*e.n;for(;(s-=6)>=0;){if(!(o>>s/6&1))continue;let e=0;for(;e<3&&Q[r+1+e]+Q[r+5+e]>=i[s+e]&&Q[r+1+e]-Q[r+5+e]<=i[s+3+e];)e++;if(e===3)break}return s!==-6},sat=e=>{if(e.lay?.size){for(let t of e.lay.keys())if(Me.includes(t)){e.due=!0;return}}let t=e.t,n=t.at,r=tallOf(t),i=.45*r,a=n?.space,o=n?.x,s=n?.y,c=n?.z;for(let l=0;l<$;l+=8)if(a===Q[l]&&Math.abs(o-Q[l+1])<Q[l+5]+i&&Math.abs(c-Q[l+3])<Q[l+7]+i&&Math.abs(s-Q[l+2])<Q[l+6]+2.2*r&&lined(e,t,n,l)){e.due=!0;break}};on(`mesh`,(e,t)=>{if(R.size+de.size!==0&&e!==null&&e===r.mesh&&t.size!==void 0){let e=t.size/2;Q.fill(e,5,8),Q[0]=t.space,Q[1]=t.x+e,Q[2]=t.y+e,Q[3]=t.z+e,Q[4]=Math.sqrt(3*t.size**2)/2+2,$=8,swept()}});var Ne=null;function near1(e){if(e.s.slot<0||e.t.at===void 0)return;let t=e.at*4,n=Math.abs(m[t+3]),r=tallOf(e.t);m[t+11]!==e.deep&&(m[t+11]=e.deep,D=Math.min(D,t+8),O=Math.max(O,t+12));let i=m[t+3]>0;if(n!==0&&n!==e.asked&&Ne!==null&&!i&&(i=Ne.under(e.t.at.space,m[t],m[t+1]+.1*r,m[t+1]-.35*r,m[t+2],e.t)),i&&n!==e.asked&&Ne!==null){let i=Ne.raycast(e.t.at.space,m[t],m[t+1]+r/2,m[t+2],0,-1,0,r*1.5,e.t);m[t+4]=w.x,m[t+5]=w.y,m[t+6]=w.z,m[t+7]=i?n:-n,m[t+8]=w.nx,m[t+9]=i?w.ny:1,m[t+10]=w.nz,m[t+12]=w.vx,m[t+13]=w.vy,m[t+14]=w.vz,m[t+15]=i&&Ne.free(w.thing)?1:0,e.asked=n,D=Math.min(D,t+4),O=Math.max(O,t+16),e.on=i&&w.thing!==null&&w.thing.at!==void 0?w.thing:null}else n!==0&&n!==e.asked&&m[t+7]>0&&(m[t+7]=-n,e.on=null,D=Math.min(D,t+4),O=Math.max(O,t+8))}function trod1(e){let t=e.s;if(t.slot<0||e.t.at===void 0)g.delete(t),gives(e);else for(let n=0;n<e.n;n++){let r=(e.at+n)*4,i=m[r+3];i!==e.landed[n]&&(e.landed[n]>=0&&i!==0&&!(e.hid>>n&1)&&_.push(e.t,t.rig.stood[n],m[r],m[r+1],m[r+2]),e.landed[n]=i)}}var Pe=!1,Fe=!1,tread1=e=>{if(!Fe&&e.s.slot>=0){e.due&&(e.due=!1,e.until=Math.max(e.until,time.now+.1));for(let t=0;t<2*e.feet;t++){let n=m[rowOf(e,t)*4+3];if(n!==0&&(n!==e.told[t]||e.dues[t]===1)){if(Fe=Ve.due?.()===!0)return;n!==e.told[t]&&(e.until=Math.max(e.until,time.now+Oe)),sole(e,t)}}}};function answers(){kinds(),E=!1,q=!0,te||(te=!0,I=NaN),Ne=n.asked===null?null:n.asked(),v.forEach(near1),g.forEach(trod1),Pe=!0,sends()}var Ie=l(answers),reads=()=>{E=!0,gpu.readBuffer(m,0,T*4,!te,Ie)||gpu.readBuffer(m,0,T*4).then(Ie)},told=()=>{if(A!==null&&A.length!==0){for(let e of A)S.push(e);A.length=0}},Le=0,far1=e=>{(e.near!==N||e.s.slot<0)&&leaves(e)},swept=e=>{$&&de.forEach(sat),e||R.forEach(far2),$=Me.length=0},late1=(e,t)=>e.lates[t]===1||t<e.feet&&m[rowOf(e,t)*4+7]===-1,home1=e=>{for(let t=0;t<e.lates.length;t++)late1(e,t)&&(e.dues[t]=1,e.due=q=!0)},homes1=()=>{R.forEach(home1);let e=s.stirs;for(let[t,r]of fe){let i=t.at;if(!e||i===void 0||!t.motion?.body?.first||t.motion.limp!==void 0){fe.delete(t);continue}if(n.asks===null)continue;let a=tallOf(t),o=r?i.y:i.y-a/2;ge=t;let s=n.asks.around(i.space,i.x,o-me*a,i.z,o+me*a,.357*a,passes);ge=null;let c=s.late;for(let e=0;e<s.n&&!c;e++)c=s.slots[e]===-2||s.slots[e]===-3;c||(fe.delete(t),e(t,!0))}};function far2(e){if(e.near!==N||e.s.slot<0){for(let t=0;t<e.lates.length;t++)if(late1(e,t)){fe.set(e.t,e.s.rig.high===!0);break}rowsEnd(e),R.delete(e.s)}else for(let t=0;t<$;t+=8)if(Math.abs(e.x-Q[t+1])<Q[t+4]&&Math.sqrt((e.x-Q[t+1])**2+(e.y-Q[t+2])**2+(e.z-Q[t+3])**2)<Q[t+4]&&e.t.at?.space===Q[t]){e.due=q=!0,e.dues.fill(1);break}}var Re=`feet's lists`,kinds=()=>{ze!==Re&&(ze=Re,R.forEach(rowsEnd),R.clear())},ze=``,Be=!1;function walks(e,r,i){if(!te)return E||reads(),!1;let a=e.at,o=e.rotation;if(r.whole||r.slot<0||a===void 0)return!1;let s=a.x,c=a.y,l=a.z,u=z[10]=z[4]-Math.hypot(s-t.x,c-t.y,l-t.z);if(i&&!(a.space===t.space&&u>=0))return!1;let d=e[`camera/inside`]===!0,f=r.rig,p=a.parent!==null,h=tallOf(e),g=o===void 0?0:o.y;if(f.live===void 0)return!d&&!p&&f.treads!==null&&soles(e,r,f.treads.length/3,+s,+c,+l,+g,+h);if(Be&&trodden(e,r),p)return!1;if(f.pass!==1)return!d&&soles(e,r,f.stood.length,+s,+c,+l,+g,+h);let _=v.get(r);if(_===void 0){let t=takes(4);blank(t,4),_={s:r,t:e,at:t,n:4,near:0,asked:0,rides:rider(e,t),on:null,over:null,under:null,until:-1e9,deep:0},v.set(r,_),C[t]=_}nigh(r,_),_.on!==_.over&&(ends(_.under),_.over=_.on,_.under=_.on===null||_.on.at===void 0?null:rider(_.on,_.at));let y=h===void 0?1:h,b=n.liquid,x=f.high?c:c-y/2,S=b?.asked,w=!b||x>b.high?.[0]?0:b.sinks?(S[0]=a.space,S[1]=s,S[2]=l,S[3]=x,b.sinks(),S[7]):b.under(a.space,s,x,l);return w!==_.deep&&(_.deep=w,m[_.at*4+11]=w,D=Math.min(D,_.at*4+8),O=Math.max(O,_.at*4+12)),time.now-_.until<2.5*Math.sqrt(y/z[6])}var lone1=e=>{(t.moves===I&&(e.w===z[7]||!Be&&e.near===N-1&&e.vy===0&&!e.falls&&!e.s.whole)?(e.near=N,e.due||e.until>z[7]):walks(e.t,e.s,!0))&&(q=!0)},lones=()=>{R.forEach(lone1),v.forEach(lone1)},all=()=>v.size+R.size+(!Be&&k.get(L?.motion?.body?.first)?.stir&&L[`camera/inside`])===M.n;function going(){let e=time.now,r=canvas.height,i=v.size!==0,a=re;for(let e of changed(`camera`))ie=0;mainCamera!==ie&&(a=(ie=mainCamera).camera||1);for(let t of changed(0,`at`,`motion/near`)){let n=C[t.motion.near.rows];n!==void 0&&(n.until=e),q=!0}if(Be=y>0)y--,Le||=(on(`flush`,()=>{Le=2,told()}),1);else if(g.size!==0){for(let e of g.values())if(gives(e),e.s.slot>=0){let t=j[e.s.slot].motion.stirs;t.feet===e.at&&(t.feet=0)}g.clear(),b=-1e9}(r!==ne||a!==re)&&(ne=r,re=a,z[4]=.02*r/2/Math.tan(a/2),I=NaN);let o=t.moves===I;if(!o){let e=Math.hypot(1e9*(B[0]-(B[0]=t.space)),B[1]-(B[1]=t.x),B[2]-(B[2]=t.y),B[3]-(B[3]=t.z));z[8]-=e,o=M.n<ue&&I===I&&((z[9]-=e)>0||all()&&(z[9]=z[4]/8)),o&&z[8]>0&&(I=t.moves)}if(o){if(M.n>=ue)for(let e of changed(0,`at`,`camera/inside`,`motion/body`))I=NaN;else for(let e of changed(0,`at`,`camera/inside`,`motion/body`,{not:`motion/bare`})){let n=k.get(e.motion.body.first),r=R.get(n),i=n&&(r||n.rig.live!==void 0||n.rig.treads!==null)&&e.at.space===t.space&&(z[10]=z[4]-Math.hypot(e.at.x-t.x,e.at.y-t.y,e.at.z-t.z))>=0;(r===void 0?i&&e!==L&&!v.has(n)&&walks(e,n,!1):i&&n.slot>=0&&!n.whole&&e.at.parent===null&&!e[`camera/inside`]?soles(e,n,r.feet,+e.at.x,+e.at.y,+e.at.z,+r.turn,+tallOf(e)):!(r.near=0))&&(q=!0)}for(let e of changed(`motion/stirs`))I=NaN;o=I===I}if(i&&(n.liquid!==se||n.went!==ce)&&(se=n.liquid,ce=n.went,q=!0),ee!==null){let e=0;for(let t of ee)t>e&&(e=t);ke!==(ke=e)&&R.forEach(bid)}if(q||=Be||t.moves!==I){N++,z[7]=e;let r=n.gravity;if(z[6]=Math.max(Math.sqrt(r[0]*r[0]+r[1]*r[1]+r[2]*r[2]),.01),Be)for(let t of changed(0,`at`,`motion/body`)){let n=k.get(t.motion.body.first);n!==void 0&&!n.whole&&n.slot>=0&&trodden(t,n)&&(b=Math.max(b,e+2.5*Math.sqrt(tallOf(t)/z[6])))}if(t.moves!==I&&(z[8]=1/0),q=!1,o||all())lones();else{let e=L;L=null,z[9]=z[4]/8;for(let e of near(B,z[4],`motion/body`)){let t=k.get(e.motion.body.first);t!==void 0&&walks(e,t,!1)?q=!0:e[`camera/inside`]&&!v.has(t)&&(L=e)}e!==L&&e?.at!==void 0&&delete e[`motion/bare`],L&&(L[`motion/bare`]=!0)}I=t.moves??-1,ae=-1}let s=q;return z[5]=e,(n.homes!==P||n.asks!==null!==F)&&(P=n.homes,F=n.asks!==null,homes1()),i&&v.forEach(far1),s}function note(e){let t=e.at,n=e.size;if(t===void 0||n===void 0)return;$===Q.length&&swept();let r=$;if($+=8,Q[r]=t.space,Q[r+1]=t.x,Q[r+2]=t.y,Q[r+3]=t.z,Q[r+4]=Math.sqrt(n.x**2+n.y**2+n.z**2)/2+2,!de.size)return;if(Me[r>>3]=e,`physics/body`in e?e.passable:!i(e)){Q[r+5]=NaN;return}let a=e.rotation,o=c;o[0]=a?.x??0,o[1]=a?.y??0,o[2]=a?.z??0,turnOf(je,0);for(let e=0;e<3;e++)Q[r+5+e]=(Math.abs(je[e])*n.x+Math.abs(je[6+e])*n.z)/2+Math.abs(je[3+e])*n.y}function newly(e){for(let t of changed(`size`))e&&note(t);if(r.depth!==null){for(let t of changed(`land/changes`,`at`,`size`))e&&note(t);for(let t of changed(`land/built`,`at`,`size`))e&&note(t)}}var Ve=on(`tick`,()=>{if(r.cell!==le&&(le=r.cell,s.lands?.(1)),k===null)return;if(ze!==Re&&kinds(),Pe&&=(Ve.due?.(!0),Fe=!1,R.forEach(tread1),Fe),A?.length&&told(),Le>1){for(let e=0;e<_.length;e+=5){let t=S.pop()??{thing:null,bone:0,x:0,y:0,z:0};t.thing=_[e],t.bone=_[e+1],t.x=_[e+2],t.y=_[e+3],t.z=_[e+4],A.push(t)}_.length=0}let e=t.space===0||mainCamera===null||M.n===0||E&&!te,n;if(e){if(N++,I=NaN,v.forEach(far1),de.size===0)return}else n=going();let i=!oe;if((oe=R.size+de.size===0)||newly(i),e)return swept(!0);($!==0||k.size!==ae)&&(ae=k.size,swept()),O>D&&sends(),!E&&!Pe&&(n||z[5]<b)&&reads(),E&&(q=!1)}),He=[`motionGoes`,`motionSole`,`motionTold`,`motionMoved`,`motionNext`,`motionSoon`,`motionNexts`,`motionGrounds`],Ue=`
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> motionAsks: array<vec4f>;
// motionSole: WHAT A FOOT NEAR THE EYE STANDS ON, by her thread (soles). row: its rows; at: where it stands or will land, not moved; yaw: its way. It asks where that is another place than its last (motionAsk), and is
// handed the last answer of a place within a twentieth of its body (tall) of it (motionMet): which way that faces and how high (w, under -1e30: none). Its fourth row: how far it is moved (on: seconds that comes on by: none as a foot leaves what moved it). ROWS FIRST: a run waits once.
// (how often the ground about the body whose going is said was told to have changed, of 32: going.js says it, its feet read it)
var<private> motionNews: f32;
fn motionGrounds(news: u32) { motionNews = f32(news); }
fn motionAsk(row: u32, was: vec4f, at: vec2f, yaw: f32, far: f32) -> bool { let round = yaw - was.z; let asks = (was.w <= 0.0) | (distance(was.xy, at) > far) | (abs(round - goTau * floor(round / goTau + 0.5)) > 0.06); if (asks) { motionAsks[row] = vec4f(at, yaw, max(camera.time, 0.001)); } return asks; }
fn motionMet(A: vec4f, here: bool) -> vec4f { return select(vec4f(0.0, 1.0, 0.0, -2.0e30), vec4f(A.x, sqrt(max(1.0 - A.x * A.x - A.z * A.z, 0.1)), A.z, A.y), here); }
fn motionSole(row: u32, at: vec2f, yaw: f32, tall: f32, on: f32) -> vec4f {
  let was = motionAsks[row]; let A = motionAsks[row + 1u]; let B = motionAsks[row + 2u]; let M = motionMoved(row); let asks = motionAsk(row, was, at, yaw, 0.008 * tall);
  let here = ((A.w != 0.0) & all(B.zw == select(was.xy, at, asks))) | (distance(B.zw, at) < 0.05 * tall);
  if (here & any(vec4f(B.xy, M) != vec4f(0.0))) { motionShifts(row, A, B, M, at, on); }
  return motionMet(A, (A.w > 0.5) & here);
}
// motionShifts: how far a foot is moved (M) comes on over a twentieth of a second, to where the place asked fits (not where asked, of what moved it: it fits in the world's place); one unmoved that fits where asked writes none
fn motionShifts(row: u32, A: vec4f, B: vec4f, M: vec2f, at: vec2f, on: f32) { motionAsks[row + 3u] = vec4f(M + (select(vec2f(0.0), B.zw + B.xy - at, (A.w > 0.5) & (dot(B.xy, B.xy) > 1.0e-8)) - M) * (1.0 - exp(-on / 0.05)), 0.0, 0.0); }
// (what was told is of what is asked. Behind motionSole it is read off its rows again: an Adreno loses what one function leaves in a word of the program's for the next)
fn motionTold(row: u32) -> bool { return (motionAsks[row + 1u].w != 0.0) & all(motionAsks[row + 2u].zw == motionAsks[row].xy); }
fn motionMoved(row: u32) -> vec2f { return motionAsks[row + 3u].xy; }
// motionNext: WHERE A FOOT THAT STANDS LANDS NEXT, asked ahead (row: its own three; motionNexts: its ask in hand; a body's own copy of the files beside this one calls these by their words: none is given another). motionSoon: that answer as a swinging foot takes it, of a place as near this one as motionSole's
fn motionNexts(row: u32, was: vec4f, at: vec2f, yaw: f32, tall: f32) { _ = motionAsk(row, was, at, yaw, 0.04 * tall); }
fn motionNext(row: u32, at: vec2f, yaw: f32, tall: f32) { motionNexts(row, motionAsks[row], at, yaw, tall); }
fn motionSoon(row: u32, foot: u32, at: vec2f, tall: f32, on: f32) -> vec4f { let A = motionAsks[row + 1u]; let B = motionAsks[row + 2u]; let M = motionMoved(foot); let here = (A.w > 0.5) & (distance(B.zw, at) < 0.05 * tall); if (here & any(vec4f(B.xy, M) != vec4f(0.0))) { motionShifts(foot, A, B, M, at, on); } return motionMet(A, here); }
const goTau = 6.2831853;
fn goY(a: f32) -> vec4f { return vec4f(0.0, sin(a * 0.5), 0.0, cos(a * 0.5)); }
fn goX(a: f32) -> vec4f { return vec4f(sin(a * 0.5), 0.0, 0.0, cos(a * 0.5)); }
fn goZ(a: f32) -> vec4f { return vec4f(0.0, 0.0, sin(a * 0.5), cos(a * 0.5)); }
// (0 to 1 with no speed and no bending at either end)
fn goEase(x: f32) -> f32 { let t = clamp(x, 0.0, 1.0); return t * t * t * (t * (6.0 * t - 15.0) + 10.0); }
// (the greater of two, with no corner where they cross)
fn goOver(a: f32, b: f32) -> f32 { return 0.5 * (a + b + sqrt((a - b) * (a - b) + 0.0004)); }
// (how high a ground that lies through a place at a slant is under another place)
fn goUnder(at: vec3f, slant: vec3f, p: vec3f) -> f32 { return at.y - (slant.x * (p.x - at.x) + slant.z * (p.z - at.z)) / max(slant.y, 0.3); }
// (a bone's turn from its parent that turns it by d, said in the body's own ways, from how it rests)
fn goSays(R: u32, said: u32, b: u32, d: vec4f) {
  let o = R + 8u + b * 16u; let parent = motionData[o + 3u]; var Qp = vec4f(0.0, 0.0, 0.0, 1.0); if (parent != 0xffffffffu) { Qp = motionV4(R + 8u + parent * 16u + 4u); }
  motionSaid[said + 3u + b * 2u] = motionMul(vec4f(-Qp.xyz, Qp.w), motionMul(d, motionV4(o + 4u)));
}
// (where a leg is in its stride, 0 as its foot lands: the two of a pair half a cycle apart; of pairs along a body, each a quarter
// cycle or less behind the pair before it at a walk, so one foot lifts at a time, and half a cycle at a trot, so diagonals go
// together; at a gallop the two of a pair come together and the pairs apart. word: the leg's own, of its rig)
fn goFalls(clock: f32, word: u32, trot: f32, gallop: f32, lively: f32) -> f32 {
  let pairs = f32(max((word >> 9u) & 127u, 1u));
  let between = select(mix(0.5 / pairs, 0.5, trot), 0.5, pairs < 1.5); let across = select(0.5 - 0.4 * gallop, 0.5 * (1.0 - smoothstep(0.8, 1.0, lively)), pairs < 1.5);
  return fract(clock + f32((word >> 1u) & 1u) * across + f32((word >> 2u) & 127u) * between);
}
// (the lesser of two, with no corner where they cross: within so much of each other)
fn goUnderOf(a: f32, b: f32, within: f32) -> f32 { return 0.5 * (a + b - sqrt((a - b) * (a - b) + within * within)); }
// (how far a foot in the air has gone from where it left to where it will land, 0 to 1, at w of its swing: it gathers speed over the
// ground till by.x, goes on to by.w times that speed by by.y, and gives it up evenly by by.z; soft: how gently each begins)
fn goSwings(w: f32, by: vec4f, soft: f32) -> f32 {
  let a = by.x; let b = by.y; let c = by.z; let r = by.w;
  let t = min(w / a, 1.0); let s = clamp((w - a) / max(b - a, 1.0e-4), 0.0, 1.0); let u = clamp((w - b) / max(c - b, 1.0e-4), 0.0, 1.0);
  return (a * mix(0.5 * t * t, t * t * t * (1.0 - 0.5 * t), soft) + (b - a) * (s + 0.5 * (r - 1.0) * s * s) + r * (c - b) * (u - mix(0.5 * u * u, u * u * u * (1.0 - 0.5 * u), soft))) / (0.5 * a + 0.5 * (1.0 + r) * (b - a) + 0.5 * r * (c - b));
}
// (a turn by an angle about a way of length 1)
fn goAbout(n: vec3f, a: f32) -> vec4f { return vec4f(n * sin(a * 0.5), cos(a * 0.5)); }
// (0 at a to 1 at b, with no speed and no bending at either end)
fn goFrom(a: f32, b: f32, x: f32) -> f32 { return goEase((x - a) / (b - a)); }
// THE BODY IS SAID FROM HOW ITS THING MOVED. Kept for it, behind its bones' and limbs' rows: where it was and when; its
// velocity and its rig's block; its pace of late, how fast its fall changes, its ground's going east, which
// way it faced; its cycle's clock, how fast it turns, how far its hips give under a landing and how fast; how far what it
// carries above its hips has come to a run's carriage, how many feet were off the ground, its ground's going north, the table's count its bones lie by; its
// change of speed across its way (east, north: its first and third), how high its legs let its hips ride; how far it has gone its own way, its wave's clock, how much it is in the
// air, and in liquid; how much it climbs, how far its chains bend into its turn, the first half of that carriage's coming, its climb's clock. In its first row beside its seat: how far the feet it stands on let it turn, how long it has stood, and
// how far it bows. Then three rows a leg: where its foot stands in the world (or left the ground) and how far through its
// swing it is (0: it stands); which way the foot points, how long it has stood, how many times it has landed, whether it
// has stood through its turn on the ground since (1; under nought: it left out of its turn); how the ground lies where it
// stands, whether the shape said so. And a row a limb: its hold (climb.js). EACH READ WHERE USED, STORED WHERE FINAL.
fn motionGoes(k: Thing, stood: vec3f, lies: f32, nearAt: u32, feet: u32) {
  let first = u32(motion_body_first(k)); let said = u32(motion_body_said(k)); let R = motionRig(k); if (first == 0u || said == 0u || R == 0u) { return; }
  let seat = motion_body_seat(k); let now = camera.time;
  let n = motionData[R]; let scale = motionF(R + 1u); let limbs = motionData[R + 2u]; let limbsAt = motionData[R + 6u];
  let limbRows = said + 2u + n * 2u; let kept = limbRows + limbs * 2u;
  let role = motionData[R + 4u]; var S = motionSize(k); if ((role & 0x10000u) != 0u) { S = vec3f(S.y); }
  let base = select(-0.5 * S.y, 0.0, (role & 0x40000u) != 0u);
  // (one said the frame before went on that frame's length: late in its hour the clock tells no better)
  let valid = motionSaid[said].x == seat; let gap = motionSince(${K(0)}.w); let dt = clamp(motionSpan(gap), 1.0e-6, 0.07);
  let by = rotate(vec3f(0.0, 1.0, 0.0), k); let came = motionCame(k, stood, rotate(vec3f(1.0, 0.0, 0.0), k), rotate(vec3f(0.0, 0.0, 1.0), k)); let O = came.O; let bx = came.bx; let bz = came.bz;
  let g = max(length(motionPulls()), 0.01); let h = atan2(-bz.x, -bz.z);
  // HOW IT MOVED. Nothing is known of one new here, put where it is, or last said half a second ago. A thing's
  // place is laid evenly between two ticks, thirty a second, so a speed read over under two of them steps: its velocity comes
  // on over a twelfth of a second, its fall's change over a sixth, its turning over a ninth, the pace its gait reads over a
  // fifth: a gait does not twitch.
  let fresh = !valid || gap < 0.0 || gap > 0.5 || motionLeapt(distance(O, ${K(0)}.xyz), dt);
  var went = vec3f(0.0); var dh = 0.0; var vel = vec3f(0.0); var drop = 0.0; var turn = 0.0;
  if (!fresh) {
    went = O - ${K(0)}.xyz; dh = motionRound(h - ${K(2)}.w);
    vel = mix(${K(1)}.xyz, went / dt, 1.0 - exp(-dt * 12.0)); drop = mix(${K(2)}.y, (vel.y - ${K(1)}.y) / dt, 1.0 - exp(-dt * 6.0)); turn = mix(${K(3)}.y, dh / dt, 1.0 - exp(-dt * 9.0));
  }
  // ITS LEGS: how many, how long (its highest hip over its floor), how far out its feet stand, and how far before its hip and
  // behind it a foot can stand: as far as the leg reaches with the hip as low as a stride carries it (0.13 of the way down);
  // behind, a foot that has a bone of its own is risen onto its toes
  var legs = 0.0; var L = 0.0; var out = 0.0; var before = 1.0e9; var behind = 1.0e9; var wings = 0.0;
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let kind = motionData[lo + 3u]; if (kind == 2u) { wings += 1.0; } if (kind != 1u) { continue; }
    let top = S * motionV3(R + 8u + motionData[lo] * 16u); let knee = S * motionV3(R + 8u + motionData[lo + 1u] * 16u); let ankle = S * motionV3(R + 8u + motionData[lo + 2u] * 16u);
    let toe = motionData[lo + 7u] >> 16u; var ball = ankle; if (toe != 0u) { ball = S * motionV3(R + 8u + (toe - 1u) * 16u); }
    let long = 0.99 * (length(knee - top) + length(ankle - knee)); let down = 0.87 * (top.y - ankle.y); let sole = length(ball - ankle);
    L = max(L, top.y - base); out += length(ball.xz); legs += 1.0;
    before = min(before, sqrt(max(long * long - down * down, 0.0))); behind = min(behind, sqrt(max((long + 0.8 * sole) * (long + 0.8 * sole) - down * down, 0.0)));
  }
  // (one with no leg is as long as its box, times how much of the box its block says it fills: motion.js legOf)
  if (legs == 0.0) { L = S.y * select(1.0, motionF(motionHeldAt(R) - 1u), n > 1u); } else { out /= legs; }
  // ITS MANNER, its rig's three numbers (a fit's own: a person's), each -1 to 1, 0 where none is said. heft: a heavy body's times are longer (a
  // quarter at the most), its hips lie further over the foot that bears it; one with no weight does not touch
  // the ground. lively: how high it lifts its feet and rides, how far its arms go; at its most a pair's two feet land
  // together (a hop). mood: on two legs, bright, it leans back from its hips, its chest and its head high; glum, it bows.
  // (its back and its neck go with the hips as one piece: no bone turns for the mood, for a turn a bone sums with the bones a rig has)
  let chainsAt = motionData[R + 7u] + (motionData[R + 4u] & 0xffffu) * 8u; let heft = motionF(chainsAt + 3u); let lively = motionF(chainsAt + 4u); let mood = motionF(chainsAt + 5u);
  let floats = smoothstep(0.5, 1.0, -heft); let spring = 1.0 + 0.6 * lively;
  // THE GROUND UNDER IT is the world's shape (motion.js motionGround), looked for half a leg over its floor, as its legs step up,
  // and a third under it, as they step down. Where the shape has none there, or one a fiftieth of its leg
  // from its floor, a body near the eye says so (motionAsks) and the one ray answers there (the thread takes its answer back when the body asks no more). With no shape it stands on what
  // that met: a thing the shape does not hold, how it lies and how fast it goes. WHAT LIES OVER THE SHAPE'S GROUND AND IS NOT IN IT (paving, boards: a sheet a hand over the land, under what a cell tells apart)
  // bears its feet as it bears its floor: they stand so much over the shape (laid), each where the shape is under it; while its floor lies as that was told it asks nothing (nought: the answer stands). NO GROUND IS OVER THE FLOOR OF WHO STANDS ON IT: a shape that is (land still coarse, a hand or two over what the body stands on) has its feet so much under it. The body goes over its ground: rel, and went from
  // here. With neither, the plane of its own floor, slanted along its way as its climb says. found: it has ground within its
  // legs' reach; shape: its feet ask the shape; over: how far its floor is over its ground.
  let floorY = O.y + base; let up = 0.5 * L; let down = 0.35 * L;
  var groundAt = vec3f(O.x, floorY, O.z); var slant = vec3f(0.0, 1.0, 0.0); var carried = vec3f(0.0); var found = false; var shape = false;
  // ONE WITH NO LEG AND SOME WEIGHT LIES ON ITS GROUND: in the line between its ground under its first axle or joint and its last (the shape's within lift of its floor, else the body's own ground's), asked with the body's.
  var B = vec4f(0.0); var axle = vec2f(0.0); var axleY = vec2f(floorY); var beam = 0.0; var lift = up; var deep = up + down;
  for (var a = 0u; a < 3u; a++) {
    if (a == 1u && shape && legs == 0.0 && floats < 0.99) {
      var nAt = chainsAt + 6u;
      for (var c = 0u; c < motionData[chainsAt]; c++) { let m = motionData[nAt]; if (c == 0u) { axle = S.z * vec2f(motionF(R + 10u + motionData[nAt + 1u] * 16u), motionF(R + 10u + motionData[nAt + m] * 16u)); } nAt += m + 1u; }
      for (var e = 0u; e < (motionData[chainsAt + 1u] & 0xffffu); e++) { let z = S.z * motionF(R + 10u + motionData[nAt + e] * 16u); axle = select(vec2f(min(axle.x, z), max(axle.y, z)), vec2f(z), e == 0u); }
      beam = axle.y - axle.x; lift = max(up, 0.5 * beam); deep = 2.0 * lift;
    }
    if (a != 0u && !(beam > 0.05 * L)) { continue; }
    let p = select(O + bz * select(axle.x, axle.y, a == 2u), O, a == 0u); let G = motionGround(vec3f(p.x, floorY + lift, p.z), deep);
    if (a == 0u) { B = G; if (G.w > -1.0e29) { groundAt.y = G.w; slant = G.xyz; found = true; shape = true; } }
    else { axleY = select(axleY, vec2f(select(goUnder(groundAt, slant, p), G.w, G.w > -1.0e29)), vec2u(1u, 2u) == vec2u(a)); }
  }
  let agrees = shape && abs(floorY - B.w) < 0.02 * L; var laid = select(0.0, min(floorY - B.w, 0.0), shape && !agrees && legs > 0.0);
  if (nearAt != 0u) {
    let A = motionAsks[nearAt + 1u]; var when = max(now, 0.001) * select(1.0, -1.0, agrees);
    if (A.w > 0.0) {
      let lay = motionAsks[nearAt + 2u].xyz; let y = goUnder(A.xyz, lay, O); let goes = motionAsks[nearAt + 3u];
      // (what the ray met lies in the legs' reach: its ground where the shape has none there or it is a body physics can move, else what lies on the shape's)
      if (y < floorY + up && y > floorY - down) { if (!shape || goes.w > 0.5) { groundAt.y = y; slant = lay; carried = goes.xyz; found = true; shape = false; } else { laid = max(y - B.w, laid); if (!agrees && abs(floorY - y) < 0.02 * L) { when = 0.0; } } }
    }
    motionAsks[nearAt] = vec4f(O.x, floorY, O.z, when);
  }
  if (shape) { groundAt.y += laid; }
  let over = max(floorY - groundAt.y, 0.0);
  // (the ground's going comes on as the body's velocity does, so the two are late alike; how fast a body goes over ground
  // that itself goes is known no finer than a tenth of that ground's speed and twice what its speed changed by while it
  // came on: under that, the body stands on it)
  var car = vec2f(${K(2)}.z, ${K(4)}.z); if (fresh) { car = carried.xz; }
  let slack = 0.1 * length(carried.xz) + 2.0 * length(carried.xz - car); car = mix(car, carried.xz, 1.0 - exp(-dt * 12.0));
  var rel = vel; if (!fresh) { went -= carried * dt; rel -= vec3f(car.x, carried.y, car.y); }
  let keeps = max(length(rel.xz) - slack, 0.0) / max(length(rel.xz), 1.0e-6); rel = vec3f(rel.x * keeps, rel.y, rel.z * keeps); went = vec3f(went.x * keeps, went.y, went.z * keeps);
  // (its ground bore it the rest of its way: a foot on a thing that moves goes that far with it: nothing
  // parts a body from its feet but its own going over its ground)
  var bore = vec3f(0.0, carried.y * dt, 0.0); if (!fresh) { bore = vec3f(O.x - ${K(0)}.x - went.x, carried.y * dt, O.z - ${K(0)}.z - went.z); }
  if (!found && length(rel.xz) > 0.3) { let climb = clamp(rel.y / length(rel.xz), -1.0, 1.0); slant = normalize(vec3f(-climb * rel.x / length(rel.xz), 1.0, -climb * rel.z / length(rel.xz))); }
  var clock = ${K(3)}.x; var bobY = ${K(3)}.z; var bobV = ${K(3)}.w; var sway = ${K(4)}.x; let aloftWas = floor(${K(4)}.y); var flung = fract(${K(4)}.y) / 0.98;
  var gone = ${K(6)}.x; var wave = ${K(6)}.y; var air = ${K(6)}.z; var wet = ${K(6)}.w; var rested = motionSaid[said].z; var bows = motionSaid[said].w; var paced = ${K(2)}.x;
  if (fresh) { rested = 0.0; bows = 0.0; paced = 0.0; clock = 0.0; bobY = 0.0; bobV = 0.0; sway = 0.0; gone = 0.0; wave = 0.0; air = 0.0; wet = 0.0; flung = 0.0; }
  let own = sqrt(L / g) * (1.0 + 0.25 * max(heft, 0.0));
  // ITS BONES lie as they rest, for a part to turn: all where its rows, its rig's block or the table's count (motion.js; nought: an older text's) is new, else its trunk's, which rides (a rest is asked in this one place: a PowerVR refuses the program that asks it in three)
  let trunk = motionData[chainsAt + 2u]; let made = f32(motionData[5]); let anew = fresh || made == 0.0 || ${K(4)}.w != made || ${K(1)}.w != f32(R);
  for (var b = select(trunk, 0u, anew); b < select(min(trunk + 1u, n), n, anew); b++) { motionSaid[said + 2u + b * 2u] = vec4f(motionRests(R, b), 1.0); motionSaid[said + 3u + b * 2u] = motionV4(R + 16u + b * 16u); }
  // WHAT IT IS IN. In the air: a thing that falls as gravity says is held up by nothing, till its floor is within a quarter of
  // its leg of its ground; one with wings and no ground within its legs' reach flies. In liquid: a body near the eye
  // whose middle is under the liquid's face (motionAsks: the liquid's own answer) that stands on no ground: one that wades
  // walks. Each comes on and goes over a twelfth of a second.
  var sunk = 0.0; if (nearAt != 0u) { sunk = motionAsks[nearAt + 2u].w / S.y; }
  let offGround = select(1.0, smoothstep(0.15, 0.3, over / L), found);
  wet += (smoothstep(0.4, 0.6, sunk) * offGround - wet) * (1.0 - exp(-dt * 12.0));
  if (wet < 1.0e-6) { wet = 0.0; }
  let falls = max(smoothstep(0.5, 0.8, -drop / g) * offGround, select(0.0, 1.0, wings > 0.0 && !found));
  air += (falls * (1.0 - wet) - air) * (1.0 - exp(-dt * 12.0));
  let held = (1.0 - air) * (1.0 - wet) * (1.0 - floats);
  flung += (air - flung) * (1.0 - exp(-dt / (own * select(0.4, 1.5, air > flung))));
  // THE GAIT IS A LAW. pace: how fast its feet must go over the ground, by its going and its turning (spins: its feet's way
  // round its middle, no more of it than a walk's pace: a body spun about at once is not running). Animals of every size
  // walk, trot and gallop alike at the same speed squared over gravity times leg (the Froude number: Alexander). A stride is
  // 2.5 legs times that number to the quarter, and a foot stands 0.257 of its stride over that number to the 0.41 (a measured
  // walk's, a stride of 1.74 legs and a stand of 0.47 of it at 0.23, and run's, 2.85 legs and 0.21 at 1.7); no foot stands
  // longer than its leg reaches before and behind its hip. A leg swings by itself as a weight on half its length does, in 2.2 of
  // its body's own times (the root of leg over gravity). The cycle's clock goes on by the pace, which comes on a tenth of a
  // second behind the velocity: a step in the thing's place (a place another device sends comes so) shakes no part.
  let flat = length(rel.xz); let spins = min(abs(turn) * out, 0.5 * sqrt(g * L)); paced += (flat + spins - paced) * (1.0 - exp(-dt * 10.0)); ${K(2)} = vec4f(paced, drop, car.x, h); let pace = paced; let froude = pace * pace / (g * L);
  // (a body sent off faster than its pace has come to hurries its legs till its pace catches up)
  let hurry = clamp((flat + spins) / max(pace, 1.0e-3) - 0.3, 1.0, 2.5);
  // (one stopped at once steps no further than its velocity carries it)
  let speed = max(min(pace * hurry, 1.3 * (flat + spins)) - spins, 0.0); let level = vec3f(rel.x, 0.0, rel.z) * (speed / max(flat, 1.0e-4));
  let way9 = vec2f(-dot(level, bx), -dot(level, bz)) / max(speed, 0.001);
  let across9 = select(0.0, motionAcross(way9), legs == 2.0);
  let stride = max(2.5 * L * pow(max(froude, 1.0e-9), 0.25), 1.0e-4) / (1.0 + 0.45 * across9); let period = stride / max(pace, 1.0e-4); let swings = 2.2 * own;
  let along9 = min(clamp(0.257 * pow(max(froude, 1.0e-9), -0.41), 0.15, 0.65), max((before + behind) / stride, 0.2));
  let stands = motionStance(along9, across9, L, stride);
  // (A MOTION OVER IT THAT POSES ITS LEGS WALKS IT BY ITS OWN CLOCK: what its body does as its legs go, and as its weight goes from foot to foot, goes out over a tenth of a second, and it rides as it rests. took: how far out)
  var took = select(${K(5)}.y, motionTook(), fresh); took += clamp(motionTook() - took, -10.0 * dt, 10.0 * dt);
  let goesBy = (1.0 - took) * smoothstep(0.02, 0.45, pace / sqrt(g * L)); let moves = smoothstep(0.02, 0.08, pace / sqrt(g * L)); let stirs = goesBy * held;
  let fwd = -dot(went, bz); gone += fwd; if (abs(gone) > 16384.0) { gone = 0.0; }
  // AT REST IT IS ALIVE: it breathes, a breath each twelve of its own times; on two legs its weight goes from foot to foot
  // and back in no even time (two turns of it, one each 28 of its own times and one each 17); each body in its own time. After
  // ALIVE seconds it is still, and lies so (motion.js lets it).
  // (it is alive from a second after it came to rest, and no more a quarter of a second after it sets off: no part steps)
  rested = select(max(min(rested, 1.0) - 4.0 * dt, 0.0), rested + dt, moves == 0.0 && aloftWas < 0.5 && air < 0.1 && wet < 0.1);
  let lives = (1.0 - smoothstep(28.0, 32.0, rested)) * smoothstep(0.0, 1.0, rested); let dice = fract(f32(first) * 0.61803);
  var breath = 0.0; var shift = 0.0; if (lives > 0.0) { breath = lives * sin(goTau * (fract(now * round(300.0 / own) / 3600.0) + dice)); shift = lives * (0.6 * sin(goTau * (fract(now * round(130.0 / own) / 3600.0) + dice)) + 0.4 * sin(goTau * (fract(now * round(210.0 / own) / 3600.0) + 2.0 * dice))); }
  // (at rest the clock waits where its first foot lifts; in liquid it goes by time, a stroke each two swings)
  if (moves == 0.0 && aloftWas < 0.5 && wet < 0.1) { clock = stands - 0.501; }
  let drive9 = motionDrive(way9); let float9 = motionFlight(way9, speed / sqrt(g * L)); let left9 = motionBorne(float9, motionTipped(by, -bz));
  var swim = vec4f(0.0); var pitch9 = 0.0;
  if (wet > 0.0) {
    let velocity = vec3f(-dot(rel, bx), -dot(rel, bz), rel.y) / sqrt(g * L);
    swim = motionSwim(velocity);
    if (legs == 2.0 && f32(limbs) > legs + wings) { pitch9 = motionPitch(velocity, swim); }
  }
  let stepped = held * pace * hurry * dt / stride; clock += stepped + wet * dt / (2.0 * swings);
  let trot = smoothstep(0.3, 0.6, froude); let gallop = smoothstep(2.0, 3.0, froude);
  // (what the hips carry comes to a run's carriage and back to a walk's in a third of a second, gently at both ends: runs, by ran)
  var ran = select(${K(7)}.z, 0.0, fresh); ran += (trot - ran) * (1.0 - exp(-dt * 7.0)); var runs = sway; runs += (ran - runs) * (1.0 - exp(-dt * 7.0)); ${K(7)}.z = ran;
  // THE BODY'S WAVES. All of it above its feet moves as its legs' turns say: a wave of one to its stride, which goes one way
  // with a left foot and the other with a right (one: where the left feet are in their strides, a turn of it); the same wave
  // with every foot counted alike (all: nought unless feet go together); and a wave of two (two), the same for both sides. Each
  // part's share of each and how late it comes are a measured walk's and run's, in the body's own leg, each going from
  // one to the other between them. And THE PLANE ITS FEET STAND IN, by where each foot was (planes: how
  // it rises to the body's right and to its back), which a body of three legs or more lies in: on a stair it is its feet's own.
  // (across, only as its feet stand apart against its leg: a narrow back stays level on a stair)
  var one = vec2f(0.0); var all = vec2f(0.0); var two = vec2f(0.0); var lg = 0u; var s1 = vec3f(0.0); var sx = vec3f(0.0); var sz = vec2f(0.0);
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; if (motionData[lo + 3u] != 1u) { continue; } let word = motionData[lo + 7u]; let c = goTau * goFalls(clock, word, trot, gallop, lively);
    let w1 = vec2f(cos(c), sin(c)) / legs; one -= motionSide(lo) * w1; all += w1; two += vec2f(cos(2.0 * c), sin(2.0 * c)) / legs;
    if (legs >= 3.0) {
      let toe = word >> 16u; let d = motionSaid[kept + 8u + lg * 3u].xyz - O;
      let q = vec3f(dot(d, bx), d.y - S.y * motionF(R + 8u + select(motionData[lo + 2u], toe - 1u, toe != 0u) * 16u + 1u), dot(d, bz));
      s1 += q; sx += q.x * q; sz += q.z * q.yz;
    }
    lg++;
  }
  var planes = vec2f(0.0);
  if (legs >= 3.0 && !fresh) {
    let cxx = sx.x - s1.x * s1.x / legs + legs * L * L; let cxy = sx.y - s1.x * s1.y / legs; let cxz = sx.z - s1.x * s1.z / legs; let czy = sz.x - s1.z * s1.y / legs; let czz = sz.y - s1.z * s1.z / legs;
    let det = cxx * czz - cxz * cxz; if (det > 1.0e-6 * L * L * L * L) { planes = vec2f(cxy * czz - czy * cxz, czy * cxx - cxy * cxz) / det; }
  }
  var ridge = 0.0;
  if (beam > 0.05 * L && shape && held > 0.01) { planes = vec2f(-dot(slant.xz, bx.xz) / max(slant.y, 0.3), (axleY.y - axleY.x) / beam); ridge = (axleY.x * axle.y - axleY.y * axle.x) / beam - floorY; }
  // (on two legs the hips are the legs' own: they turn to carry the leading foot's hip ahead at a walk and behind at a run; they
  // list, down on the side of the foot in the air; they lie over the foot that bears; the body leans over it; and the shoulders
  // turn against the hips. At rest the weight lies over one foot and then the other: the hips 0.07 of the leg aside, listed, the
  // body leant back over its feet)
  let pair = one * stirs * select(0.0, 1.0, legs == 2.0);
  let turns = drive9 * dot(pair, mix(vec2f(0.1064, -0.0087), vec2f(-0.0437, 0.0219), trot)); let rests = select(0.0, shift * (1.0 - took), legs == 2.0); let lists = dot(pair, mix(vec2f(-0.0111, 0.0241), vec2f(0.0422, -0.007), trot)) + 0.04 * rests;
  let aside = L * (1.0 + 0.5 * max(heft, 0.0)) * dot(pair, mix(vec2f(-0.006, 0.0325), vec2f(0.0167, 0.0066), trot)) + 0.07 * L * rests;
  let leans = dot(pair, mix(vec2f(0.0277, -0.0066), vec2f(0.0358, -0.0048), trot)) - 0.04 * rests; let twists = drive9 * dot(pair, mix(vec2f(-0.2008, 0.0583), vec2f(-0.3496, 0.3203), trot));
  // (how fast a swing goes, in swings a second: as the cycle asks, no slower than the leg swings by itself)
  let rate = max(pace * hurry / (stride * (1.0 - stands)), 1.0 / swings);
  // WHERE ITS FEET GO TOGETHER IT FLIES (a hop: flies, 1 where every foot lands at once): between their stands it is off the
  // ground for a swing's time, and rises and falls as a thrown thing does in that time (flown: how high, gravity times that time
  // squared over 8); through their stand its hips sink and come up again at the speed it lands and leaves with. hop: its
  // height by that, now. A run's own rise between two feet is that same flight, measured with the stand's give: the wave of two.
  let flies = dot(all, all); let flown = flies * stirs * g / (8.0 * rate * rate); var hop = 0.0;
  if (flies > 1.0e-4) {
    let c0 = fract(atan2(all.y, all.x) / goTau); let x = (c0 - stands) / (1.0 - stands); let u = 2.0 * c0 / stands - 1.0;
    hop = flown * select(4.0 * x * (1.0 - x), -0.5 * stands / (1.0 - stands) * (1.0 - u * u * u * u), c0 < stands);
  }
  let sinks = L * stirs * mix(0.059, 0.063, trot); let bob = L * spring * stirs * (1.0 - flies) * mix(0.0331, -0.0429, trot) * (two.x * cos(goTau * stands) + two.y * sin(goTau * stands));
  // (one with no weight rides a third of its leg over where it would stand, and rises and sinks by a tenth, once in six of
  // its own times; it lies into its way as it goes)
  let pulse = sin(goTau * (fract(now * round(600.0 / own) / 3600.0) + dice)); let floatY = L * floats * (0.3 + 0.12 * pulse);
  // (the hips ride lower as the body goes, by what its legs' reach asks at each end of a stand, rising and falling twice a stride:
  // highest over a foot at mid-stand at a walk (a vault), lowest there at a run (a flight between feet). A body
  // come down out of the air is met by its legs: its hips sink by how fast it fell, and come back in its own time.
  // And they ride no higher than each leg reaches to its foot: hips, of the frame before)
  var rides = 0.0; var squat = 0.0;
  if (legs > 0.0) {
    let back = 1.0 / own; if (air < 0.5 && ${K(6)}.z >= 0.5) { bobV += min(${K(1)}.y, 0.0) * 0.6; }
    bobV += (-1.4 * back * bobV - back * back * bobY) * dt; bobY += bobV * dt;
    rides = (1.0 - took) * max(goUnderOf(bob - sinks + hop, select(${K(5)}.w, 0.0, fresh), 0.015 * L) + bobY, -0.3 * L);
    let dry = select(0.0, 0.2 * runs * moves * held - 0.07 * mood + floats * motionProne(left9), legs == 2.0);
    bows += (mix(dry, pitch9, wet) - bows) * (1.0 - exp(-dt * 5.0));
    // (on two legs the trunk bows over hips that sink under it: a landing's, a hop's)
    squat = select(0.0, 0.5 * (1.0 - took) * max(-bobY - min(hop, 0.0), 0.0) / L, legs == 2.0);
  }
  // WEIGHT: the body leans into a turn, as one in balance does: by its change of speed across its way, no
  // faster than a body turns its run (0.3 rad/s). A start and a stop tilt nothing: a game's mover makes them at once.
  let pace2 = dot(level, level); var push = (vel - ${K(1)}.xyz) / dt; push.y = 0.0; push -= level * (dot(push, level) / max(pace2, 1.0e-6));
  push *= min(1.0, 0.3 * sqrt(pace2) / max(length(push), 1.0e-6));
  let pushed = select(mix(vec3f(${K(5)}.x, 0.0, ${K(5)}.z), push, 1.0 - exp(-dt * 6.0)), vec3f(0.0), fresh);
  let tilt = vec3f(dot(pushed, bx), 0.0, dot(pushed, bz)) * motionF(R + 3u); let tilts = length(tilt);
  var lean = vec4f(0.0, 0.0, 0.0, 1.0);
  if (tilts > 0.01) { lean = vec4f(normalize(cross(vec3f(0.0, 1.0, 0.0), tilt)) * sin(0.5 * min(atan(tilts / g), 0.3)), cos(0.5 * min(atan(tilts / g), 0.3))); }
  motionSaid[said + 1u] = lean; ${K(5)}.x = pushed.x; ${K(5)}.z = pushed.z; let climbs = vec2f(dot(vel, bx), vel.y); ${K(1)} = vec4f(vel, f32(R));
  ${K(3)} = vec4f(clock - 64.0 * floor(clock / 64.0), turn, bobY, bobV); ${K(4)}.z = car.y; ${K(4)}.w = made;
  // THE TRUNK'S BONE: the one every leg hangs from, else the first; where it rides
  let root = S * motionV3(R + 8u + trunk * 16u);
  // (a body of three legs or more lies in the plane its feet stand in, about its middle)
  var lays = vec4f(0.0, 0.0, 0.0, 1.0); var about = 0.0;
  if (planes.x != 0.0 || planes.y != 0.0) { let pitch = -atan(planes.y) * held; let roll = atan(planes.x) * held; lays = motionMul(goX(pitch), goZ(roll)); about = root.x * sin(roll) - root.z * sin(pitch); }
  let rode = vec3f(-aside, rides + ridge * held + 0.004 * L * breath + about + floatY, 0.0);
  // (the trunk's place is said from its parent, which rests)
  let above = motionData[R + 8u + trunk * 16u + 3u]; var Qa = vec4f(0.0, 0.0, 0.0, 1.0); var sa2 = 1.0; if (above != 0xffffffffu) { Qa = motionV4(R + 8u + above * 16u + 4u); sa2 = motionF(R + 8u + above * 16u + 12u); }
  motionSaid[said + 2u + trunk * 2u] += vec4f(motionTurns(vec4f(-Qa.xyz, Qa.w), rode / S) / (sa2 * scale), 0.0);
  goSays(R, said, trunk, motionMul(lays, motionMul(motionMul(goY(-turns), goZ(-lists)), goX(-bows - squat)))); motionSaid[said] = vec4f(seat, 0.0, rested, bows);
  // ITS CHAINS. A chain lies along the way its body goes: each of its bones bends into the turn, a chain behind the body the
  // other way about (it lies on the way gone), one that stands upright half as far (it looks into the turn). One that stands up
  // from the trunk of a body on two legs is its back: it turns against the hips, so the shoulders go against the feet, and its
  // first bone leans the body over the foot that bears, the hips' list undone; one that stands on a back (a neck) turns back, so
  // the head faces the way it goes, and at a walk undoes the lean. A body with no leg and no wheel is its chain: a wave runs
  // down it from its first bone, more toward its far end, and stands still on the ground it crosses (as a snake's); in liquid
  // it runs back along the body as fast as the body goes, over 0.7 (a fish's slip).
  // (one whose rig says how.restless, as the library's own legless people do: alive at rest each bone turns a little behind the one before, and as far as it is lively under nought it goes by a ripple down its underside and not by the wave)
  let chains = motionData[chainsAt]; let wheeled = motionData[chainsAt + 1u]; let wheels = wheeled & 0xffffu; let sways = wheeled > 0xffffu; var creeps = 0.0; var tide = 0.0; if (sways) { creeps = max(-lively, 0.0); tide = goTau * (fract(now * round(150.0 / own) / 3600.0) + dice); } var ca = chainsAt + 6u;
  // (bend: how far a chain bends into the turn, as far as its body turns in 0.3 s, never past half a radian; it
  // comes on over a sixth of a second: a turn begun at once snaps no chain. On two legs only as it goes: on the spot its back leads, looks)
  var bend = select(${K(7)}.y, 0.0, fresh); bend += (0.3 * turn / sqrt(1.0 + 0.36 * turn * turn) * select(1.0, smoothstep(0.1, 0.35, flat / sqrt(g * L)), legs == 2.0) - bend) * (1.0 - exp(-dt * 6.0));
  // (looks: a body on two legs turns its back ahead of its feet, up to a radian, so the look is where its thing looks while the hips wait for a step. Less past 2.6 radians, and none where the other way about is the shorter)
  let looks = select(0.0, clamp(came.yet, -1.0, 1.0) * (1.0 - smoothstep(2.6, 4.1888, abs(came.yet))), legs == 2.0);
  for (var c = 0u; c < chains; c++) {
    let m = motionData[ca]; let b0 = motionData[ca + 1u]; let b1 = motionData[ca + m]; let p0 = S * motionV3(R + 8u + b0 * 16u); let p1 = S * motionV3(R + 8u + b1 * 16u); let way = p1 - p0; let far = max(length(way), 1.0e-5);
    let whole = b0 == trunk && legs == 0.0 && wheels == 0u && wings == 0.0; let upright = way.y > 0.7 * far; let rear = way.z > 0.5 * far;
    let back = motionData[R + 8u + b0 * 16u + 3u] == trunk;
    if (whole) { wave += abs(fwd) / (far * mix(1.0, 0.7, wet)); wave -= floor(wave); }
    // (near the eye a back with no leg bends to its ground at each joint. sloped: how the bone before rises)
    var sloped = planes.y; var yWas = axleY.x; let dz = (axle.y - axle.x) / f32(max(m - 1u, 1u));
    for (var e = 0u; e < m; e++) {
      var dip = 0.0;
      if (whole && shape && nearAt != 0u && held > 0.01 && m > 1u) {
        var yNext = axleY.y; if (e + 2u != m) { let p = O + bz * (axle.x + f32(e + 1u) * dz); let r = max(up, 0.5 * far); let G = motionGround(vec3f(p.x, floorY + r, p.z), 2.0 * r); yNext = select(goUnder(groundAt, slant, p), G.w, G.w > -1.0e29); }
        let sl = (yNext - yWas) / dz; dip = (atan(sloped) - atan(sl)) * held; sloped = sl; yWas = yNext;
      }
      let b = motionData[ca + 1u + e]; let t = f32(e) / f32(max(m - 1u, 1u)); var yaw = select(bend, -bend, rear) / f32(m);
      // (on wheels alone it is one stiff frame)
      if (wheels > 0u && legs == 0.0) { yaw = 0.0; }
      if (upright) { yaw = (0.5 * bend + select(turns + twists, looks - twists, back)) / f32(m); }
      if (whole) { yaw = 4.0 / f32(m) * (0.25 + 0.75 * t) * sin(goTau * (wave - t)) * smoothstep(0.0, 0.05, speed / sqrt(g * far)) * (1.0 - creeps) + bend / f32(m); if (sways) { yaw += lives * 0.05 * (0.25 + 0.75 * t) * sin(tide - goTau * 0.4 * t); } }
      var q: vec4f; if (upright) { q = motionMul(motionMul(goY(yaw), goZ(select(select(0.0, -leans * (1.0 - trot), e == 0u), leans + lists, back) * select(0.0, 1.0, e == 0u))), goX(-0.012 * breath)); } else { q = motionMul(goX(dip), goY(yaw)); if (b == trunk) { q = motionMul(lays, q); } } goSays(R, said, b, q);
      // (the ripple: each bone a little thicker and thinner in turn, the crest toward the head as it goes)
      if (whole && creeps > 0.0 && e > 0u) { let o = said + 3u + b * 2u; motionSaid[o] *= sqrt(1.0 + 0.13 * creeps * smoothstep(0.0, 0.4, t) * sin(goTau * (1.5 * t + 3.0 * wave)) * (0.15 * lives + smoothstep(0.0, 0.05, speed / sqrt(g * far)))); }
    }
    ca += m + 1u;
  }
  // A WHEEL turns as far as its body has gone over its height's half; one before the body's middle turns into the way
  for (var e = 0u; e < wheels; e++) {
    let b = motionData[ca + e]; let p = S * motionV3(R + 8u + b * 16u); let steer = select(0.0, clamp(atan2(turn * 2.0 * abs(p.z), max(speed, 0.2)), -0.6, 0.6), p.z < 0.0);
    goSays(R, said, b, motionMul(goY(steer), goX(-gone / max(p.y - base, 1.0e-4))));
  }
  ${K(6)} = vec4f(gone, wave, air, wet); ${K(7)}.y = bend; ${K(5)}.y = took;
  let reach = max(1.1 * stands * stride, 0.25 * L); let rising = clamp(rel.y / sqrt(g * L), -1.0, 1.0);
  // (yet: what its body has yet to turn to face as its thing does, no more of it than a radian, which a hip opens to: a foot comes down for where the body will face, and one that stands there already stays. hastes: a step on the spot is as many times quicker than a leg's own time as there are radians yet to turn. waits: between which turns from its face the feet it stands on let it come, 0.7 of a radian from each: a foot left further than 0.6 steps)
  let yet = clamp(came.yet, -1.0, 1.0); let slow = flat < 0.35 * sqrt(g * L); let hastes = select(0.0, abs(came.yet), slow); var waits = vec2f(-0.7, 0.7); var bears = 0.0;
  var aloft = 0.0; var cap = 1.0e9; var leg = 0u; var reachW = 0.0; var hands = 0.0;
  for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let row = limbRows + j * 2u; let kind = motionData[lo + 3u]; let word = motionData[lo + 7u];
    let side = motionSide(lo); let ub = motionData[lo]; let mb = motionData[lo + 1u]; let eb = motionData[lo + 2u];
    let top = S * motionV3(R + 8u + ub * 16u); let elbow = S * motionV3(R + 8u + mb * 16u); let ankle = S * motionV3(R + 8u + eb * 16u); let long = length(elbow - top) + length(ankle - elbow);
    if (kind == 2u) {
      // A WING beats where its body is in the air: as a pendulum of its length swings (0.75 of the root of gravity over its length
      // a second), its outer half a quarter beat behind; hard where it climbs or goes slowly, and it holds still, spread, where it
      // goes fast and sinks. On the ground, within half its leg of it (soars) and in liquid it is folded.
      let span = side; let beats = 0.75 * sqrt(g / max(long, 0.01)); let effort = clamp(0.35 + rising + 1.0 - speed / (3.0 * sqrt(g * L)), 0.0, 1.0);
      let beat = sin(goTau * fract(now * round(beats * 3600.0) / 3600.0)); let late = sin(goTau * fract(now * round(beats * 3600.0) / 3600.0) - 1.5708);
      let soars = air * select(1.0, smoothstep(0.5, 1.0, over / L), found); let folds = 1.0 - soars;
      let y0 = -span * 1.45 * folds; let z0 = span * soars * (0.12 + 0.7 * effort * beat); let y1 = span * 2.9 * folds; let z1 = span * soars * 0.5 * effort * late;
      for (var e = 0u; e < 2u; e++) { goSays(R, said, select(ub, mb, e == 1u), motionMul(goY(select(y0, y1, e == 1u)), goZ(select(z0, z1, e == 1u)))); }
      motionSaid[row] = vec4f(0.0); motionSaid[row + 1u] = vec4f(0.0);
      continue;
    }
    if (kind == 0u) {
      // AN ARM swings against its own side's leg (mine: that leg's wave; so the two swing as the
      // thighs across from them do, and together where the feet go together). Measured: the upper arm swings 0.38 of a radian
      // each way about 0.14 behind the upright at a walk, the elbow bent 0.62 and 0.25 more as the arm comes ahead; 0.59 each way
      // about 0.73 behind at a run, the elbow bent 1.63; the arm 0.31 out from the side, and more as it comes ahead; a run's
      // forearm lies out as the arm goes back and across the chest as it comes ahead (comes: how far ahead it is, 0 to 1). An
      // elbow is never straighter than 0.3 of a radian. In the air it goes out as it stays there (flung); in liquid it strokes; weightless it
      // sweeps as the body rises and sinks.
      reachW = max(reachW, long); hands += 1.0; let mine = all - side * one; let swung = (1.0 - flung) * (1.0 - wet) * (1.0 - floats); let spreads = max(flung, floats); let stirs2 = goesBy * swung; let own2 = spring * stirs2 * mine * drive9;
      let swing = (mix(-0.135, -0.73, runs) * stirs2 + dot(own2, mix(vec2f(-0.3753, 0.038), vec2f(-0.3158, 0.4976), runs))) * swung;
      let bent = -goUnderOf(-(mix(mix(0.35, 0.623, stirs2), 1.634, runs) + dot(own2, mix(vec2f(-0.2285, 0.0886), vec2f(-0.234, 0.1526), runs))) * swung - 0.6 * (1.0 - swung), -0.3, 0.1);
      let wide = side * (mix(${p}, 0.424, runs) + stirs2 * dot(mine, mix(vec2f(-0.1512, 0.0299), vec2f(-0.1906, 0.0926), runs)) + 0.7 * spreads);
      let comes = 0.5 + 0.5 * dot(mine, normalize(mix(vec2f(-0.3753, 0.038), vec2f(-0.3158, 0.4976), runs)));
      let upper = normalize(vec3f(wide * cos(swing), -cos(swing) + 0.5 * spreads, -sin(swing))); let lower = normalize(vec3f(mix(0.3 * wide, side * (0.4 - 0.85 * comes) * stirs2, runs), -cos(swing + bent) + 0.3 * spreads, -sin(swing + bent)));
      // (its shoulder is where the bones over it carry it, each turned as it was said, up to the trunk's: one never turned rests: passed)
      var joint = top; var v = vec3f(0.0); var b = ub;
      for (var i = 0u; i < 8u; i++) {
        let p = motionData[R + 8u + b * 16u + 3u]; if (p == 0xffffffffu) { break; }
        let po = R + 8u + p * 16u; b = p; if ((motionData[po + 14u] & 1u) != 0u) { continue; }
        let pp = motionData[po + 3u]; var Qpp = vec4f(0.0, 0.0, 0.0, 1.0); if (pp != 0xffffffffu) { Qpp = motionV4(R + 8u + pp * 16u + 4u); }
        let Qp = motionV4(po + 4u); let pAt = S * motionV3(po);
        v = motionTurns(motionMul(Qpp, motionMul(motionSaid[said + 3u + p * 2u], vec4f(-Qp.xyz, Qp.w))), v + joint - pAt); joint = pAt;
        if (p == trunk) { joint += rode; break; }
      }
      var wrist = upper * length(elbow - top) + lower * length(ankle - elbow);
      if (legs == 2.0) {
        let braced = motionSideHand(way9, -side, one.x, runs);
        wrist += vec3f(side * braced.x, braced.y, -braced.z) * (long * stirs2);
      }
      if (floats > 0.0) {
        let hang9 = motionFloat(-side, select(-1.0, 1.0, dice > 0.5), float9, pulse, ${p});
        wrist = mix(wrist, motionTurns(goX(-bows), vec3f(side * hang9.x, hang9.y, -hang9.z)) * long, floats);
      }
      if (wet > 0.0) {
        let stroke = motionStroke(goTau * (clock + 0.25 + 0.25 * side), -side, swim);
        wrist = mix(wrist, motionTurns(goX(-bows), vec3f(side * stroke.x, stroke.y, -stroke.z)) * long, wet);
      }
      motionSaid[row] = vec4f(joint + v + wrist, select(0.0, 1.0, legs > 0.0)); motionSaid[row + 1u] = vec4f(0.0);
      continue;
    }
    // (a foot with a bone of its own stands on that bone's far end, and its ankle rides over it)
    let toe = word >> 16u; var home = ankle; if (toe != 0u) { home = S * motionV3(R + 8u + (toe - 1u) * 16u); }
    let sole = home - ankle; let c = goFalls(clock, word, trot, gallop, lively);
    // (on two legs each foot lands under its hip as the body goes, and stands as it rests: a model is rigged with its legs apart)
    if (legs == 2.0) { home.x -= goesBy * side * max(side * (ankle.x - top.x), 0.0); }
    let at = kept + 8u + leg * 3u; leg++; let f0 = motionSaid[at]; let f1 = motionSaid[at + 1u]; let f2 = motionSaid[at + 2u];
    // Put the reaching sole ahead and gather the trailing one beside its
    // hip. The planted point stays in world space when travel reverses.
    let sweep9 = 0.5 * stands * stride;
    let lane9 = across9 * stirs;
    home.x += side * sweep9 * lane9;
    let homeW = O + bx * home.x + by * home.y + bz * home.z;
    var P = f0.xyz; var w = f0.w; var yaw = f1.x; var since = f1.y; var landed = f1.z; var armed = f1.w;
    // (how the ground lies where it stands, and whether the shape said so: 1, the count of its ground's changes as it did, what lay on it there and how far its body's floor was from it. A FOOT SET DOWN BEFORE ITS GROUND LAST CHANGED
    // ASKS IT AGAIN once its body stands, and one under which what lies on the ground came or went (laid), or the floor and the shape parted or met: land that came coarse and grew finer lay 0.18 m lower under a body that stood, whose feet stayed up there with its knees bent under it)
    var lies2 = f2.xyz; var shod = f2.w; let rise = home.y - base; let heard = 1.0 + motionNews + 32.0 * floor(laid / (0.004 * L) + 0.5) + 8192.0 * floor(clamp(floorY - B.w, -L, L) / (0.02 * L) + 50.5);
    if (fresh) { w = 0.0; yaw = h; armed = 1.0; landed = 0.0; since = 9.0; }
    // A FOOT THE SHAPE HAS NOT STOOD (one come down out of the air, one on a thing that moves) is carried as its ground goes, and
    // comes to the ground under it: the shape's where the body stands on the shape, else the body's own
    let comes = w == 0.0 && !fresh && (shod < 0.5 || (moves == 0.0 && shod != heard)); let P0 = P; if (comes) { P += vec3f(bore.x, 0.0, bore.z); } if (w == 0.0 && !fresh) { since += dt; }
    // WHERE IT WILL LAND: where its hip will stand over it a little before the middle of its next stand (0.41 of the stand's way
    // at a walk, 0.31 at a run: measured), as the body goes and turns till then (and no turn of more than 0.6 of a radian is
    // looked for: a game turns its thing as it likes), and no further before its hip than the leg reaches
    let quick = max(select(1.0 / swings, 1.0 / own, armed < -0.5), hastes / own);
    let w0 = w; var past = 0.0; if (w > 0.0) { let goes = max(stepped / (1.0 - stands), dt * quick); past = max(w + goes - 1.0, 0.0) * dt / goes; w = min(w + goes, 1.0); }
    let left = select((1.0 - w) / max(rate, quick), -past, w >= 1.0); let ahead = left + min(mix(mix(0.41, 0.31, trot), 0.5, across9) * stands * period, before / max(speed, 1.0e-4)) * moves;
    let a0 = turn * ahead; let a1 = a0 / sqrt(1.0 + a0 * a0 / 0.36); let a = select(yet, a1, abs(a1) > abs(yet)); let ca = cos(a); let sa = sin(a); let off = bx * home.x + bz * home.z;
    var to = O + vec3f(off.x * ca + off.z * sa, 0.0, off.z * ca - off.x * sa) + level * ahead;
    if (w == 0.0 && !fresh) {
      // A FOOT THAT STANDS IS HELD WHERE IT STANDS. It leaves when its turn in the cycle comes; or when the body has gone further
      // from over it than its leg's stand reaches, or has turned, or has yet to turn, more than a hip turns from the way it points (a stop, a turn on the spot,
      // a body set off anew; past 0.8 of a radian it swivels on its ball): then one foot at a time, but a foot further off than its leg
      // reaches behind it leaves at once. A step out of its turn takes the body's
      // own time.
      // (one that left out of its turn and comes down late, nearer the stand it missed than its next, has had that stand: it goes on with its cycle)
      if (c < stands || (armed < -0.5 && c < 0.5 * (1.0 + stands))) { armed = 1.0; }
      let far = length((P - homeW).xz); yaw = h + clamp(motionRound(yaw - h), -max(-yet, 0.8), max(yet, 0.8)); let twist = abs(motionRound(yaw - h - yet));
      // (one that leaves while its cycle has it in the air goes on from there, at the middle of its swing at the furthest)
      // A sideways stance ends when the moving hip catches its sole.
      // At a sudden start or reversal the cycle can still be mid-stance.
      let passed = lane9 > 0.0 && -side * way9.x > 0.0 && side * dot(P - homeW, bx) < -mix(reach, sweep9, lane9);
      let due = passed || ((far > reach || twist > 0.6) && (far > 1.05 * behind || (aloftWas < 0.5 && aloft < 0.5))); let airs = c >= stands && moves > 0.0 && ((flat > spins) | (far > 0.25 * reach) | (twist > 0.15));
      if (airs && (armed > 0.5 || due)) { w = clamp((c - stands) / (1.0 - stands), 1.0e-4, 0.5); armed = 0.0; } else if (due) { w = 1.0e-4; armed = -1.0; }
    }
    // (the ground where it will land: the shape's there, for a body that stands on the shape; else the body's own)
    var toLies = slant; var toShod = 0.0; to.y = goUnder(groundAt, slant, to);
    // (where it comes down to and where it will land are asked in one place: a compiler lays the walk down the shape again at each place that asks it)
    for (var e = 0u; e < 2u; e++) {
      if (!select(comes, w > 0.0 || fresh, e == 1u)) { continue; }
      let asked = select(P0, to, e == 1u); var G = vec4f(0.0, 0.0, 0.0, -2.0e30); if (shape) { G = motionGround(vec3f(asked.x, floorY + up, asked.z), up + down); } let met = G.w > -1.0e29;
      if (e == 1u) { if (met) { to.y = G.w + laid; toLies = G.xyz; toShod = heard; } continue; }
      var y = goUnder(groundAt, slant, P0); lies2 = slant; if (met) { y = G.w + laid; lies2 = G.xyz; }
      P.y += bore.y; P.y += (y + rise - P.y) * (1.0 - exp(-dt * 20.0)); shod = select(0.0, heard, met && abs(y + rise - P.y) < 0.002 * L);
    }
    to.y += rise;
    if (fresh) { P = to; lies2 = toLies; shod = toShod; }
    // THE STRIDE OF A LEG, as measured of a walk and of a run. A foot stands on its ball, held where it stands. Through the second
    // half of its stand its heel rises about the ball (0.68 of a radian by the time it leaves at a walk, 0.35 at a run). IN THE
    // AIR it goes from where it left to where it will land as a thing set down goes: a run's ball is the last of it to leave (it
    // stays a tenth of the swing), then it gathers speed over the ground (till 0.31 of a walk's swing, 0.26 of a run's), goes on
    // faster (0.15 by the middle of a walk's swing, 0.68 by 0.61 of a run's) and gives it up evenly as it comes down. It is
    // drawn up behind as the knee folds (0.095 of the leg at a walk, 0.465 at a run) and reaches ahead clear of the ground
    // (0.08); its toes trail further as it leaves (to 1 radian down, 1.37 at a run), then come up all the way to 0.8 up a
    // twelfth of a stride before it lands; it lands on its heel, and is flat a ninth of a stride after, the ankle down a little
    // later; all of it by as much as the body has come to a walk's pace, and none of it in a step taken out of its turn. Under
    // a body that flies (a hop) it goes up and comes down with it. near: where it is from its landing, in strides (before:
    // under nought). tips: how far its toes are up (down: under nought); high: how far the foot's place is over the ground.
    var tips = 0.0; var high = 0.0; var rolls = 0.0; let off2 = mix(0.68, 0.35, trot);
    if (w > 0.0) {
      let last = P;
      // (P: where it is over the ground. It covers its swing's share of the way that is left to where it will land, and no faster
      // than a long stride's swing goes: so it comes down with no speed wherever that place has gone since)
      let lag = 0.1 * trot; let by = vec4f(mix(0.31, 0.26, trot), mix(0.525, 0.61, trot), mix(0.95, 1.0, trot), mix(1.15, 1.675, trot));
      let is = goSwings(max(w - lag, 0.0) / (1.0 - lag), by, 0.525); let was = goSwings(max(w0 - lag, 0.0) / (1.0 - lag), by, 0.525);
      var step = (to - P) * clamp((is - was) / max(1.0 - was, 1.0e-4), 0.0, 1.0); let most = 1.5 * max(stride, 0.5 * L) * (is - was);
      step *= min(1.0, most / max(length(step.xz), 1.0e-6)); P += step;
      // The forward swing eases toward a future world point. Sideways,
      // ease between hip-relative positions instead. Otherwise the body
      // overtakes the ankle while the other foot is still planted.
      if (lane9 > 0.0) {
        let carry = dot(last - ${K(0)}.xyz, bx);
        let land9 = home.x - way9.x * sweep9;
        let part = (goEase(w) - goEase(w0)) / max(1.0 - goEase(w0), 1.0e-6);
        let at9 = mix(carry, land9, part);
        P += bx * ((at9 - dot(P - O, bx)) * lane9);
      }
      let away = (P - homeW).xz; let room = min(1.0, 1.1 * behind / max(length(away), 1.0e-6)); P = vec3f(homeW.x + away.x * room, P.y, homeW.z + away.y * room);
    }
    if (w >= 1.0) { w = 0.0; yaw = h + yet; landed += 1.0; since = past; lies2 = toLies; shod = toShod; }
    var foot = P; var turned = yaw;
    let near = select(since / period, (w - 1.0) * (1.0 - stands), w > 0.0); let lands = 1.0 - goFrom(-0.08, 0.11, near);
    let reaches = spring * L * 0.08 * goFrom(-0.345, -0.1375, near) * (1.0 - goFrom(-0.1375, mix(0.064, 0.08, trot), near));
    let plain = select(stirs, 0.0, armed < -0.5);
    if (w > 0.0) {
      turned = yaw + motionRound(h + yet - yaw) * goEase(w); aloft += 1.0;
      let w1 = mix(0.2275, 0.31, trot); let wp = mix(0.18, 0.38, trot); let wu = 1.0 - 0.08 / (1.0 - stands); let most = mix(1.0, 1.37, trot); let draws = mix(0.095, 0.465, trot);
      high = spring * L * draws * smoothstep(0.0, w1, w) * (1.0 - goFrom(w1, mix(0.7, 0.81, trot), w)) + reaches;
      // (its toes go on down from how they left, at the speed they left with, and come back up in one move)
      let t = min(w / wp, 1.0); let m = 2.5 * off2 / (0.53 * stands) * (1.0 - stands) * wp / (most - off2);
      let down2 = -off2 - (most - off2) * (m * t * (1.0 - t) * (1.0 - t) + t * t * (3.0 - 2.0 * t));
      tips = select(down2, -most + (most + 0.8) * smoothstep(wp, wu, w), w > wp); tips *= select(1.0, lands, tips > 0.0);
      // (and the ankle's ride over the ball is let go by the fourth fifth of the swing: a walk's from the speed it left with, a
      // run's once its toes have gone all the way down, for a run's ball is the last of it to leave)
      let r = min(w / 0.675, 1.0); rolls = mix(-off2 * (1.0 + r * r * (2.0 * r - 3.0)) - m * (most - off2) / wp * 0.675 * r * (1.0 - r) * (1.0 - r), down2 * (1.0 - smoothstep(wp, 0.82, w)), trot);
    } else {
      rolls = -off2 * pow(max((select(0.0, clamp(c / stands, 0.0, 1.0), armed > 0.5) - 0.47) / 0.53, 0.0), 2.5); tips = 0.8 * lands + rolls; high = reaches * stirs;
    }
    if (across9 > 0.0) {
      let fold = motionGather(w, -side * way9.x, runs);
      high = mix(high, spring * L * fold, across9 * stirs);
    }
    // The foot travels up with a hopping body even on a sideways step.
    high += flown * 4.0 * w * (1.0 - w);
    let roll9 = plain * (1.0 - 0.66 * across9);
    tips *= roll9; rolls *= roll9; foot.y += high;
    // OFF THE GROUND a leg is drawn up as its body rises and let down as it falls, the two of a pair apart; in liquid it strokes
    // round where it hangs; under a body with no weight it trails, further as it goes. It stands again where the ground meets it.
    if (held < 0.7) {
      let kick = goTau * c; let split = side * 0.15 * L * air;
      var hangs = home + vec3f(0.0, L * (0.08 + 0.25 * max(rising, 0.0)) * air + floatY, split);
      if (floats > 0.0) { let foot9 = motionTrail(-side, select(-1.0, 1.0, dice > 0.5), left9, pulse); hangs += vec3f(side * foot9.x, foot9.y, -foot9.z) * (floats * L); }
      if (wet > 0.0) { let foot9 = motionKick(kick, -side, swim, bows); hangs += vec3f(side * foot9.x, foot9.y, -foot9.z) * (wet * L); }
      let hungAt = O + bx * hangs.x + by * hangs.y + bz * hangs.z;
      if (held < 0.3) { P = hungAt; w = 0.0; yaw = h; armed = 1.0; foot = hungAt; turned = h; since = 9.0; shod = 0.0; lies2 = slant; } else { foot = mix(hungAt, foot, smoothstep(0.3, 0.7, held)); }
    }
    if (w == 0.0) { let points = motionRound(yaw - h); waits = vec2f(max(waits.x, points - 0.7), min(waits.y, points + 0.7)); bears = 1.0; }
    motionSaid[at] = vec4f(P, w); motionSaid[at + 1u] = vec4f(yaw, since, landed, armed); motionSaid[at + 2u] = vec4f(lies2, shod);
    if (feet != 0u) { motionAsks[feet + leg - 1u] = vec4f(P, landed); }
    let d = foot - O; let tl = vec3f(dot(d, bx), dot(d, by), dot(d, bz));
    let lain = normalize(mix(lies2, toLies, select(0.0, goEase(w), w > 0.0)));
    let turnQ = motionMul(motionFromTo(vec3f(0.0, 1.0, 0.0), normalize(vec3f(dot(lain, bx), dot(lain, by), dot(lain, bz)))), goY(motionRound(turned - h)));
    // (the foot turns about the way across it. While its ball bears, and as it leaves, toes that go down turn it about the
    // ball and the ankle rides over it (rolls); through the swing that is let go, and the foot turns about its ankle. Off the
    // ground its toes hang)
    var endQ = turnQ; var ankleAt = tl;
    if (toe != 0u) { let hangs2 = 0.5 * (1.0 - held); let across = vec3f(1.0, 0.0, 0.0); endQ = motionMul(turnQ, goAbout(across, tips - hangs2)); ankleAt = tl - motionTurns(motionMul(turnQ, goAbout(across, rolls - hangs2)), sole); }
    // (the hips ride no higher than each leg reaches to where its foot is, from where the trunk, laid on its feet's plane, has brought its hip)
    if (held >= 0.3) { let hip = root + motionTurns(lays, top - root) + vec3f(0.0, about, 0.0); let from = ankleAt - vec3f(rode.x, 0.0, rode.z); let wide = length((from - hip).xz); cap = min(cap, sqrt(max(0.984 * long * long - wide * wide, 0.0)) + from.y - hip.y); }
    motionSaid[row] = vec4f(ankleAt, 1.0); motionSaid[row + 1u] = endQ;
  }
  // ITS BODY WAITS FOR THE FEET IT STANDS ON, as it stands or all but stands, on its ground: the middle of what they let it turn, a thousandth of a radian and 8 and half a turn more, and half of how far that is. motion.js motionFollowed reads it as the body comes about: turned with its thing at once, it took the foot it stood on round on its ball
  if (bears > 0.0 && held > 0.7 && slow) { motionSaid[said].y = 8.0 + floor((3.1415927 + motionRound(h + 0.5 * (waits.x + waits.y))) * 1000.0) + clamp(0.5 * (waits.y - waits.x), 0.0, 0.7); }
  // (no lower for a leg's reach than an eighth of the leg, nor higher than a tenth over their rest; they come to it over a
  // fourteenth of a second: no foot's landing drops them. One who stands on two legs, a foot on a stone or across a steep hill, sinks till the lower foot stands: three tenths)
  var hips = select(${K(5)}.w, 0.0, fresh); if (legs > 0.0) { cap = clamp(cap, -select(0.12, mix(0.3, 0.12, moves), legs == 2.0) * L, 0.1 * L + max(hop, 0.0)); hips += (cap - hips) * (1.0 - exp(-dt * 14.0)); }
  // A wall in reach is not intent to climb. Only ask for contacts when
  // the game's mover has started climbing. Keep the last hold through release.
  var climb = select(${K(7)}.x, 0.0, fresh);
  let climbing = motionClimbs(k);
  var face = vec4f(0.0, 0.0, 0.0, -1.0); if (hands > 0.0 && (climbing > 0.0 || climb > 0.001)) { face = motionWall(O + by * 0.2 * S.y, -bz, 1.2 * reachW); }
  climb += (select(0.0, climbing * (1.0 - wet), face.w >= 0.0) - climb) * (1.0 - exp(-dt * 8.0));
  var grip = select(${K(7)}.w, 0.0, fresh);
  if (climb > 0.001 && face.w >= 0.0) {
    let reach2 = min(0.6 * L, 0.9 * reachW); let pace2 = motionClimb(climbs, reach2, sqrt(L / g)); grip = fract(grip + pace2.w * dt);
    let d = O - ${K(0)}.xyz; let on = vec3f(dot(d, bx), d.y, dot(d, bz)); let n2 = vec3f(dot(face.xyz, bx), face.y, dot(face.xyz, bz)); let cd = cos(dh); let sd = sin(dh);
    for (var j = 0u; j < limbs; j++) {
      let lo = limbsAt + j * 8u; let kind = motionData[lo + 3u]; if (kind > 1u) { continue; }
      let top = S * motionV3(R + 8u + motionData[lo] * 16u); let mid = S * motionV3(R + 8u + motionData[lo + 1u] * 16u); let end = S * motionV3(R + 8u + motionData[lo + 2u] * 16u); let long = length(mid - top) + length(end - mid);
      let home = vec2f(mix(root.x, top.x, select(1.0, 1.3, kind == 0u)), top.y + select(-0.66, 0.35, kind == 0u) * long); let to = motionReach(home, pace2, grip, select(0u, 1u, motionSide(lo) > 0.0) + 2u * kind);
      // (where the face is before that place: its plane, through where it was met)
      let z = 0.04 * S.y - face.w - (n2.x * to.x + n2.y * (to.y - 0.2 * S.y)) / max(n2.z, 0.3);
      let at = kept + 8u + u32(legs) * 3u + j; let was = motionSaid[at]; let q = was.xyz - on; var h2 = vec4f(to.xy, z, 1.0e-4);
      if (${K(7)}.x >= 0.01 && !fresh) { h2 = motionHold(vec4f(q.x * cd - q.z * sd, q.y, q.x * sd + q.z * cd, was.w), home, vec4f(to.xy, z, to.z), pace2.z, 0.8 * reach2, reach2, dt * motionReaching(pace2, sqrt(L / g))); }
      motionSaid[at] = h2;
      let row = limbRows + j * 2u; motionSaid[row] = mix(motionSaid[row], vec4f(h2.xy, h2.z + 0.05 * S.y * sin(3.14159 * max(h2.w, 0.0)), 1.0), climb); motionSaid[row + 1u] = motionSaid[row + 1u] * (1.0 - climb);
    }
  }
  ${K(7)}.x = climb; ${K(7)}.w = grip; ${K(0)} = vec4f(O, now); ${K(4)}.x = runs; ${K(4)}.y = aloft + 0.98 * flung; ${K(5)}.w = hips;
}
`;export{h as a,hears as c,de as d,tallOf as f,u as i,He as l,turned as m,d as n,_ as o,g as p,p as r,hands as s,f as t,Ue as u};