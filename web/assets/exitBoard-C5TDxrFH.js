import"./rolldown-runtime-DJQ7bB_9.js";import{n as e,r as t,t as n}from"./mesh-BDLYAbkm.js";var r=`bool`,i=10,a=t({},{}).replace(`return c;`,`
 if(v.at.z>0.19 && v.at.y>2.6){
 let stage=streetSave_stage(eye_own(mainCamera.thing));
 let variant=select(select(0.,1.,stage==99. && abs(at_z(k)+1122.45)<1.),2.,stage==100. && abs(at_z(k)+1318.45)<1.);
 let layer=round((v.at.z-.218)*10.);
 if(layer!=variant){c.at=toWorld(vec3f(0.,3.,0.),k);}else{c.at=toWorld(v.at-vec3f(0.,0.,layer*.1),k);}
 let upper=v.at.y>3.49;
 let letter=floor(v.at.x/.78)+select(7.,2.,upper);
 let beat=fract(camera.time/4.0)*4.;
 let light=smoothstep(0.,.045,beat-letter*.175-select(.18,0.,upper))*(1.-smoothstep(3.85,3.92,beat));
 c.color=vec4f(mix(vec3f(.015),c.color.rgb,light),c.color.a);
 c.emissive*=light;
 }
 if(v.at.z>0.19 && v.at.y>1.7 && v.at.y<2.57){
 let i=round(v.at.x/1.04);
 let age=fract(camera.time - (i+2.)*.165);
 let a=smoothstep(0.,.05,age)*(1.-smoothstep(.22,.46,age));
 c.color=vec4f(c.color.rgb*(.12+.88*a),c.color.a);
 c.emissive*=.012+2.1*a;
 }
 return c;`);function mesh(t){e(t,e=>{let t=[.175,.019,249],n=[.365,.026,249],r=[.662,.022,222],i=[.64,.17,42],a=[.48,.131,41],o=[.91,.155,86];function b(t,n,r,i,a,o,s,c=.008){e.color(...s),e.box([t-i/2,n-a/2,r-o/2],[t+i/2,n+a/2,r+o/2],c)}function rod(t,n,r,i){e.color(...i),e.cylinder(t,n,r,r,12)}for(let o of[-1,1]){b(0,.44,o*.58,4.71,.15,.14,i),b(o*1.58,.44,0,.14,.16,1.26,i);let s=o*1.96;rod([s-.18,.37,0],[s+.18,.37,0],.364,t),b(s,.76,0,.51,.09,.59,n,.04);for(let t of[-1,1])e.save(),e.translate(s,.64,t*.38),e.rotate(t*.63,0,0),b(0,0,0,.5,.07,.33,n),e.restore(),b(2.31*o,.42,.59*t,.091,.81,.095,n),b(2.31*o,.035,.59*t,.245,.063,.194,r),b(2.31*o,.82,.59*t,.18,.066,.15,i);b(o*.39,.49,0,.103,.12,1.12,a),rod([0,1.21,0],[o*.64,.53,0],.051,i),b(o*1.1,1.64,0,.16,.18,.2,i)}b(0,1.29,0,.191,1.81,.212,i),b(0,1.59,0,3.12,.109,.15,a),b(0,.45,.78,.176,.17,1.98,i),b(0,.45,1.77,.218,.146,.368,r,.056),b(-1.16,.768,.07,.85,.5,.81,a),b(-1.16,1.03,.07,.92,.071,.88,i),b(-1.17,.8,.493,.178,.104,.04,n),b(0,4.42,0,3.04,.13,.21,i),b(0,4.53,0,2.65,.09,.91,n);let s={F:[31,16,16,30,16,16,16],I:[31,4,4,4,4,4,31],A:[14,17,17,31,17,17,17],L:[16,16,16,16,16,16,31],G:[14,17,16,23,17,17,14],O:[14,17,17,17,17,17,14],H:[17,17,17,31,17,17,17],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],E:[31,16,16,30,16,16,31],X:[17,17,10,4,10,17,17],T:[31,4,4,4,4,4,4],S:[15,16,16,14,1,1,30],R:[30,17,17,30,20,18,17]};for(let i=0;i<3;i++){let a=2.12+.91*i;b(0,a,0,5.9,.905,.28,n,.026),b(0,a,.139,5.82,.856,.047,t);for(let e of[-1,1])for(let t of[-1,1])b(2.85*e,a+.36*t,.17,.047,.045,.027,r);let c=i===2?[`NEXT`,`FINAL`,`GO`]:i===1?[`STREET`,`STREET`,`HOME`]:[``];for(let t=0;t<7;t++)for(let n=-22;n<=22;n++){let r=n*.13,l=a+(3-t)*.109;b(r,l,.171,.074,.067,.014,[.251,.016,236],0);for(let a=0;a<c.length;a++){let u=c[a],d=n+u.length*3-1,f=u[Math.floor(d/6)];(i?f&&d%6<5&&s[f][t]&16>>d%6:Math.abs(n)<20&&Math.abs(n-Math.round(n/8)*8-(1.5-Math.abs(t-3)))<1)&&(e.emissive(...o,1.43),b(r,l,.218+a*.1,.093,.087,.045,o,.012),e.emissive(0,0,0,0))}}}},{},{})}export{n as attributes,i as bounds,mesh,r as schema,a as shader};