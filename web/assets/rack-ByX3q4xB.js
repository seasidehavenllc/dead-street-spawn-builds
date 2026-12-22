import"./rolldown-runtime-DBHOpjJR.js";var e=[`Shirts`,`Vests`,`Pants`,`Boots`,`Head`,`Face`,`Gloves`],t=[[`Woodland`,`64734c`,`303d32`,`a49360`],[`Dune`,`c8aa76`,`846645`,`ecdaa9`],[`Frost`,`dee2d9`,`748693`,`adbfc5`],[`Night`,`373f49`,`1c202b`,`626c75`],[`Marsh`,`566854`,`263f39`,`9caa79`],[`Clay`,`ac7250`,`623e33`,`d5ad79`],[`Slate`,`747d83`,`424954`,`bbbcae`],[`Jungle`,`51724a`,`23382c`,`95904d`],[`Khaki`,`a09667`,`645940`,`d7c899`],[`Coast`,`4d6e77`,`233845`,`9ab2ac`],[`Ranger`,`767b52`,`424932`,`c0ae80`],[`Storm`,`485466`,`242e3a`,`8d9b9e`],[`Birch`,`abb199`,`565e50`,`e2dfc5`],[`Basalt`,`565354`,`302f33`,`978778`],[`Sage`,`869273`,`465643`,`c5cca6`],[`Dust`,`977956`,`594834`,`bea785`]],cloth=(e,n,r)=>{let[i,...a]=t[e%16];return[i+` `+n,...a,r]},cards=e=>e.split(`
`).map(e=>{let[t,n]=e.split(`:`);return[t,...n.split(` `)]}),n=[`None`,`78817a`,`303835`,`e8ce94`],r=[Array.from({length:25},(e,t)=>cloth(t,[`BDU`,`field shirt`,`parka`,`combat zip`,`smock`,`rolled BDU`,`field jacket`,`fatigues`,`patrol`,`deck jacket`,`utility`,`softshell`,`scout`,`crew`,`fatigues`,`field coat`,`sleeve tee`,`range tee`,`base layer`,`thermal`,`patrol tee`,`camp shirt`,`polo`,`training tee`,`PT tank`][t],t===24?`none`:[16,17,20,22,23].includes(t)?`short`:[5,8,12,14,21].includes(t)?`elbow`:`long`)),Array.from({length:30},(e,t)=>cloth(t,t<16?[`cargo`,`desert`,`overpants`,`assault`,`ripstop`,`patrol`,`urban`,`fatigues`,`field`,`marine`,`combat`,`shell`,`scout`,`guard`,`patrol`,`utility`][t]:t<24?`knee guards`:`field cargos`,.14)),cards(`Trail combat:775940 382f29 b99766
Sand patrol:c3a678 796244 e5c997
Arctic gaiters:dadcd4 505964 959e9e
Black service:292b2b 15191c 6d716d
Jungle boots:4f5a38 232921 9b9366
Coyote mid:ad7953 523729 ddb580
Slate trek:5b656c 282e33 a7b8b2
Olive jump:757451 3c3a2e c0aa80
Ruck lows:494039 1f2022 ac8c63
Deck boots:414e5f 212632 8e9aa4
Tracker:92724d 4d3828 b89868
Glacier:adb5b6 303a43 f4eedc
Desert hiker:c99e6d 754f39 f1cc90
Flight boots:363033 161b1b 897c68
Mud gaiters:4a4d34 262919 868a63
Forest march:51604d 2c362e 8d9b67
Ash zip:696663 393732 a59c8d
Mountain:72543f 352d26 d4a768`).map((e,t)=>[...e,[5,4,7,5,6,3,4,6,2,5,4,7,3,6,7,5,4,6][t]]),[...cards(`Patrol helmet:6c7653 303b31 c5b185
Radio headset:454d3b 202923 bca873
Watch cap:414831 272e22 968762
Boonie brim:7c865a 414936 b9af7e
Sand helmet:c4a379 645338 eddcaf
Crew comms:35383e 20212a 8baba9
Ranger beret:395645 1a3025 d3b775
Polar helmet:dce4e0 536166 9baeb6
Field cap:858154 464a36 c5bb82
Flight helmet:626e7a 25313a 8fc4c6
Medic helmet:e4e1cc 6f7467 c44332
Desert boonie:b99b6b 736142 e4cf97
Night helmet:3c444c 1d232c 97a599
Airborne beret:863845 352931 d0b578
Head wrap:796e51 433e31 baa37b
Scrim helmet:4e633f 273d32 98a369
Signal helmet:596551 28342e e5a952`),[`Bare head`,...n.slice(1)]],[[`Clear face`,...n.slice(1)],...cards(`Smoke goggles:282d2b 3d5461 b1cdca
Amber goggles:453828 b86129 ffd07b
Glacier goggles:262f38 227887 96e6e3
Night visor:161c22 36404c 8299a4
Range glasses:63563d 755133 ffe1a0
Field gaiter:6d794e 394333 a49d72
Dust mask:b49a74 584737 ddce9c
Polar wrap:ccd3d1 667582 9ea9ac
Recon set:343933 212825 e5ae56`)],[[`Bare hands`,...n.slice(1)],...cards(`Scout half:464b35 242c1d 999772
Impact:47443a 262826 8b8264
Snow guard:d8dcd2 657175 a8bab9
Hard shell:716247 393731 c1a077
Grip gloves:494d45 292926 808676
Goatskin:b88e5e 5c4430 e3c79c
Mesh half:747753 363d2c b3ac79
Field gauntlet:3e4b3d 242d28 9fa47d
Deck grip:374855 17232e 749395
Rigger:807054 494331 c3b182
Recon wraps:576242 232d26 b3a584
Cold weather:a7aca2 4a5758 e4dfca`)],[...cards(`Patrol carrier:505940 2c342b a2a17b
Sand rig:ac8b5e 654d35 ddc291
Arctic vest:bcc6c3 606f76 f4f2dc
Low profile:333938 1b211f 77857d
Medic harness:797d57 41442e e5dfc4
Radio vest:5b6557 2e392f b4a87c
Chest webbing:977a54 4e402e d4b988
Marine carrier:495963 222f38 98aeb6
Expedition:736048 392f25 c89b62`),[`No vest`,...n.slice(1)]]];r[0].push([`No item`,`323842`,`20252c`,`434952`,`none`]),r[1].push([`No item`,`323842`,`20252c`,`434952`,.14]),r[2].push([`No item`,`78817a`,`303835`,`e8ce94`,0]);function outfit(e,t,n,i=0,a=0,o=0,s=0,c=0,l=null){let u=``;if(l)for(let e of[0,4,5,6,7,8])u+=` `+l[e*5+Math.floor(c/5**e)%5];let d=r[0][e],f=r[1][t],p=r[2][n];return[{kind:`legs`,name:`studio pants `+t,tone:`#`+f[1],matter:`denim`,hem:`ankle`,fit:.14},{kind:`top`,name:`studio top `+e,tone:`#`+d[1],trim:`#`+d[2],sleeve:d[4],hem:`hip`,neck:`crew`,fit:.1},{kind:`shoes`,name:`studio shoes ${n} kit ${i} ${a} ${o} ${s} series ${c}${u}`,tone:`#`+p[1],tone2:`#`+p[2],top:`ankle`,matter:`leather`}].map(e=>JSON.stringify(e))}export{r as n,e as r,outfit as t};