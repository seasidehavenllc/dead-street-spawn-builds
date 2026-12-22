import"./rolldown-runtime-DBHOpjJR.js";import{E as e,c as t,k as n}from"./motion-Bu7Cpdab.js";import"./palm-5CRdf31V.js";import"./onto-g8BCqWvY.js";import{r}from"./arm-BR6KNwWg.js";var i={rig:`u32`,first:`u32`,own:`u32`,said:`u32`,seat:`u8`,keeps:`u32`,stood:`u8`,apart:`u32`},a=having(`motion/said`),o=[{label:`body pose overlays`,shader:`motionSays`,count:()=>t.said,awake:`motionAwake`,ahead:!0}],s=[`motionLaysTouching`],c=.116,l=`kept + 8u + motionData[lo + 1u] * 8u`,u=`motionPlaceAt(at, select((track >> 9u) & 511u, pi, c == 1u) - 1u)`,d=`let dry = tb < top; let b = tb - select(top, 0u, dry);`,f=`let s = kept + 1u + b * 8u; let row = first + motionHead + b * 2u;`,p=`motionData[lo + 2u]`,m=`first + motionHead`,seat=(e,t,n)=>`var ${e} = motionHere(motionS * ${t}); if (has(onto)) { ${e} = vec3f(dot(${n}, motionX), dot(${n}, motionY), dot(${n}, motionZ)); }`,laysOver=(t,n,r=e=>n?``:e,a=e=>n?e:``,o=`  while (has(l) || has(p)) {
    let posing = !has(l); var at: MotionAt; var w = 0.0; var b = 0u; var till = 0u; var track = 0u; var lays = true; var whole = false; var t0 = 0u; var over = false; var turn: vec4f; var whose = vec2u(0u); var then = p; var ofs = 0u;
    if (posing) {
      let g = p; b = u32(motion_posed_bone(g)); w = clamp(motion_posed_weight(g), 0.0, 1.0); over = motion_posed_over(g) != 0.0; turn = motion_posed_turn(g); then = motion_posed_next(g);
      if (b < n) { till = b + 1u; let o = R + 8u + b * 16u; whose = motionLimbOf(motionData[o + 14u], motionData[o + 15u]);
        // A FOOT A GAME TIPS STANDS ON ITS SOLE'S END: how far under the floor its toes would lie, kept in its leg's second bone's row (y). The body comes up by the least of its legs', less what a motion has its first bone up, and each ankle by what its own is more: no knee bends for it
        let lo = limbsAt + (whose.x - 1u) * 8u; if (whose.y == 3u && (motionData[lo + 3u] & 1u) != 0u) { let Q = motionV4(o + 4u); let high = S.y * motionF(o + 1u) - foot; tips = true; skeletons[${l}].y = w * max(-high - motionTurns(motionMul(motionMul(Q, turn), motionBack(Q)), vec3f(0.0, -high, -${c} * S.y)).y, 0.0); }
        if (!over) { turn = motionMul(motionV4(o + 8u), turn); } }
    } else {
      at = motionOver(l, n, motionLaid); w = at.w;
      // (ofs: a bit a limb it names a bone of, all where it points one: no other's is read; spoke: these, the posed, all once the body gives. A whole body's loop lays aims alone: none, no bone walked; one only turned reads no row; track >> 21: motion.js)
      if (w > 0.0) { if (at.poled != 0u) { poled = true; ofs = 0xffffffffu; } let named = motionData[at.m + 3u]; lays = (named & 2u) == 0u; whole = (named & 0x1000000u) != 0u; t0 = at.m + 8u; b = (named & 0xf8u) >> 1u; till = select(0u, (named >> 8u) & 0xffffu, ${n?`(lays || at.na != 0u) && !walked`:`lays`}); }
    }
    for (; b < till; b += 1u + (track >> 21u)) {
      var more = 0u; var ti = 1u; var leads = whose.y == 1u && !over;
      if (!posing) {
        track = motionData[t0 + b]; if (at.ns + at.na != 0u) { more = motionData[t0 + n + b] & ${n?`0x3ffffu`:`511u`}; }
        if (${n?`select(more & 0x3fe00u, track | more, lays)`:`(track | more)`} == 0u) { continue; }
      }
      let bit = motionBit(b);
      if !posing {
        if (b >= 128u) | any((motionHasDone & bit) != vec4u(0u)) { let is = motionLimbOf(motionData[R + 22u + b * 16u], motionData[R + 23u + b * 16u]); ofs |= 1u << min(is.x - 1u, 31u); leads = is.y == 1u; }
        ti = track & 511u; if (lays && ti != 0u) { turn = motionTurnAt(at, ti - 1u); }
      }
      let pi = (track >> 9u) & 511u; let si = more & 511u;
      let turns = lays && ti != 0u; let lain = motionLaidOn(b, bit); if turns { turn = motionTurnsTo(b, turn, w, over, whose.y < 2u, lain); }
      let s = motionLays(b, bit, lain);
      if (turns) {
        // (a trunk turned over hips nothing here turns: how far, over the clock, for the pass that poses a person: lib/avatar's gStraight. Of a rig that stands on its at (onAt), a stored file's, this row's x y z are where its first bone rests, which every corner of its model is laid by (motion.js seats; the kernel's rested_): nothing is written there)
        if (b == 2u && !onAt && !motionLaidOn(1u, motionBit(1u))) { skeletons[first + 6u].z = camera.time + max(w, select(0.0, skeletons[first + 6u].z - camera.time, lain)); }
        skeletons[s + 4u] = turn; skeletons[s + 6u].w = 1.0;
        // (A LIMB'S JOINT LIES WHERE WHAT TURNS THE LIMB HAS IT: how far the pose had it off its rest goes out as its turn does. A shoulder lifted for a hand at the waist stayed up under a wave of that hand)
        if (leads && !whole) { let had = skeletons[s + 5u]; skeletons[s + 5u] = vec4f(mix(had.xyz, -motionPosed(b), w), had.w); }
        // (a limb with a bone posed is that much the game's, as one a motion turns is)
        if (whose.x != 0u) { spoke |= 1u << min(whose.x - 1u, 31u); let s = kept + 7u + motionData[limbsAt + (whose.x - 1u) * 8u + 2u] * 8u; skeletons[s].z = 1.0 - (1.0 - skeletons[s].z) * (1.0 - w); }
        if (posing || (pi == 0u && more == 0u)) { continue; }
      }
      var moved = skeletons[s + 5u]; var grown = skeletons[s + 6u];
      // (a move is laid over the pose: so far from where the bone lay as the key lies from its rest. One of a clip that poses both legs, motion.js clip, is where that says, whatever lay under it)
      if (lays && pi != 0u && (track & 0x40000u) == 0u) { let far = motionStrides(at.m, R) * (motionPlaceAt(at, pi - 1u) - motionRests(motionKeyed, b)); if (whole) { moved = vec4f(mix(moved.xyz, far - motionPosed(b), w), moved.w); skeletons[first + 3u].x = 1.0; } else { moved = vec4f(moved.xyz + w * far, moved.w); } }
      if (lays && si != 0u) { grown = vec4f((grown.xy + 1.0) * mix(vec2f(1.0), motionSizeAt(at, si - 1u), w) - 1.0, grown.zw); }
${a(`      if ((more & 0x3fe00u) != 0u) { moved.w += 1.0; }
`)}      skeletons[s + 5u] = moved; skeletons[s + 6u] = vec4f(grown.xyz, 1.0);
    }
    if (posing) { p = then; continue; }
${a(`    let ab = tb - top; var ai = 0u; if (walked && w > 0.0) { ai = (motionData[at.m + 8u + n + ab] >> 9u) & 511u; }
    let onto = Thing(select(0u, motion_over_to(l).at, w > 0.0 && (!walked || ai != 0u)));
    var key = vec4f(0.0); if (ai != 0u) { key = motionAimAt(at, ai - 1u); }
    let aim = motionSpot(key.xyz, onto) - motionO;
    if (ai != 0u) {
      ${seat(`d`,`key.xyz`,`aim`)} d -= L1.at; let far = length(d); let front = motionTurns(motionMul(L1.q, motionV4(R + 12u + ab * 16u)), vec3f(0.0, 0.0, -1.0));
      let axis = cross(front, d); let off = length(axis);
      if (far > 1.0e-5 && off > 1.0e-6 * far) {
        let angle = atan2(off, dot(front, d)); let most = motionF(G + ab * 8u + 1u);
        let turn = select(most * (3.14159265 - angle) / max(3.14159265 - most, 1.0e-6), angle, angle <= most);
        L1.q = normalize(motionMul(motionAbout(axis / off, turn * w * clamp(key.w, 0.0, 1.0)), L1.q));
      }
    }
    if (!walked) {
`)}    spoke |= ofs;
    for (var j = 0u; w > 0.0 && ${n?`(lays || at.na != 0u || has(onto))`:`lays`} && j < limbs; j++) {
      if (${a(`lays && `)}((ofs >> min(j, 31u)) & 1u) == 0u) { continue; }
      let lo = limbsAt + j * 8u; let u = motionData[lo]; let eb = ${p}; let s = kept + 1u + eb * 8u;
      let track = motionData[t0 + eb]; let turns = (motionData[t0 + u] & 511u) != 0u; var pi = 0u; if (at.poled != 0u) { pi = (motionData[t0 + n + motionData[lo + 1u]] >> 18u) & 511u; }
      if (((track & 0x401ffu) | u32(turns) | pi) == 0u) { continue; }${a(` let bare = !lays && (track & 0x100000u) == 0u; if (bare && ((track & 0x40000u) == 0u || !has(onto))) { continue; }   // (bare: of a whole body's loop, which the poses lay: a paw, or a hand's place on a thing alone)`)}
      let ks = kept + 8u + u * 8u; let tip = skeletons[s + 7u]; let knee = skeletons[ks];
      let asked = (track & 0x40000u) != 0u; var free = 1.0 - skeletons[s + 6u].z;
      ${a(`if (!bare) { `)}if ((track & 511u) != 0u) { free *= 1.0 - w; }
      if (asked) { ${a(`let jb = motionBit(j); `)}if (nth < 24u && ((rides >> nth) & 1u) != 0u) { own |= ${n?`jb`:`motionBit(j)`}; }${a(` if (has(onto)) { lies |= jb; } if ((track & 0x100000u) != 0u) { skeletons[${l}].z = 1.0; skeletons[s + 6u].w = 1.0; spoke |= 1u << min(j, 31u); }`)} } else if (turns) { free *= 1.0 - w; }
      skeletons[s + 6u].z = 1.0 - free;${a(` }`)}
      // (its end, and which way a motion points its knee or elbow: its first bone's row. A motion that turns that bone and asks nothing of its end takes both back from those under it)
      for (var c = 0u; c < select(1u, 2u, poled${a(` && !bare`)}); c++) {
        let row = select(s + 7u, ks, c == 1u); var asks = select(tip, knee, c == 1u);
        if (select(asked, pi != 0u, c == 1u)) { ${n?`let ask = ${u}; if (c == 0u) { if (has(onto) && all(abs(ask) <= vec3f(0.5001))) { skeletons[s + 1u] = vec4f(ask, w); skeletons[${l} - 1u].z = f32(l.at); } else { skeletons[s + 1u].w *= 1.0 - w; } } let far = motionSpot(ask, onto) - motionO; ${seat(`to`,`ask`,`far`)}`:`let to = motionAsked(l, ${u}, motionO, motionX, motionY, motionZ, motionS);`} asks = vec4f(select(mix(asks.xyz, to, w), to, asks.w == 0.0), asks.w + w * (1.0 - asks.w)); }
        else if (turns && !asked) { asks.w *= 1.0 - w; }
        ${a(`if (!bare) { `)}skeletons[row] = asks;${a(` }`)}
      }
    }
${a(`    }
`)}    l = motion_over_next(l); nth += 1u;
  }
