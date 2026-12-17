import"./rolldown-runtime-DJQ7bB_9.js";var e={roadDecay:{source:`cdn/value.7a623804fe4c2cf35ab1623c0393e952405f2424fa8fe22a8e6a9edcc8cd0169.png`}},t={paving:`cdn/texture-dark charcoal worn fine gritty road asphalt without markings.png.pbr.json`},n=[.063,.07,.08];function column(e,t){return 0}function land(e,t,n,r){return-t}var r=`
fn fragment(c:VertexOutput)->Lit{
 let p=c.at.xz+vec2f(0.,select(select(select(select(select(0.,1568.,c.at.z< -1918.),980.,c.at.z<= -2114.),2347.48,c.at.z<= -2310.),1764.,c.at.z<= -2506.),2548.,c.at.z<= -2702.)); let x=abs(p.x); let z=p.y;
 let a=surface(paving,c,4.);
 let grit=grained(p*.68).x+.55*grained(p*2.2).y;
 let stain=grained(p*.043).y;
 let w=max(.005,fwidth(x)*.62); let h=max(.01,fwidth(z)*.6);
 let tracks=smoothstep(.16,.55,abs(abs(x-2.)-.77)+stain*.07);
 var rgb=(vec3f(.043,.049,.059)+a.color*.16)*(.83+.22*tracks+.26*grit+.12*stain);
 let edge=1.-smoothstep(.063-w,.063+w,abs(x-4.15));
 let yellow=1.-smoothstep(.065-w,.065+w,abs(x-.14));
 let bars=(1.-smoothstep(1.7-w,1.7+w,abs(x-2.15)))*(1.-smoothstep(1.45-h,1.45+h,abs(z+9.)))*(1.-smoothstep(.21-w,.21+w,abs(fract((x-.06)/.68)-.5)*.68));
 let stop=(1.-smoothstep(.14-h,.14+h,abs(z+6.7)))*step(.31,p.x)*step(x,4.1);
 let wear=clamp(.86+grit*.48+stain*.21,0.,1.);
 rgb=mix(rgb,vec3f(.94,.49,.035),yellow*wear);
 rgb=mix(rgb,vec3f(.77,.76,.68),max(max(edge,bars),stop)*wear);
 if(z< -155.){rgb=mix(rgb,vec3f(.117,.042,.057)*(1.+grit*.22),.39);if(x>3.65&&x<4.4){rgb=mix(rgb,select(vec3f(.52,.29,.174),vec3f(.47,.03,.04),fract(z*.67+x*.6)>.5),wear*.66);}}
 rgb=mix(rgb,vec3f(.24,.245,.24)*(1.+grit*.23),smoothstep(4.44,4.5,x));
 rgb*=.58+.42*smoothstep(0.,.28,abs(x-4.75));
 let damage=roadDecay(vec2f(p.x*.1+.5,fract(p.y/96.+.5)));
 let cut=1.-smoothstep(4.63,4.76,x);
 let gravel=clamp(.58+grit*1.25+grained(floor(p*19.)*.37).x*.65,.08,1.);
 rgb=mix(rgb,vec3f(.006,.005,.007),cut*sqrt(damage.r));
 rgb=mix(rgb,vec3f(.127,.088,.053)*gravel,cut*damage.g);
 rgb=mix(rgb,vec3f(.22,.214,.196)*gravel,cut*damage.b);
 if(z< -145. && x>7.59){
  let soil=mix(vec3f(.053,.062,.032),vec3f(.111,.086,.043),clamp(.5+stain*1.7,0.,1.));
  rgb=soil*(1.+grit*.64);
 }
 let drift=smoothstep(344.,356.,-z+stain*3.+x*.22);
 let rut=abs(abs(x-2.1)-.82+.055*sin(z*.48));
 let snowPack=smoothstep(.105,.34,rut+grit*.108+stain*.12);
 let frost=mix(vec3f(.238,.325,.41),vec3f(.79,.873,.96),snowPack)*(.925+grit*.14+.11*stain);
 rgb=mix(rgb,frost,drift*mix(.68,1.,smoothstep(.0,.22,x)));
 if(z< -540.){let ocean=vec3f(.024,.137,.168)+vec3f(.017,.038,.05)*sin(x*3.+sin(z*2.+camera.time)+camera.time);let quay=mix(vec3f(.056,.071,.077),vec3f(.131,.208,.223),smoothstep(-.08,.14,stain+grit*.16));rgb=mix(rgb,select(quay*(1.+grit*.44),ocean,p.x< -12.||p.x>12.),smoothstep(540.,549.,-z+stain*3.));}
 if(z< -742.){let r=abs(abs(p.x-1.2+sin(z*.41)*.23)-1.28);let trail=smoothstep(.19,.28,r+grit*.05);let tile=floor(p/5.);let crater=length(fract(p/5.)-.5);let strength=smoothstep(.0,.2,abs(stain));let soilM=vec3f(.37,.393,.49)*(.84+grit*.52+stain*.4+strength*(.38*smoothstep(.19,.22,crater)-.38*smoothstep(.24,.31,crater)-.29*(1.-smoothstep(.12,.2,crater))));rgb=soilM*mix(.48+.2*sin(z*32.),1.,trail);}
 if(z< -1722.){rgb=mix(vec3f(.49,.284,.13),vec3f(.12,.29,.25),smoothstep(6.,10.,x+grit))*(.56+grit+stain);rgb*=1.-damage.r*.53;}else if(z< -1526.){rgb=mix(vec3f(.1,.09,.103),vec3f(.17,.079,.043),smoothstep(3.,6.,x+grit))*(.51+grit+stain);rgb*=1.-damage.r*.72;}else if(z< -1329.){rgb=mix(vec3f(.105,.072,.04),vec3f(.078,.124,.04),smoothstep(3.,5.,x+grit))* (.55+grit+stain);rgb=mix(rgb,vec3f(.024,.076,.068),smoothstep(8.,12.,x));rgb*=1.-damage.r*.6;}else if(z< -1134.){let line=abs(fract((z+1134.)/5.)-.5);rgb=select(vec3f(.032,.19,.096)*(.74+.28*step(.5,fract(z*.1))),vec3f(.26,.052,.045),x>4.85);rgb=mix(rgb,vec3f(.91,.86,.71),wear*select(0.,.92,(line<.014&&x<4.8)||abs(x-4.73)<.07||(abs(x-2.9)<.25&&abs(fract(z)-.5)<.052)||abs(x-6.4)<.04));rgb*=.82+grit*.66+stain*.58;rgb=mix(rgb,vec3f(.078,.047,.032),damage.r*.7);}
 else if(z< -938.){let f=abs(fract(p/2.)-.5);rgb=vec3f(.122,.096,.094)*(.82+grit*.47+stain*.47)*select(1.,.31,max(f.x,f.y)>.489);if(abs(x-3.8)<.23&&fract(z*.8+p.x*.6)>.43){rgb=vec3f(.81,.33,.033)*wear;}if(x>11.6){rgb=vec3f(2.4,.24,.013)*(1.+sin(z*2.+x+camera.time)*.4+grit*.5);}}

 return Lit(rgb,c.at,a.normal,.85,0.,vec3f());
}`;export{t as a,r as i,n,e as o,land as r,column as t};