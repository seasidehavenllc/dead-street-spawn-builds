import{n as e}from"./matter-BUSeEw6M.js";import{c as t}from"./voxel-BsoliuA0.js";import{r as n}from"./corner-B2r1_CHd.js";import"./person-C8qqHFTN.js";import{t as r}from"./drawPose-DCYCQ5aj.js";var i={...n,cast:`snorm16x4`,polish:`snorm8x4`,fit:`snorm16x4`},a=r+t.replace(`struct VertexOutput { at:`,`struct VertexOutput { flex: f32, at:`).replace(`const voxelCube = 0.05;`,`const voxelCube = 0.024;`).replace(`var c: VertexOutput; let s = motionSkin(v.at,`,`
  var c: VertexOutput;
  let bone = v.bones.x;
  let squat=smoothstep(0.,1.,walk_bend(k));
  let run = smoothstep(.01,.96,walk_drape(k)/32.);
  // Follow the actual skin blend at each joint, not a horizontal stripe.
  let hinge = smoothstep(.0,.43,1.-v.weights.x);
  c.flex = hinge * (.21 + .79 * run);
  if (bone == 5u) {
    c.flex = select(0., avatarShut(k,0u), v.tone2.a > .12);
  }
  let uncast = max(run,select(0.,squat,bone>=12u && bone<=17u))*smoothstep(.08,.82,v.cast.w);
  c.flex = max(c.flex,uncast);
  var p = v.at+(v.cast.xyz/64.)*(1.-uncast);
  let rounded = normalize(mix(v.normal.xyz, v.polish.xyz, .975*(1.-max(uncast,v.polish.w))));
  if (v.tone.a > 219.5/255.0 && v.tone.a < 221.5/255.0) {
    let pos = avatarRest(v.at);

    let swing = sin(camera.time * 10.0 + pos.x * 11.0);
    let curl = 1.0 - smoothstep(.03,.155,abs(pos.y-1.065));
    let rise = sin(67.0 * pos.y + 2.0 * swing + pos.x * 9.0);
    let wave = run * curl * clamp(rise*2.9,-1.,1.) * .006;
    p.z -= wave * clamp(pos.z*14.,-1.,1.) / avatarTall;
    p.x -= wave * clamp(pos.x*7.,-1.,1.) / avatarTall;
  }
  var s = motionSkin(p,`).replace(`motionSkin(p, v.normal.xyz,`,`motionSkin(p, rounded,`).replace(`let near = 1.0 - smoothstep(0.2, 0.5, px); let fine = 1.0 - smoothstep(0.05, 0.16, px);`,`
  let speed = smoothstep(.01,.96,walk_drape(k)/32.);
  let crease = m==221u || m==224u;
  let eyes = m==${e.eye}u;
  let belt = 1.-smoothstep(.052,.193,abs(c.rest.y-1.065));
  let hip = 1.-smoothstep(.045,.16,abs(c.rest.y-.93));
  let fitted = select(0.,belt,m==220u || m==221u);
  let shorts = select(0.,hip,m==223u || m==224u);
  let joints = select(0.,1.,m==225u);
  let flex = max(c.flex,speed*max(max(fitted,shorts),joints));
  let relief = max(select(0.,.94,crease),flex);
  let near = relief*(1.0 - smoothstep(.19,.52,px)); let fine = relief*(1.0 - smoothstep(.09,.31,px));`).replace(`occlusion(mix(0.45, 1.0, c.shade));`,`
  // The same smooth casting on cheeks, hair, arms, legs and clothing.
  // A softbox and narrow rim travel across its planes as they turn.
  if (glow == 0.) {
    rough = select(mix(.30,.43,relief),.19,eyes);
    let rim = pow(1.-saturate(dot(n,v)),4.);
    let reflection = reflect(-v,n);
    let bar = smoothstep(.31,.50,reflection.y)*(1.-smoothstep(.53,.78,reflection.y));
    let spec = bar*(1.-smoothstep(.18,.74,abs(reflection.x+.48)));
    let strength = 1.-.56*relief;
    tone = mix(c.tone,tone,relief);
    tone += strength*(.34+.66*sqrt(c.tone))*vec3f(.88,.95,1.)*(.039*rim+.092*spec);
  }
  occlusion(mix(mix(.925,.52,relief),1.,c.shade));`).replace(`soft_(select(0.45, 1.0,`,`soft_(select(0.15, 0.19,`).replace(`var at = s.at;`,`
  let tag=u32(v.tone.a*255.+.5);
  let lens=isEye && eye_first(camera.thing)>.5 && sparring_fell(k)<.5 && eye_operator(camera.thing)<.5 && eye_home(camera.thing)<.5 && same(eye_own(camera.thing),k);
  let idleSkin=s;
  var at=s.at;
  if(sidearm_shown(k)<4.){
  let rawMat=u32(v.tone.a*255.+.5);
  let extraCast=rawMat>=245u && rawMat<=248u;
  let mat=select(rawMat,230u,extraCast);
  let slot=sidearm_shown(k);
  let castSlot=f32(rawMat)-245.;
  let blade=slot>1.5;
  let both=slot==3.;
  let prop=mat==229u;
  let longCast=mat>=230u && mat<=232u;
  let handCast=mat>=233u && mat<=235u;
  let riflePose=true;
  let offHand=mat==233u;
  let switchT=smoothstep(0.,1.,sidearm_cross(k));
  let mainSide=select(1.,-1.,switchT>.5);
  let gloveSide=select(mainSide,-mainSide,offHand);
  let lens=isEye && eye_first(camera.thing)>.5 && sparring_fell(k)<.5 && eye_operator(camera.thing)<.5 && eye_home(camera.thing)<.5 && same(eye_own(camera.thing),k);
  let panel=slot==1.;
  let beat=comboPhase(k);
  let prep=smoothstep(0.,.22,beat)*(1.-smoothstep(.22,.43,beat));
  let slash=select(smoothstep(.22,.54,beat)*(1.-smoothstep(.59,1.,beat)),smoothstep(.275,.54,beat)*(1.-smoothstep(.64,1.,beat)),both);
  let reachArc=sin(3.141593*smoothstep(.21,.63,beat));
  let cutAngle=mainSide*((slash*select(1.66,1.94,both)-prep*.99)*sidearm_width_value(k));
  let cutLift=prep*.47-reachArc*.5-slash*.24;
  let sweepMove=vec3f(mainSide*(.114*prep-.245*slash),.112*prep+.064*reachArc-.026*slash,-.147*reachArc);

  let wearing=sidearm_draw(k)>select(.87,.955,riflePose)&&(panel || abs(switchT-.5)>.43);
  let posedHand=mat==228u && bone>=6u && bone<=11u && (!blade||both||mainSide==select(1.,-1.,bone<9u));
  // Breakwater uses two upright fists. Each belongs to a physical hand,
  // independent of the camera shoulder. The low palm belongs to slot 1.
  let gloveActive=select(mat!=235u && !(offHand && blade),!offHand,panel||both);
  let fixedSide=select(1.,-1.,mat==235u);
  let panelSide=1.-2.*switchT;
  let atlas=(p+vec3f(0.,.5,0.))*avatarTall;
  let atlasOrigin=select(select(vec3f(0.,.680,.087),vec3f(0.,.370,-.003),riflePose),vec3f(.0,.176,-.296),offHand);
  let gloveMirror=vec3f(gloveSide,1.,1.);
  let handBase=(atlas+atlasOrigin)*gloveMirror;
  let gripOrigin=select(vec3f(0.,.370,-.003),vec3f(0.,.610,-.003),mat==235u);
  let gripMirror=vec3f(fixedSide,1.,1.);
  var glovePos=select(handBase,(atlas+gripOrigin)*gripMirror+panelHandle(fixedSide,panelSide),panel);
  var gloveN=select(rounded*gloveMirror*gloveSide,rounded*gripMirror*fixedSide,panel);
  if(slot==2. && handCast){
    // Curve the last finger pads back into the palm instead of
    // leaving the long straight space of the shared glove cast.
    let tip=smoothstep(.094,.138,-handBase.z);
    let across=handBase.x*mainSide;
    let fold=tip*(1.-smoothstep(.0,.046,across));
    let row=clamp(round((handBase.y+.152)/.032),0.,3.);
    glovePos=vec3f((across*.91-.010-.006*fold)*mainSide,(handBase.y+.098)*.9-.105,
      -.086+(handBase.z+.098)*.69+tip*(row-1.5)*.006+.021*fold);
  }
  if(both && handCast){
    let lower=mat==235u;
    let sign=select(mainSide,-mainSide,lower);
    let g=atlas+gripOrigin;
    glovePos=vec3f(g.x*sign,(g.y+.098)*.74-select(.092,.153,lower),g.z);
    gloveN=rounded*vec3f(1.,sign,sign);
  }
  if(handCast){
    s.at=vec3f(0.);
    if(wearing && gloveActive && !lens){
      let sh=vec3f((v.fit*2.).xy,0.);
      let lead=mix(kitRigPoint(sh,3u,k),kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k),switchT);
      let side=1.-2.*switchT;
      let tilt=select(sidearm_pitch(k),panelPitch(k),panel);
      var stage=lead+vec3f(-.025*side,.045-.086*(1.-side*side),0.);
      if(slot==2.){glovePos=paradePoint(glovePos,slot,mainSide,smoothstep(0.,1.,sidearm_focus(k)));}
      if(both){stage.x-=.132*side;stage.y-=.143*(1.-smoothstep(0.,1.,sidearm_focus(k)));glovePos=paradePoint(glovePos,slot,mainSide,smoothstep(0.,1.,sidearm_focus(k)));}
      if(panel){stage=panelStage(stage,(v.fit*2.),tilt,k);}
      let shift=smoothstep(.015,.58,switchT);
      let alt=mix(kitRigPoint(sh,3u,k),kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k),shift)+vec3f(.037*(1.-2.*shift),.089-.14*sin(3.14159*shift),0.);
      let loc=select(alt+kitRoll(tilt,glovePos-vec3f(0.,0.,(v.fit*2.).w+.025-.24*sin(3.14159*shift))),stage+kitRoll(tilt,glovePos-vec3f(0.,0.,.242)),riflePose);
      s=MotionSkin(loc*size_y(k)/avatarTall/motionSize(k),kitRoll(tilt,gloveN));
    }
  }else if(wearing && posedHand){
    s.at=vec3f(0.);
  }else if(longCast || (sidearm_draw(k)>0. && bone>=6u && bone<=11u)){
    s=kitSwap(p,rounded,(v.fit*2.),mat,bone,k,s,slot,sidearm_draw(k));
  }
  if(blade && !lens && beat>0. && (longCast || (handCast && gloveActive)) && length(s.at)>.001){
    let scaleCut=size_y(k)/avatarTall/motionSize(k);
    s.at=arcPoint(k,s.at/scaleCut,(v.fit*2.))*scaleCut;
    if(both && mat==235u){s.at+=freeShift(k,(v.fit*2.))*scaleCut;}
    s.normal=arcMotion(k,s.normal);
  }
  // Settle the rig and the carried panel together, with stationary soles.
  // Fold the knees most at rest; let the existing gait take over at speed.
  if(panel && !lens && sidearm_focus(k)>0.){
    let brace=panelBrace(k);
    let still=1.-.62*run;
    var shift=vec3f(0.,-.122*still,.032*still);
    if(bone>=12u && bone<=17u){
      let h=atlas.y/max(.01,(v.fit*2.).z);
      let bend=smoothstep(.12,.55,h)*(1.-smoothstep(.55,.96,h));
      shift*=smoothstep(.1,.96,h);
      shift+=vec3f(select(.047,-.047,bone<15u),0.,-.083)*bend*still;
    }
    s.at+=shift*brace*size_y(k)/avatarTall/motionSize(k);
  }
  at=s.at;
  if(isEye && eye_first(camera.thing)>.5 && sparring_fell(k)<.5 && eye_operator(camera.thing)<.5 && eye_home(camera.thing)<.5 && same(eye_own(camera.thing),k)){
    let rifle=true;
    let handSide=select(1.,-1.,sidearm_cross(k)>.5);
    let limbSide=select(1.,-1.,bone<9u);
    let armPart=!handCast && !posedHand && bone>=6u && bone<=11u && (!blade || both || limbSide==handSide);
    let heldPart=select(prop,longCast,rifle);
    let raise=smoothstep(select(.28,.45,rifle),1.,sidearm_draw(k));
    let exchange=select(smoothstep(0.,.41,abs(sidearm_cross(k)-.5)),1.,panel);
    if(bone<12u || bone>17u){at=vec3f(0.);}
    if((armPart||heldPart||(handCast && gloveActive)) && raise*exchange>.001){
      // Only the lens uses this pose. All sleeve rings, including those
      // across the elbow, continue below the picture, never to the origin.
      let rest=(p+vec3f(0.,.5,0.))*avatarTall;
      var model:MotionSkin;
      if(handCast){
        model=MotionSkin(glovePos,gloveN);
      }else if(armPart){
        model=kitEyeSleeve(rest,rounded,(v.fit*2.),limbSide,rifle,!panel && limbSide!=handSide);
        if(panel){model.at+=panelHandle(limbSide,panelSide);}
      }else{
        if(slot==1.){
          model=MotionSkin(rest+vec3f(.15*(1.-panelSide),0.,0.),rounded);
        }else{
          model=MotionSkin(rest*vec3f(handSide,1.,1.),rounded*vec3f(1.,handSide,handSide));
        }
      }
      let width=clamp(camera.resolution.x/camera.resolution.y,.4,1.);
      let zoom=smoothstep(0.,1.,sidearm_focus(k))*raise;
      let dip=1.-raise*exchange;
      let travel=vec3f(.26*handSide,-.64,.02)*dip;
      let yaw=.205*handSide*width*(1.-zoom);
      let pose=mat3x3f(vec3f(cos(yaw),0.,-sin(yaw)),vec3f(0.,1.,0.),vec3f(sin(yaw),0.,cos(yaw)));
      var offset=mix(vec3f(.226*width*handSide,-.208,-.231),vec3f(0.,-.155,-.285),zoom);
      var space=kitRoll(.07*(1.-zoom),pose*model.at);
      if(slot==1.){
        let settle=sin(3.14159*zoom);
        offset=mix(vec3f(.18*panelSide*width,-.38,-.40),vec3f(.1425*panelSide,-.1275,-.337),zoom)+vec3f(0.,.042,.009)*settle;
        space=kitRoll(-.18*(1.-zoom),model.at);
      }
      if(blade){
        // Both guards cross inward, with the shorter blade closer to center.
        let sweep=zoom;
        let sword=slot==3.;
        offset=mix(vec3f(max(.195*width,.113)*handSide,-.098,-.29),vec3f(select(.135,.225,sword)*handSide*width,select(-.025,-.052,sword),select(-.296,-.36,sword)),sweep);
        {
          if(sword){offset=vec3f(handSide*width*mix(.055,.072,sweep),mix(-.045,.025,sweep),-.46);}
          let pivot=vec3f(0.,-.09,-.09);
          let dropBeat=plungeBeat(k);
          let falling=sidearm_plunge(k)>.5;
          offset+=select(sweepMove*vec3f(.82*width,.76,.72),vec3f(.064*handSide,.366,-.068)*dropBeat.x+vec3f(-.134*handSide,-.412,-.17)*dropBeat.y,falling);
          let liftAngle=mix(select(-.33,-.85,sword),select(-.48,-.68,sword),zoom)+select(cutLift,-2.5*dropBeat.z,falling);
          let sweepAngle=mix(-handSide*mix(.19,.095,zoom)*width,1.19*handSide*width,sweep)*(1.-.85*select(slash,0.,falling))+select(cutAngle,0.,falling);
          let rigid=pivot+slingRoll(kitRoll(liftAngle,model.at-pivot),sweepAngle);
          space=rigid;
          {
            let turned=slingRoll(kitRoll(liftAngle,model.normal),sweepAngle);
            model.normal=turned;
            if(armPart){
              // Hold the cuff rigid to the glove. Gradually unroll the
              // sleeve toward the elbow, keeping its end below the lens.
              // Seat the seam inside the heel of the palm, not outside the rotated wrist.
              let cuff=vec3f(.036*limbSide,select(-.108,select(-.117,-.153,limbSide!=handSide),sword),-.062);
              // Carry each original sleeve ring intact along the new arm.
              let wrist=pivot+slingRoll(kitRoll(liftAngle,cuff-pivot),sweepAngle);
              let end=vec3f((.415-.205*sweep)*limbSide,-.398-.048*sweep,.127);
              let dir=normalize(wrist-end);
              let acrossArm=normalize(vec3f(limbSide,0.,0.)-dir*dir.x*limbSide);
              let frontArm=limbSide*cross(dir,acrossArm);
              let longAxis=vec3f(limbSide,-1.,0.)*.70710678;
              let widthAxis=vec3f(limbSide,1.,0.)*.70710678;
              let d=rest-vec3f((v.fit*2.).x*limbSide,(v.fit*2.).y,0.);
              let u=(v.fit*2.).w-dot(d,longAxis);
              let ring=acrossArm*dot(d,widthAxis)+frontArm*rest.z;
              space=mix(wrist,end,max(0.,u-.004)/.275)+ring*mix(.56,.98,smoothstep(.0,.108,u));
              // The cuff tapers into the closed glove on either shoulder.
              model.normal=acrossArm*dot(rounded,widthAxis)+dir*dot(rounded,longAxis)+frontArm*rounded.z;
            }
          }
        }
      }
      if(both && looseHand(k)>0.){
        let freePart=mat==235u || (armPart && limbSide!=handSide);
        offset+=select(vec3f(.12*handSide*width,.052,-.035)*whirl(k),vec3f(-.37*handSide*width,-.29,.015)*looseHand(k),freePart);
      }
      if(slot==0.){
        let restock=practice_progress(k);
        let lower=smoothstep(.1,.4,restock)*(1.-smoothstep(.68,1.,restock));
        offset+=vec3f(.07*handSide,-.19,.045)*lower;
      }
      let inEye=offset+travel+kitRoll(-.47*dip,space);
      let eyeBasis=mat3x3f(camera.right,camera.up,-camera.forward);
      let worldToLocal=transpose(mat3x3f(rotate(vec3f(1.,0.,0.),k),vec3f(0.,1.,0.),rotate(vec3f(0.,0.,1.),k)));
      // Keep the foreground at its original apparent size as the world zooms.
      let viewRatio=select(1.,tan(.5*camera.fov)/tan(.645-select(.065,.195,slot==0.)*zoom),sidearm_windowStyle(k)>0.);
      let loc=camera.at+eyeBasis*(inEye*vec3f(viewRatio,viewRatio,1.))*.54-toWorld(vec3f(0.),k);
      at=(worldToLocal*loc)/motionSize(k);
      let displayN=select(pose*model.normal,kitRoll(-.18*(1.-zoom)-.47*dip,model.normal),panel);
      s.normal=worldToLocal*eyeBasis*normalize(select(displayN,kitRoll(-.47*dip,model.normal),blade));
    }
  }
  if(longCast && castSlot!=slot){at=vec3f(0.);}

  if(tag==250u || tag==229u || tag==249u || (tag>=230u && tag<=232u) || (tag>=236u && tag<=244u)){at=vec3f(0.);}
  }else{
  let rawMat=u32(v.tone.a*255.+.5);
  let extraCast=rawMat>=236u && rawMat<=244u;
  let mat=select(rawMat,230u+(rawMat-236u)%3u,extraCast);
  let slot=sidearm_shown(k)-4.;
  let castSlot=select(1.,select(2.,select(0.,3.,rawMat>=242u),rawMat>=239u),extraCast);
  let prop=mat==229u;
  let longCast=mat>=230u && mat<=232u;
  let handCast=(mat>=234u && mat<=235u)||mat==249u;
  let riflePose=slot!=4.;
  let offHand=mat==249u;
  let switchT=smoothstep(0.,1.,sidearm_cross(k));
  let mainSide=select(1.,-1.,switchT>.5);
  let gloveSide=select(mainSide,-mainSide,offHand);
  let lens=isEye && eye_first(camera.thing)>.5 && sparring_fell(k)<.5 && eye_operator(camera.thing)<.5 && eye_home(camera.thing)<.5 && same(eye_own(camera.thing),k);
  let wearing=sidearm_draw(k)>select(.87,.955,riflePose)&&abs(switchT-.5)>.43;
  let posedHand=mat==228u && bone>=6u && bone<=11u && (riflePose||mainSide==select(1.,-1.,bone<9u));
  let gloveActive=select(mat==235u,mat!=235u,riflePose);
  let atlas=(p+vec3f(0.,.5,0.))*avatarTall;
  let atlasOrigin=select(select(vec3f(0.,.680,.087),vec3f(0.,.370,-.003),riflePose),vec3f(.003,.222,-.296),offHand);
  let gloveMirror=vec3f(gloveSide,1.,1.);
  let glovePos=(atlas+atlasOrigin)*gloveMirror;
  let gloveN=rounded*gloveMirror*gloveSide;
  if(handCast){
    s.at=vec3f(0.);
    if(wearing && gloveActive && !lens){
      let sh=vec3f((v.fit*2.).xy,0.);
      let lead=mix(kitRigPoint(sh,3u,k),kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k),switchT);
      let side=1.-2.*switchT;
      let tilt=sidearm_pitch(k);
      let stage=lead+vec3f(-.025*side,.045-.086*(1.-side*side),0.);
      let shift=smoothstep(.015,.58,switchT);
      let alt=mix(kitRigPoint(sh,3u,k),kitRigPoint(sh*vec3f(-1.,1.,1.),3u,k),shift)+vec3f(.037*(1.-2.*shift),.089-.14*sin(3.14159*shift),0.);
      let loc=select(alt+kitRoll(tilt,glovePos-vec3f(0.,0.,(v.fit*2.).w+.025-.24*sin(3.14159*shift))),stage+kitRoll(tilt,glovePos-vec3f(0.,0.,.242)),riflePose);
      s=MotionSkin(loc*size_y(k)/avatarTall/motionSize(k),kitRoll(tilt,gloveN));
    }
  }else if(wearing && posedHand){
    s.at=vec3f(0.);
  }else if(!riflePose && !longCast && ((bone>=6u && bone<=11u)||prop)){s=kitReach(p,rounded,(v.fit*2.),prop,bone,k,s);
  }else if(longCast || (sidearm_draw(k)>0. && bone>=6u && bone<=11u)){
    s=rackkitSwap(p,rounded,(v.fit*2.),mat,bone,k,s,sidearm_draw(k));
  }
  // Third-person reload beat. Keep the active glove and prop in a single moving frame.
  if(!riflePose && !lens && wearing && practice_progress(k)>0. && any(s.at!=vec3f(0.))){
    let u=practice_progress(k);
    let tuck=smoothstep(0.,.26,u)*(1.-smoothstep(.73,1.,u));
    let tap=smoothstep(.29,.53,u)*(1.-smoothstep(.69,.86,u));
    let recoil=smoothstep(.62,.7,u)*(1.-smoothstep(.7,.88,u));
    let activeArm=bone>=6u && bone<=11u && mainSide==select(1.,-1.,bone<9u);
    let dim=motionSize(k);
    if(prop || mat==235u || activeArm){
      let pivot=vec3f(.232*mainSide,.49,0.);
      let a=-.64*tuck+.17*recoil;
      let b=mainSide*.32*tuck;
      let swivel=mat3x3f(vec3f(cos(b),0.,-sin(b)),vec3f(0.,1.,0.),vec3f(sin(b),0.,cos(b)));
      let wrist=vec3f(.105*mainSide,.16,-.433);
      var pos=pivot+swivel*kitRoll(a,s.at*dim-pivot);
      var norm=swivel*kitRoll(a,s.normal);
      if(prop||mat==235u){pos=wrist+kitRoll(tuck*.98,pos-wrist);norm=kitRoll(tuck*.98,norm);}
      s.at=pos/dim;s.normal=norm;
    }else if(bone>=6u && bone<=11u){
      let pivot=vec3f(-.232*mainSide,.49,0.);
      let arc=.27*tuck+.78*tap;
      let reach=mainSide*(.19*tuck+.39*tap);
      let turn=mat3x3f(vec3f(cos(reach),0.,sin(reach)),vec3f(0.,1.,0.),vec3f(-sin(reach),0.,cos(reach)));
      let lifted=turn*kitRoll(arc,s.at*dim-pivot);
      let tip=smoothstep(.26,.59,length(lifted));
      let seat=vec3f(.048*mainSide,.039+.023*recoil,-.032)*tap;
      s.at=(pivot+lifted+tip*seat)/dim;
      s.normal=turn*kitRoll(arc,s.normal);
    }
  }
  at=s.at;
  if(isEye && eye_first(camera.thing)>.5 && sparring_fell(k)<.5 && eye_operator(camera.thing)<.5 && eye_home(camera.thing)<.5 && same(eye_own(camera.thing),k)){
    let rifle=riflePose;
    let handSide=select(1.,-1.,sidearm_cross(k)>.5);
    let limbSide=select(1.,-1.,bone<9u);
    let armPart=!handCast && !posedHand && bone>=6u && bone<=11u && (rifle || limbSide==handSide);
    let heldPart=select(prop,longCast,rifle);
    let raise=smoothstep(select(.28,.45,rifle),1.,sidearm_draw(k));
    let exchange=smoothstep(0.,.41,abs(sidearm_cross(k)-.5));
    if(bone<12u || bone>17u){at=vec3f(0.);}
    if((armPart||heldPart||(handCast && gloveActive)) && raise*exchange>.001){
      // Only the lens uses this pose. All sleeve rings, including those
      // across the elbow, continue below the picture, never to the origin.
      let rest=(p+vec3f(0.,.5,0.))*avatarTall;
      var model:MotionSkin;
      if(handCast){
        model=MotionSkin(glovePos,gloveN);
      }else if(armPart){
        model=rackkitEyeSleeve(rest,rounded,(v.fit*2.),limbSide,rifle,limbSide!=handSide);
      }else if(rifle){
        let depth=select(select(.147,.202,mat==231u),.098,mat==232u);
        let ref=vec3f(-.132,(v.fit*2.).y+.031,depth+.034);
        model=MotionSkin(kitTurnCast(rest-ref,1.,0.)+vec3f(0.,.0094,.0128),kitTurnCast(rounded,1.,0.));
      }else{
        model=MotionSkin(kitRoll(1.5707963,rest-vec3f(.1785,(v.fit*2.).z+.056,.079)),kitRoll(1.5707963,rounded));
      }
      // The gloves and sleeves already change hands. Reflect only the
      // rigid silhouette here; the whole composition then shares one fit.
      if(heldPart && handSide<0.){
        model.at.x=-model.at.x;
        model.normal*=vec3f(1.,-1.,-1.);
      }
      let width=clamp(camera.resolution.x/camera.resolution.y,.4,1.);
      let baseYaw=select(.135,.245,rifle)*handSide*width;
      let yaw=baseYaw-select(0.,.028,rifle)*handSide;
      let pose=mat3x3f(vec3f(cos(yaw),0.,-sin(yaw)),vec3f(0.,1.,0.),vec3f(sin(yaw),0.,cos(yaw)));
      let dip=1.-raise*exchange;
      let drawArc=sin(raise*3.14159265);
      let fromSide=select(1.,handSide,rifle);
      let offset=vec3f(select(.046,.108,rifle)*width*handSide,select(-.103,-.168,rifle)-.88*dip,select(-.339,-.200,rifle));
      // Pivot around the back of the foreground silhouette.
      let pin=vec3f(sin(baseYaw)-sin(yaw),0.,cos(baseYaw)-cos(yaw))*.28;
      let lift=select(0.,.057,rifle);
      let rear=vec3f(0.,0.,.28*cos(baseYaw));
      let drawTravel=select(vec3f(.267,-.70,.018),vec3f(.48*fromSide,.89,-.048),rifle)*dip;
      let framed=offset+vec3f(0.,.88*dip,0.)+drawTravel+vec3f(.065*fromSide*drawArc,0.,0.)+kitRoll(select(-.74,.34,rifle)*dip,rear+kitRoll(lift,pose*model.at+pin-rear))*.89;
      let leftShift=select(0.,.043*framed.z,handSide<0.);
      let readyView=framed+vec3f(select(0.,-.021*framed.z,rifle)*handSide+leftShift,select(0.,-.082,slot==3.)*raise,0.);
      let zoom=smoothstep(0.,1.,sidearm_focus(k))*raise;
      // Voxcast sight clearance: tuck the upper finger arcs in the focused
      // pose only. Both shoulders share this height; keep wrist and heel fixed.
      if(offHand && (slot==0. || slot==2.)){
        let highPad=max(0.,model.at.y-.002);
        model.at.y-=select(.54,.50,slot==0.)*highPad;
      }
      var eyeLine=select(select(.09737,.069,slot==2.),.084,slot==0.);
      let windowType=sidearm_windowStyle(k);
      if(windowType>0. && (slot==0. || slot==2.)){
        // Shift the entire first-person layer, never the center pixel.
        let height=select(select(.0968,.10125,windowType==3.),.09235,windowType==5.);
        eyeLine=height-select(0.,.0089,slot==2.);
      }
      let centerView=model.at*.89-select(vec3f(0.,.075,.315),vec3f(.00445*handSide,eyeLine,.226),rifle)-vec3f(0.,.88*dip,0.);
      let inEye=mix(readyView,centerView,zoom)+vec3f(.065,-.205,.04)*sin(practice_progress(k)*3.14159265);
      let eyeBasis=mat3x3f(camera.right,camera.up,-camera.forward);
      let worldToLocal=transpose(mat3x3f(rotate(vec3f(1.,0.,0.),k),vec3f(0.,1.,0.),rotate(vec3f(0.,0.,1.),k)));
      // Keep the foreground at its original apparent size as the world zooms.
      let viewRatio=select(1.,tan(.5*camera.fov)/tan(.645-select(.065,.195,slot==0.)*zoom),sidearm_windowStyle(k)>0.);
      let loc=camera.at+eyeBasis*(inEye*vec3f(viewRatio,viewRatio,1.))*.54-toWorld(vec3f(0.),k);
      at=(worldToLocal*loc)/motionSize(k);
      s.normal=worldToLocal*eyeBasis*normalize(mix(kitRoll(lift+select(-.74,.34,rifle)*dip,pose*model.normal),model.normal,zoom));
    }
  }
  if(longCast && castSlot!=slot){at=vec3f(0.);}
  if(lens && slot==3. && sidearm_focus(k)>=.78){at=vec3f(0.);}
  if(tag==233u || (tag>=245u && tag<=248u) || (!riflePose && longCast) || (riflePose && (prop||tag==250u))){at=vec3f(0.);}
  }
  // Resolve the unselected item from the two live sockets. Sample the
  // exact first frame of each carry pose, independent of the held prop.
  let pair=u32(sidearm_load(k));
  let primary=select(pair%10u,2u,pair==0u);
  let secondary=select(pair/10u%10u,3u,pair==0u);
  let activeId=u32(sidearm_shown(k));
  let carryBrace=select(vec3f(0.),vec3f(0.,-.122,.032)*(1.-.62*run)*panelBrace(k),activeId==1u)*size_y(k)/avatarTall/motionSize(k);
  if(!lens){
    if(tag==250u || (tag==229u && activeId!=8u)){
      if(primary==8u || secondary==8u){at=idleSkin.at+carryBrace;s.normal=idleSkin.normal;}
      else{at=vec3f(0.);}
    }
    if(tag==245u || tag==246u){
      let item=tag-245u;
      if(item!=activeId && (item==primary || item==secondary)){
        let side=1.-2.*smoothstep(0.,1.,sidearm_cross(k));
        let vest=closet_vest(k);
        let depth=select(select(.147,.202,vest==5. || vest==8.),.098,vest==9.);
        let q=(p+vec3f(0.,.5,0.))*avatarTall;
        let panel=item==1u;
        let rel=select(slingRoll(kitRoll(-1.5708,q),-.61*side),(q+vec3f(.15,-.15,.17))*vec3f(-1.,1.,-1.),panel);
        let pin=vec3f(select(.168*side,0.,panel),(v.fit*2.).y+.075,depth+select(.115,.048,panel));
        let norm=select(slingRoll(kitRoll(-1.5708,rounded),-.61*side),rounded*vec3f(-1.,1.,-1.),panel);
        let stored=motionSkin((pin+rel)/avatarTall-vec3f(0.,.5,0.),norm,vec4u(3u),vec4f(1.,0.,0.,0.),k);
        at=stored.at+carryBrace;s.normal=stored.normal;
      }
    }
    if((tag>=230u && tag<=232u)||(tag>=236u && tag<=244u)){
      let item=select(5u,select(6u,select(4u,7u,tag>=242u),tag>=239u),tag>=236u);
      if(item!=activeId && (item==primary || item==secondary)){
        let stored=rackkitSwap(p,rounded,(v.fit*2.),230u,bone,k,idleSkin,0.);
        at=stored.at+carryBrace;s.normal=stored.normal;
      }
    }
  }
  if(tag==252u || (tag==248u && sidearm_shown(k)!=3.)){
    let code=u32(sidearm_load(k));
    let carries=code==0u || code%10u==3u || code/10u%10u==3u;
    at=vec3f(0.);
    if(carries && !lens){
      let dir=1.-2.*smoothstep(0.,1.,sidearm_cross(k));
      let q=(p+vec3f(0.,.5,0.))*avatarTall;
      let travel=sidearm_draw(k);
      let slide=select(0.,smoothstep(.27,.59,travel)*(1.-smoothstep(.655,.965,travel)),sidearm_shown(k)==3.);
      let parked=swordSeat(k,(v.fit*2.),dir)+swordLocal(q,dir)+slingRoll(vec3f(0.,-.012*slide,0.),-.63*dir);
      let brace=select(0.,panelBrace(k)*(1.-.62*run),sidearm_shown(k)==1.);
      at=(kitRigPoint(parked,3u,k)+vec3f(0.,-.122,.032)*brace)*size_y(k)/avatarTall/motionSize(k);
      s.normal=slingRoll(kitRoll(3.14159265,rounded),-.63*dir);
    }
  }
  // Two rigid chest sockets. Resolve by model, not shown id, so a slot
  // transition at draw zero never changes the stored pose of its partner.
  let dualRack=(primary!=2u && primary!=8u && secondary!=2u && secondary!=8u && primary!=secondary);
  let regularRack=(tag>=230u && tag<=232u)||(tag>=236u && tag<=244u);
  let swordRack=tag==252u || tag==248u;
  if(dualRack && !lens && (regularRack || swordRack || tag==245u || tag==246u)){
    var item=select(5u,select(6u,select(4u,7u,tag>=242u),tag>=239u),tag>=236u);
    if(!regularRack){item=select(tag-245u,3u,swordRack);}
    if(item==primary || item==secondary){
      let paired=select(primary,secondary,item==primary);
      let dir=1.-2.*smoothstep(0.,1.,sidearm_cross(k));
      let lane=carryLane(primary,secondary,item)*dir;
      let vest=closet_vest(k);
      let depth=select(select(.147,.202,vest==5. || vest==8.),.098,vest==9.);
      let q=(p+vec3f(0.,.5,0.))*avatarTall;
      let reach=select(.166,.305,paired==1u);
      var pin=vec3f(reach*lane,(v.fit*2.).y-.193,depth+select(.043,.021,regularRack));
      var spin=-.6435011-.115*lane;
      var rel=slingRoll(q-vec3f(.036,(v.fit*2.).y-.193,depth+.034),spin);
      var nn=slingRoll(rounded,spin);
      if(item==0u){
        pin.y=(v.fit*2.).y+.025;pin.z=depth+.095;
        rel=slingRoll(kitRoll(-1.5708,q),-.115*lane);
        nn=slingRoll(kitRoll(-1.5708,rounded),-.115*lane);
      }else if(item==1u){
        pin=vec3f(.116*lane,(v.fit*2.).y+.075,depth+.052);
        rel=(q+vec3f(.15,-.15,.17))*vec3f(-1.,1.,-1.);
        nn=rounded*vec3f(-1.,1.,-1.);
      }else if(swordRack){
        pin.y=(v.fit*2.).y+.075;
        rel=swordLocal(q,.19*lane);
        nn=slingRoll(kitRoll(3.14159265,rounded),-.1197*lane);
      }
      let docked=motionSkin((pin+rel)/avatarTall-vec3f(0.,.5,0.),nn,vec4u(3u),vec4f(1.,0.,0.,0.),k);
      let release=select(0.,1.,item==activeId && tag!=252u);
      at=mix(docked.at+carryBrace,at,release);
      s.normal=normalize(mix(docked.normal,s.normal,release)+vec3f(.000001));
    }
  }
  if(tag==251u || tag==247u){
    let ids=u32(sidearm_load(k));
    let hasKnife=ids==0u || ids%10u==2u || ids/10u%10u==2u || ids/100u%10u==2u || ids/1000u==2u;
    let beltFlip=sidearm_cross(k)>.5;
    let beltSide=select(1.,-1.,beltFlip);
    if(tag==251u && beltFlip){
      let q=(p+vec3f(0.,.5,0.))*avatarTall;
      let flipped=vec3f(-q.x,2.*((v.fit*2.).z+.046)-q.y,q.z);
      at+=(kitRigPoint(flipped,1u,k)-kitRigPoint(q,1u,k))*size_y(k)/avatarTall/motionSize(k);
      s.normal*=vec3f(-1.,-1.,1.);
    }
    if(tag==247u && sidearm_shown(k)!=2. && hasKnife && !lens){
      let q=(p+vec3f(0.,.5,0.))*avatarTall;
      let seat=vec3f((.088-q.y)*beltSide,(v.fit*2.).z+.046-q.x*beltSide,.134-(q.z+.09));
      at=kitRigPoint(seat,1u,k)*size_y(k)/avatarTall/motionSize(k);
      if(sidearm_shown(k)==1.){at+=vec3f(0.,-.122,.032)*(1.-.62*run)*panelBrace(k)*size_y(k)/avatarTall/motionSize(k);}
      s.normal=vec3f(-rounded.y*beltSide,-rounded.x*beltSide,-rounded.z);
    }
    if(!hasKnife || (lens && tag==251u)){at=vec3f(0.);}
  }
  if(isEye && eye_operator(camera.thing)>.5 && same(eye_own(camera.thing),k)){
    at=select(idleSkin.at,vec3f(0.),tag>=229u && tag<=252u);s.normal=idleSkin.normal;
  }
  // Bend around ankle, knee and hip in rest space so gait and the soles survive.
  // Turn the whole shoulder line together, leaving foot placement to locomotion.
  if(!lens && sidearm_shown(k)==3. && sidearm_swing(k)>0. && any(at!=vec3f(0.))){
    let st=sidearm_swing(k);
    let coil=smoothstep(.0,.245,st)*(1.-smoothstep(.26,.43,st));
    let drive=smoothstep(.235,.435,st)*(1.-smoothstep(.56,.96,st));
    let carry=smoothstep(.37,.56,st)*(1.-smoothstep(.60,1.,st));
    let settle=sin(3.14159*smoothstep(.63,.99,st));
    let upper=select(smoothstep(.72,1.26,avatarRest(v.at).y),1.,(bone>=6u&&bone<=11u)||tag>=229u);
    let sideCut=1.-2.*smoothstep(0.,1.,sidearm_cross(k));
    let twist=sideCut*upper*(-.34*coil+.31*carry-.048*settle);
    let lean=upper*(.104*coil-.17*drive-.055*carry+.022*settle);
    var bodyCut=at*motionSize(k);
    bodyCut=kitRoll(lean,bodyCut);
    bodyCut=vec3f(bodyCut.x*cos(twist)+bodyCut.z*sin(twist),bodyCut.y,bodyCut.z*cos(twist)-bodyCut.x*sin(twist));
    bodyCut+=upper*vec3f(sideCut*(.044*coil-.044*carry),.034*coil-.054*carry,.052*coil-.079*drive);
    at=bodyCut/motionSize(k);
    let nCut=kitRoll(lean,s.normal);
    s.normal=vec3f(nCut.x*cos(twist)+nCut.z*sin(twist),nCut.y,nCut.z*cos(twist)-nCut.x*sin(twist));
  }
  let strafe=walk_sideStep(k);
  let crossing=smoothstep(0.,1.,abs(strafe));
  let armState=u32(sparring_lost(k));
  let shortened=bone>=6u && bone<=11u && (armState & select(128u,64u,p.x>0.))!=0u;
  if(shortened && sparring_hp(k)>0. && any(at!=vec3f(0.))){
    let sideS=sign(p.x);
    let shoulderS=vec3f(.232*sideS,.491,0.);
    let restS=at*motionSize(k)-shoulderS;
    let swayS=.092+.037*sin(camera.time*2.7+sideS);
    let tuckedS=kitRoll(swayS,restS);
    at=(shoulderS+vec3f(tuckedS.x+.085*sideS*tuckedS.y,tuckedS.y,tuckedS.z))/motionSize(k);
    s.normal=kitRoll(swayS,s.normal);
  }
  // Flatten the bind pose's 45-degree sleeves, never sample animated skin.
  let rawMark=avatarRest(v.at);
  let markSign=sign(rawMark.x);
  let alongMark=(abs(rawMark.x)-(v.fit*2.).x+(v.fit*2.).y-rawMark.y)*.70710678;
  let acrossMark=(abs(rawMark.x)-(v.fit*2.).x+rawMark.y-(v.fit*2.).y)*.70710678;
  c.stainArm=vec3f(markSign*(.24+.071*smoothstep(0.,.6,alongMark)+acrossMark),(v.fit*2.).y-alongMark,rawMark.z)*(size_y(k)/avatarTall)+vec3f(0.,.01,0.);
  let hammer=sparring_slam(k);
  if(sparring_fair(k)>0. && sparring_boss(k)>0. && sparring_hp(k)>0. && any(at!=vec3f(0.))){
   let dimR=motionSize(k)*avatarTall/size_y(k);var r=at*dimR;
   let endCombo=select(2.16,3.1,sparring_triple(k)>0.);
   let idle=1.-smoothstep(0.,.43,hammer)*(1.-smoothstep(endCombo-.53,endCombo,hammer));
   let breath=sin(camera.time*1.74);let twitch=smoothstep(.965,1.,sin(camera.time*1.26));
   let crown=smoothstep(.49,.605,r.y);
   let tilt=(.37+.05*sin(camera.time*.93)+.135*twitch)*crown*idle;
   let off=r.xy-vec2f(0.,.55);
   r=vec3f(off.x*cos(tilt)-off.y*sin(tilt),.55+off.x*sin(tilt)+off.y*cos(tilt),r.z);
   let limb=bone>=6u && bone<=11u;
   let high=select(smoothstep(.025,.49,r.y),1.,limb);
   if(limb){
    let turn=select(.37+.045*breath,.09+.027*breath,bone>=9u)*idle;
    let a=r.yz-vec2f(.49,0.);
    r=vec3f(r.x+select(-1.,1.,bone>=9u)*idle*.10*max(0.,-a.x),.49+a.x*cos(turn)-a.y*sin(turn),a.y*cos(turn)+a.x*sin(turn));
   }
   r.x+=idle*high*(.055+.01*breath);
   r.z-=idle*high*(.128+.012*breath+.06*crown);
   r.y+=idle*high*(.15*r.x-.043+.009*breath-.027*crown);
   let legR=bone>=12u && bone<=17u;
   let rise=select(1.,clamp((r.y+.79)/.81,0.,1.),legR);
   let knees=smoothstep(.0,.46,rise)*(1.-smoothstep(.46,1.,rise));
   r.y-=.032*rise;
   r.z+=.033*rise-.094*knees;
   if(legR){r.x+=select(-1.,1.,bone>=15u)*(.012*knees+.018*(1.-rise));}
   at=r/dimR;
  }
  if(hammer>0. && sparring_snow(k)>0.){let bend=smoothstep(.0,.84,hammer)*(1.-smoothstep(3.85,4.32,hammer));let top=select(smoothstep(-.12,.24,at.y),1.,bone>=6u&&bone<=11u);let twist=.59*bend*top;let body=at*motionSize(k);let brace=vec3f(body.x*cos(twist)-body.z*sin(twist),body.y,body.x*sin(twist)+body.z*cos(twist));at=kitRoll(-(.55+.25*smoothstep(2.04,2.17,hammer))*bend*top,brace)/motionSize(k);}
  if(hammer>0. && sparring_dock(k)>0. && any(at!=vec3f(0.))){
   let tidePose=smoothstep(.0,.8,hammer)-smoothstep(1.65,2.05,hammer);let heave=smoothstep(1.72,2.05,hammer)-smoothstep(2.3,3.5,hammer);
   let highPart=select(smoothstep(-.16,.29,at.y),1.,bone>=6u&&bone<=11u);
   at=kitRoll((.31*tidePose-.61*heave)*highPart,at*motionSize(k))/motionSize(k);
  }
  if(hammer>0. && sparring_lunar(k)>0.){let lift=smoothstep(0.,.67,hammer)-smoothstep(4.,4.8,hammer);at.y+=lift*(.164+.04*sin(hammer*4.1));at.x+=lift*at.y*.16;}
  if(hammer>0. && sparring_forge(k)>0.){let a=hammer%1.95;let pump=smoothstep(.0,1.19,a)-smoothstep(1.2,1.39,a);at.y+=pump*.14;at.z+=at.y*(.15-.31*pump);}
  if(hammer>0. && sparring_arena(k)>0.){let spring=sin(3.14*clamp((hammer%2.-.63)/.8,0.,1.));at.z+=at.y*(.18+.46*spring);at.y*=1.-.13*spring;}
  if(hammer>0. && sparring_bayou(k)>0.){let crouch=smoothstep(0.,1.35,hammer)*(1.-smoothstep(1.35,1.62,hammer));at.y*=1.-.28*crouch;at.z+=.35*crouch*at.y;}if(hammer>0. && (sparring_rail(k)+sparring_pirate(k))>0.){at.z-=.15*at.y*sin(hammer*3.4);at.x+=.08*at.y*sin(hammer*5.);}if(hammer>0. && sparring_pirate(k)==0. && sparring_rail(k)==0. && sparring_bayou(k)==0. && sparring_arena(k)==0. && sparring_forge(k)==0. && sparring_lunar(k)==0. && sparring_dock(k)==0. && sparring_snow(k)==0. && any(at!=vec3f(0.))){
   let dim=motionSize(k)*avatarTall/size_y(k);var q=at*dim;
   let wind=smoothstep(0.,.71,hammer)*(1.-smoothstep(.82,1.08,hammer));
   let crush=smoothstep(.81,1.08,hammer)*(1.-smoothstep(1.25,1.91,hammer));
   let upper=smoothstep(-.45,.16,q.y);
   if(sparring_fair(k)>0.){
    let triple=sparring_triple(k)>0.;
    let finish=select(2.16,3.1,triple);
    let drawn=smoothstep(0.,.57,hammer)*(1.-smoothstep(finish-.53,finish,hammer));
    let cut=smoothstep(.66,.99,hammer)-smoothstep(1.29,1.62,hammer)+select(0.,smoothstep(2.19,2.55,hammer),triple);
    let sweep=drawn*mix(.84,-1.14,cut);
    let impact=min(abs(hammer-.84),min(abs(hammer-1.47),select(5.,abs(hammer-2.37),triple)));
    let lean=1.-smoothstep(.015,.30,impact);
    if(bone>=9u && bone<=11u){
     let u=q-vec3f(.23,.49,0.);
     let a=drawn*(1.12-.27*smoothstep(1.,1.32,hammer)+select(0.,.78*smoothstep(1.64,2.14,hammer)-.69*smoothstep(2.19,2.54,hammer),triple));
     let v=vec3f(u.x,u.y*cos(a)-u.z*sin(a),u.z*cos(a)+u.y*sin(a));
     q=vec3f(.23+v.x*cos(sweep)-v.z*sin(sweep),.49+v.y,v.x*sin(sweep)+v.z*cos(sweep));
     let sn=kitRoll(a,s.normal);
     s.normal=vec3f(sn.x*cos(sweep)-sn.z*sin(sweep),sn.y,sn.x*sin(sweep)+sn.z*cos(sweep));
    }
    let twist=.27*sweep*select(upper,1.,bone>=6u && bone<=11u);
    q=vec3f(q.x*cos(twist)-q.z*sin(twist),q.y-.11*lean*upper,q.x*sin(twist)+q.z*cos(twist)-lean*(.15+.14*upper));
   }else if(bone>=9u && bone<=11u){
    let theta=wind*2.6+crush*.38;
    let u=q.yz-vec2f(.49,0.);
    q=vec3f(q.x,.49+u.x*cos(theta)-u.y*sin(theta),u.y*cos(theta)+u.x*sin(theta));
    q.z-=.36*crush;q.y-=.31*crush-.035*wind;
   }else{q.z-=upper*.36*crush;q.y-=upper*(.31*crush-.035*wind);}
   at=q/dim;
  }
  let hunger=sparring_reach(k);
  if(hunger>0. && sparring_hp(k)>0. && any(at!=vec3f(0.)) && !lens){
    let bitePhase=sparring_chomp(k);let rake=sparring_claw(k);
    let sz=motionSize(k);var fv=at*sz;
    let handDir=sign(rawMark.x);
    if(bone>=6u && bone<=11u){
      let shoulder=vec3f(.232*handDir,.49,0.);
      let canReach=(armState & select(81u,162u,handDir>0.))==0u;
      let lifting=select(.22,1.,canReach && (rake==0. || rake==handDir));
      let theta=hunger*lifting*(1.56+select(.0,.46-.95*bitePhase,rake!=0.));
      let u=fv-shoulder;
      fv=shoulder+vec3f(u.x-handDir*.12*hunger*lifting,u.y*cos(theta)-u.z*sin(theta),u.z*cos(theta)+u.y*sin(theta));
    }
    let flex=smoothstep(.0,.48,fv.y);
    fv.z-=flex*(.085*hunger+.21*bitePhase);
    fv.y-=flex*.082*bitePhase;
    if(bone<6u && fv.y>.44 && rake==0.){
      let jaw=smoothstep(.45,.54,fv.y)*(1.-smoothstep(.575,.63,fv.y));
      fv.y-=jaw*.044*hunger*(1.-bitePhase);
      fv.z-=.072*bitePhase*smoothstep(.44,.62,fv.y);
    }
    at=fv/sz;
  }
  let hopping=sparring_stride(k)>0. && sparring_hp(k)>0. && (u32(sparring_lost(k))&12u)!=12u;
  let shuffle=select(0.,sparring_walking(k),sparring_hp(k)>0. && (u32(sparring_lost(k))&12u)==0u);
  let footPhase=sparring_gait(k);
  let hopA=select(0.,sparring_air(k),hopping);let hopB=select(0.,sparring_bend(k),hopping);
  let hopSide=select(-1.,1.,(u32(sparring_lost(k))&4u)!=0u);
  let hipShift=select(vec3f(0.),vec3f(-hopSide*.079,-.018-.089*hopB-.014*hopA,.025+.047*hopB),hopping);
  if(!lens && (squat>0. || crossing>0. || hopping || shuffle>.001) && any(at!=vec3f(0.))){
    let raised=select(0.,panelBrace(k),sidearm_shown(k)==1.);
    let still=1.-.62*run;
    var delta=vec3f(0.,-.375,.112)-vec3f(0.,-.122,.032)*raised*still;
    let unit=motionSize(k)*avatarTall/size_y(k);
    let baseAt=at*unit;
    at+=(delta*squat+hipShift)/unit;
    if(bone>=12u && bone<=17u){
      // The stride supplies only ankle and pelvis anchors. Solve the two
      // fixed length links anew, not an offset added to a standing gait.
      let rest=(p+vec3f(0.,.5,0.))*avatarTall;
      let hipH=max(.7,(v.fit*2.).z);
      let h=rest.y/hipH;
      let legSide=select(1.,-1.,bone<15u);
      let limb=select(15u,12u,bone<15u);
      let footH=.108*hipH;
      let kneeH=.554*hipH;
      let hip0=vec3f(legSide*.096,hipH,0.);
      let boot0=vec3f(hip0.x,footH,0.);
      let gait=kitRigPoint(boot0,limb+2u,k);
      let pace=walk_pace(k);
      let stepSize=smoothstep(0.,12.,walk_drape(k));
      let phase=walk_stride(k);
      let trail=-legSide*sign(strafe);
      let over=sin(phase);
      let swingLift=max(0.,trail*cos(phase));
      let lift=mix(max(0.,legSide*sin(pace))*stepSize,swingLift,crossing);
      let regular=mix(gait,vec3f(hip0.x*1.24,footH-avatarTall*.5+.069*lift,.012+.207*legSide*cos(pace)*stepSize),squat);
      let pass=smoothstep(-.49,.57,over);
      let sideBoot=vec3f(legSide*(.108-.253*over),footH-avatarTall*.5+.119*swingLift,-trail*(.034+.162*pass)+.012*squat);
      var boot=mix(regular,sideBoot,crossing);
      if(hopping){boot=vec3f(legSide*.107,footH-avatarTall*.5+.065*hopA,.012+.097*hopA);}
      if(shuffle>.001){boot=mix(boot,vec3f(hip0.x,footH-avatarTall*.5+.091*max(0.,legSide*sin(footPhase)),-.249*legSide*cos(footPhase)),shuffle);}
      let solve=select(max(crossing,smoothstep(0.,.55,squat)),1.,hopping||shuffle>.001);
      let pelvis=kitRigPoint(hip0,1u,k)+vec3f(0.,-.375,.112)*squat+hipShift;
      let axis=normalize(pelvis-boot);
      let outDir=vec3f(.117*legSide,0.,-1.);
      let forwardK=normalize(outDir-axis*dot(axis,outDir));
      var knee=(boot+pelvis)*.5+forwardK*sqrt(max(.0001,pow(kneeH-footH,2.)-.25*dot(pelvis-boot,pelvis-boot)));
      if(hopping && legSide==hopSide){
        let angle=.68+.27*hopA-.11*hopB;
        knee=pelvis+vec3f(.035*legSide,-cos(angle),-sin(angle))*(hipH-kneeH);
        boot=knee+vec3f(0.,-.86,.51)*(kneeH-footH);
      }
      let upShin=normalize(knee-boot);
      let upLeg=normalize(pelvis-knee);
      // Roll each row through a continuous fillet. The inside seam
      // travels less distance than the outside so rows can't double back.
      let d=rest.y-kneeH;
      let radius=.143;
      let t=clamp(.5+.5*d/radius,0.,1.);
      let start=knee-upShin*radius;
      let end=knee+upLeg*radius;
      let center=mix(mix(start,knee,t),mix(knee,end,t),t)+upShin*min(0.,d+radius)+upLeg*max(0.,d-radius);
      let basisY=normalize(mix(upShin,upLeg,t));
      let basisZ=normalize(cross(vec3f(1.,0.,0.),basisY));
      let basisX=cross(basisY,basisZ);
      let inner=smoothstep(.0,.07,rest.z)*(1.-smoothstep(.015,.17,abs(d)));
      let posed=center+basisX*(rest.x-hip0.x)+basisZ*rest.z*(1.-.53*inner);
      let bootAt=boot+kitRoll(-.105*lift-.19*hopA,rest-boot0);
      let footMix=smoothstep(.125,.257,h);
      let seatMix=smoothstep(.89,.974,h);
      let seat=kitRigPoint(rest,1u,k)+vec3f(0.,-.375,.112)*squat+hipShift;
      let solved=mix(mix(bootAt,posed,footMix),seat,seatMix);
      at=mix(baseAt,solved,solve)/unit;
      s.normal=normalize(mix(s.normal,mat3x3f(basisX,basisY,basisZ)*rounded,max(squat,solve)*footMix*(1.-seatMix)));
      c.flex=max(c.flex,max(squat,crossing)*smoothstep(.37,.53,h)*(1.-smoothstep(.53,.68,h)));
    }
  }
  if(hopping && bone>=6u && bone<=11u && any(at!=vec3f(0.))){
    let scaleHop=motionSize(k);var qHop=at*scaleHop;
    let sideArm=sign(p.x);
    let counter=sideArm*hopSide;
    let cycle=max(0.,sparring_stride(k)-.36)*6.2831853;
    let drive=sin(cycle-1.13);
    let follow=sin(cycle-1.72);
    let pivot=vec3f(.235*sideArm,.493,0.)+hipShift;
    let elbow=pivot+vec3f(.041*sideArm,-.307,0.);
    let bendArm=.81-.095*counter+.095*follow;
    let turnArm=select(-.235+.24*drive+.18*counter*cos(cycle-.6),.075+.085*drive,shortened);
    let spread=sideArm*select(.065+.057*follow+.035*counter,.025+.018*follow,shortened);
    // Carry sleeve rings along a rounded hinge. The entire forearm and
    // hand share one rigid rotation, never an angle per vertex height.
    let rel=qHop-elbow;
    let reach=-rel.y;
    let radiusArm=.116;
    let fArm=clamp(.5+.5*reach/radiusArm,0.,1.);
    let lowAxis=normalize(vec3f(-sideArm*.21*sin(bendArm),-cos(bendArm),-sin(bendArm)));
    let downAxis=vec3f(0.,-1.,0.);
    let centerArm=mix(mix(-radiusArm*downAxis,vec3f(0.),fArm),mix(vec3f(0.),radiusArm*lowAxis,fArm),fArm)+downAxis*min(0.,reach+radiusArm)+lowAxis*max(0.,reach-radiusArm);
    c.flex=max(c.flex,.84*(1.-smoothstep(.025,.122,abs(reach))));
    let rowAxis=normalize(mix(downAxis,lowAxis,fArm));
    let deepAxis=normalize(cross(rowAxis,vec3f(1.,0.,0.)));
    let acrossAxis=cross(deepAxis,rowAxis);
    let upper=elbow-pivot+centerArm+acrossAxis*rel.x+deepAxis*rel.z;
    let surfaceDir=acrossAxis*s.normal.x-rowAxis*s.normal.y+deepAxis*s.normal.z;
    let rotDir=vec3f(surfaceDir.x,surfaceDir.y*cos(turnArm)-surfaceDir.z*sin(turnArm),surfaceDir.z*cos(turnArm)+surfaceDir.y*sin(turnArm));
    s.normal=vec3f(rotDir.x*cos(spread)-rotDir.y*sin(spread),rotDir.x*sin(spread)+rotDir.y*cos(spread),rotDir.z);
    let pump=vec3f(upper.x,upper.y*cos(turnArm)-upper.z*sin(turnArm),upper.z*cos(turnArm)+upper.y*sin(turnArm));
    qHop=pivot+vec3f(pump.x*cos(spread)-pump.y*sin(spread),pump.x*sin(spread)+pump.y*cos(spread),pump.z);
    at=qHop/scaleHop;
  }
  if(shuffle>.001 && bone<12u && any(at!=vec3f(0.))){
    var body=at*motionSize(k);
    if(bone>=6u){let dir=select(-1.,1.,bone<9u);let pivotZ=vec3f(dir*.235,.493,0.);body=pivotZ+kitRoll(shuffle*(.84+.29*dir*cos(footPhase)+.19*dir),body-pivotZ);}
    body=kitRoll(.16*shuffle,body);body.x+=shuffle*.057*sin(footPhase)*smoothstep(-.08,.49,body.y);at=body/motionSize(k);
  }
  if(walk_roll(k)>0. && !(isEye && eye_first(camera.thing)>.5 && same(eye_own(camera.thing),k)) && any(at!=vec3f(0.))){
    let uR=clamp(1.-walk_roll(k)/.56,0.,1.);
    let curlR=smoothstep(0.,.24,uR)*(1.-smoothstep(.72,1.,uR));
    let yawR=walk_rollYaw(k)-rotation_y(k);
    let axisR=vec3f(cos(yawR),0.,-sin(yawR));
    let sideR=sin(yawR);
    let phiR=-6.2831853*smoothstep(.06,.94,uR);
    let coR=cos(phiR);let snR=sin(phiR);
    let dimR=motionSize(k);var bodyR=at*dimR;
    if(bone>=12u && bone<=17u){
      let kneeR=vec3f(0.,-.46,0.);let hipR=vec3f(0.,-.05,0.);
      let foldR=-1.91*curlR*(1.-smoothstep(-.56,-.36,bodyR.y));
      bodyR=kneeR+kitRoll(foldR,bodyR-kneeR);bodyR=hipR+kitRoll(1.26*curlR,bodyR-hipR);
      s.normal=kitRoll(foldR+1.26*curlR,s.normal);
    }else{bodyR=kitRoll(-.66*curlR,bodyR);s.normal=kitRoll(-.66*curlR,s.normal);}
    // Bank onto the leading shoulder when dodging across the facing axis.
    let bankR=.29*sideR*curlR;
    let tiltR=mat2x2f(cos(bankR),sin(bankR),-sin(bankR),cos(bankR));
    bodyR=vec3f(tiltR*bodyR.xy,bodyR.z);
    s.normal=vec3f(tiltR*s.normal.xy,s.normal.z);
    bodyR+=vec3f(0.,-.125,.24)*curlR;
    at=(bodyR*coR+cross(axisR,bodyR)*snR+axisR*dot(axisR,bodyR)*(1.-coR)-vec3f(0.,.264*curlR,0.))/dimR;
    s.normal=s.normal*coR+cross(axisR,s.normal)*snR+axisR*dot(axisR,s.normal)*(1.-coR);
  }
  let prone=select(0.,sparring_prone(k),sparring_hp(k)>0.);
  if(sparring_buried(k)>0. && sparring_hp(k)>0. && any(at!=vec3f(0.))){
    let ageG=max(0.,3.35-sparring_buried(k));
    let downG=1.-smoothstep(2.22,3.35,ageG);
    let clearG=smoothstep(.24,1.22,ageG);
    let sideG=select(-1.,1.,bone==6u||bone==7u||bone==8u||bone==12u||bone==13u||bone==14u);
    let phaseG=(ageG-.45)*3.31;
    let strokeG=sideG*cos(phaseG);
    let kneelG=smoothstep(1.76,2.65,ageG)*(1.-smoothstep(2.65,3.35,ageG));
    let leanG=(-1.36+.29*clearG+.045*sin(phaseG*2.))*downG;
    let dimsG=motionSize(k);
    var qG=at*dimsG;
    var nG=s.normal;
    if(bone>=6u && bone<=11u){
      let shG=vec3f(sideG*.24,.49,0.);
      let elG=shG-vec3f(0.,.305,0.);
      let foreG=clearG*(1.02-.34*strokeG)*downG;
      let armG=(mix(2.25+.33*sideG,.70+.54*strokeG,clearG)*downG-leanG);
      {let flexG=foreG*(1.-smoothstep(.12,.25,qG.y));
        qG=elG+kitRoll(flexG,qG-elG);nG=kitRoll(flexG,nG);
      }
      qG=shG+kitRoll(armG,qG-shG);nG=kitRoll(armG,nG);
    }else if(bone>=12u && bone<=17u){
      let hipG=vec3f(0.,-.055,0.);let kneeG=vec3f(0.,-.46,0.);
      let legG=(.54-.31*clearG+.13*strokeG)*downG+1.18*kneelG;
      let shinG=-.32*downG-1.22*kneelG;
      let bendG=shinG*(1.-smoothstep(-.54,-.38,qG.y));
      qG=kneeG+kitRoll(bendG,qG-kneeG);nG=kitRoll(bendG,nG);
      qG=hipG+kitRoll(legG,qG-hipG);nG=kitRoll(legG,nG);
    }
    at=kitRoll(leanG,qG)/dimsG;s.normal=kitRoll(leanG,nG);
  }else   if(prone>0. && any(at!=vec3f(0.))){
    let dims=motionSize(k);
    let bodyPoint=at*dims;
    let cycleC=min(56.55,max(0.,sparring_crawl(k)-.52)*5.6);
    let sideC=sign(p.x);
    let pull=sideC*sin(cycleC);
    let liftC=max(0.,sideC*cos(cycleC));
    let aliveC=select(0.,1.,sparring_hp(k)>0.);
    var flatC=kitRoll(-1.42,bodyPoint);
    var normC=kitRoll(-1.42,s.normal);
    if(bone>=6u && bone<=11u){
      let startC=vec3f(.242*sideC,.065,-.49);
      let midC=select(vec3f(.41*sideC,-.112+.057*liftC,-.54-.153*pull),vec3f(.31*sideC,-.133,-.65-.042*pull),shortened);
      let endC=vec3f(.26*sideC,-.167+.109*liftC,-.845-.187*pull);
      let uC=normalize(midC-startC);let vC=normalize(endC-midC);
      let along=.49-bodyPoint.y;
      let dC=along-.307;
      let wC=clamp(.5+dC/.21,0.,1.);
      let spine=mix(mix(midC-.105*uC,midC,wC),mix(midC,midC+.105*vC,wC),wC)+uC*min(0.,dC+.105)+vC*max(0.,dC-.105);
      let axisC=normalize(mix(uC,vC,wC));
      let zC=normalize(cross(vec3f(1.,0.,0.),axisC));
      let xC=cross(axisC,zC);
      let frameC=mat3x3f(xC,-axisC,-zC);
      let reachC=spine+frameC*vec3f(bodyPoint.x-sideC*(.24+.08*along),0.,bodyPoint.z);
      let joinC=smoothstep(-.035,.11,along);
      flatC=mix(flatC,reachC,joinC);
      normC=mix(normC,frameC*s.normal,joinC);
    }else if(bone==4u||bone==5u){
      let neckC=vec3f(0.,.564,0.);
      flatC=kitRoll(-1.42,neckC)+kitRoll(-1.42+.96*aliveC,bodyPoint-neckC);
      normC=kitRoll(-1.42+.96*aliveC,s.normal);
    }else if(bone>=12u && bone<=17u){
      flatC.x+=sideC*smoothstep(.04,.43,-bodyPoint.y)*(.08+.035*pull);
    }
    at=mix(bodyPoint,flatC,prone)/dims;
    s.normal=normalize(mix(s.normal,normC,prone));
  }
  if(!lens && (sidearm_shown(k)==3. || sidearm_shown(k)==2.) && sidearm_swing(k)>1.04 && any(at!=vec3f(0.))){
    let tSpin=sidearm_swing(k);
    let direction=select(1.,-1.,sidearm_cross(k)>.5);
    let windup=smoothstep(1.04,1.24,tSpin)*(1.-smoothstep(1.24,1.54,tSpin));
    let torso=smoothstep(1.22,2.21,tSpin);
    let hips=smoothstep(1.14,2.13,tSpin);
    let dipTurn=smoothstep(1.06,1.32,tSpin)*(1.-smoothstep(1.36,1.62,tSpin))+.78*smoothstep(1.84,2.10,tSpin)*(1.-smoothstep(2.10,2.40,tSpin));
    let sizeSpin=motionSize(k);
    var body=at*sizeSpin;
    let isLeg=bone>=12u && bone<=17u && tag<229u;
    let hSpin=body.y+size_y(k)*.5;
    let turnWeight=select(1.,smoothstep(.74,1.16,hSpin),tag<229u && (bone<4u || isLeg));
    let spin=mix(hips,torso,turnWeight);
    let angle=direction*(6.2831853*spin-.29*windup*turnWeight);
    let wave=sin(3.141593*hips);
    if(isLeg){
      let stepSide=select(1.,-1.,bone<15u)*direction;
      let legW=1.-smoothstep(.12,.86,hSpin);
      let toeLift=select(sin(3.141593*smoothstep(1.55,2.18,tSpin)),sin(3.141593*smoothstep(1.10,1.69,tSpin)),stepSide>0.);
      body.y+=legW*toeLift*.122;
      body.z+=legW*stepSide*(.096*wave+.066*toeLift);
      body.x+=legW*stepSide*direction*.046*wave;
    }
    body.y-=.072*dipTurn*smoothstep(.14,.91,hSpin);
    body.z-=.058*wave*smoothstep(.82,1.52,hSpin);
    body=facePanel(body,angle);
    body.x+=direction*.078*wave;
    at=body/sizeSpin;
    s.normal=facePanel(s.normal,angle);
  }
  `).replace(`c.at = avatarAt(toWorld(at, k), k, avatarRest(v.at),`,`if(isEye && (eye_operator(camera.thing)>.5 || eye_home(camera.thing)>.5) && !same(eye_own(camera.thing),k) && !same(eye_guestModel(camera.thing),k)){at=vec3f(0.);} c.at = avatarAt(toWorld(at, k), k, select(avatarRest(v.at),vec3f(0.,1.3,0.),(tag>=229u && tag<=249u)||tag==252u),`).replace(`c.normal = rotate(s.normal, k);`,`if(lens){if(sidearm_stowed(k)>.5 && sidearm_draw(k)<=0.){at=vec3f(0.);} c.at=toWorld(at,k);} if(tag==210u && sparring_hp(k)>0.){let phase=fract(camera.time*.92+at_x(k)*.4);let fall=max(0.,phase-.61);c.at.y-=.009*phase+6.8*fall*fall;} if(tag==211u && sparring_hp(k)>0.){let drip=fract(camera.time*1.16+at_z(k)*.27);let fall=max(0.,drip-.55);c.at.y-=.011*drip+3.66*fall*fall;} if(tag==213u && v.tone.r>.7 && v.tone.g<.12 && sparring_hp(k)>0.){let tick=fract(camera.time*.69+at_z(k)*.27);let free=max(0.,tick-.605);c.at.y-=.006*tick+9.8*free*free;} c.normal = rotate(s.normal, k);`).replace(`struct VertexOutput { flex:`,`struct VertexOutput { region:f32, stainArm:vec3f, flex:`).replace(`let bone = v.bones.x;`,`let bone = v.bones.x; c.region=f32(bone); if(u32(v.tone.a*255.+.5)==209u||u32(v.tone.a*255.+.5)==210u){c.region=19.;} if(u32(v.tone.a*255.+.5)==212u || u32(v.tone.a*255.+.5)==211u){c.region=18.;}`).replace(`fn keep(c: VertexOutput) -> bool { return avatarKept`,`
fn castLocal(c:VertexOutput)->vec3f{
 let k=c.thing;let p=c.at-vec3f(at_x(k),at_y(k),at_z(k));
 let a=rotation_x(k);
 return vec3f(p.x,.91+p.y*cos(a)-p.z*sin(a),p.y*sin(a)+p.z*cos(a));
}
fn keep(c: VertexOutput) -> bool {
 if(sparring_breakAge(c.thing)>0.){return false;}
 let lost=u32(sparring_lost(c.thing));
 if(lost!=0u){
  let p=c.stainArm;let part=u32(round(c.region));let hand=part>=6u&&part<=11u;
  let side=select(0u,1u,c.rest.x>0.);
  let chipCell=floor(c.rest.xz*208.+vec2f(512.));
  let brokenEdge=(floor(hash(u32(chipCell.x),u32(chipCell.y)).x*5.)-2.)*.0048;
  if(hand && (lost&(64u<<side))!=0u && c.rest.y*size_y(c.thing)/avatarTall<1.104+brokenEdge){return false;}
  if((hand||part==19u) && (lost&(1u<<side))!=0u){return false;}
  if(part>=12u&&part<=18u && (lost&(256u<<side))!=0u && c.rest.y*(size_y(c.thing)/avatarTall)<.817+brokenEdge){return false;}
  if(part>=12u&&part<=17u && c.rest.y*(size_y(c.thing)/avatarTall)<.455+brokenEdge && (lost&(4u<<side))!=0u){return false;}
  if(hand && (lost&(16u<<side))!=0u && p.y<.835 && p.z>.004){return false;}
 }
 return avatarKept`).replace(`return avatarPixel(tone`,`
 if(sparring_count(k)>0.){
  let anchor=c.rest*(size_y(k)/avatarTall)+vec3f(0.,.01,0.);
  let armZone=c.region>=5.9 && c.region<=11.1;
  let pt=select(anchor,c.stainArm,armZone);
  let tile=floor((pt.xy+vec2f(.38,.54)*pt.z)*224.);
  let rnd=hash(u32(tile.x+512.),u32(tile.y+512.)).x;
  for(var wi=0u;wi<min(5u,u32(sparring_count(k)));wi++){
   let mark=sparring_wounds(k,wi);
   if(armZone!=(abs(mark.x)>.208 && mark.y>.69 && mark.y<1.51)){continue;}
   if((armZone || (c.region>=11.9 && c.region<17.1)) && mark.x*pt.x<0.){continue;}
   let delta=pt-mark.xyz;
   let spot=length(vec3f(delta.xy+vec2f(0.,mark.w*.12),max(0.,abs(delta.z)-.083)*.72))/mark.w;
   let coarse=floor((pt.xy+vec2f(.38,.54)*pt.z)*89.);
   let edge=hash(u32(coarse.x+512.),u32(coarse.y+512.)).x;
   let coverage=1.-smoothstep(.62,.96,spot+.26*(.5-edge)+.12*(.5-rnd));
   if(abs(delta.z)<.215 && coverage>0.){tone=mix(tone,vec3f(.245+.059*rnd,.004,.01),coverage);rough=mix(rough,.69,coverage);}
  }
 }
 return avatarPixel(tone`),o=void 0,s=void 0,c=void 0,l=void 0,u=void 0,d=void 0,f=void 0,p=void 0,m=void 0,h=void 0,g=void 0,_=void 0,v=void 0,y=void 0,b=void 0,x=void 0,S=void 0,C=void 0,w=void 0,T=void 0,E=void 0,D=void 0,O=void 0,k=void 0;export{E as C,k as E,T as S,O as T,b as _,l as a,C as b,f as c,h as d,g as f,a as g,y as h,c as i,p as l,v as m,i as n,u as o,_ as p,s as r,d as s,o as t,m as u,x as v,D as w,w as x,S as y};