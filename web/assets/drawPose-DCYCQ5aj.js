var e=`
fn kitRoll(a: f32,v: vec3f) -> vec3f {
 let co=cos(a);let si=sin(a);
 return vec3f(v.x,v.y*co-v.z*si,v.z*co+v.y*si);
}
// The same posed glove is used in the lens and on the world figure.
// Rest-space lanes: a is palm thickness, u follows the individual
// columns of voxels from cuff to tip, z separates the four fingers.
fn castCuff(side:f32,rifle:bool,far:bool)->vec3f {
 let r=select(.041,.048,rifle);
 return select(vec3f(side*r,select(-.023,-.106,rifle),select(.060,-.041,rifle)),vec3f(side*.100,-.096,-.365),far);
}
fn castGlove(u:f32,a:f32,z:f32,nn:vec3f,side:f32,rifle:bool,far:bool)->MotionSkin {
 let w=castCuff(side,rifle,far);
 // A quarter turn with a rounded knuckle, followed by the already
 // tapered last two voxel steps of each fingertip. No collapsed ends.
 let first=select(select(.069,.089,rifle),.104,far);
 let radius=select(.020,.023,far);
 let extra=max(0.,u-first);
 let arc=min(1.51,extra/radius);
 let tail=extra-radius*arc;
 let co=cos(arc);let si=sin(arc);
 let travel=min(first,u)+radius*si+tail*co;
 let curl=radius*(1.-co)+tail*si;
 let tip=smoothstep(.092,.144,u);
 let roundA=a+tip*.014;
 let pad=select(.84,.89,far)*roundA;
 let thick=pad*co-curl;
 let along=travel+pad*si;
 let nx=nn.x*co-nn.y*si;
 let ny=nn.y*co+nn.x*si;
 // Opposing thumb forks from the web, not from the index finger.
 let thumb=smoothstep(.006,.022,-a)*smoothstep(.016,.035,-z)*smoothstep(.013,.039,u);
 if(far){
  // Fan out the palm. Leave a distinct tapered thumb silhouette above
  // the wrist while the four split tips curl up on the opposite side.
  let slope=1.-smoothstep(.0,.080,u);
  let palm=w+vec3f(-side*(along*1.36+.48*thick*slope),-thick-.016*(1.-slope),z-.016*(1.-slope));
  let padSide=select(.064,.054,side<0.);
  let digit=vec3f(side*(padSide+.91*(a+.043)+.019*(1.-smoothstep(.036,.100,u))),.84*u-.059-.32*(z+.052),w.z+z*.64-.65*(u-.056));
  let normal=vec3f(-side*(ny+.45*slope*nx),-nx+.45*slope*ny,nn.z);
  let thumbN=vec3f(side*nn.x,nn.y+.65*nn.z,nn.z-.32*nn.y);
  return MotionSkin(mix(palm,digit,thumb),mix(normal,thumbN,thumb));
 }
 let palm=w+vec3f(side*(thick-.008*smoothstep(0.,.086,u)),-z,-along-.21*z);
 let digit=w+vec3f(side*(a-.036),-z-.008,.009-u*.84);
 let normal=vec3f(side*nx,-nn.z+.21*ny,-ny);
 return MotionSkin(mix(palm,digit,thumb),mix(normal,vec3f(side*nn.x,-nn.z,-nn.y),thumb));
}
fn kitEyeSleeve(rest:vec3f,n:vec3f,fit:vec4f,side:f32,rifle:bool,farHand:bool)->MotionSkin {
 let along=vec3f(side,-1.,0.)*.70710678;
 let wide=vec3f(side,1.,0.)*.70710678;
 let d=rest-vec3f(fit.x*side,fit.y,0.);
 let u=dot(d,along)-fit.w;
 let a=dot(d,wide);
 let w=castCuff(side,rifle,farHand);
 let end=select(vec3f(.37*side,-.38,.232),vec3f(.50*side,-.34,.098),farHand);
 let axis=normalize(w-end);
 let outward=select(vec3f(side,0.,0.),vec3f(0.,-1.,0.),farHand);
 let eX=normalize(outward-axis*dot(axis,outward));
 let eZ=side*cross(axis,eX);
 let cuff=1.-.19*smoothstep(-.107,-.006,u);
 let arm=w+(w-end)*min(0.,u)/.268 + (a*eX+rest.z*eZ)*cuff;
 let nn=vec3f(dot(n,wide),dot(n,along),n.z);
 let armNormal=eX*nn.x+axis*nn.y+eZ*nn.z;
 let hand=castGlove(u,a,rest.z,nn,side,rifle,farHand);
 let join=smoothstep(-.021,.025,u);
 return MotionSkin(mix(arm,hand.at,join),normalize(mix(armNormal,hand.normal,join)));
}
fn kitRigPoint(v:vec3f,b:u32,k:Thing)->vec3f {
 let q=v/avatarTall-vec3f(0.,.5,0.);
 return motionSkin(q,vec3f(0.,1.,0.),vec4u(b),vec4f(1.,0.,0.,0.),k).at*motionSize(k)*avatarTall/size_y(k);
}
// All four casts use the same timeline. Arc the rigid cast around the shoulder;
// both sleeves blend from the current stride instead of freezing the gait.
fn kitTurnCast(v:vec3f,t:f32,pitch:f32)->vec3f {
 let r=.9272952*t;
 let a=1.5707963*t;
 let q=vec3f(cos(r)*v.x-sin(r)*v.y,sin(r)*v.x+cos(r)*v.y,v.z);
 return kitRoll(pitch*t,vec3f(cos(a)*q.x+sin(a)*q.z,q.y,cos(a)*q.z-sin(a)*q.x));
}
// Swing the entire resting silhouette around the back panel, keeping
// its length and thickness constant through a change of shoulders.
fn slingRoll(v:vec3f,a:f32)->vec3f {
 return vec3f(v.x*cos(a)-v.y*sin(a),v.y*cos(a)+v.x*sin(a),v.z);
}
// The new pose atlas stores all four costumes in display coordinates.
fn paradePoint(v:vec3f,slot:f32,side:f32,guard:f32)->vec3f {
 if(slot<1.5){return v*vec3f(side,1.,1.);}
 let pivot=vec3f(0.,-.09,-.09);
 if(slot==2.){return pivot+slingRoll(kitRoll(mix(.095,-.19,guard),v-pivot),side*mix(-.068,.38,guard));}
 let lifted=kitRoll(mix(-.76,-.19,guard),v-pivot);
 return pivot+slingRoll(lifted,side*mix(-.25,.38,guard));
}
// In the shield's grid, handle centers sit at +0.5 and -19.5 cells.
// Both upright mitts and both sleeve cuffs use this exact translation.
fn panelHandle(limb:f32,slide:f32)->vec3f {
 return vec3f(.0075+.15*(limb-slide),.018,0.);
}
// Rigid carried panel vs the animated leg capsules. Keep the lower rim
// upright instead of letting a downward camera angle sweep it into Kit.
fn panelBrace(k:Thing)->f32 {
 let f=sidearm_focus(k);
 return smoothstep(.72,.98,sidearm_draw(k))*(smoothstep(0.,.84,f)+.105*sin(3.14159*f)*sin(3.14159*f));
}
fn panelPitch(k:Thing)->f32 {
 let brace=panelBrace(k);
 let angle=mix(-.134,clamp(sidearm_pitch(k)*.19,-.028,.087),brace);
 return mix(angle,max(angle,.022),smoothstep(0.,22.,walk_drape(k)));
}
fn legContact(q:vec3f,base:vec3f,a:f32,r:f32)->f32 {
 let local=kitRoll(-a,q-base);
 let below=max(0.,-.81-local.y);
 let reach=sqrt(max(0.,r*r-below*below));
 // The panel is toward negative Z. Only a leg reaching past the
 // inner face may displace it, never the trailing leg.
 return (reach-local.z-.414)*(1.-smoothstep(r*.76,r,below));
}
fn panelStage(base:vec3f,fit:vec4f,a:f32,k:Thing)->vec3f {
 let brace=panelBrace(k);
 let tucked=base+vec3f(0.,.073*brace,.046+.018*brace);
 var depth=0.;
 for(var i=0u;i<2u;i++){
   let x=select(-.096,.096,i==1u);
   let b=13u+i*3u;
   let knee=kitRigPoint(vec3f(x,fit.z*.56,0.),b,k)+vec3f(0.,.05,-.076)*brace;
   let shin=kitRigPoint(vec3f(x,fit.z*.32,0.),b,k);
   let thigh=kitRigPoint(vec3f(x,fit.z*.72,0.),b-1u,k);
   depth=max(depth,max(legContact(knee,tucked,a,.144),max(legContact(shin,tucked,a,.128),legContact(thigh,tucked,a,.133))));
 }
 let push=clamp(depth/max(.85,cos(a)),0.,.18);
 return tucked-vec3f(0.,0.,push);
}
fn comboPhase(k:Thing)->f32 {
 let t=sidearm_swing(k);
 if(sidearm_chain(k)<.5 || t<.56){return t;}
 if(t<1.14){return mix(.56,.22,smoothstep(.56,1.14,t));}
 if(t<1.98){return mix(.22,.58,smoothstep(1.23,1.98,t));}
 return mix(.58,1.,smoothstep(1.98,2.42,t));
}
fn looseHand(k:Thing)->f32 {
 let t=sidearm_swing(k);
 return smoothstep(1.06,1.35,t)*(1.-smoothstep(1.97,2.31,t));
}
fn whirl(k:Thing)->f32 {
 let t=sidearm_swing(k);
 return smoothstep(1.22,1.48,t)*(1.-smoothstep(1.86,2.19,t));
}
fn gesture(k:Thing)->vec4f {
 let t=comboPhase(k);
 let wind=smoothstep(0.,.225,t)*(1.-smoothstep(.225,.44,t));
 let across=smoothstep(.225,.57,t)*(1.-smoothstep(.61,1.,t));
 let through=sin(3.141593*smoothstep(.22,.60,t));
 let sign=select(1.,-1.,sidearm_cross(k)>.5);
 return vec4f(wind,across,through,sign);
}
fn plungeBeat(k:Thing)->vec3f {
 let u=sidearm_swing(k);
 let rise=smoothstep(0.,.37,u);
 let fall=smoothstep(.43,.73,u);
 let recover=1.-smoothstep(.78,1.,u);
 return vec3f(rise*recover,fall*recover,smoothstep(.04,.34,u)*recover)*sidearm_plunge(k);
}
fn arcMotion(k:Thing,v:vec3f)->vec3f {
 if(sidearm_plunge(k)>.5){return kitRoll((-2.82-sidearm_pitch(k))*plungeBeat(k).z,v);}
 let g=gesture(k);
 let baseTurn=g.w*(1.42*g.y-1.24*g.x)*sidearm_width_value(k);
 let turn=mix(baseTurn,g.w*(-.82+.98*smoothstep(1.26,2.06,sidearm_swing(k))),whirl(k));
 let raised=kitRoll(.39*g.x-.17*g.y-.25*g.z,v);
 return facePanel(raised,turn);
}
fn arcPoint(k:Thing,p:vec3f,info:vec4f)->vec3f {
 let g=gesture(k);
 let two=sidearm_shown(k)==3.;
 let shoulder=kitRigPoint(vec3f(info.x*g.w,info.y,0.),3u,k);
 let center=shoulder+vec3f(select(-.025,-.157,two)*g.w,.045-select(0.,.143,two)*(1.-sidearm_focus(k)),0.)+kitRoll(sidearm_pitch(k),vec3f(0.,-.1,-.332));
 if(sidearm_plunge(k)>.5){
   let b=plungeBeat(k);
   let above=shoulder+vec3f(g.w*.065,.32,-.265);
   let down=shoulder+vec3f(-g.w*.072,-.265,-.498);
   return center+(above-center)*b.x+(down-above)*b.y+arcMotion(k,p-center);
 }
 let blend=smoothstep(0.,.19,comboPhase(k))*(1.-smoothstep(.62,1.,comboPhase(k)));
 // Keep the shared hand target in the overlap of both arm spans.
 let front=vec3f(g.w*(.15*g.x-.148*g.y),shoulder.y-.15+.095*g.x-.025*g.y,-.36-.07*g.z);
 return mix(mix(center,front,blend),vec3f(g.w*(.412-.23*smoothstep(1.35,2.02,sidearm_swing(k))),shoulder.y-.144,-.449),whirl(k))+arcMotion(k,p-center);
}
fn freeShift(k:Thing,info:vec4f)->vec3f {
 let sign=gesture(k).w;
 let sh=vec3f(info.xy,0.);
 let guard=smoothstep(0.,1.,sidearm_focus(k));
 let main=kitRigPoint(sh*vec3f(sign,1.,1.),3u,k);
 let other=kitRigPoint(sh*vec3f(-sign,1.,1.),3u,k);
 let stage=main+vec3f(-.157*sign,.045-.143*(1.-guard),0.);
 let cuff=paradePoint(vec3f(-.036*sign,-.153,-.062),3.,sign,guard);
 let held=stage+kitRoll(sidearm_pitch(k),cuff-vec3f(0.,0.,.242));
 return looseHand(k)*(other+vec3f(-.138*sign,-.31,-.206)-arcPoint(k,held,info));
}
fn twinMount(k:Thing)->bool {
 let a=u32(sidearm_load(k))%10u;let b=u32(sidearm_load(k))/10u%10u;
 return a!=b && a!=8u && a!=2u && b!=8u && b!=2u;
}
fn carryLane(first:u32,second:u32,item:u32)->f32 {
 // Reserve the drawing shoulder for the wide prop, independent of slot.
 return select(-1.,1.,item==select(first,0u,second==0u));
}
fn mountSide(k:Thing)->f32 {
 let ids=u32(sidearm_load(k));
 let lane=carryLane(ids%10u,ids/10u%10u,u32(sidearm_shown(k)));
 return lane*(1.-2.*smoothstep(0.,1.,sidearm_cross(k)));
}
fn mountWidth(k:Thing)->f32 {
 let a=u32(sidearm_load(k))%10u;let b=u32(sidearm_load(k))/10u%10u;
 return select(.166,.305,a==1u || b==1u);
}
fn swordSeat(k:Thing,info:vec4f,side:f32)->vec3f {
 let vest=closet_vest(k);
 if(twinMount(k)){return vec3f(mountWidth(k)*mountSide(k),info.y+.075,select(select(.147,.202,vest==5. || vest==8.),.098,vest==9.)+.043);}
 let offset=select(select(.190,.238,vest==5. || vest==8.),.158,vest==9.);
 return vec3f(.168*side,info.y+.075,offset);
}
fn swordLocal(v:vec3f,side:f32)->vec3f {
 return slingRoll(kitRoll(3.14159265,v-vec3f(0.,0.,-.09)),-.63*side);
}
fn facePanel(v:vec3f,a:f32)->vec3f {
 return vec3f(v.x*cos(a)+v.z*sin(a),v.y,v.z*cos(a)-v.x*sin(a));
}
fn kitSwap(v:vec3f,n:vec3f,info:vec4f,mat:u32,bone:u32,k:Thing,skin:MotionSkin,slot:f32,t:f32)->MotionSkin {
 let blade=slot>1.5;
 let guard=smoothstep(0.,1.,sidearm_focus(k));
 let pitch=select(sidearm_pitch(k),panelPitch(k),slot==1.);
 let toBox=vec3f(size_y(k)/avatarTall)/motionSize(k);
 let sh=vec3f(info.xy,0.);
 let root=kitRigPoint(sh,3u,k);
 let localPos=(v+vec3f(0.,.5,0.))*avatarTall;
 let crossFade=smoothstep(0.,1.,sidearm_cross(k));
 let side=1.-2.*crossFade;
 let other=kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k);
 let lead=mix(root,other,crossFade);
 var stage=lead+vec3f(-.025*side,.045-.086*(1.-side*side),0.);
 if(slot==3.){stage.x-=.132*side;stage.y-=.143*(1.-guard);}
 if(slot==1. && t>.6){stage=panelStage(stage,info,pitch,k);}
 let vest=closet_vest(k);
 let depth=select(select(.147,.202,vest==5. || vest==8.),.098,vest==9.);
 let knife=slot==2.;
 let beltSide=select(1.,-1.,crossFade>.5);
 var anchor=select(vec3f(.168*side,sh.y+.075,depth+select(select(.115,.048,slot==1.),.055,blade)),vec3f(.088*beltSide,info.z+.046,.134),knife);
 if(twinMount(k) && slot==0.){anchor=vec3f(mountWidth(k)*mountSide(k),sh.y+.025,depth+.095);}
 if(twinMount(k) && slot==1.){anchor.x+=.116*mountSide(k);}
 let mount=select(3u,1u,knife);
 let grip=kitRigPoint(anchor,mount,k);
 let goal=stage+kitRoll(pitch,vec3f(0.,0.,-.242));
 let clear=smoothstep(.39,.665,t);
 let bring=smoothstep(.61,.98,t);
 let outer=select(lead+vec3f(select(.19,.36,slot==1.)*side,.26,.13),grip+vec3f(.276*beltSide,.006,.01),knife);
 var path=mix(mix(grip,outer,clear),goal,bring)+vec3f(.053*side,.057,-.098)*sin(3.14159*bring);
 // Belt clip: translate in the animated socket frame first. Release to
 // a rigid turn only after the last vertex has left the sleeve.
 let slide=smoothstep(.335,.61,t);
 let loose=smoothstep(.62,.985,t);
 let socket=anchor+vec3f(.273*slide*beltSide,0.,0.);
 let rail=kitRigPoint(socket,1u,k);
 let pivot=vec3f(0.,-.09,-.09);
 let center=mix(rail+vec3f(.09*beltSide,0.,0.),goal+kitRoll(pitch,pivot),loose)+vec3f(.115*side,.025,.0)*sin(3.141593*loose);
 if(knife){path=center-vec3f(.09*beltSide,0.,0.);}
 let turn=smoothstep(.49,.92,t);
 // Keep the mount on the vest. Voxcast perspective cheat on the long
 // blade alone, easing back to full silhouette on the overhead arc.
 if(slot==3.){
  let seat=swordSeat(k,info,side);
  let lean=select(side,.19*mountSide(k),twinMount(k));
  let joint=vec3f(0.,-.104,-.09);
  let lift=smoothstep(.27,.59,t);
  let arc=smoothstep(.60,.995,t);
  let peel=slingRoll(vec3f(0.,.406*lift,0.),-.63*lean);
  let socketAt=kitRigPoint(seat+swordLocal(joint,lean)+peel,3u,k);
  let endAt=goal+kitRoll(pitch,paradePoint(joint,slot,beltSide,guard));
  let crown=sin(3.141593*arc);
  let hub=mix(socketAt,endAt,arc)+vec3f(.194*side,.208,.028)*crown;
  path=hub-vec3f(.014*side,.038,.012);
  if(mat>=230u && mat<=232u){
   let swing=smoothstep(.595,.89,t);
   let finish=smoothstep(.835,.992,t);
   let a=3.14159265*(1.-swing)+mix(-.76,-.19,guard)*finish;
   let b=mix(-.63*lean,beltSide*mix(-.25,.38,guard),swing);
   let easing=smoothstep(.27,.59,t)*(1.-smoothstep(.625,.835,t));
   let castPoint=localPos-vec3f(0.,max(0.,localPos.y-.052)*.507*easing,0.);
   let rear=kitRigPoint(seat+swordLocal(castPoint,lean)+peel,3u,k);
   let moving=hub+kitRoll(pitch*finish,slingRoll(kitRoll(a,castPoint-joint),b));
   return MotionSkin(mix(rear,moving,smoothstep(.59,.647,t))*toBox,kitRoll(pitch*finish,slingRoll(kitRoll(a,n),b)));
  }
 }
 if(mat>=230u && mat<=232u){
  if(knife){
   let bind=kitRoll(3.14159265,localPos-vec3f(0.,0.,-.09));
   let fixed=kitRigPoint(socket+slingRoll(bind,-1.5707963*beltSide),1u,k);
   let a=mix(3.14159265,6.2831853+mix(.095,-.19,guard),loose);
   let b=mix(-1.5707963*beltSide,beltSide*mix(-.068,.38,guard),loose);
   let relative=kitRoll(pitch*loose,slingRoll(kitRoll(a,localPos-pivot),b));
   let normalK=kitRoll(pitch*loose,slingRoll(kitRoll(a,n),b));
   return MotionSkin(mix(fixed,center+relative,smoothstep(.61,.685,t))*toBox,normalK);
  }
  let mirror=select(1.,-1.,side<0.);
  var rel=localPos;
  var nn=n;
  var spin=.64*side;
  if(slot==0.){rel=kitRoll(-1.5708,rel);nn=kitRoll(-1.5708,n);spin=select(-.61*side,-.115*mountSide(k),twinMount(k));}
  // Breakwater stays face-out throughout. Slide the grip origin between
  // handles rather than reflecting the shell, winding and enamel normals.
  if(slot==1.){rel=localPos+vec3f(.15,-.15,.17);nn=n;spin=0.;}
  if(blade){rel=kitRoll(3.14159,rel-vec3f(0.,0.,-.09));nn=kitRoll(3.14159,n);spin=select(-.63*side,-1.570796,knife);}
  let off=select(vec3f(0.),vec3f(-.168*side,0.,0.),slot==1.);
  if(slot==1.){
   let yaw=3.14159265*beltSide*(1.-turn);
   let bind=anchor+off+rel*vec3f(-1.,1.,-1.);
   let parkedPoint=kitRigPoint(bind,mount,k)+path-grip;
   let finalPoint=paradePoint(localPos,slot,1.,guard)+vec3f(.30*crossFade,0.,0.);
   let targetCenter=finalPoint-rel;
   let base=path+mix(off,kitRoll(pitch,targetCenter),turn);
   let centerAt=base+vec3f(.395*side,.0,.0)*sin(3.14159265*turn);
   let loc=centerAt+kitRoll(pitch*turn,facePanel(rel,yaw));
   return MotionSkin(mix(parkedPoint,loc,smoothstep(.39,.49,t))*toBox,kitRoll(pitch*turn,facePanel(n,yaw)));
  }
  let parked=slingRoll(rel,spin)+off;
  // Slide the rigid shell across shoulders without reflecting its surface winding.
  let facing=select(mirror,1.,slot<=1.);
  let target=paradePoint(localPos,slot,facing,guard)+select(vec3f(0.),vec3f(.30*crossFade,0.,0.),slot==1.);
  let normal=paradePoint(n,slot,facing,guard)-paradePoint(vec3f(0.),slot,facing,guard);
  let arc=select(select(-1.5708,-3.14159,blade),0.,slot==1.);
  let startTurn=kitRoll(-arc*turn,slingRoll(rel,spin*(1.-turn)))+off*(1.-turn);
  let landed=mix(startTurn,kitRoll(pitch,target),smoothstep(.55,.98,t));
  let back=kitRigPoint(anchor+parked,mount,k);
  let roll=mix(back-grip,landed,smoothstep(.39,.5,t));
  return MotionSkin((path+roll)*toBox,normalize(mix(slingRoll(nn,spin),kitRoll(pitch,normal),turn)+vec3f(.00001)));
 }
 let left=bone<9u;
 let signX=select(1.,-1.,left);
 let mirror=vec3f(signX,1.,1.);
 let reachSide=select(side,mix(mountSide(k),side,smoothstep(.61,.87,t)),twinMount(k)&&slot==0.);
 let support=.5-.5*signX*reachSide;
 var start=kitRigPoint(sh*mirror,3u,k);
 let reach=smoothstep(.04,select(.352,.265,slot==3.),t);
 let approach=start+select(vec3f(signX*.265,.085,-.08),vec3f(signX*.08,-info.w*.83,.026),knife);
 let sweep=sin(reach*3.1415926);
 let palm=path+select(vec3f(.039*signX,.086,.047),vec3f(.117*beltSide,.023,.029),knife);
 let handPath=mix(approach,palm,reach)+select(vec3f(.075*signX,.274,.032),vec3f(.044*signX,.016,.09),knife)*sweep;
 let help=stage+kitRoll(pitch,vec3f(.032*signX,-.065,-.513))+vec3f(.143*signX,-.141,.14)*(1.-bring);
 let far=support>.5;
 let panel=slot==1.;
 let sharedW=castCuff(signX,true,far && !panel);
 if(knife && far){return skin;}
 var cuff=select(sharedW,sharedW+panelHandle(signX,side),panel);
 if(knife){cuff=paradePoint(vec3f(.027*signX,-.111,-.053),slot,signX,guard);}
 if(slot==3.){cuff=paradePoint(vec3f(.036*signX,select(-.117,-.153,far),-.062),slot,select(1.,-1.,side<0.),guard);}
 let held=stage+kitRoll(pitch,cuff-vec3f(0.,0.,.242));
 let fitPose=select(smoothstep(select(.67,.937,slot==3. && !far),.99,t)*smoothstep(.0,.28,abs(support-.5)),smoothstep(.67,.955,t),panel);
 var wrist=mix(mix(handPath,help,support)+vec3f(.068*signX,-.025,0.)*(1.-side*side),held,fitPose);
 if(slot==0. && far){
   // Leave the supporting hand in front until the shell has cleared.
   let ready=start+vec3f(.025*signX,-.395,-.218);
   wrist=mix(ready,held,smoothstep(.54,.96,t));
   let reachVec=wrist-start;
   let over=max(0.,length(reachVec)-info.w*.957);
   start+=normalize(reachVec)*min(.09,over);
   wrist=start+normalize(reachVec)*min(length(wrist-start),info.w*.957);
 }
 if(slot==3. && !far && t<.938){wrist=handPath;}
 if((knife||slot==3.)&&sidearm_swing(k)>0.){wrist=arcPoint(k,wrist,info);if(far && slot==3.){wrist+=freeShift(k,info);}}
 // Carry the right shoulder forward as the hand crosses. Move the
 // joint, not individual sleeve rings, to keep both segments straight.
 if(!left && slot==3. && sidearm_swing(k)>0.){
   let g=gesture(k);
   let tSwing=comboPhase(k);
   let weight=smoothstep(0.,.24,tSwing)*(1.-smoothstep(.60,1.,tSwing));
   let crossBody=smoothstep(.04,.32,start.x-wrist.x);
   start+=vec3f(.012-.036*crossBody,-.008,-.048-.057*crossBody)*weight;
 }
 let axis=normalize(wrist-start);
 let dist=length(wrist-start);
 let upper=info.w*.5326;
 let lower=info.w-upper;
 let along=(dist*dist+upper*upper-lower*lower)/(2.*dist);
 let pole=mix(vec3f(signX*.93,.86,-.32),vec3f(signX*.36,-1.,.28),mix(smoothstep(.53,.92,t),1.,support));
 var hinge=start+axis*along+normalize(pole-axis*dot(axis,pole))*sqrt(max(.00001,upper*upper-along*along));
 // Both elbows ride the same centerline, not the opposite phases of the stride.
 if(panel && fitPose>0.){
   let mid=(root+other)*.5;
   let braceElbow=mid+vec3f(signX*(abs(sh.x)+.065),-upper*.92,-.078)+vec3f(0.,.045,-.032)*guard;
   hinge=mix(hinge,braceElbow,fitPose);
 }
 if(knife){hinge=mix(hinge,start+vec3f(signX*.095,-upper*.88,.106),1.-bring);}
 if((knife||slot==3.)&&sidearm_swing(k)>0.){
   let tArc=comboPhase(k);
   let easeArc=smoothstep(0.,.16,tArc)*(1.-smoothstep(.68,1.,tArc));
   // Only steer the bend direction. The elbow stays on the circle
   // where the two fixed-length arm segments meet.
   // Preserve the original left elbow arc. Keep the right forearm
   // forward with a continuous bend rather than snapping between poses.
   var guide=vec3f(signX*.87,-.64,-.51);
   if(left){guide=vec3f(signX*.87,-.78,-.42);}
   else{
     let crossing=smoothstep(.04,.29,start.x-wrist.x);
     guide=select(vec3f(1.12,-.71,-.62-1.37*crossing),vec3f(.88,-1.06,-.26-.43*crossing),slot==3.);
   }
   let elbowEase=select(easeArc,smoothstep(0.,.28,tArc)*(1.-smoothstep(.57,1.,tArc)),!left && slot==3.);
   let outPole=normalize(mix(pole,guide,elbowEase));
   let bendAxis=normalize(outPole-axis*dot(axis,outPole));
   hinge=start+axis*along+bendAxis*sqrt(max(.000001,upper*upper-along*along));
 }
 let old=vec3f(signX*.70710678,-.70710678,0.);
 let wide=vec3f(signX*.70710678,.70710678,0.);
 let d=localPos-sh*mirror;
 let axial=dot(d,old);
 let across=dot(d,wide);
 let fold=smoothstep(upper-.036,upper+.036,axial);
 let curl=smoothstep(info.w-.032,info.w+.013,axial);
 var arm=mix(start+(hinge-start)*(axial/upper),hinge+(wrist-hinge)*((axial-upper)/lower),fold);
 let alongArm=normalize(mix(normalize(hinge-start),normalize(wrist-hinge),fold));
 let out=signX*normalize(vec3f(1.,0.,0.)-alongArm*alongArm.x);
 let front=cross(out,alongArm)*signX;
 let norm=vec3f(dot(n,wide),dot(n,old),-n.z);
 let limb=arm+out*across-front*localPos.z;
 let finger=smoothstep(.035,.105,axial-info.w);
 let angle=mix(.17,1.5,support)+pitch;
 let close=smoothstep(.295,.392,t);
 let bent=min(axial-info.w,.096);
 let gripAxis=normalize(mix(vec3f(-.48*signX,.85,.23),vec3f(-.36*signX,-.84,-.36),reach));
 let palmAxis=signX*normalize(cross(vec3f(0.,0.,1.),gripAxis));
 let gripBasis=mat3x3f(palmAxis,gripAxis,signX*cross(palmAxis,gripAxis));
 let offset=gripBasis*vec3f(across,bent-.014*finger*close,-localPos.z+.045*finger*close);
 let twist=mix(smoothstep(.55,.93,t),1.,support);
 let oldHand=wrist+mix(offset,kitRoll(angle,vec3f(signX*(across-.04*finger),-bent,localPos.z-.018*finger)),twist);
 let oldN=mix(gripBasis*norm,kitRoll(angle,vec3f(signX*norm.x,-norm.y,-norm.z)),twist);
 let posed=castGlove(axial-info.w,across,localPos.z,norm*vec3f(1.,1.,-1.),signX,true,far && !panel);
 let hand=mix(oldHand,wrist+kitRoll(pitch,posed.at-sharedW),fitPose);
 let normalHand=mix(oldN,kitRoll(pitch,posed.normal),fitPose);
 let blend=mix(smoothstep(0.,.174,t),smoothstep(.54,.936,t),support);
 return MotionSkin(mix(skin.at,mix(limb,hand,curl)*toBox,blend),mix(skin.normal,mix(mat3x3f(out,alongArm,front)*norm,normalHand,curl),blend));
}
fn rackcastCuff(side:f32,rifle:bool,far:bool)->vec3f {
 let r=select(.041,.048,rifle);
 return select(vec3f(side*r,select(-.023,-.106,rifle),select(.060,-.041,rifle)),vec3f(side*.100,-.041,-.365),far);
}
fn rackcastGlove(u:f32,a:f32,z:f32,nn:vec3f,side:f32,rifle:bool,far:bool)->MotionSkin {
 let w=rackcastCuff(side,rifle,far);
 // A quarter turn with a rounded knuckle, followed by the already
 // tapered last two voxel steps of each fingertip. No collapsed ends.
 let first=select(select(.069,.089,rifle),.104,far);
 let radius=select(.020,.023,far);
 let extra=max(0.,u-first);
 let arc=min(1.51,extra/radius);
 let tail=extra-radius*arc;
 let co=cos(arc);let si=sin(arc);
 let travel=min(first,u)+radius*si+tail*co;
 let curl=radius*(1.-co)+tail*si;
 let tip=smoothstep(.092,.144,u);
 let roundA=a+tip*.014;
 let pad=select(.84,.89,far)*roundA;
 let thick=pad*co-curl;
 let along=travel+pad*si;
 let nx=nn.x*co-nn.y*si;
 let ny=nn.y*co+nn.x*si;
 // Opposing thumb forks from the web, not from the index finger.
 let thumb=smoothstep(.006,.022,-a)*smoothstep(.016,.035,-z)*smoothstep(.013,.039,u);
 if(far){
  // Fan out the palm. Leave a distinct tapered thumb silhouette above
  // the wrist while the four split tips curl up on the opposite side.
  let slope=1.-smoothstep(.0,.080,u);
  let palm=w+vec3f(-side*(along*1.36+.48*thick*slope),-thick-.016*(1.-slope),z-.016*(1.-slope));
  let padSide=select(.064,.054,side<0.);
  let digit=vec3f(side*(padSide+.91*(a+.043)+.019*(1.-smoothstep(.036,.100,u))),.84*u-.059-.32*(z+.052),w.z+z*.64-.65*(u-.056));
  let normal=vec3f(-side*(ny+.45*slope*nx),-nx+.45*slope*ny,nn.z);
  let thumbN=vec3f(side*nn.x,nn.y+.65*nn.z,nn.z-.32*nn.y);
  return MotionSkin(mix(palm,digit,thumb),mix(normal,thumbN,thumb));
 }
 let palm=w+vec3f(side*(thick-.008*smoothstep(0.,.086,u)),-z,-along-.21*z);
 let digit=w+vec3f(side*(a-.036),-z-.008,.009-u*.84);
 let normal=vec3f(side*nx,-nn.z+.21*ny,-ny);
 return MotionSkin(mix(palm,digit,thumb),mix(normal,vec3f(side*nn.x,-nn.z,-nn.y),thumb));
}
fn rackkitEyeSleeve(rest:vec3f,n:vec3f,fit:vec4f,side:f32,rifle:bool,farHand:bool)->MotionSkin {
 let along=vec3f(side,-1.,0.)*.70710678;
 let wide=vec3f(side,1.,0.)*.70710678;
 let d=rest-vec3f(fit.x*side,fit.y,0.);
 let u=dot(d,along)-fit.w;
 let a=dot(d,wide);
 let w=rackcastCuff(side,rifle,farHand);
 let end=select(vec3f(.37*side,-.38,.232),vec3f(.50*side,-.34,.098),farHand);
 let axis=normalize(w-end);
 let outward=select(vec3f(side,0.,0.),vec3f(0.,-1.,0.),farHand);
 let eX=normalize(outward-axis*dot(axis,outward));
 let eZ=side*cross(axis,eX);
 let cuff=1.-.19*smoothstep(-.107,-.006,u);
 let arm=w+(w-end)*min(0.,u)/.268 + (a*eX+rest.z*eZ)*cuff;
 let nn=vec3f(dot(n,wide),dot(n,along),n.z);
 let armNormal=eX*nn.x+axis*nn.y+eZ*nn.z;
 let hand=rackcastGlove(u,a,rest.z,nn,side,rifle,farHand);
 let join=smoothstep(-.021,.025,u);
 return MotionSkin(mix(arm,hand.at,join),normalize(mix(armNormal,hand.normal,join)));
}
fn rackkitSwap(v:vec3f,n:vec3f,info:vec4f,mat:u32,bone:u32,k:Thing,skin:MotionSkin,t:f32)->MotionSkin {
 let swing=smoothstep(.39,.96,t);
 let pitch=sidearm_pitch(k);
 let toBox=vec3f(size_y(k)/avatarTall)/motionSize(k);
 let sh=vec3f(info.xy,0.);
 let root=kitRigPoint(sh,3u,k);
 let localPos=(v+vec3f(0.,.5,0.))*avatarTall;
 let crossFade=smoothstep(0.,1.,sidearm_cross(k));
 let side=1.-2.*crossFade;
 let other=kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k);
 let lead=mix(root,other,crossFade);
 let stage=lead+vec3f(-.025*side,.045-.086*(1.-side*side),0.);
 let vest=closet_vest(k);
 let depth=select(select(.147,.202,vest==5. || vest==8.),.098,vest==9.);
 let center=vec3f(.036,sh.y-.193,depth+.034);
 let swivel=select(-1.2870022*(1.-crossFade),-.6435011-.115*mountSide(k),twinMount(k));
 let backCenter=select(vec3f(-.036*side,center.yz),vec3f(mountWidth(k)*mountSide(k),center.y,depth+.021),twinMount(k));
 let contact=center+vec3f(-.168,.224,0.);
 let anchor=backCenter+slingRoll(contact-center,swivel);
 let grip=kitRigPoint(anchor,3u,k);
 let goal=stage+kitRoll(pitch,vec3f(0.,.0094,-.2292));
 // Raise the cast above the selected shoulder before it travels forward.
 let clear=smoothstep(.39,.665,t);
 let bring=smoothstep(.61,.98,t);
 let outer=select(lead+vec3f(.128*side,.255,.135),grip+vec3f(.105*mountSide(k),.255,.035),twinMount(k));
 let path=mix(mix(grip,outer,clear),goal,bring)+vec3f(.053*side,.057,-.098)*sin(3.14159*bring);
 let turn=smoothstep(.49,.92,t);
 if(mat>=230u && mat<=232u){
  let rel=localPos-contact;
  let atRest=(anchor+slingRoll(rel,swivel))/avatarTall-vec3f(0.,.5,0.);
  let rest=motionSkin(atRest,slingRoll(n,swivel),vec4u(3u),vec4f(1.,0.,0.,0.),k);
  let roll=swivel*(1.-turn);
  let place=path+kitTurnCast(slingRoll(rel,roll),turn,pitch);
  let f=smoothstep(.39,.49,t);
  return MotionSkin(mix(rest.at+(path-grip)*toBox,place*toBox,f),mix(rest.normal,kitTurnCast(slingRoll(n,roll),turn,pitch),f));
 }
 let left=bone<9u;
 let signX=select(1.,-1.,left);
 let mirror=vec3f(signX,1.,1.);
 let reachSide=select(side,mix(mountSide(k),side,smoothstep(.61,.87,t)),twinMount(k));
 let support=.5-.5*signX*reachSide;
 let start=kitRigPoint(sh*mirror,3u,k);
 let reach=smoothstep(.04,.352,t);
 let approach=start+vec3f(signX*.265,.085,-.08);
 let sweep=sin(reach*3.1415926);
 let palm=path+vec3f(.039*signX,.086,.047);
 let handPath=mix(approach,palm,reach)+vec3f(.075*signX,.274,.032)*sweep;
 let help=stage+kitRoll(pitch,vec3f(.032*signX,-.065,-.513))+vec3f(.143*signX,-.141,.14)*(1.-bring);
 let far=support>.5;
 let sharedW=rackcastCuff(signX,true,far);
 let held=stage+kitRoll(pitch,sharedW-vec3f(0.,0.,.242));
 let fitPose=smoothstep(.67,.99,t)*smoothstep(.0,.28,abs(support-.5));
 var wrist=mix(mix(handPath,help,support)+vec3f(.068*signX,-.025,0.)*(1.-side*side),held,fitPose);
 let axis=normalize(wrist-start);
 let dist=length(wrist-start);
 let upper=info.w*.5326;
 let lower=info.w-upper;
 let along=(dist*dist+upper*upper-lower*lower)/(2.*dist);
 let pole=mix(vec3f(signX*.93,.86,-.32),vec3f(signX*.36,-1.,.28),mix(smoothstep(.53,.92,t),1.,support));
 let hinge=start+axis*along+normalize(pole-axis*dot(axis,pole))*sqrt(max(.00001,upper*upper-along*along));
 let old=vec3f(signX*.70710678,-.70710678,0.);
 let wide=vec3f(signX*.70710678,.70710678,0.);
 let d=localPos-sh*mirror;
 let axial=dot(d,old);
 let across=dot(d,wide);
 let fold=smoothstep(upper-.036,upper+.036,axial);
 let curl=smoothstep(info.w-.032,info.w+.013,axial);
 let arm=mix(start+(hinge-start)*(axial/upper),hinge+(wrist-hinge)*((axial-upper)/lower),fold);
 let alongArm=normalize(mix(normalize(hinge-start),normalize(wrist-hinge),fold));
 let out=signX*normalize(vec3f(1.,0.,0.)-alongArm*alongArm.x);
 let front=cross(out,alongArm)*signX;
 let norm=vec3f(dot(n,wide),dot(n,old),-n.z);
 let limb=arm+out*across-front*localPos.z;
 let finger=smoothstep(.035,.105,axial-info.w);
 let angle=mix(.17,1.5,support)+pitch;
 let close=smoothstep(.295,.392,t);
 let bent=min(axial-info.w,.096);
 let gripAxis=normalize(mix(vec3f(-.48*signX,.85,.23),vec3f(-.36*signX,-.84,-.36),reach));
 let palmAxis=signX*normalize(cross(vec3f(0.,0.,1.),gripAxis));
 let gripBasis=mat3x3f(palmAxis,gripAxis,signX*cross(palmAxis,gripAxis));
 let offset=gripBasis*vec3f(across,bent-.014*finger*close,-localPos.z+.045*finger*close);
 let twist=mix(smoothstep(.55,.93,t),1.,support);
 let oldHand=wrist+mix(offset,kitRoll(angle,vec3f(signX*(across-.04*finger),-bent,localPos.z-.018*finger)),twist);
 let oldN=mix(gripBasis*norm,kitRoll(angle,vec3f(signX*norm.x,-norm.y,-norm.z)),twist);
 let posed=rackcastGlove(axial-info.w,across,localPos.z,norm*vec3f(1.,1.,-1.),signX,true,far);
 let hand=mix(oldHand,wrist+kitRoll(pitch,posed.at-sharedW),fitPose);
 let normalHand=mix(oldN,kitRoll(pitch,posed.normal),fitPose);
 let blend=mix(smoothstep(0.,.174,t),smoothstep(.54,.936,t),support);
 return MotionSkin(mix(skin.at,mix(limb,hand,curl)*toBox,blend),mix(skin.normal,mix(mat3x3f(out,alongArm,front)*norm,normalHand,curl),blend));
}
fn kitReach(v:vec3f,n:vec3f,info:vec4f,prop:bool,bone:u32,k:Thing,skin:MotionSkin)->MotionSkin {
 let timeDraw=sidearm_draw(k);
 let left=bone<9u;
 let signX=select(1.,-1.,left);
 let transfer=smoothstep(.40,.92,timeDraw)*smoothstep(0.,1.,sidearm_cross(k));
 let catchUp=select(smoothstep(0.,.28,timeDraw)*(1.-smoothstep(.62,.995,transfer)),smoothstep(.015,.58,transfer),left);
 if(!prop && catchUp==0.){return skin;}
 let lift=smoothstep(.28,.57,timeDraw);
 let extend=smoothstep(.46,1.,timeDraw);
 let swing=smoothstep(.36,.81,timeDraw);
 let pitch=sidearm_pitch(k);
 let angle=1.5707963*swing+pitch*extend;
 let toBox=vec3f(size_y(k)/avatarTall)/motionSize(k);
 let sh=vec3f(info.xy,0.);
 let root=kitRigPoint(sh,3u,k);
 let center=vec3f(.1785,info.z+.056,.079);
 let belt=kitRigPoint(center,1u,k);
 let hold=belt+vec3f(.068*lift,.176*lift,-.043*lift);
 let forward=kitRoll(pitch,vec3f(0.,0.,-1.));
 let mirrored=kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k);
 let full=mix(root,mirrored,transfer)+vec3f(.037*(1.-2.*transfer),.089-.14*sin(3.14159*transfer),0.)+forward*(info.w+.025-.24*sin(3.14159*transfer));
 let pivot=mix(hold,full,extend);
 let heldCuff=castCuff(signX,false,false);
 let settle=smoothstep(.54,.96,timeDraw);
 let wrist=pivot+mix(kitRoll(angle,vec3f(signX*.026,.065,0.)),kitRoll(pitch,heldCuff),settle);
 let localPos=(v+vec3f(0.,.5,0.))*avatarTall;
 if(prop){
   let land=pivot+kitRoll(angle,localPos-center);
   let blend=smoothstep(.28,.42,timeDraw);
   return MotionSkin(mix(skin.at,land*toBox,blend),mix(skin.normal,kitRoll(angle,n),blend));
 }
 let home=sh*vec3f(signX,1.,1.);
 let start=select(root,mirrored,left);
 let dir=normalize(wrist-start);
 let dist=length(wrist-start);
 let upper=info.w*.5326;
 let lower=info.w-upper;
 let along=(dist*dist+upper*upper-lower*lower)/(2.*dist);
 let offset=sqrt(max(.00001,upper*upper-along*along));
 let pole=mix(vec3f(.48,-.15,.87),vec3f(.28*signX,-1.,.03),swing);
 let hinge=start+dir*along+normalize(pole-dir*dot(dir,pole))*offset;
 let old=vec3f(.70710678*signX,-.70710678,0.);
 let wide=vec3f(.70710678*signX,.70710678,0.);
 let axial=dot(localPos-home,old);
 let across=dot(localPos-home,wide);
 let fold=smoothstep(upper-.036,upper+.036,axial);
 let curl=smoothstep(info.w-.032,info.w+.013,axial);
 let arm=mix(start+(hinge-start)*(axial/upper),hinge+(wrist-hinge)*((axial-upper)/lower),fold);
 let axis=normalize(mix(normalize(hinge-start),normalize(wrist-hinge),fold));
 let out=signX*normalize(vec3f(1.,0.,0.)-axis*axis.x);
 let front=signX*cross(out,axis);
 let basis=mat3x3f(out,axis,front);
 let norm=vec3f(dot(n,wide),dot(n,old),-n.z);
 let limb=arm+out*across-front*localPos.z;
 let finger=smoothstep(.055,.123,axial-info.w);
 let posed=castGlove(axial-info.w,across,localPos.z,norm*vec3f(1.,1.,-1.),signX,false,false);
 let hand=wrist+mix(kitRoll(angle,vec3f(signX*(across-.028*finger),.0-min(axial-info.w,.094)-.009*finger,localPos.z)),kitRoll(pitch,posed.at-heldCuff),settle);
 let normalHand=mix(kitRoll(angle,vec3f(signX*norm.x,-norm.y,-norm.z)),kitRoll(pitch,posed.normal),settle);
 return MotionSkin(mix(skin.at,mix(limb,hand,curl)*toBox,catchUp),mix(skin.normal,mix(basis*norm,normalHand,curl),catchUp));
}
`;export{e as t};