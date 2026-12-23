import"./rolldown-runtime-DJQ7bB_9.js";import{T as e,_ as t,s as n,w as r,y as i}from"./motion-B1SslbrT.js";import{D as a}from"./people-worker-ovTFp0e_.js";const o={rig:`u32`,first:`u32`,own:`u32`,said:`u32`,seat:`u8`,keeps:`u32`,stood:`u8`,apart:`u32`};having(`motion/said`);const s=[{label:`body pose overlays`,shader:`motionSays`,count:()=>n.said,awake:`motionAwake`,ahead:!0}],c=`kept + 8u + motionData[lo + 1u] * 8u`,l=`motionPlaceAt(at, select((track >> 9u) & 511u, pi, c == 1u) - 1u)`,u=`let dry = tb < top; let b = tb - select(top, 0u, dry);`,d=`let s = kept + 1u + b * 8u; let row = first + motionHead + b * 2u;`,f=`motionData[lo + 2u]`,p=`first + motionHead`,seat=(e,t,n)=>`var ${e} = motionHere(motionS * ${t}); if (has(onto)) { ${e} = vec3f(dot(${n}, motionX), dot(${n}, motionY), dot(${n}, motionZ)); }`,laysOver=(e,n,r=e=>n?``:e,i=e=>n?e:``,a=`  while (has(l) || has(p)) {
    let posing = !has(l); var at: MotionAt; var w = 0.0; var b = 0u; var till = 0u; var track = 0u; var lays = true; var whole = false; var t0 = 0u; var over = false; var turn: vec4f; var whose = vec2u(0u); var then = p; var ofs = 0u;
    if (posing) {
      let g = p; b = u32(motion_posed_bone(g)); w = clamp(motion_posed_weight(g), 0.0, 1.0); over = motion_posed_over(g) != 0.0; turn = motion_posed_turn(g); then = motion_posed_next(g);
      if (b < n) { till = b + 1u; let o = R + 8u + b * 16u; whose = motionLimbOf(motionData[o + 14u], motionData[o + 15u]);
        // A FOOT A GAME TIPS STANDS ON ITS SOLE'S END: how far under the floor its toes would lie, kept in its leg's second bone's row (y). The body comes up by the least of its legs', less what a motion has its first bone up, and each ankle by what its own is more: no knee bends for it
        let lo = limbsAt + (whose.x - 1u) * 8u; if (whose.y == 3u && (motionData[lo + 3u] & 1u) != 0u) { let Q = motionV4(o + 4u); let high = S.y * motionF(o + 1u) - foot; tips = true; skeletons[${c}].y = w * max(-high - motionTurns(motionMul(motionMul(Q, turn), motionBack(Q)), vec3f(0.0, -high, -0.116 * S.y)).y, 0.0); }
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
${i(`      if ((more & 0x3fe00u) != 0u) { moved.w += 1.0; }
`)}      skeletons[s + 5u] = moved; skeletons[s + 6u] = vec4f(grown.xyz, 1.0);
    }
    if (posing) { p = then; continue; }
${i(`    let ab = tb - top; var ai = 0u; if (walked && w > 0.0) { ai = (motionData[at.m + 8u + n + ab] >> 9u) & 511u; }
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
      if (${i(`lays && `)}((ofs >> min(j, 31u)) & 1u) == 0u) { continue; }
      let lo = limbsAt + j * 8u; let u = motionData[lo]; let eb = ${f}; let s = kept + 1u + eb * 8u;
      let track = motionData[t0 + eb]; let turns = (motionData[t0 + u] & 511u) != 0u; var pi = 0u; if (at.poled != 0u) { pi = (motionData[t0 + n + motionData[lo + 1u]] >> 18u) & 511u; }
      if (((track & 0x401ffu) | u32(turns) | pi) == 0u) { continue; }${i(` let bare = !lays && (track & 0x100000u) == 0u; if (bare && ((track & 0x40000u) == 0u || !has(onto))) { continue; }   // (bare: of a whole body's loop, which the poses lay: a paw, or a hand's place on a thing alone)`)}
      let ks = kept + 8u + u * 8u; let tip = skeletons[s + 7u]; let knee = skeletons[ks];
      let asked = (track & 0x40000u) != 0u; var free = 1.0 - skeletons[s + 6u].z;
      ${i(`if (!bare) { `)}if ((track & 511u) != 0u) { free *= 1.0 - w; }
      if (asked) { ${i(`let jb = motionBit(j); `)}if (nth < 24u && ((rides >> nth) & 1u) != 0u) { own |= ${n?`jb`:`motionBit(j)`}; }${i(` if (has(onto)) { lies |= jb; } if ((track & 0x100000u) != 0u) { skeletons[${c}].z = 1.0; skeletons[s + 6u].w = 1.0; spoke |= 1u << min(j, 31u); }`)} } else if (turns) { free *= 1.0 - w; }
      skeletons[s + 6u].z = 1.0 - free;${i(` }`)}
      // (its end, and which way a motion points its knee or elbow: its first bone's row. A motion that turns that bone and asks nothing of its end takes both back from those under it)
      for (var c = 0u; c < select(1u, 2u, poled${i(` && !bare`)}); c++) {
        let row = select(s + 7u, ks, c == 1u); var asks = select(tip, knee, c == 1u);
        if (select(asked, pi != 0u, c == 1u)) { ${n?`let ask = ${l}; if (c == 0u) { if (has(onto) && all(abs(ask) <= vec3f(0.5001))) { skeletons[s + 1u] = vec4f(ask, w); skeletons[${c} - 1u].z = f32(l.at); } else { skeletons[s + 1u].w *= 1.0 - w; } } let far = motionSpot(ask, onto) - motionO; ${seat(`to`,`ask`,`far`)}`:`let to = motionAsked(l, ${l}, motionO, motionX, motionY, motionZ, motionS);`} asks = vec4f(select(mix(asks.xyz, to, w), to, asks.w == 0.0), asks.w + w * (1.0 - asks.w)); }
        else if (turns && !asked) { asks.w *= 1.0 - w; }
        ${i(`if (!bare) { `)}skeletons[row] = asks;${i(` }`)}
      }
    }
