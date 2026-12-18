import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
window.buildGuide=(canvas)=>{
const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'})
renderer.setSize(420,484,false);renderer.outputColorSpace=T.SRGBColorSpace
const scene=new T.Scene(),camera=new T.PerspectiveCamera(31,540/620,.05,50)
camera.position.set(0,.27,7.1);camera.lookAt(0,0,0)
function group(p,x=0,y=0,z=0){let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
const body=group(scene,0,-.29),head=group(body,0,.74),skin=0xb97048,hair=0x23191d,jacket=0xd2b899,shirt=0x161c2b,ice=0x53eaff
let mats=new Map()
function mesh(p,geo,c,x,y,z){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.72,...(c===ice?{emissive:ice,emissiveIntensity:.75}:{})}))
 let m=new T.Mesh(geo,mats.get(c));p.add(m);m.position.set(x,y,z);return m
}
const sphere=new T.SphereGeometry(1,32,24)
function ball(p,c,x,y,z,a,b=a,d=a){let m=mesh(p,sphere,c,x,y,z);m.scale.set(a,b,d);return m}
function box(p,c,x,y,z,a,b,d,r=.05){return mesh(p,new RoundedBoxGeometry(a,b,d,3,r),c,x,y,z)}
function line(p,c,pts,r=.018,loop=false){return mesh(p,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a)),loop),32,r,7,loop),c,0,0,0)}
ball(head,skin,0,.1,0,.663,.79,.607)
box(head,skin,0,-.102,.03,1.21,1.15,1.05,.48)
ball(head,0x432a24,0,-.372,.052,.597,.389,.517)
ball(head,skin,0,-.169,.139,.588,.51,.487)
ball(head,skin,0,-.118,.61,.088,.093,.078)
line(head,0x672f27,[[-.17,-.292,.618],[0,-.348,.633],[.17,-.292,.618]],.016)
ball(head,0x3b2525,.117,-.454,.547,.024)
let eyes=[],pupils=[]
for(const side of [-1,1]){
 ball(head,skin,.644*side,-.067,0,.099,.161,.091)
 ball(head,0x874533,.66*side,-.07,.066,.051,.089,.028)
 let eye=group(head,.247*side,.056,.566);eyes.push(eye)
 ball(eye,0xfff5e9,0,0,0,.124,.083,.038)
 let pupil=group(eye,0,0,.031);pupils.push(pupil)
 ball(pupil,0x362222,0,0,0,.064,.074,.027);ball(pupil,0x0e0d16,0,.004,.011,.046,.054,.022)
 ball(pupil,0xffffff,-.019,.035,.032,.016)
 line(head,hair,[[.104*side,.231,.552],[.27*side,.259,.516],[.424*side,.206,.432]],.036)
 let rim=group(head,.278*side,.06,.619);rim.rotation.y=side*.14
 line(rim,0x111523,[[-.235,.12,0],[-.17,.166,0],[.197,.154,0],[.236,.103,0],[.207,-.126,0],[.134,-.16,0],[-.158,-.156,0],[-.216,-.122,0]],.028,true)
 line(head,0x121624,[[side*.5,.171,.595],[side*.61,.159,.32],[side*.644,.055,-.053]],.024)
 line(head,0x402521,[[0,-.212,.632],[side*.10,-.226,.618],[side*.222,-.26,.586]],.024)
 ball(head,hair,side*.56,.341,-.042,.125,.39,.344)
}
line(head,0x151520,[[-.069,.128,.642],[0,.143,.656],[.069,.128,.642]],.024)
ball(head,hair,0,.559,-.085,.69,.476,.591)
for(let i=0;i<9;i++){
 let a=ball(head,i%3===0?0x271b1b:hair,-.32+i*.074,.66+.04*Math.sin(i*.6),.275-i*.013,.42,.187,.295);a.rotation.z=.41-.061*i
}
for(let k=0;k<7;k++)line(head,0x372526,[[-.57,.47+.034*k,.348],[-.24,.637+.038*k,.526-.011*k],[.11,.72+.032*k,.496-.021*k],[.404,.687+.012*k,.408]],.008)
ball(body,skin,0,-.04,0,.226,.37,.211)
box(body,jacket,0,-.746,0,1.34,1.25,.64,.245)
box(body,shirt,0,-.766,.225,.545,1.182,.268,.099)
for(let s of [-1,1]){
 let lapel=box(body,0xedd6b8,.287*s,-.638,.353,.22,1,.079,.025);lapel.rotation.z=-s*.32
 box(body,shirt,.14*s,-.234,.362,.192,.242,.049,.026).rotation.z=s*.51
}
for(let i=0;i<3;i++)ball(body,0x64738a,0,-.403-.197*i,.366,.025)
let arms=[]
for(let s of [-1,1]){
 let shoulder=group(body,s*.62,-.332,0),elbow=group(shoulder,0,-.619,0),palm=group(elbow,0,-.58,0)
 arms.push({shoulder,elbow,palm,s})
 ball(shoulder,jacket,0,-.262,0,.209,.423,.244)
 ball(elbow,jacket,0,-.218,0,.174,.383,.181)
 box(elbow,shirt,0,-.474,0,.287,.092,.277,.038)
 box(palm,skin,0,-.104,0,.252,.28,.144,.065)
 for(let i=0;i<4;i++)ball(palm,skin,(i-1.5)*.065,-.264+.02*Math.abs(i-1.4),0,.034,.122-.018*Math.abs(i-1.6),.047).rotation.z=-(i-1.5)*.082
 ball(palm,skin,-s*.144,-.099,.035,.052,.116,.052).rotation.z=-s*.49
}
const pc=group(body,0,-1.126,.792),lid=group(pc,0,0,.329)
box(pc,0x6c819b,0,0,0,1.68,.075,.779,.035)
box(lid,0x233553,0,.472,0,1.698,.964,.095,.055)
box(lid,0x354a69,0,.472,.045,1.64,.916,.032,.018)
for(let s of [-1,1])line(lid,ice,[[s*.071,.574,.077],[s*.181,.477,.077],[s*.071,.38,.077]],.018)
box(lid,ice,0,.478,.077,.025,.238,.024,.008).rotation.z=-.26
let desk=group(body,0,-1.225,.275)
box(desk,0x23304d,0,0,0,2.819,.154,1.72,.071)
box(desk,ice,0,-.035,.866,2.625,.013,.014)
mesh(desk,new T.CylinderGeometry(.121,.105,.24,28),0xe8dacc,1.125,.193,.405)
mesh(desk,new T.TorusGeometry(.081,.019,10,20),0xe8dacc,1.25,.201,.405)
mesh(desk,new T.CylinderGeometry(.107,.107,.009,28),0x37201b,1.125,.315,.405)
let halo=group(scene,0,.33,-.88)
for(let k=0;k<3;k++){
 let m=mesh(halo,new T.TorusGeometry(1.44+k*.113,.006,6,100,Math.PI*1.35),k===1?0x7868ef:ice,0,0,0);m.rotation.z=k*2.04
 ball(m,ice,1.44+k*.113,0,0,.037)
}
scene.add(new T.HemisphereLight(0xffeeea,0x959abd,1.45))
function light(c,x,y,z,intensity){const l=new T.DirectionalLight(c,intensity);scene.add(l);l.position.set(x,y,z);return l}
let key=light(0xffead5,-2,3,4,2.03);light(0x67ccff,3,2,-2,3.35);light(0xaf87ff,-2,.4,-2,2.35)
let a=1,turn=0
return (t,x,y,pose,day,progress)=>{
 const wave=pose==='wave',point=pose==='point'
 a+=((wave?1:point?.91:0)-a)*.156;turn+=((point?.41:0)-turn)*.155
 body.rotation.y=turn+Math.sin(t*.83)*.038
 body.position.y=-.295+.013*Math.sin(t*1.8)
 head.rotation.y=x*.35+Math.sin(t*1.1)*.053
 head.rotation.x=y*.18+.022*Math.cos(t*1.3)
 head.rotation.z=.036*Math.sin(t*1.42)
 for(let e of eyes)e.scale.y=1-.95*Math.pow(Math.max(0,Math.cos(t*1.64+2)),210)
 for(let p of pupils){p.position.x=x*.039;p.position.y=-y*.018}
 for(let {shoulder,elbow,palm,s} of arms){
 let v=s===(point?1:-1)?a:0
 shoulder.rotation.z=s*(.25+1.03*v)
 shoulder.rotation.x=.28+.11*v
 elbow.rotation.x=1.23*(1-v)+.18+.05*Math.sin(t*5+s)
 elbow.rotation.z=s*(-.6+v*(2.62+.24*Math.sin(t*5)))
 palm.rotation.z=s*v*.32*Math.sin(5*t);palm.rotation.y=s*.36
 if(point&&s===1){
 shoulder.rotation.z=.94;shoulder.rotation.x=.19
 elbow.rotation.z=1.34;elbow.rotation.x=.31
 palm.rotation.z=-.38;palm.rotation.y=.67
 }
 for(let i=1;i<=4;i++)palm.children[i].scale.y=point&&s===1?(i===1?.17:.055):.122-.018*Math.abs(i-2.5)
 }
 lid.rotation.x=-.21-1.28*(1-progress);halo.rotation.z=t*.17
 key.intensity=day?2.43:2.03;camera.position.z=7.5+(1-progress)*1.25+.46*a
 renderer.render(scene,camera)
}
}