`,s=`  ${r(`if (spoke << 1u) == 0u && limbs < 32u && !has(motion_said_knock(e)) { limbs = 0u; lies = motionHasDone; } var top = 0u; var `)}up = select(0.0, 1.0e9, tips); motionHasDone = vec4u(0xffffffffu);
  for (var j = 0u; j < limbs; j++) { let lo = limbsAt + j * 8u; if tips && (motionData[lo + 3u] & 1u) != 0u { up = min(up, skeletons[${l}].y); } if skeletons[kept + 8u + ${p} * 8u].w > 0.0 { var a = motionData[lo]; top = max(top, a + 1u); for (; a != 0xffffffffu; a = motionData[R + 11u + a * 16u]) { motionHasDone &= ~motionBit(a); } } }
`)=>`
fn ${t}(i: u32) {
  if (i >= motionSaid_count()) { return; }
  let e = motionSaid_k(i); let k = motion_said_body(e); if (!has(k)) { return; }
  let first = u32(motion_body_first(k)); let kept = u32(motion_said_rows(e)); let seat = motion_body_seat(k); let F = skeletons[first]; let O = skeletons[first + 1u];
  if (kept == 0u) { return; }
  let tag = f32(motion_said_seat(e)); var K = skeletons[kept];
  // (now: seconds since the rows were taken, by the moment their thing keeps: the pass's own clock, which no hour's end turns back. What the pass keeps of a moment is a second of it. Kept at a second that has yet to come, as a moment's film that went back has it, they are taken anew: what lay over the body from there on weighed nought till that second came again)
  let now = camera.time - motion_said_since(e); let fresh = K.y != tag || K.x > now;
  if (fresh) { K = vec4f(now, tag, f32(first != 0u && F.z == seat), 0.0); skeletons[kept] = K; }
  motionLaid = select(1.0e9, now - K.x, K.z > 0.5);
  // (A POSE IS LAID OVER ONCE: a body the poses passed by since, in this frame or where the clock stands, lies as laid, its rig unasked. A limp body is laid over while posed: it falls from what was seen and gathers into its pose with what is said over it)
  if (first == 0u || F.x != seat || O.w == 0.0) { return; }
  let R = motionRig(k); if (R == 0u) { return; }
  skeletons[first + 1u].w = 0.0;
  let n = motionData[R]; ${n?`let`:`var`} limbs = motionData[R + 2u]; let limbsAt = motionData[R + 6u]; let G = motionData[R + 5u];
  motionR = R; motionKeyed = u32(motion_said_rest(e)); motionRows = first; motionKept = kept;
  var S = size(k); if (motionData[R + 4u] & 0x10000u) != 0u { S = vec3f(S.y); }
  // (laid: its tool's pass has laid its own bones: motion.js LAYS. Till then they ride their parents)
  let ways = skeletons[first + 4u]; let laid = ways.w != 0.0; motionS = S; motionO = O.xyz; motionX = ways.xyz; motionY = skeletons[first + 5u].xyz; motionZ = cross(motionX, motionY);
  { let came = motionCame${e.includes(`motionCameBy`)?`By(k, R`:`(k`}, motionO, motionX, motionZ); motionRootQ = came.turn; motionRootAt = came.off; }
  let stands = motionUpright(k, motionY); let onAt = (motionData[R + 4u] & 0x40000u) != 0u; let foot = select(-0.5 * S.y, 0.0, onAt); let floor = motionRootAt.y + foot;
  for (var b = 128u; b < n; b++) { for (var c = 3u; c < 9u; c++) { skeletons[kept + b * 8u + c] = vec4f(0.0); } }
  // (apart: a limb its tool's pass lays by the eye, not under its parent (motion/body's apart, a bit its end bone: lib/avatar's arm of a hand that holds, in its player's own view) goes with no bone a game turns above it: its first bone is carried by none (bides), and a bone with one under it carries its own one by one. A motion that names a bone of the limb lays that bone)
  let apartOf = ${i.apart?`u32(motion_body_apart(k))`:`0u`}; var apart = vec4u(0u);
  for (var j = 0u; j < limbs * 8u; j += 8u) {
    let lo = limbsAt + j; let kind = motionData[lo + 3u];
    let lay = ${l}; let faced = !fresh && kind == 0u; var face = vec4f(0.0); if faced { face = skeletons[lay]; } for (var c = 0u; c < 3u; c++) { let b = motionData[lo + c]; let bit = motionBit(b); _ = motionLays(b, bit, motionLaidOn(b, bit)); motionHasDone |= bit; } let tip9 = ${p}; if (tip9 < 32u && ((apartOf >> tip9) & 1u) != 0u) { apart |= motionBit(motionData[lo]); }
    if (faced || kind == 1u) { skeletons[lay] = vec4f(f32(kind), face.yzw); }
  }
  // EACH MOTION OVER IT, then each bone the game poses: what its keys lay on each bone they name and of each limb whose end is asked.
  var own = vec4u(0u); var lies = own; var nth = 0u; var poled = false; var spoke = 0x80000000u; var tips = false;
  var l = motion_said_over(e); var p = motion_said_posed(e); let rides = u32(motion_said_own(e));