${i(`    }
`)}    l = motion_over_next(l); nth += 1u;
  }
`,s=`  ${r(`if (spoke << 1u) == 0u && limbs < 32u && !has(motion_said_knock(e)) { limbs = 0u; lies = motionHasDone; } var top = 0u; var `)}up = select(0.0, 1.0e9, tips); motionHasDone = vec4u(0xffffffffu);
  for (var j = 0u; j < limbs; j++) { let lo = limbsAt + j * 8u; if tips && (motionData[lo + 3u] & 1u) != 0u { up = min(up, skeletons[${c}].y); } if skeletons[kept + 8u + ${f} * 8u].w > 0.0 { var a = motionData[lo]; top = max(top, a + 1u); for (; a != 0xffffffffu; a = motionData[R + 11u + a * 16u]) { motionHasDone &= ~motionBit(a); } } }
`)=>`
fn ${e}(i: u32) {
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
  { let came = motionCame${t.includes(`motionCameBy`)?`By(k, R`:`(k`}, motionO, motionX, motionZ); motionRootQ = came.turn; motionRootAt = came.off; }
  let stands = motionUpright(k, motionY); let onAt = (motionData[R + 4u] & 0x40000u) != 0u; let foot = select(-0.5 * S.y, 0.0, onAt); let floor = motionRootAt.y + foot;
  for (var b = 128u; b < n; b++) { for (var c = 3u; c < 9u; c++) { skeletons[kept + b * 8u + c] = vec4f(0.0); } }
  // (apart: a limb its tool's pass lays by the eye, not under its parent (motion/body's apart, a bit its end bone: lib/avatar's arm of a hand that holds, in its player's own view) goes with no bone a game turns above it: its first bone is carried by none (bides), and a bone with one under it carries its own one by one. A motion that names a bone of the limb lays that bone)
  let apartOf = ${o.apart?`u32(motion_body_apart(k))`:`0u`}; var apart = vec4u(0u);
  for (var j = 0u; j < limbs * 8u; j += 8u) {
    let lo = limbsAt + j; let kind = motionData[lo + 3u];
    let lay = ${c}; let faced = !fresh && kind == 0u; var face = vec4f(0.0); if faced { face = skeletons[lay]; } for (var c = 0u; c < 3u; c++) { let b = motionData[lo + c]; let bit = motionBit(b); _ = motionLays(b, bit, motionLaidOn(b, bit)); motionHasDone |= bit; } let tip9 = ${f}; if (tip9 < 32u && ((apartOf >> tip9) & 1u) != 0u) { apart |= motionBit(motionData[lo]); }
    if (faced || kind == 1u) { skeletons[lay] = vec4f(f32(kind), face.yzw); }
  }
  // EACH MOTION OVER IT, then each bone the game poses: what its keys lay on each bone they name and of each limb whose end is asked.
  var own = vec4u(0u); var lies = own; var nth = 0u; var poled = false; var spoke = 0x80000000u; var tips = false;
  var l = motion_said_over(e); var p = motion_said_posed(e); let rides = u32(motion_said_own(e));
${r(a)}  // A LIMB WHOSE END IS ASKED: ITS FIRST BONE AND THOSE OVER IT HAVE A DRY TURN AHEAD OF THE BONES' (top: one past them): each as all laid on and over it brings it, no give, no limb (limbs: 0 where none is spoken of or struck)
${r(s)}  let none = MotionBone(vec3f(0.0), vec4f(0.0, 0.0, 0.0, 1.0), 1.0, 1.0); var shift = vec3f(0.0); var gone = false; var last = n; var L0 = none; var L1 = none;${i(` var top = 0u; var up = 0.0; var walked = false;`)}
  for (var tb = 0u; tb < top + n; tb++) {${i(`
    var hand: u32; var lo: u32; var bits: vec4u; var under: u32;
    if (walked) {`)}
    ${u}
    if tb == top {
      let given = motionGiven(motion_said_knock(e), limbs, limbsAt, own, lies, R, kept, n, spoke); shift = given.xyz; if (given.w != 0.0) { spoke = 0xffffffffu; }
      if tips { shift.y += max(up - max(motionPut(skeletons[${p}], skeletons[${p} + 1u], S * motionV3(R + 8u)).y - floor - S.y * motionF(R + 9u) + foot, 0.0), 0.0); }
      motionHasDone = vec4u(0u); motionHasWent = motionHasDone; motionAt = 0u; gone = dot(shift, shift) > 0.0; last = n;
    }
    let done = motionWord(motionHasDone${r(` | select(~motionHasLaid | lies, vec4u(0u), gone)`)}, b); if ((b < 128u) & ((done & 1u) != 0u)) { tb += countTrailingZeros(~done) - 1u; continue; }
    // (A THREAD WAITS FOR WHAT IT READS, NOT WHAT IT STORES: a bone nothing is laid on, or a limb's at limbs 0, is passed in runs till one has gone or the first gives, then by its rig's words, no rows)
    let bit = motionBit(b); let on = motionLaidOn(b, bit);${i(` if !on && !gone { continue; }`)}
    let o = R + 8u + b * 16u; let role = motionData[o + 14u]; let mark = motionData[o + 15u]; let parent = motionData[o + 3u]; ${r(`var `)}under = 0u;
    ${d} let kid = (mark & 4095u) - 1u;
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
    var give = vec4f(0.0); var turned = give; var moved = give; var grown = give; if (on) { give = skeletons[s + 2u]; grown = skeletons[s + 6u]; if (grown.w > 0.5) { turned = skeletons[s + 4u]; moved = skeletons[s + 5u]; } }${i(` let aimed = !dry && moved.w > 0.0;`)}
    let gave = length(give.xyz); var mb = 0u; var eb = 0u; var kind = 0u; var M6 = vec4f(0.0); var M7 = M6; var E6 = M6; var asks = M6;
    if (leads || rolls) { mb = motionData[lo + 1u]; eb = ${f}; kind = motionData[lo + 3u]; let m = kept + 7u + mb * 8u; let e = kept + 7u + eb * 8u; if (leads) { M6 = skeletons[m]; M7 = skeletons[m + 1u]; asks = skeletons[e + 1u]; } E6 = skeletons[e]; }
    // (a bone lies as the going left it unless something is laid on it, asked of it or moved its parent; a leg asked by its paw has its end laid on, in a pose the poses laid too: the touching text's, which takes the paw's ask)
    var stirs = carried || grown.w > 0.5 || gave > 1.0e-6 || give.w > 0.5 || (rolls && E6.w > 0.5);
    ${i(`var reach = false; `)}if (leads) { ${i(`reach = paw != 0u && M6.z > 0.0; `)}stirs = ${i(`reach || `)}stirs || M6.w > 0.5 || E6.w > 0.5; }
${i(`    hand = 0u; if part == 3u && paw != 0u && any(bits != vec4u(0u)) { hand = paw; }
`)}    if (!stirs) { motionHasDone |= bits; continue; }
    // A LIMB: where its end is asked, or a foot that stood is kept, and the bend that brings it there; its second bone's and end's turns are kept for theirs.
    let P = motionV3(o); let mine = kept + 8u + mb * 8u; var keeps = 0.0; var bends = 0.0; var legs = false; var points = vec4f(0.0);
    if (leads) {
      keeps = M7.x; bends = max(asks.w, keeps); legs = stands && bends < 1.0 && (kind & 1u) != 0u;
      if (${i(`!reach && `)}kind == 0u && M7.y > 0.0) { skeletons[mine] = vec4f(0.0); }
    }
    let limbed = leads && (bends > 0.0 || ${i(`reach || `)}legs);
    // ITS PARENT (as the going left it and as it is; the last laid: L0, L1), THE BONE (2), then its limb's asked here (3, 4: its second and end; a forearm's hand), each under the one before, behind it, not gone.
    // THE PARENT IS READ AHEAD OF THE LOOP: begun at its two reads by a select, an Adreno 642L and a 660 lay no limb a motion asks, and say nothing
    var was = none; var stood = none; var T = skeletons[row]; var A = skeletons[row + 1u]; skeletons[s] = T; skeletons[s + 1u] = A; var rest = P;
    var B = none; var M = none; var E = none; var c0 = none; var c1 = none; var next = b;
    if (parent == last && !bides) { c0 = L0; c1 = L1; } else if (parent != 0xffffffffu) { let rows = ${p} + parent * 2u; var pr = rows; if (carried) { pr = kept + 1u + parent * 8u; } let r1 = select(rows, pr, dry); c1 = motionLain(r1); c0 = c1; if (carried) { pr = select(pr, rows, dry); c0 = motionLain(pr); } } let p1 = c1;
    for (var c = 2u; c <= select(select(2u, 3u, rolls), 4u, limbed); c++) {
      if (c != 2u) { let at = kept + 5u + next * 8u; turned = skeletons[at]; moved = skeletons[at + 1u]; grown = skeletons[at + 2u]; let r = ${p} + next * 2u; T = skeletons[r]; A = skeletons[r + 1u]; rest = motionV3(R + 8u + next * 16u); }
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
${i(`        // (a hand asked to a place of a thing lies on it, by the last motion that asks it: what the walk kept, but where a dry turn had its end's rows. It goes from face to face over its motion's fade in: the second turn is the face it left)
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
${i(`        // (A LEG ASKED BY THE BONE ITS FOOT STANDS ON: that bone, which rides the limb with its foot, is what comes to the place)
        var toes = vec3f(0.0); if (kind == 1u && M7.z > 0.0) { toes = E.size * motionTurns(E.q, S * (motionV3(R - 8u + (motionData[lo + 7u] >> 16u) * 16u) - motionV3(R + 8u + eb * 16u))); }
        if (held > 0.0) { palm *= 1.0 - share; ask = mix(ask, touch.at - touch.half * motionTurns(normalize(mix(E.q, motionNear(E.q, touch.q), loose)), touch.f0), share); }
        // (one its arm does not reach is turned to it from where its wrist comes, fingers let hang)
        let away = ask - B.at; let long = length(away); let reached = distance(M.at, B.at) + distance(E.at, M.at);
        if (on && long > reached) {
          let way = motionWay(touch.at - B.at - away * (reached / long), touch.f); touch.q = motionMul(motionFromTo(touch.f, way), touch.q); let by = smoothstep(0.0, touch.half, long - reached); touch.f = way; touch.far += by; touch.side += by;
        }`)}
        let to = mix(mix(vec3f(mix(E.at.x, stood.at.x, stays), E.at.y + sunk, mix(E.at.z, stood.at.z, stays))${i(` + toes`)}, ask, much), stood.at${i(` + toes`)}, keeps);
        if (much > 0.0 || distance(to, E.at) > 1.0e-5) {
          if (poled) { points = skeletons[s + 7u]; }
          let ${n?`led`:`bent`} = motionBends(B.at, M.at, E.at + palm * motionWay(E.at - M.at, vec3f(0.0, -1.0, 0.0))${i(` + toes`)}, to, B.q, M.q, motionTurns(B.q, motionV3(lo + 4u)), ${n?`max(bends, held)`:`bends`}, points);
${i(`          // (its elbow goes out or in for how the hand lies on what it touches, as strains the arm least: lib/hands)
          var lifts = vec4f(0.0, 0.0, 0.0, 1.0);
          if (on) {
            let way = motionWay(to - B.at, vec3f(0.0, -1.0, 0.0)); let knee = motionTurns(motionMul(led[0], motionBack(B.q)), M.at - B.at); let aa = dot(knee, way); let off = knee - way * aa; let side = select(1.0, -1.0, motionSide(lo) > 0.0); let m = vec3f(side, 1.0, 1.0);
            let a = way * m; let h = motionWay(off, vec3f(0.0, 0.0, -1.0)) * m; let face = motionTurns(touch.q, touch.m0) * m; lifts = motionAbout(way, side * lain * (1.0 - points.w) * handElbow(a.x, a.y, a.z, h.x, h.y, h.z, aa, length(off), min(distance(to, B.at), reached) - aa, face.x, face.y, face.z));
          }
          let bent = array<vec4f, 2>(normalize(motionMul(lifts, led[0])), normalize(motionMul(lifts, led[1])));
`)}          // (the end keeps its turn on the second bone, but a foot that stood, which lies as the going laid it, or a hand on a thing)
          var carried = motionMul(motionMul(bent[1], motionBack(M.q)), E.q); if (sunk > 0.0) { carried = normalize(mix(E.q, motionNear(E.q, stood.q), stays)); }${i(` if (on) { carried = normalize(mix(carried, motionNear(carried, touch.q), lain)); }`)}
          B.q = bent[0];
          skeletons[kept + 4u + mb * 8u] = bent[1]; skeletons[kept + 3u + mb * 8u].w = 1.0;
          skeletons[kept + 4u + eb * 8u] = normalize(mix(carried, motionNear(carried, stood.q), keeps)); skeletons[kept + 3u + eb * 8u].w = 1.0;
          ${i(`if (on) { skeletons[s + 4u] = vec4f(touch.f0, touch.half); skeletons[s + 5u] = vec4f(touch.t0, touch.far); skeletons[s + 6u] = vec4f(touch.m0, touch.side); skeletons[s + 7u] = vec4f(touch.deep, lain, 0.0, 2.0); }   // (its fingers are laid at its own turn)`)}
        }
    }
    // (A FOREARM ROLLS AS ITS HAND IS TURNED, whatever is laid on either: palm.js. The hand keeps its turn)
    else if (rolls) {
      let hs = kept + 1u + eb * 8u; var hand = M.q; if (skeletons[hs + 2u].w > 0.5) { hand = skeletons[hs + 3u]; }
      B.q = motionRolls(p1.q, B.q, hand, motionWay(motionS * (motionV3(R + 8u + eb * 16u) - P), vec3f(0.0, -1.0, 0.0))); skeletons[hs + 3u] = hand; skeletons[hs + 2u].w = 1.0;
    }
    // AN AIM: its front turns the least way toward the place asked, by the motion's share, no further than its rig swings it, by nothing as the place passes behind: no bone snaps across.
${i(`    L0 = was; L1 = B; if (aimed) { l = motion_said_over(e); }
    }
${a}    if (!walked) {
${s}      walked = true; tb--; continue;
    }
    ${u} let bit = motionBit(b); ${d} let P = motionV3(R + 8u + b * 16u); let B = L1; let was = L0;`)}
    motionHasWent |= bit; gone = true;
    motionPuts(select(row, s, dry), B.at, B.q, B.size, B.long, S * P); last = b; L0 = was; L1 = B; if dry { skeletons[s + 3u] = vec4f(B.at, 1.0); }
    ${i(`let D = motionMul(B.q, motionBack(was.q)); if (hand != 0u && motionFolds(hand, R, ${p}, B, D, S, S * P, kept + 5u + motionData[lo] * 8u)) { motionHasDone |= bits; }\n    else `)}if (any(bits != vec4u(0u)) && !any((bits & apart) != vec4u(0u)) && abs(B.size - was.size) < 1.0e-4 * was.size && abs(B.long - was.long) < 1.0e-4) {
      ${r(`let D = motionMul(B.q, motionBack(was.q)); `)}let T = B.at - motionTurns(D, was.at); let runs = motionData[under + 4u]; motionHasDone |= bits;
      for (var r = 0u; r < runs; r++) { motionCarry(${p}, motionData[under + 5u + r * 2u], motionData[under + 6u + r * 2u], D, T); }
    }
  }
  // (motion.js, IT IS SHOWN)
  skeletons[first].z = motion_body_seat(k); skeletons[first + 6u].w = f32(n);
}
`;`${a.wgsl}${i.wgsl}${[1,2,3,4].map(e=>`    var T${e}: vec4f; var A${e}: vec4f; if (i + ${e}u < count) { T${e} = skeletons[at + ${2*e}u]; A${e} = skeletons[at + ${2*e+1}u]; }`).join(`
`)}${[`T`,`A`].map(e=>[0,1,2,3].map(t=>`${e}${t} = ${e}${t+1};`).join(` `)).join(` `)}${laysOver(`motionLaysOver`,!1)}${laysOver(`motionLaysTouching`,!0)}`,e?e[0]=()=>s[0].ran:on(`tick`,()=>{s[0].ran&&r()});