${r(o)}  // A LIMB WHOSE END IS ASKED: ITS FIRST BONE AND THOSE OVER IT HAVE A DRY TURN AHEAD OF THE BONES' (top: one past them): each as all laid on and over it brings it, no give, no limb (limbs: 0 where none is spoken of or struck)
${r(s)}  let none = MotionBone(vec3f(0.0), vec4f(0.0, 0.0, 0.0, 1.0), 1.0, 1.0); var shift = vec3f(0.0); var gone = false; var last = n; var L0 = none; var L1 = none;${a(` var top = 0u; var up = 0.0; var walked = false;`)}
  for (var tb = 0u; tb < top + n; tb++) {${a(`
    var hand: u32; var lo: u32; var bits: vec4u; var under: u32;
    if (walked) {`)}
    ${d}
    if tb == top {
      let given = motionGiven(motion_said_knock(e), limbs, limbsAt, own, lies, R, kept, n, spoke); shift = given.xyz; if (given.w != 0.0) { spoke = 0xffffffffu; }
      if tips { shift.y += max(up - max(motionPut(skeletons[${m}], skeletons[${m} + 1u], S * motionV3(R + 8u)).y - floor - S.y * motionF(R + 9u) + foot, 0.0), 0.0); }
      motionHasDone = vec4u(0u); motionHasWent = motionHasDone; motionAt = 0u; gone = dot(shift, shift) > 0.0; last = n;
    }
    let done = motionWord(motionHasDone${r(` | select(~motionHasLaid | lies, vec4u(0u), gone)`)}, b); if ((b < 128u) & ((done & 1u) != 0u)) { tb += countTrailingZeros(~done) - 1u; continue; }
    // (A THREAD WAITS FOR WHAT IT READS, NOT WHAT IT STORES: a bone nothing is laid on, or a limb's at limbs 0, is passed in runs till one has gone or the first gives, then by its rig's words, no rows)
    let bit = motionBit(b); let on = motionLaidOn(b, bit);${a(` if !on && !gone { continue; }`)}
    let o = R + 8u + b * 16u; let role = motionData[o + 14u]; let mark = motionData[o + 15u]; let parent = motionData[o + 3u]; ${r(`var `)}under = 0u;
    ${f} let kid = (mark & 4095u) - 1u;
    // (the loop ends at the first its tool's pass lays: motion.js live.laid)
    if (laid && !dry && (role & 0x20000u) != 0u) { break; }
    if (b >= 128u) { motionAt = b; skeletons[s] = skeletons[row]; skeletons[s + 1u] = skeletons[row + 1u]; }
    let bides = any((bit & apart) != vec4u(0u)); let carried = !bides && select(select((motionWord(motionHasWent, parent) & 1u) != 0u, (parent < motionAt), parent >= 128u), dot(shift, shift) > 0.0, parent == 0xffffffffu);
    // (THE BONES UNDER A BONE, none laid on, go with it whole or lie as they lay. under: their table, the rig's (0xa5: motion.js) or the hand's, unread where its first child apart is laid on or none)
    if kid < 128u && (motionWord(motionHasLaid, kid) & 1u) == 0u { let t = motionData[G + b * 8u + 3u]; if (t >> 24u) == 0xa5u { under = R + (t & 0xffffffu); } }
    let is = motionLimbOf(role, mark); let limb = select(is.x, 0u, dry); let part = is.y; ${r(`let `)}lo = limbsAt + (max(limb, 1u) - 1u) * 8u; let leads = limb != 0u && part == 1u;
    var paw = 0u; if limb != 0u${r(` && !leads`)} { paw = motionHand(R, lo); } let rolls = part == 2u && paw != 0u;
    if under == 0u && part == 3u && paw != 0u { under = paw + 2u; }
    ${r(`var `)}bits = vec4u(0u); if under != 0u && !dry { bits = motionBelow(under); }
    if ((!on${r(` || ((spoke >> min(limb - 1u, 31u)) & 1u) == 0u`)}) && !carried) { ${r(`if leads && motionData[lo + 1u] == kid { bits |= motionBit(kid); } `)}motionHasDone |= bits; continue; }
    var give = vec4f(0.0); var turned = give; var moved = give; var grown = give; if (on) { give = skeletons[s + 2u]; grown = skeletons[s + 6u]; if (grown.w > 0.5) { turned = skeletons[s + 4u]; moved = skeletons[s + 5u]; } }${a(` let aimed = !dry && moved.w > 0.0;`)}
    let gave = length(give.xyz); var mb = 0u; var eb = 0u; var kind = 0u; var M6 = vec4f(0.0); var M7 = M6; var E6 = M6; var asks = M6;
    if (leads || rolls) { mb = motionData[lo + 1u]; eb = ${p}; kind = motionData[lo + 3u]; let m = kept + 7u + mb * 8u; let e = kept + 7u + eb * 8u; if (leads) { M6 = skeletons[m]; M7 = skeletons[m + 1u]; asks = skeletons[e + 1u]; } E6 = skeletons[e]; }
    // (a bone lies as the going left it unless something is laid on it, asked of it or moved its parent; a leg asked by its paw has its end laid on, in a pose the poses laid too: the touching text's, which takes the paw's ask)
    var stirs = carried || grown.w > 0.5 || gave > 1.0e-6 || give.w > 0.5 || (rolls && E6.w > 0.5);
    ${a(`var reach = false; `)}if (leads) { ${a(`reach = paw != 0u && M6.z > 0.0; `)}stirs = ${a(`reach || `)}stirs || M6.w > 0.5 || E6.w > 0.5; }
${a(`    hand = 0u; if part == 3u && paw != 0u && any(bits != vec4u(0u)) { hand = paw; }
`)}    if (!stirs) { motionHasDone |= bits; continue; }
    // A LIMB: where its end is asked, or a foot that stood is kept, and the bend that brings it there; its second bone's and end's turns are kept for theirs.
    let P = motionV3(o); let mine = kept + 8u + mb * 8u; var keeps = 0.0; var bends = 0.0; var legs = false; var points = vec4f(0.0);
    if (leads) {
      keeps = M7.x; bends = max(asks.w, keeps); legs = stands && bends < 1.0 && (kind & 1u) != 0u;
      if (${a(`!reach && `)}kind == 0u && M7.y > 0.0) { skeletons[mine] = vec4f(0.0); }
    }
    let limbed = leads && (bends > 0.0 || ${a(`reach || `)}legs);
    // ITS PARENT (as the going left it and as it is; the last laid: L0, L1), THE BONE (2), then its limb's asked here (3, 4: its second and end; a forearm's hand), each under the one before, behind it, not gone.
    // THE PARENT IS READ AHEAD OF THE LOOP: begun at its two reads by a select, an Adreno 642L and a 660 lay no limb a motion asks, and say nothing
    var was = none; var stood = none; var T = skeletons[row]; var A = skeletons[row + 1u]; skeletons[s] = T; skeletons[s + 1u] = A; var rest = P;
    var B = none; var M = none; var E = none; var c0 = none; var c1 = none; var next = b;
    if (parent == last && !bides) { c0 = L0; c1 = L1; } else if (parent != 0xffffffffu) { let rows = ${m} + parent * 2u; var pr = rows; if (carried) { pr = kept + 1u + parent * 8u; } let r1 = select(rows, pr, dry); c1 = motionLain(r1); c0 = c1; if (carried) { pr = select(pr, rows, dry); c0 = motionLain(pr); } } let p1 = c1;
    for (var c = 2u; c <= select(select(2u, 3u, rolls), 4u, limbed); c++) {
      if (c != 2u) { let at = kept + 5u + next * 8u; turned = skeletons[at]; moved = skeletons[at + 1u]; grown = skeletons[at + 2u]; let r = ${m} + next * 2u; T = skeletons[r]; A = skeletons[r + 1u]; rest = motionV3(R + 8u + next * 16u); }
      let lay = motionBone(T, A, S * rest); if (c == 2u) { was = lay; }
      var X = motionUnder(next, lay, c0, c1, turned, moved, grown);
      if (c == 2u) {
        if (parent == 0xffffffffu) { X.at += shift; }
        // (the turn the body's give asks of it, about its own joint: no further than it swings)
        if (gave > 1.0e-6) { X.q = normalize(motionMul(motionAbout(give.xyz / gave, min(gave, motionF(G + b * 8u + 1u))), X.q)); }
        if (give.w > 0.5) { X.q = skeletons[s + 3u]; }
        B = X; next = select(eb, mb, leads);
      } else if (c == 3u) { M = X; next = eb; } else { E = X; stood = lay; }
      c0 = lay; c1 = X;
    }
    if (limbed) {
        // (motion.js, NO MOTION LAYS A FOOT UNDER THE FLOOR)
        var sunk = 0.0; var stays = 0.0; if (legs) { let high = S.y * motionF(R + 9u + eb * 16u) - foot; sunk = (1.0 - bends) * max(motionLifts(E.at.y - floor, min(stood.at.y - floor, high), high, E6.z), M7.y - up); stays = (1.0 - E6.z) * smoothstep(0.0, high, sunk) * motionOnIt(E.q, stood.q); if (sunk > 0.0) { bends = 1.0; } }
${a(`        // (a hand asked to a place of a thing lies on it, by the last motion that asks it: what the walk kept, but where a dry turn had its end's rows. It goes from face to face over its motion's fade in: the second turn is the face it left)
        var touch: MotionTouch; var held = 0.0; var on = reach && skeletons[kept + 4u + eb * 8u].w == 0.0;
        for (var c = 0u; c < 2u; c++) {
          if (on) {
            let again = c == 1u; let u = Thing(u32(M6.z)); let key = skeletons[kept + 2u + eb * 8u]; var lay = skeletons[mine];
            let is = motionTouch(motion_over_to(u), key.xyz, R, lo, S, E.size, B.at, motionO, motionX, motionY, motionZ, select(lay.y, lay.w, again), again, motionSaid[u32(motion_body_said(k))].z);
            on = !again && is.on > 0.0; if (on) { touch = is; held = key.w; if (is.face != lay.y) { lay = vec4f(lay.x, is.face, now, lay.y); skeletons[mine] = lay; } }
            let goes = select(1.0, smoothstep(0.0, max(abs(motion_over_fade(u)), 1.0e-3), now - lay.z), lay.w > 0.0); on = on && goes < 1.0;
            if (again) { touch.at = mix(is.at, touch.at, goes); touch.q = normalize(mix(is.q, motionNear(is.q, touch.q), goes)); touch.f = motionTurns(touch.q, touch.f0); touch.far = mix(is.far, touch.far, goes); touch.side = mix(is.side, touch.side, goes); touch.deep = mix(is.deep, touch.deep, goes); }
          }
        }
        // (A HAND COMES TO LIE ON A THING, AND LEAVES IT, BY SHARES: a place asked over the thing, of no thing or beside one's box, takes the hand from it by its motion's share, and a motion that turns the hand itself takes its turn as far as that one is in. share: of where it is asked, its thing's; lain: of how it is turned. turned: the end's own turn as laid, the loop above's last read)
        let share = held / max(max(asks.w, held), 1.0e-6); let loose = select(1.0, 1.0 - E6.z, dot(turned, turned) > 0.0); let lain = held * loose; on = lain > 0.0;`)}
        var palm = 0.0; if asks.w > 0.0 { palm = skeletons[kept + 1u + eb * 8u].w; } var ask = asks.xyz; let much = ${n?`max(asks.w, held)`:`asks.w`};
${a(`        // (A LEG ASKED BY THE BONE ITS FOOT STANDS ON: that bone, which rides the limb with its foot, is what comes to the place)
        var toes = vec3f(0.0); if (kind == 1u && M7.z > 0.0) { toes = E.size * motionTurns(E.q, S * (motionV3(R - 8u + (motionData[lo + 7u] >> 16u) * 16u) - motionV3(R + 8u + eb * 16u))); }
        if (held > 0.0) { palm *= 1.0 - share; ask = mix(ask, touch.at - touch.half * motionTurns(normalize(mix(E.q, motionNear(E.q, touch.q), loose)), touch.f0), share); }
        // (one its arm does not reach is turned to it from where its wrist comes, fingers let hang)
        let away = ask - B.at; let long = length(away); let reached = distance(M.at, B.at) + distance(E.at, M.at);
        if (on && long > reached) {
          let way = motionWay(touch.at - B.at - away * (reached / long), touch.f); touch.q = motionMul(motionFromTo(touch.f, way), touch.q); let by = smoothstep(0.0, touch.half, long - reached); touch.f = way; touch.far += by; touch.side += by;
        }`)}
        let to = mix(mix(vec3f(mix(E.at.x, stood.at.x, stays), E.at.y + sunk, mix(E.at.z, stood.at.z, stays))${a(` + toes`)}, ask, much), stood.at${a(` + toes`)}, keeps);
        if (much > 0.0 || distance(to, E.at) > 1.0e-5) {
          if (poled) { points = skeletons[s + 7u]; }
          let ${n?`led`:`bent`} = motionBends(B.at, M.at, E.at + palm * motionWay(E.at - M.at, vec3f(0.0, -1.0, 0.0))${a(` + toes`)}, to, B.q, M.q, motionTurns(B.q, motionV3(lo + 4u)), ${n?`max(bends, held)`:`bends`}, points);
${a(`          // (its elbow goes out or in for how the hand lies on what it touches, as strains the arm least: lib/hands)
          var lifts = vec4f(0.0, 0.0, 0.0, 1.0);
          if (on) {
            let way = motionWay(to - B.at, vec3f(0.0, -1.0, 0.0)); let knee = motionTurns(motionMul(led[0], motionBack(B.q)), M.at - B.at); let aa = dot(knee, way); let off = knee - way * aa; let side = select(1.0, -1.0, motionSide(lo) > 0.0); let m = vec3f(side, 1.0, 1.0);
            let a = way * m; let h = motionWay(off, vec3f(0.0, 0.0, -1.0)) * m; let face = motionTurns(touch.q, touch.m0) * m; lifts = motionAbout(way, side * lain * (1.0 - points.w) * handElbow(a.x, a.y, a.z, h.x, h.y, h.z, aa, length(off), min(distance(to, B.at), reached) - aa, face.x, face.y, face.z));
          }
          let bent = array<vec4f, 2>(normalize(motionMul(lifts, led[0])), normalize(motionMul(lifts, led[1])));
`)}          // (the end keeps its turn on the second bone, but a foot that stood, which lies as the going laid it, or a hand on a thing)
          var carried = motionMul(motionMul(bent[1], motionBack(M.q)), E.q); if (sunk > 0.0) { carried = normalize(mix(E.q, motionNear(E.q, stood.q), stays)); }${a(` if (on) { carried = normalize(mix(carried, motionNear(carried, touch.q), lain)); }`)}
          B.q = bent[0];
          skeletons[kept + 4u + mb * 8u] = bent[1]; skeletons[kept + 3u + mb * 8u].w = 1.0;
          skeletons[kept + 4u + eb * 8u] = normalize(mix(carried, motionNear(carried, stood.q), keeps)); skeletons[kept + 3u + eb * 8u].w = 1.0;
          ${a(`if (on) { skeletons[s + 4u] = vec4f(touch.f0, touch.half); skeletons[s + 5u] = vec4f(touch.t0, touch.far); skeletons[s + 6u] = vec4f(touch.m0, touch.side); skeletons[s + 7u] = vec4f(touch.deep, lain, 0.0, 2.0); }   // (its fingers are laid at its own turn)`)}
        }
    }
    // (A FOREARM ROLLS AS ITS HAND IS TURNED, whatever is laid on either: palm.js. The hand keeps its turn)
    else if (rolls) {
      let hs = kept + 1u + eb * 8u; var hand = M.q; if (skeletons[hs + 2u].w > 0.5) { hand = skeletons[hs + 3u]; }
      B.q = motionRolls(p1.q, B.q, hand, motionWay(motionS * (motionV3(R + 8u + eb * 16u) - P), vec3f(0.0, -1.0, 0.0))); skeletons[hs + 3u] = hand; skeletons[hs + 2u].w = 1.0;
    }
    // AN AIM: its front turns the least way toward the place asked, by the motion's share, no further than its rig swings it, by nothing as the place passes behind: no bone snaps across.
${a(`    L0 = was; L1 = B; if (aimed) { l = motion_said_over(e); }
    }
${o}    if (!walked) {
${s}      walked = true; tb--; continue;
    }
    ${d} let bit = motionBit(b); ${f} let P = motionV3(R + 8u + b * 16u); let B = L1; let was = L0;`)}
    motionHasWent |= bit; gone = true;
    motionPuts(select(row, s, dry), B.at, B.q, B.size, B.long, S * P); last = b; L0 = was; L1 = B; if dry { skeletons[s + 3u] = vec4f(B.at, 1.0); }
    ${a(`let D = motionMul(B.q, motionBack(was.q)); if (hand != 0u && motionFolds(hand, R, ${m}, B, D, S, S * P, kept + 5u + motionData[lo] * 8u)) { motionHasDone |= bits; }\n    else `)}if (any(bits != vec4u(0u)) && !any((bits & apart) != vec4u(0u)) && abs(B.size - was.size) < 1.0e-4 * was.size && abs(B.long - was.long) < 1.0e-4) {
      ${r(`let D = motionMul(B.q, motionBack(was.q)); `)}let T = B.at - motionTurns(D, was.at); let runs = motionData[under + 4u]; motionHasDone |= bits;
      for (var r = 0u; r < runs; r++) { motionCarry(${m}, motionData[under + 5u + r * 2u], motionData[under + 6u + r * 2u], D, T); }
    }
  }
  // (motion.js, IT IS SHOWN)
  skeletons[first].z = motion_body_seat(k); skeletons[first + 6u].w = f32(n);
}
`,h=`
${r.wgsl}
${n.wgsl}
var<storage, read> motionData: array<u32>;
var<storage, read_write> motionSaid: array<vec4f>;
var<storage, read_write> skeletons: array<vec4f>;
// THE BODY BEING LAID OVER. motionKept: the rows this pass keeps, eight a bone, read where motionHasLaid and motionHasWent say: 2 to 7 once something is laid on it or it is a limb's (nought till then); 0, 1, as the going left it, from its turn (till then its dry turn's; a limb's end's 0.w: palm, 1: its hand's place on a thing, w: its share). 2: the turn the body's give asks, w: a limb's bend has said its turn; 3: that turn (a dry turn's: its joint, w 1). 4: its turn from its parent as laid, in a key's measure (nought: as the going left it; twice as long: a turn over how it lies, kept till the bone is laid, its parent unread; of no limb's second bone or end, which its first lays). 5: its move, w: how many motions aim it. 6: how much wider and taller, less 1; its limb's share the motions took from the going (a second bone's z: which motion asks its end to a thing); w: 1 a motion laid on it (4, 5 read there). 7: where its limb's end is asked, w: how much. An arm's second bone: y the face its hand lies on, z since when (laysOver's now), w the last; a leg's: y its tipped foot's toes under the floor, z 1: its end is asked by the bone its foot stands on (motion.js PAW; the touching text alone).
// (motionLaid: seconds since this pass could first lay over the body: over one it is first to show, what is said lies as it is from first sight)
var<private> motionLaid: f32;
var<private> motionO: vec3f;
var<private> motionX: vec3f;
var<private> motionY: vec3f;
var<private> motionZ: vec3f;
var<private> motionS: vec3f;
var<private> motionR: u32;
var<private> motionKeyed: u32;
var<private> motionRows: u32;
var<private> motionKept: u32;
var<private> motionHasLaid: vec4u; var<private> motionHasWent: vec4u;   // (a bit a bone; past the 128th none: rows 2 to 7 from the start, 0 and 1 from its turn (motionAt). motionWord: a set from a bone's bit on; a vector read by a moving number is thread memory)
var<private> motionAt: u32; var<private> motionHasDone: vec4u;   // (which lie by one over them; till the last loop limbs' bones, then all but the dry turns')
// (a bone in the body's frame, meters: its joint, its turn from rest, its size, how long it is drawn along the body's up)
struct MotionBone { at: vec3f, q: vec4f, size: f32, long: f32 }
fn motionBone(T: vec4f, A: vec4f, at: vec3f) -> MotionBone { let long = dot(A, A); let q = A * inverseSqrt(long); return MotionBone(T.xyz + T.w * motionTurns(q, vec3f(at.x, at.y * long, at.z)), q, T.w, long); }
fn motionLain(s: u32) -> MotionBone { let T = skeletons[s]; let A = skeletons[s + 1u]; let long = dot(A, A); return MotionBone(T.xyz, A * inverseSqrt(long), T.w, long); }
fn motionBoneOf(s: u32, b: u32) -> MotionBone { return motionBone(skeletons[s], skeletons[s + 1u], motionS * motionV3(motionR + 8u + b * 16u)); }
fn motionBit(b: u32) -> vec4u { return vec4u(vec4u(b >> 5u) == vec4u(0u, 1u, 2u, 3u)) << vec4u(b & 31u); }
fn motionWords(at: u32) -> vec4u { return vec4u(motionData[at], motionData[at + 1u], motionData[at + 2u], motionData[at + 3u]); }
fn motionWord(v: vec4u, b: u32) -> u32 { let h = select(v.xy, v.zw, b > 63u); return select(h.x, h.y, (b & 32u) != 0u) >> (b & 31u); }
fn motionLaidOn(b: u32, bit: vec4u) -> bool { return (b >= 128u) | any((motionHasLaid & bit) != vec4u(0u)); }
fn motionBelow(at: u32) -> vec4u { let bits = motionWords(at); return select(bits, vec4u(0u), any((motionHasLaid & bits) != vec4u(0u))); }
fn motionLays(b: u32, bit: vec4u, lain: bool) -> u32 { let s = motionKept + 1u + b * 8u; if !lain { motionHasLaid |= bit; for (var c = 2u; c < 8u; c++) { skeletons[s + c] = vec4f(0.0); } } return s; }
// (a bone's limb, one more than its number, and which of its three: a limb's own, or a leg's its body's clips pose; role, mark: its rig's last words)
fn motionLimbOf(role: u32, mark: u32) -> vec2u { return select(vec2u(mark >> 14u, (mark >> 12u) & 3u), vec2u(role >> 21u, (role >> 4u) & 3u), (role >> 21u) != 0u); }
fn motionAimAt(w: MotionAt, track: u32) -> vec4f {
  let a = w.aims + (w.k0 * w.na + track) * 4u; let b = w.aims + (w.k1 * w.na + track) * 4u;
  var p = vec4f(0.0);
  for (var c = 0u; c < select(1u, 2u, w.uf > 0.0); c++) { let up = c * w.row * w.na * 4u; p = mix(p, mix(motionV4(a + up), motionV4(b + up), w.kf), select(1.0, w.uf, c == 1u)); }
  return p;
}
// A BONE'S TURN FROM ITS PARENT in a key's measure (its rest turn in it, then its pose's): as laid, else as the going left it.
fn motionHeld(b: u32, bare: bool, lain: bool) -> vec4f {
  let q = select(vec4f(0.0), skeletons[motionKept + 5u + b * 8u], lain); let long = dot(q, q); if bare || (long > 0.0 && long < 2.0) { return q; }
  let parent = motionData[motionR + 11u + b * 16u]; var up = motionRootQ; var lay = up;
  for (var c = u32(parent == 0xffffffffu); c < 2u; c++) { let x = select(parent, b, c == 1u); let A = skeletons[motionRows + motionHead + x * 2u + 1u]; lay = motionMul(A * inverseSqrt(dot(A, A)), motionV4(motionR + 12u + x * 16u)); if c == 0u { up = lay; } }
  lay = motionMul(motionBack(up), lay); return select(lay, 0.5 * motionMul(lay, q), long > 0.0);
}
// how far from its rest under its parent a bone lies as the going left it, in a place's measure: what motionUnder moves, the other way
fn motionPosed(b: u32) -> vec3f {
  let o = motionR + 8u + b * 16u; let parent = motionData[o + 3u]; let is = motionBoneOf(motionRows + motionHead + b * 2u, b).at; let rest = motionV3(o); if (parent == 0xffffffffu) { return motionTurns(motionBack(motionRootQ), is - motionRootAt) / (motionS * motionF(motionR + 1u)) - rest / motionF(motionR + 1u); }
  let po = motionR + 8u + parent * 16u; let P = motionBoneOf(motionRows + motionHead + parent * 2u, parent); let d = motionTurns(motionBack(P.q), is - P.at) / (P.size * motionS) - (rest - motionV3(po)); return motionTurns(motionBack(motionV4(po + 4u)), d) / (motionF(po + 12u) * motionF(motionR + 1u));
}
fn motionTurnsTo(b: u32, q: vec4f, w: f32, over: bool, rides: bool, lain: bool) -> vec4f {
  var to = q;
  if (over || w < 1.0) {
    let was = motionHeld(b, over && rides, lain); let base = select(was, vec4f(0.0, 0.0, 0.0, 1.0), over);
    if (w < 1.0) { to = normalize(mix(base, motionNear(base, q), w)); }
    if (over) { to = select(2.0 * to, motionMul(was, to), dot(was, was) > 0.0); }
  }
  return to;
}
// A BONE UNDER ITS PARENT AS THE PARENT NOW IS (p0: as the going left it, p1: as it is, both by its joint or by its rows: motionLain; the first bone's: nought, size 1, no turn; a limb's second bone's: its first, its end's: its second): carried as it lay (was), then what is laid on it (turn, moved, grown: rows 4 to 6, or nought). motionQ: bone motionQOf - 1's rest turn.
fn motionUnder(b: u32, was: MotionBone, p0: MotionBone, p1: MotionBone, turn: vec4f, moved: vec4f, grown: vec4f) -> MotionBone {
  let o = motionR + 8u + b * 16u;
  // (a parent a key sizes: it is as much larger, and lies as much further along each way)
  let wider = p1.size / p0.size; let longer = p1.long / p0.long; let back = motionBack(p0.q); let moves = dot(moved.xyz, moved.xyz) > 0.0; let d = motionTurns(back, was.at - p0.at) / p0.size;
  var at = p1.at + p1.size * motionTurns(p1.q, vec3f(d.x, d.y * longer, d.z));
  // (A BONE NO TURN IS LAID ON LIES ON ITS PARENT AS IT LAY, turned as the parent has since, then by a turn kept over it: its rig is read for what is laid)
  let long = dot(turn, turn); let turns = long > 0.0 && long < 2.0; var pq = p1.q; var q = vec4f(0.0, 0.0, 0.0, 1.0);
  if (turns || moves) {
    let parent = motionData[o + 3u]; var ws = p1.size;
    if (parent == 0xffffffffu) { pq = motionRootQ; } else { let po = motionR + 8u + parent * 16u; q = motionQ; if (parent + 1u != motionQOf) { q = motionV4(po + 4u); } if (moves) { ws *= motionF(po + 12u); } }
    if (moves) { at += ws * motionTurns(pq, motionS * motionTurns(q, moved.xyz * motionF(motionR + 1u))); }
  }
  if (!turns) { pq = p1.q; q = motionMul(back, was.q); }
  q = motionMul(pq, q);
  if (long > 0.0) { let Q = motionV4(o + 4u); motionQ = Q; motionQOf = b + 1u; if (!turns) { q = motionMul(q, Q); } q = motionMul(motionMul(q, turn), motionBack(Q)); }
  return MotionBone(at, normalize(q), was.size * wider * (grown.x + 1.0), was.long * longer * (grown.y + 1.0) / (grown.x + 1.0));
}
var<private> motionQ: vec4f; var<private> motionQOf: u32;
// THE WHOLE BODY GIVES. A point P, on bone b0 or carried by it, is asked to move by d. The joints from b0 up turn and the first bone moves by the least movement of the body's mass that gives it (Gauss's least constraint): a joint whose load has inertia I about it turns by (r x L) / I, r from the joint to P, and the first bone by L, the body's mass being 1, where (1 + the sum of (r.r 1 - r r') / I) L = d. I: its rig's, as the body rests (motion.js, A RIG'S MASS): a blow reads the one of all a joint carries where it lies (the first bone's in the last row's fifth word; the last bone has one), a reach the lighter one. -> L.
// far > 0: P IS ASKED ONLY NEARER a place far along d, by d's length (an arm's first joint, to within its reach of what its hand is asked to). That is one bound and not three, so the body gives where it is lightest: toward a thing below it the trunk leans and the first bone hardly sinks. AND THE BODY STAYS OVER ITS FEET, by as much as a foot stands (stood): its weight goes no way along the ground, two bounds more, so what the trunk carries ahead the first bone takes back, and a lean that would tip it is a bend of the knees (s: a joint's load's weight times where it lies from the joint; M: the weight the first bone moves: the rig's, its first row's last word). The three by their cofactors: A00 = 1 + the sum of (r x n)^2 / I, A0i = M n.i + the sum of (s x i).(r x n) / I, Aij = M M where i is j + the sum of (s x i).(s x j) / I, i and j the two ways along the ground; the first bone moves by lambda n + M mu and a joint turns by (lambda r x n + s x mu) / I. A turn so large is no straight line, so how much of that answer is looked for on the body as it would lie, each joint turned no further than its rig swings it: five looks, each a secant's step from the last two or half way back to the nearest, and the nearest of them is given.
fn motionGives(b0: u32, P: vec3f, d: vec3f, far: f32, stood: f32) -> vec3f {
  let G = motionData[motionR + 5u]; let s2 = dot(motionS, motionS) / 3.0; let by = length(d); let n = d / max(by, 1.0e-9); let rope = far > 0.0; let last = select(1u, 6u, rope); let tail = G + motionData[motionR] * 8u;
  var m0 = vec3f(1.0, 0.0, 0.0); var m1 = vec3f(0.0, 1.0, 0.0); var m2 = vec3f(0.0, 0.0, 1.0); var e = vec3f(0.0); var L = e; var mu = e; var L1 = e; var mu1 = e; var M = 0.0; var p = P; var much = 1.0; var look = vec4f(0.0, by, 0.0, by);
  for (var turn = 0u; turn <= last; turn++) {
    var up = b0; p = P;
    for (var a = b0; a != 0xffffffffu; a = up) {
      up = motionData[motionR + 8u + a * 16u + 3u]; var gi = G + a * 8u; if (!rope) { if (a == 0u) { gi = tail - 4u; } else if (gi + 8u != tail) { gi += 7u; } } let g = motionF(gi); let B = motionBoneOf(motionRows + motionHead + a * 2u, a); let r = P - B.at; let k = 1.0 / max(g * s2, 1.0e-9); let rr = dot(r, r); let s = motionTurns(B.q, motionS * motionV3(G + a * 8u + 4u));
      if (turn == 0u) {
        // (nearer: m0 is A00, A01, A02 and e is A11, A12, A22, each less the first bone's own; the last joint walked is the first bone)
        if (rope) { let u = cross(r, n); let i = vec3f(0.0, s.z, -s.y); let j = vec3f(s.y, -s.x, 0.0); m0 += k * vec3f(dot(u, u), dot(i, u), dot(j, u)); e += k * vec3f(dot(i, i), dot(i, j), dot(j, j)); M = motionF(G + 7u); }
        else { m0 += k * (vec3f(rr, 0.0, 0.0) - r.x * r); m1 += k * (vec3f(0.0, rr, 0.0) - r.y * r); m2 += k * (vec3f(0.0, 0.0, rr) - r.z * r); }
        continue;
      }
      let x = k * (cross(r, L) + cross(s, mu));
      if (turn < last) { let t = length(x); if (t > 1.0e-9) { p = B.at + motionTurns(motionAbout(x / t, min(t, motionF(G + a * 8u + 1u))), p - B.at); } continue; }
      let bit = motionBit(a); let at = motionLays(a, bit, motionLaidOn(a, bit)) + 2u; let gave = skeletons[at]; skeletons[at] = vec4f(gave.xyz + x, gave.w);
    }
    if (turn == 0u) {
      if (rope) {
        let A01 = m0.y + M * n.x; let A02 = m0.z + M * n.z; let A11 = e.x + M * M; let A12 = e.y; let A22 = e.z + M * M;
        let C0 = A11 * A22 - A12 * A12; let C1 = A02 * A12 - A01 * A22; let C2 = A01 * A12 - A02 * A11;
        // (mu by as much as a foot stands, and lambda made whole for it: nearer by all that is asked whatever stands)
        mu1 = vec3f(C1, 0.0, C2) * (clamp(stood, 0.0, 1.0) * by / max(m0.x * C0 + A01 * C1 + A02 * C2, 1.0e-12)); L1 = n * ((by - A01 * mu1.x - A02 * mu1.z) / m0.x); L = L1; mu = mu1;
      }
      // (the matrix is symmetric and no less than 1 along any way: its inverse by its cofactors)
      else { let c0 = cross(m1, m2); L = vec3f(dot(c0, d), dot(cross(m2, m0), d), dot(cross(m0, m1), d)) / dot(m0, c0); }
    } else if (turn < last) {
      // (look: how much of the answer the last look took and how far short it left P, then the nearest look's)
      let short = distance(P + n * far, p + L + M * mu) - (far - by); var next = look.z;
      if (abs(short) < abs(look.w)) { look.z = much; look.w = short; next = clamp(much - short * (much - look.x) / (short - look.y), 0.0, 2.0 * much); } else { next = 0.5 * (look.z + much); }
      if (turn + 1u == last) { next = look.z; }
      look.x = much; look.y = short; much = next; L = L1 * much; mu = mu1 * much;
    }
  }
  return L + M * mu;
}
// AN END ASKED FURTHER THAN ITS LIMB REACHES asks its first joint, as its dry turn brought it, nearer by the shortfall, of the whole body: a hand reaches to its palm (palm.js), one asked to a thing (lies) to its wrist. ONLY ONE ASKED TO A THING IS ASKED NEARER ALONE (motionGives' far), so that the trunk leans and bows to it as a person reaches; one a motion asks to a place of its body's own box moves that joint by the shortfall whole, three bounds, as a blow moves a place: the body goes after it as one piece, and a pose that keys a hand lower than the arm is long leans nobody. THE FEET THAT STAND: a foot no motion asks elsewhere or takes is kept where the pose left it (its share: its limb's second bone's row), and the first bone gives no further than such a leg reaches: one that gave nothing reads no leg.
// A BLOW asks the place struck to move as far as it has gone since: knocked at v, it comes back as a critically damped spring of motionDies' rate w: v t e^(-w t), nothing kept across frames. The limbs', the blows, then the feet. -> the first bone's move; w: gave
fn motionGiven(first: Thing, limbs: u32, limbsAt: u32, own: vec4u, lies: vec4u, R: u32, kept: u32, n: u32, spoke: u32) -> vec4f {
  var shift = vec3f(0.0); var gave = 0.0; var top = 0u; var sum = 0.0; var most = 0.0; var h = first; let pull = length(motionPulls()); var nj = 0u; var summed = false;
  // (stood: the most any leg's foot is kept, as the last frame left it)
  var stood = 0.0; for (var j = 0u; j < limbs; j++) { let lo = limbsAt + j * 8u; if (motionData[lo + 3u] == 1u) { stood = max(stood, skeletons[${l}].x); } }
  loop {
    let legs = nj >= limbs; let limbed = !legs || !has(h); if (limbed && legs && !(nj < 2u * limbs && dot(shift, shift) > 0.0)) { break; }
    var bone = 0u; var P = vec3f(0.0); var d = P; var along = 0.0; var lo = 0u; var reads = false; var asks = vec4f(0.0); var then = h;
    if (limbed) { if (legs || ((spoke >> min(nj, 31u)) & 1u) != 0u) {
      lo = limbsAt + (nj - select(0u, limbs, legs)) * 8u; let mine = ${l}; let se = kept + 1u + ${p} * 8u;
      if (legs) { asks.w = skeletons[mine].x; } else { asks = skeletons[se + 7u]; if (motionData[lo + 3u] == 1u) { skeletons[mine].x = (1.0 - asks.w) * (1.0 - skeletons[se + 6u].z); } }
      reads = asks.w > 0.0; }
    } else {
      let g = h; then = motion_knock_next(g); bone = u32(motion_knock_bone(g)); let t = camera.time - motion_knock_since(g); let long = motionF(motionData[R + 5u] + bone * 8u + 2u) * motionS.y;
      reads = bone < n && t > 0.0 && long > 0.0 && pull > 0.0; if (reads) { d = motion_knock_v(h) * (t * exp(-motionDies(pull, long) * t)); }
    }
    var w0: MotionBone; var w1: vec3f; var w2: vec3f; var gives = reads && !limbed;
    if reads { for (var c = 0u; c < select(1u, 3u, limbed); c++) { let b = select(bone, motionData[lo + c], limbed); let was = motionBoneOf(motionRows + motionHead + b * 2u, b); if c == 0u { w0 = was; } else if c == 1u { w1 = was.at; } else { w2 = was.at; } } }
    if (gives) { P = w0.at + w0.size * motionTurns(w0.q, motionS * motion_knock_at(h)); }
    else if (reads) {
      let upper = distance(w1, w0.at); let lower = distance(w2, w1);
      if (legs) { let off = w0.at + shift - w2; let far = length(off); let reach = upper + lower; if (far > reach) { shift -= off * (asks.w * (far - reach) / far); } }
      else {
        let u = motionData[lo]; let came = skeletons[kept + 4u + u * 8u]; P = select(w0.at, came.xyz, came.w != 0.0); let to = asks.xyz - P; let far = length(to); var short = far - upper - lower; let bit = motionBit(nj); let palm = motionPalm(R, lo, motionS, asks.w); skeletons[kept + 1u + ${p} * 8u].w = palm; let lain = any((lies & bit) != vec4u(0u)); short -= palm * (1.0 - select(0.0, min(skeletons[kept + 2u + ${p} * 8u].w / max(asks.w, 1.0e-6), 1.0), lain));
        if short > 0.0 && !any((own & bit) != vec4u(0u)) { let by = asks.w * short; sum += by; most = max(most, by); d = to * (by / far); along = select(0.0, far, lain); bone = motionData[R + 8u + u * 16u + 3u]; top = max(top, bone + 1u); gives = true; }
      }
    }
    if (limbed) { nj++; } else { h = then; }
    if (gives) { shift += motionGives(bone, P, d, along, stood); gave = 1.0; }
    // (limbs that ask the body do not add: it goes by their mean, weighed by how far each asks)
    if nj == limbs && !summed { summed = true; if sum > most { let part = most / sum; shift *= part; for (var b = 0u; b < top; b++) { let s = kept + 3u + b * 8u; skeletons[s] = vec4f(skeletons[s].xyz * part, skeletons[s].w); } } }
  }
  // WHAT HANGS FREE GOES WITH A BODY THAT GIVES AND DOES NOT TURN WITH IT. A limb no motion asks and no ground keeps is carried by its first joint and keeps its own way while the joints over it turn: the least movement of its own mass, as of the body's. An arm hangs as it hung while the trunk leans. (free: by as much as it is asked or kept it is its asker's)
  if (gave != 0.0) { for (var j = 0u; j < limbs; j++) {
    let lo = limbsAt + j * 8u; let kind = motionData[lo + 3u]; if (kind > 1u) { continue; }
    var free = 1.0; if (((spoke >> min(j, 31u)) & 1u) != 0u) { free = 1.0 - skeletons[kept + 8u + ${p} * 8u].w; } if (kind == 1u) { free *= 1.0 - skeletons[${l}].x; }
    var back = vec3f(0.0); if (free > 0.0) { for (var a = motionData[R + 8u + motionData[lo] * 16u + 3u]; a != 0xffffffffu; a = motionData[R + 8u + a * 16u + 3u]) { if (motionLaidOn(a, motionBit(a))) { back += skeletons[kept + 3u + a * 8u].xyz; } } }
    if (dot(back, back) > 0.0) { let u = motionData[lo]; let bit = motionBit(u); let s = motionLays(u, bit, motionLaidOn(u, bit)) + 2u; skeletons[s] = vec4f(skeletons[s].xyz - free * back, skeletons[s].w); }
  } }
  return vec4f(shift, gave);
}
// (a run of bones carried whole, five read before one is stored: a read behind a store waits)
fn motionCarry(rows: u32, start: u32, count: u32, D: vec4f, T: vec3f) {
  for (var i = 0u; i < count; i += 5u) {
    let at = rows + (start + i) * 2u;
    var T0 = skeletons[at]; var A0 = skeletons[at + 1u];
${[1,2,3,4].map(e=>`    var T${e}: vec4f; var A${e}: vec4f; if (i + ${e}u < count) { T${e} = skeletons[at + ${2*e}u]; A${e} = skeletons[at + ${2*e+1}u]; }`).join(`
`)}
    for (var c = 0u; c < 5u && i + c < count; c++) { skeletons[at + 2u * c] = vec4f(T + motionTurns(D, T0.xyz), T0.w); skeletons[at + 2u * c + 1u] = motionMul(D, A0); ${[`T`,`A`].map(e=>[0,1,2,3].map(t=>`${e}${t} = ${e}${t+1};`).join(` `)).join(` `)} }
  }
}
// A HAND'S FINGERS GO OVER WHAT THEY REACH THE EDGE OF (fold: how it lies on a thing: its limb's first bone's rows 4 to 7 behind its turn, the last's w 2): a finger is a line laid on the face, then down its edge, then under it (past: where its joint is on that line, from the face's edge), and each joint takes of a quarter turn at a corner as much as its own bone goes past it, of what is left of it. The thumb goes at its first joint, at its own edge. A motion that turns a finger has its hand's fingers. -> whether it folds any (B: the hand as it lies, D: its turn since the going left it, wr: its joint at rest; hand: motion.js handOf)
fn motionFolds(hand: u32, R: u32, rows: u32, B: MotionBone, D: vec4f, S: vec3f, wr: vec3f, fold: u32) -> bool {
  let L3 = skeletons[fold + 3u]; if (L3.w != 2.0) { return false; }
  let at = hand + 8u + 2u * motionData[hand + 6u]; let count = motionData[at]; let thumb = motionData[hand + 1u]; let L0 = skeletons[fold]; let L1 = skeletons[fold + 1u]; let L2 = skeletons[fold + 2u];
  for (var f = 0u; f < count; f++) {
    let o = at + 1u + 3u * f; let j0 = motionData[o]; let j1 = motionData[o + 1u]; let j2 = motionData[o + 2u]; let two = j1 != 0xffffffffu; let three = j2 != 0xffffffffu; let is = j0 == thumb;
    var p0: vec3f; var p1: vec3f; var p2: vec3f; for (var c = 0u; c < 3u; c++) { let p = S * motionV3(R + 8u + select(select(j0, j1, two && c == 1u), j2, three && c == 2u) * 16u); if (c == 0u) { p0 = p; } else if (c == 1u) { p1 = p; } else { p2 = p; } }
    let a0 = skeletons[rows + j0 * 2u + 1u]; let a1 = skeletons[rows + select(j0, j1, two) * 2u + 1u]; let a2 = skeletons[rows + select(j0, j2, three) * 2u + 1u];
    let r = B.size * (p0 - wr); let line = select(L0.xyz, L1.xyz, is); let hinge = motionTurns(B.q, cross(line, L2.xyz)); let l0 = select(select(L0.w, B.size * distance(p1, p0), two), length(r), is); let l1 = select(l0, B.size * distance(p2, p1), three);
    var past = select(dot(r, L0.xyz) - L0.w - L1.w, dot(r, L1.xyz) - L2.w, is) + l0; var edge = clamp(past / l0, 0.0, 1.0); var under = 0.0;
    var q = B.q; var lay = B.at + motionTurns(q, r); var from = p0;
    for (var c = 0u; c < select(1u, select(2u, 3u, three), two); c++) {
      let p = select(select(p0, p1, c == 1u), p2, c == 2u); lay += B.size * motionTurns(q, p - from); from = p;
      if (c != 0u && !is) { past += l1; let was = edge; edge += (1.0 - edge) * clamp(past / l1, 0.0, 1.0); under += was * (1.0 - under) * clamp((past - L3.x) / l1, 0.0, 1.0); }
      q = motionFolded(D, select(select(a0, a1, c == 1u), a2, c == 2u), hinge, edge + under, B.q, L3.y); motionRowed(rows + select(select(j0, j1, c == 1u), j2, c == 2u) * 2u, lay, q, B.size, p);
    }
  }
  return count != 0u;
}
// (a finger's bone as it lay on its hand, and by as much as the hand is laid so far round the hinge)
fn motionFolded(D: vec4f, A: vec4f, hinge: vec3f, by: f32, hand: vec4f, held: f32) -> vec4f { let lay = motionMul(D, normalize(A)); return normalize(mix(lay, motionNear(lay, motionMul(motionAbout(hinge, 1.5707963 * by), hand)), held)); }
fn motionRowed(row: u32, at: vec3f, q: vec4f, size: f32, rest: vec3f) { skeletons[row] = vec4f(at - size * motionTurns(q, rest), size); skeletons[row + 1u] = q; }
// A BODY IS A GROUP: a group's threads run what any of them runs, and groups run side by side.
@compute @workgroup_size(1) fn motionSays(@builtin(workgroup_id) w: vec3u, @builtin(num_workgroups) ws: vec3u) { motionLaysOver(w.x + w.y * ws.x); }
${laysOver(`motionLaysOver`,!1)}${laysOver(`motionLaysTouching`,!0)}`;export{h as i,a as n,o as r,s as t};