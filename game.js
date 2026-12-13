import hideURL from './doku0.webp'
import brocadeURL from './doku1.webp'
import faceURL from './yuz.webp'
import emblem from './kartal.webp'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {Reflector} from 'three/addons/objects/Reflector.js'
import iznik from './iznik.webp'
import slim from './servi.webp'
import broad from './agac.webp'
import * as T from 'three'
import stone from './mat0.jpg'
import basalt22 from './fener-bazalt.webp'
import wool23URL from './fener-yun.webp'
import armourLeather35URL from './fener-eskitilmis-deri.webp'
import bronzeURL36 from './fener-patineli-bronz.webp'
import fountainRelief25URL from './fener-cesme-kabartma.webp'
import boards from './mat1.jpg'
import plaster from './mat2.jpg'
import silk from './mat3.jpg'
import clouds from './fener-gece.webp'
import quayAshlarURL27 from './rihtim-kesme-tas.webp'
import canopyURL32 from './fener-pazar-kumasi.webp'
import wickerURL33 from './fener-sepet-orgusu.webp'
import carvedURL31 from './fener-oyma-ahsap.webp'
import halicTileURL30 from './halic-kiremit.webp'
const $=id=>document.getElementById(id), V=T.Vector3,pi=Math.PI,{sin,cos,max,min,abs}=Math
const start=performance.now()
async function boot(){
let r=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),view=r.domElement
view.id='view';view.tabIndex=-1;document.body.append(view)
let scene=new T.Scene(),cam=new T.PerspectiveCamera(56,1,.045,450),loader=new T.TextureLoader()
const [rock,wood,lime,cloth,sky,tall,wideTree,porcelain,eagle,faceTex,hide,brocade,basalt,wool23,fountainRelief25,quayAshlar27,halicTiles30,carved31,canopy32,wicker33,armourLeather35,bronzeTex36]=await Promise.all([stone,boards,plaster,silk,clouds,slim,broad,iznik,emblem,faceURL,hideURL,brocadeURL,basalt22,wool23URL,fountainRelief25URL,quayAshlarURL27,halicTileURL30,carvedURL31,canopyURL32,wickerURL33,armourLeather35URL,bronzeURL36].map(async u=>{
let t=await loader.loadAsync(u);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.MirroredRepeatWrapping;t.anisotropy=4;return t}))
const nightRotation24=1.34;
sky.mapping=T.EquirectangularReflectionMapping;scene.background=sky;scene.backgroundRotation.y=nightRotation24
scene.fog=new T.FogExp2(0x34465b,.0094)
const sun=new T.DirectionalLight(0xbcd5fb,1.92)
scene.add(new T.HemisphereLight(0xa9bdde,0x756b70,1.16),sun,sun.target)
sun.castShadow=true;Object.assign(sun.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:1,far:95});sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.025
r.shadowMap.enabled=true;r.shadowMap.type=T.PCFShadowMap
function mat(color,map,roughness=.78){
if(roughness===.78&&map&&[wood,lime,rock].includes(map))return new T.MeshLambertMaterial({color,map})
return new T.MeshStandardMaterial({color,map:map||null,roughness})}
function tile(t,n){let a=t.clone();a.repeat.set(n,n);a.needsUpdate=true;return a}
const paving=tile(basalt,19),ground=mat(0xa8a9ab,paving,.35),oak=mat(0x8c7368,wood),beam=mat(0x523f39,wood),wall=mat(0xc2b9aa,lime),moss=mat(0x657364,lime),brick=mat(0x865450,lime),base=mat(0x666972,rock),red=mat(0xb88775,cloth),iron=mat(0x202433),roof=mat(0x424859,wood),gold=mat(0xc78c42,null,.32),glass=mat(0x263648,null,.18),fire=new T.MeshBasicMaterial({color:0xffdd94}),lit=new T.MeshBasicMaterial({color:0xe69953}),sea=mat(0x2a5567,null,.19)
ground.bumpMap=paving;ground.bumpScale=.031;sea.bumpMap=tile(rock,16);sea.bumpScale=.075;sea.bumpMap.repeat.set(9,48);sea.color.set(0x193748)
sea.envMap=sky;sea.envMapRotation.y=nightRotation24;sea.envMapIntensity=.72;sea.roughness=.21;sea.metalness=.52
ground.envMap=sky;ground.envMapRotation.y=nightRotation24;ground.envMapIntensity=.105
let wave={value:0}
let wetness={value:1},windClock={value:0}
const climates={rain:[.0094,1,1,1.92,1],mist:[.024,.34,.52,1.06,.86],breeze:[.007,.52,0,2.42,1.12],storm:[.014,1.82,1,1.32,.80]}
let wind=1,cycleTime=0,coatWater=.6
const wetField34={x:-33,z:-31,w:66,d:63,n:256};
const wetData34=new Uint8Array(wetField34.n**2*2);
const wetTex34=new T.DataTexture(wetData34,wetField34.n,wetField34.n,T.RGFormat,T.UnsignedByteType);
wetTex34.magFilter=wetTex34.minFilter=T.LinearFilter;wetTex34.needsUpdate=true;
const lampImages34={value:Array.from({length:4},()=>new T.Vector4())};
const waterFilm34={value:1},filmBudget34={value:0};
let wetSamples34=0;
function inWetField34(x,z){
 const f=wetField34;return x>=f.x&&x<f.x+f.w&&z>=f.z&&z<f.z+f.d;
}
function wetSurface34(x,z,j=1){
 const f=wetField34;
 if(!inWetField34(x,z))return 1;
 const u=Math.floor((x-f.x)/f.w*f.n),v=Math.floor((z-f.z)/f.d*f.n);
 return wetData34[(v*f.n+u)*2+j]/255;
}
function waterCapacity34(x,z){
 // Irregular low spots on the flagstones, plus the depressions beside the crowned lane.
 const waviness=.22*sin(z*.72+x*.44)+.10*sin(z*2.42-x*.93);
 const gutter=Math.exp(-Math.pow((abs(x)-2.2+waviness)/.49,2))*.51;
 const stones=.44+.22*sin(x*2.75+sin(z*1.08))+.19*cos(z*1.34+x*.71)+.10*sin(z*4.69-x*2.83);
 return min(1,max(0,(max(gutter,stones+gutter*.55)-.33)*1.43));
}
function populateWetField34(){
 const f=wetField34;
 for(let iz=0;iz<f.n;iz++)for(let ix=0;ix<f.n;ix++){
  const x=f.x+(ix+.5)*f.w/f.n,z=f.z+(iz+.5)*f.d/f.n,j=(iz*f.n+ix)*2;
  const open=!shelter(x,z)&&free(x,z,0,.035);
  wetData34[j]=open?255:0;
  wetData34[j+1]=open?Math.round(255*waterCapacity34(x,z)):0;
  if(open)wetSamples34++;
 }
 wetTex34.needsUpdate=true;
}
const precipitation={value:1},skySequence=['rain','storm','mist','breeze','mist']
function skyAt(t){return skySequence[Math.floor(max(0,t)/55)%skySequence.length]}
function densityCount(q,amount){return 2*Math.round([150,400,900,1400][q]*min(1,amount))}
function humidity(v,exposure,dt){return v+(exposure-v)*(1-Math.exp(-dt*(exposure>v?.48:.075)))}

const atmosphere17=Object.fromEntries(Object.entries({rain:[0x34465b,0xbcd5fb],storm:[0x28364a,0x98adce],mist:[0x58636c,0xc2cddd],breeze:[0x3c4b67,0xc8daff]}).map(([mode,[fog,moon]])=>[mode,[scene.fog.color.clone().setHex(fog),sun.color.clone().setHex(moon)]]));
function weather(dt){
let mode=$('skyMode').value
if(mode==='cycle'){cycleTime=(cycleTime+dt)%275;mode=skyAt(cycleTime)}
let profile=climates[mode],ease=1-Math.exp(-dt*1.35)
scene.fog.density+=(profile[0]-scene.fog.density)*ease
const atmosphere=atmosphere17[mode]
scene.fog.color.lerp(atmosphere[0],ease)
sun.color.lerp(atmosphere[1],ease)
wind+=(profile[1]-wind)*ease
windClock.value+=wind*dt
let amount=$('wet').checked?(mode==='storm'?1:mode==='mist'?.18:mode==='breeze'?($('skyMode').value==='cycle'?0:.32):.68):0
precipitation.value+=(amount-precipitation.value)*(1-Math.exp(-2.7*dt))
let count=densityCount(quality,precipitation.value)
rain.visible=count>0;rg.setDrawRange(0,count)
let exposure=min(1,precipitation.value*1.55)
wetness.value=humidity(wetness.value,exposure,dt)
waterFilm34.value+=(exposure-waterFilm34.value)*(1-Math.exp(-dt*(exposure>waterFilm34.value?1.30:.73)));
filmBudget34.value=quality===0?0:quality===1?2:4;
coatWater=humidity(coatWater,shelter(pos.x,pos.z)>pos.y+1.7?0:exposure,dt)
capeMat.roughness=.81-.39*coatWater
oilHide35.roughness=gearHide35.roughness=.79-.31*coatWater
capeMat.color.copy($('outfit').value==='red'?redDye:ivoryDye).multiplyScalar(1-.23*coatWater)
pool.bumpScale=.008+wind*.006

sun.intensity+=(profile[3]-sun.intensity)*ease
scene.backgroundIntensity+=(profile[4]-scene.backgroundIntensity)*ease
}
lit.onBeforeCompile=q=>{
q.uniforms.now=wave
q.vertexShader='varying vec2 glassUV; varying float flicker;\n'+q.vertexShader.replace('#include <begin_vertex>',`
#include <begin_vertex>
glassUV=uv;
flicker=instanceMatrix[3].x*.76+instanceMatrix[3].z;`)
q.fragmentShader='varying vec2 glassUV; varying float flicker; uniform float now;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
float shade=1.-smoothstep(.15,.69,length(glassUV-vec2(.5,.4)));
outgoingLight*=vec3(1.,.83,.65)*(.49+shade*.77+.09*sin(now*2.+flicker)+.045*cos(flicker*8.+now*4.));
#include <opaque_fragment>`)
}
ground.onBeforeCompile=q=>{
 q.uniforms.drizzle=wetness;q.uniforms.rainfall=precipitation;q.uniforms.moment=wave;
 q.uniforms.wetField34={value:wetTex34};q.uniforms.lampImages34=lampImages34;
 q.uniforms.film34=waterFilm34;q.uniforms.filmBudget34=filmBudget34;
 q.vertexShader='varying vec3 stonePosition34;\n'+q.vertexShader.replace('#include <project_vertex>',`
 vec4 ws34=vec4(transformed,1.0);
 #ifdef USE_INSTANCING
 ws34=instanceMatrix*ws34;
 #endif
 stonePosition34=(modelMatrix*ws34).xyz;
 #include <project_vertex>`);
 q.fragmentShader=`uniform float drizzle,rainfall,moment,film34,filmBudget34;
 uniform sampler2D wetField34;
 uniform vec4 lampImages34[4];
 varying vec3 stonePosition34;
 float stoneHash34(vec2 p){
  vec3 q=fract(vec3(p.xyx)*.1031);
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
 }
 `+q.fragmentShader.replace('#include <map_fragment>',`
 #include <map_fragment>
 vec2 fieldUv34=(stonePosition34.xz-vec2(-33.,-31.))/vec2(66.,63.);
 vec2 fieldEdge34=min(fieldUv34,1.-fieldUv34);
 float fieldBlend34=smoothstep(0.,.045,min(fieldEdge34.x,fieldEdge34.y));
 vec2 waterMask34=fieldBlend34>0.?texture2D(wetField34,fieldUv34).rg:vec2(1.,0.);
 float localWet34=drizzle*mix(1.,mix(.17,1.,waterMask34.r),fieldBlend34);
 float joints34=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
 float polish34=smoothstep(.024,.115,joints34);
 float filmDepth34=film34*fieldBlend34*waterMask34.g*smoothstep(.17,.78,waterMask34.r);
 diffuseColor.rgb*=mix(1.,.76,localWet34*.57+filmDepth34*.38);
 `).replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 vec2 cell=stonePosition34.xz*1.37;
 vec2 rel=vec2(0.);float ring=0.;
 if(rainfall>.01&&dot(vViewPosition,vViewPosition)<144.&&localWet34>.19){
  float id=stoneHash34(floor(cell));
  rel=fract(cell)-.5+vec2(fract(id*7.),fract(id*19.))*.28-.14;
  float age=fract(moment*1.36+id*15.);
  ring=(1.-smoothstep(.005,.026,abs(length(rel)-age*.27)))*(1.-age)*rainfall*step(.48,id)
      *(1.-smoothstep(4.,12.,length(vViewPosition)))*mix(1.,waterMask34.r,fieldBlend34);
 }
 float smallSheen34=.5+.23*sin(cell.x*.36+sin(cell.y*.77))+.22*cos(cell.y*.58+cell.x*.43);
 roughnessFactor=mix(.77,mix(.62,.43,smoothstep(.48,.78,smallSheen34)),localWet34);
 roughnessFactor=mix(roughnessFactor,.245,smoothstep(.12,.72,filmDepth34)*polish34)+ring*.16;
 `).replace('#include <normal_fragment_maps>',`
 #include <normal_fragment_maps>
 normal=normalize(normal+vec3(rel.x,rel.y,0.)*ring*.39);
 `).replace('#include <opaque_fragment>',`
 // Project the virtual image of each real street lamp across this horizontal surface.
 // The tight core and rough, rain-broken shoulder share the same camera-relative centre.
 if(filmDepth34>.035&&filmBudget34>0.&&dot(vViewPosition,vViewPosition)<625.){
  vec2 worldXZ34=stonePosition34.xz;
  float eyeHeight34=clamp(cameraPosition.y-stonePosition34.y,.13,9.);
  float glint34=0.;
  float grain34=stoneHash34(floor(worldXZ34*32.));
  float chop34=.66+.24*sin(worldXZ34.y*28.3+sin(worldXZ34.x*16.)+moment*2.3)+grain34*.16;
  float puddle34=smoothstep(.10,.73,filmDepth34+.055*(grain34-.5));
  float grazing34=1.-eyeHeight34/max(eyeHeight34,length(vViewPosition));
  float skyFilm34=puddle34*(.34+.66*grazing34*grazing34)*(.42+.58*chop34);
  // Sky reflection is a cool response on the wet micro-surface, not extra scene light.
  outgoingLight=mix(outgoingLight,outgoingLight*.68+vec3(.125,.221,.340),skyFilm34*polish34);
  for(int j=0;j<4;j++){
   if(float(j)>=filmBudget34)break;
   vec4 lamp34=lampImages34[j];
   if(lamp34.w<.01)continue;
   vec2 ray34=lamp34.xz-cameraPosition.xz;
   float rayLen34=max(.07,length(ray34));
   vec2 axis34=ray34/rayLen34;
   vec2 centre34=cameraPosition.xz+ray34*(eyeHeight34/(eyeHeight34+max(.6,lamp34.y-stonePosition34.y)));
   vec2 delta34=worldXZ34-centre34;
   float along34=dot(delta34,axis34),across34=dot(delta34,vec2(axis34.y,-axis34.x));
   float distort34=.044*sin(worldXZ34.y*15.+moment*2.1)+.024*cos(worldXZ34.x*18.-moment*1.3);
   float width34=.245+rayLen34*.014;
   float u34=(across34+distort34)/width34;
   float v34=along34/(.62+rayLen34*.088);
   float streak34=exp(-2.4*u34*u34-1.55*v34*v34);
   float core34=exp(-9.5*u34*u34-4.9*v34*v34);
   glint34+=lamp34.w*(streak34*.72*chop34+core34*.56)*max(0.,1.-rayLen34*.028);
  }
  float bits34=mix(.24,1.,polish34)*(.64+.36*chop34);
  outgoingLight+=vec3(1.,.51,.20)*min(.92,glint34)*smoothstep(.025,.38,filmDepth34)*bits34;
 }
 #include <opaque_fragment>`);
}
// Outdoor courtyard paving uses world-space UV density rather than stretched box UVs.
const courtStone21=ground.clone();
courtStone21.color.set(0xaca297);
courtStone21.roughness=.37;
courtStone21.onBeforeCompile=ground.onBeforeCompile;
sea.onBeforeCompile=shader=>{
shader.uniforms.clockT=wave
shader.fragmentShader='uniform float clockT;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>',`
#include <normal_fragment_maps>
vec2 w=vBumpMapUv;
normal=normalize(normal+vec3(.049*sin(w.x*22.+w.y*8.+clockT*2.),.082*cos(w.y*13.+sin(w.x*14.+clockT)+clockT),0.));`)
}
let cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,12,8),fine=new T.SphereGeometry(1,28,18),cyl=new T.CylinderGeometry(1,1,1,16),cone=new T.CylinderGeometry(.02,1,1,16),hip=new T.CylinderGeometry(.47,1,1,4).rotateY(pi/4),plane=new T.PlaneGeometry(1,1).rotateX(-pi/2)
const group=(p,x=0,y=0,z=0)=>{let g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function mesh(p,g,m,x,y,z,a=1,b=1,c=1){let o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(a,b,c);o.castShadow=o.receiveShadow=true;p.add(o);return o}
const box=(p,m,...a)=>mesh(p,cube,m,...a),ball=(p,m,...a)=>mesh(p,sphere,m,...a)
const slimCylinder=new T.CylinderGeometry(1,1,1,8),slimCone=new T.CylinderGeometry(.02,1,1,8)
function batch(p){
p.updateMatrixWorld(true);let sets=new Map()
p.traverse(o=>{if(!o.isMesh)return;let k=o.geometry.uuid+o.material.uuid;if(!sets.has(k))sets.set(k,[]);sets.get(k).push(o)})
p.clear();for(let arr of sets.values()){let a=arr[0],geometry=a.geometry
if((geometry===cyl||geometry===cone)&&arr.every(o=>o.scale.x<.46&&o.scale.z<.46))geometry=geometry===cyl?slimCylinder:slimCone
let b=new T.InstancedMesh(geometry,a.material,arr.length);arr.forEach((o,i)=>b.setMatrixAt(i,o.matrixWorld));b.receiveShadow=true;b.castShadow=a.geometry!==plane&&!a.geometry.userData.paving21&&!a.geometry.userData.noShadow24&&a.material!==fire&&a.geometry!==sphere;if(arr.length>8){
b.userData.source=b.instanceMatrix.array.slice()
b.userData.limits=arr.map(o=>{
let size=Math.max(...o.scale.toArray())
if(o.userData.trim)return 22**2
return (size>3?138:size>1?49:size>.28?30:18)**2})
b.frustumCulled=true}
p.add(b)}
}
let seed=1;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
let lights=Array.from({length:4},()=>{let l=new T.PointLight(0xffae62,0,9,1.8);scene.add(l);return l})
let glowCanvas=document.createElement('canvas');glowCanvas.width=glowCanvas.height=128;let gc=glowCanvas.getContext('2d'),grad=gc.createRadialGradient(64,64,0,64,64,64);['#ffdb85ee','#ff8d343b','#fc661c10','#ff600000'].forEach((v,i)=>grad.addColorStop([0,.17,.48,1][i],v));gc.fillStyle=grad;gc.fillRect(0,0,128,128)
let halo=new T.SpriteMaterial({map:new T.CanvasTexture(glowCanvas),transparent:true,depthWrite:false,blending:T.AdditiveBlending})
const patina36=mat(0xb8a082,bronzeTex36,.68);
patina36.bumpMap=bronzeTex36;patina36.bumpScale=.006;patina36.metalness=.48;
patina36.envMap=sky;patina36.envMapIntensity=.31;
const pane36=new T.MeshBasicMaterial({color:0xfdaa4e,transparent:true,opacity:.25,
 side:T.DoubleSide,depthWrite:false,forceSinglePass:true});
const flame36=new T.MeshBasicMaterial({color:0xffc57f});
function lanternPulse36(q){
 q.uniforms.fuelTime36=wave;q.uniforms.fuelWind36=lampWind36;
 q.vertexShader=`varying vec2 lanternUv36;
 varying float seed36;varying vec3 wickPos36;
 uniform float fuelTime36,fuelWind36;
 `+q.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 lanternUv36=uv;wickPos36=position;
 vec4 body36=vec4(0.,0.,0.,1.);
 #ifdef USE_INSTANCING
 body36=instanceMatrix*body36;
 #endif
 body36=modelMatrix*body36;
 seed36=body36.x*.91+body36.z*.66;
 ${this===flame36?'transformed.x+=max(0.,position.y)*(.23+.22*fuelWind36)*sin(fuelTime36*7.+seed36);transformed.z+=max(0.,position.y)*.15*cos(fuelTime36*5.+seed36);':''}
 `);
 q.fragmentShader=`varying vec2 lanternUv36;
 varying float seed36; varying vec3 wickPos36;
 uniform float fuelTime36,fuelWind36;
 `+q.fragmentShader.replace('#include <opaque_fragment>',`
 float flicker36=.88+.080*sin(fuelTime36*7.+seed36)+.027*fuelWind36*cos(fuelTime36*14.1+seed36*.73);
 ${this===flame36?`
 float lower36=smoothstep(-.113,-.03,wickPos36.y);
 float centre36=1.-smoothstep(.0,.062,length(wickPos36.xz));
 outgoingLight=mix(vec3(.72,.13,.02),vec3(1.8,.97,.37),sqrt(lower36)*(.55+.45*centre36))*flicker36;
 `:`
 vec2 d36=lanternUv36-vec2(.50,.33);
 float spot36=exp(-7.*d36.x*d36.x-9.*d36.y*d36.y);
 float edge36=smoothstep(.37,.52,abs(d36.x));
 float soot36=smoothstep(.51,.96,lanternUv36.y);
 float seedB36=fract(sin(dot(floor(lanternUv36*vec2(29.,46.)),vec2(53.4,21.3)))*2394.);
 diffuseColor.a*=.37+.40*spot36+.18*edge36+.17*soot36+.03*seedB36;
 outgoingLight*=mix(.52,.95,spot36)*flicker36;
 `}
 #include <opaque_fragment>`);
}
const lampWind36={value:1};
pane36.onBeforeCompile=lanternPulse36;flame36.onBeforeCompile=lanternPulse36;
pane36.customProgramCacheKey=()=>'f36-tinted-pane';
flame36.customProgramCacheKey=()=>'f36-lit-wick';
const lanternRound36=(profile,sides=6)=>new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),sides);
function lanternJoin36(parts,kind){
 const g=mergeGeometries(parts);parts.forEach(p=>p.dispose());
 if(!g)throw new Error('Fener parçaları birleştirilemedi');
 g.userData.noShadow24=true;g.userData.lantern36=kind;return g;
}
function lanternRod36(a,b,r=.013,sides=5){
 const A=new V(...a),B=new V(...b),d=B.clone().sub(A),g=new T.CylinderGeometry(r,r*1.06,d.length(),sides);
 g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new V(0,1,0),d.normalize()));
 return g.translate(...A.add(B).multiplyScalar(.5).toArray());
}
const pointOnLamp36=(i,r,y)=>[sin(i*pi/3)*r,y,cos(i*pi/3)*r];
function lanternShell36(detail){
 const frames=[
  lanternRound36([[0,.168],[.166,.168],[.20,.183],[.201,.204],[.172,.211],[.157,.236],[.120,.274],[.102,.29],[.097,.313],[.069,.321],[.049,.348],[.042,.361],[.027,.363],[.018,.376],[0,.378]]),
  lanternRound36([[0,-.300],[.026,-.300],[.048,-.273],[.062,-.253],[.091,-.243],[.114,-.215],[.152,-.196],[.158,-.174],[.148,-.159],[.111,-.154],[0,-.153]]),
  new T.TorusGeometry(.030,.006,5,10).translate(0,.386,0),
  lanternRound36([[0,-.126],[.047,-.126],[.05,-.113],[.037,-.103],[.034,-.09],[0,-.09]])
 ];
 if(detail){
  frames.push(lanternRound36([[.202,.192],[.207,.194],[.209,.207],[.199,.213],[.194,.210]]));
  frames.push(lanternRound36([[.144,-.191],[.161,-.186],[.162,-.176],[.155,-.168]]));
 }
 for(let i=0;i<6;i++){
  const lower=pointOnLamp36(i,.143,-.168),upper=pointOnLamp36(i,.173,.195);
  frames.push(lanternRod36(lower,upper,.0115));
  if(!detail)continue;
  const l2=pointOnLamp36(i+1,.144,-.167),u2=pointOnLamp36(i+1,.174,.195);
  const a=new V(...lower),b=new V(...l2),c=new V(...upper),d=new V(...u2);
  // A shallow Gothic/Ottoman cusp in each of the six truly open side frames.
  const trace=[];
  for(let j=0;j<=8;j++){
   const t=j/8, h=.78+.18*sin(pi*t)**1.1;
   trace.push(a.clone().lerp(b,t).lerp(c.clone().lerp(d,t),h));
  }
  frames.push(new T.TubeGeometry(new T.CatmullRomCurve3(trace),8,.007,4,false));
  const mid=a.clone().lerp(b,.5),tip=c.clone().lerp(d,.5);
  for(const t of [.18,.24])frames.push(new T.SphereGeometry(.010,6,4).translate(...mid.clone().lerp(tip,t).toArray()));
 }
 return lanternJoin36(frames,detail?'shell':'shell-low');
}
const lanternFine36=lanternShell36(true),lanternLow36=lanternShell36(false);
function lanternPanes36(){
 const xyz=[],uv=[],idx=[];
 for(let i=0;i<6;i++){
  xyz.push(...pointOnLamp36(i,.135,-.159),...pointOnLamp36(i+1,.135,-.159),
           ...pointOnLamp36(i+1,.165,.183),...pointOnLamp36(i,.165,.183));
  uv.push(0,0,1,0,1,1,0,1);const n=i*4;idx.push(n,n+1,n+2,n,n+2,n+3);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
 g.userData.noShadow24=true;g.userData.lantern36='pane';return g;
}
const lanternGlass36=lanternPanes36(),lanternFlame36=lanternRound36([[0,-.112],[.019,-.111],[.034,-.081],[.032,-.052],[.024,-.013],[.017,.018],[.009,.062],[.002,.108],[0,.112]],10);
lanternFlame36.userData.noShadow24=true;lanternFlame36.userData.lantern36='flame';
function lamp(p,x,y,z){
 const body=mesh(p,lanternFine36,patina36,x,y,z);
 mesh(p,lanternGlass36,pane36,x,y,z);
 mesh(p,lanternFlame36,flame36,x,y,z);
 return body;
}
const wroughtArm36=(()=>{
 const stem=new T.CatmullRomCurve3([[0,.12,.025],[0,.26,.20],[0,.37,.52],[0,.32,.82],[0,.17,.989],[0,.006,1]].map(pt=>new V(...pt)));
 const scroll=new T.CatmullRomCurve3([[0,-.25,.025],[0,-.20,.26],[0,-.095,.45],[0,.025,.53],[0,.11,.48],[0,.125,.39],[0,.07,.35],[0,.024,.39]].map(pt=>new V(...pt)));
 const plate=new T.BoxGeometry(.154,.58,.067).translate(0,-.037,.024);
 return lanternJoin36([plate,new T.TubeGeometry(stem,20,.025,8,false),new T.TubeGeometry(scroll,18,.016,7,false),
  new T.SphereGeometry(.042,8,6).scale(1,1,.5).translate(0,.188,.057),
  new T.SphereGeometry(.038,8,6).scale(1,1,.5).translate(0,-.264,.057)],'bracket');
})();
// One camera-facing batch for the lamp halos, shared by loaded streets.
const glows=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:halo.map,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:.49}),128)
glows.frustumCulled=false;glows.count=0;scene.add(glows)
const glowScale=new V(),glowMatrix=new T.Matrix4(),lampOrigin=new V(999,0,0)
let lampSet=null,nearby=[],visibleHalos36=[],currentProfile=-1,wallCandidates36=[];
const haloEye36=new V(999,0,0),haloTint36=new T.Color(),lamplightEye36=new V();
function lampHidden36(v,eye,walls){
 const dx=v.x-eye.x,dz=v.z-eye.z;
 if(abs(dx)+abs(dz)<.2)return false;
 return behindHouse(walls,eye,dx,v.y-eye.y,dz,.46);
}
function flameFactor36(t,v){
 const seed=v.x*.91+v.z*.66;
 return .88+.080*sin(t*7+seed)+.027*wind*cos(t*14.1+seed*.73);
}
function streetLight(dt,t){
 lampWind36.value=wind;
 const moved=lampSet!==lamps||lampOrigin.distanceToSquared(pos)>.36||currentProfile!==quality;
 if(moved){
 lampOrigin.copy(pos);lampSet=lamps;currentProfile=quality
 nearby=lamps.filter(v=>v.distanceToSquared(pos)<1024).sort((a,b)=>a.distanceToSquared(pos)-b.distanceToSquared(pos))
 wallCandidates36=blocks.filter(b=>b[2]===4.22&&abs(b[0]-pos.x)<40&&abs(b[1]-pos.z)<40);
 lamplightEye36.set(pos.x,pos.y+1.4,pos.z);
 const selection=nearby.filter(v=>v.distanceToSquared(pos)<196&&!lampHidden36(v,lamplightEye36,wallCandidates36)).slice(0,min(lights.length,quality+2));
 for(let l of lights)if(!selection.includes(l.userData.source))l.userData.source=null
 for(let v of selection)if(!lights.some(l=>l.userData.source===v)){
 let l=lights.find(l=>!l.userData.source)
 l.userData.source=v;l.position.copy(v);l.intensity=0
 }
 }
 for(let l of lights){
 let v=l.userData.source
 if(!v){l.intensity=0;continue}
 let target=(19.4*flameFactor36(t,v))*(v.power25??1)*min(1,max(0,(14-v.distanceTo(pos))/4))
 l.intensity+=(target-l.intensity)*(1-Math.exp(-12*dt))
 }
 // Rank by distance as the visible lights are, and share intensity/position with the ground shader.
 let active=0;
 for(const v of nearby){
  if(active>=filmBudget34.value)break;
  const l=lights.find(a=>a.userData.source===v);
  if(l&&l.intensity>.15&&inWetField34(v.x,v.z)){
   lampImages34.value[active++].set(v.x,v.y,v.z,min(1,l.intensity/17));
  }
 }
 for(let i=active;i<4;i++)lampImages34.value[i].w=0;
 if(moved||haloEye36.distanceToSquared(cam.position)>.36){
  haloEye36.copy(cam.position);
  visibleHalos36=nearby.filter(v=>!lampHidden36(v,haloEye36,wallCandidates36));
 }
 let n=0;const haloBudget=quality===0?24:quality===1?48:128;
 for(let v of visibleHalos36){
 const intensity=flameFactor36(t,v);
 let size=(1.32+.23*precipitation.value)*min(1,max(0,(30-v.distanceTo(pos))/5))
 if(size<=0)continue
 glows.setMatrixAt(n,glowMatrix.compose(v,cam.quaternion,glowScale.setScalar(size)))
 glows.setColorAt(n++,haloTint36.setScalar(intensity*(v.power25??1)));
 if(n===haloBudget)break
 }
 glows.count=n;glows.visible=!!n
 if(n){glows.instanceMatrix.clearUpdateRanges();glows.instanceMatrix.addUpdateRange(0,n*16);glows.instanceMatrix.needsUpdate=true;glows.instanceColor.clearUpdateRanges();glows.instanceColor.addUpdateRange(0,n*3);glows.instanceColor.needsUpdate=true}
}
// Shared joinery: two staggered rows of diamond openings, with real depth.
const windowLattice24=(()=>{
 const bars=[];
 function bar(x1,y1,x2,y2,w=.035){
  const x=x2-x1,y=y2-y1;
  bars.push(new T.BoxGeometry(Math.hypot(x,y),w,.046).rotateZ(Math.atan2(y,x)).translate((x1+x2)/2,(y1+y2)/2,0));
 }
 for(let row=-2;row<=2;row++)for(let col=-1;col<=1;col++){
  const x=col*.288,y=row*.184;
  let points=[[x-.142,y],[x,y+.094],[x+.142,y],[x,y-.094]];
  points.forEach(([px,py],j)=>bar(px,py,...points[(j+1)%4]));
 }
 const lattice=mergeGeometries(bars);bars.forEach(g=>g.dispose());
 lattice.userData.noShadow24=true;
 return lattice;
})();
const amberWindow24=new T.MeshBasicMaterial({color:0xf8ad55});
amberWindow24.onBeforeCompile=q=>{
 q.vertexShader='varying vec2 windowUv;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nwindowUv=uv;');
 q.fragmentShader='varying vec2 windowUv;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
  vec2 f=windowUv-vec2(.46,.39);
  float heat=exp(-2.9*dot(f,f));
  outgoingLight*=mix(vec3(.38,.26,.30),vec3(1.13,.87,.53),heat);
  #include <opaque_fragment>`);
};
function trellis24(p,x,y,z,w,h){
 box(p,amberWindow24,x,y,z,w,h,.031);
 const grid=mesh(p,windowLattice24,beam,x,y,z+.038,w,h,.6);
 grid.userData.trim=true;
}
const cumba31={name:'Cumba Sokağı',to:[0,-15.5]};
const carvedWood31=mat(0xae8f79,carved31,.77);
carvedWood31.bumpMap=carved31;carvedWood31.bumpScale=.018;
const panelFrame31=new T.LatheGeometry([
 new T.Vector2(.083,0),new T.Vector2(.085,.065),new T.Vector2(.056,.092),new T.Vector2(.037,.31),new T.Vector2(.054,.52),
 new T.Vector2(.064,.55),new T.Vector2(.051,.59),new T.Vector2(.079,.61)
],8);
const brace31=(()=>{
 const q=new T.Shape();
 q.moveTo(0,0);q.lineTo(.11,.06);q.bezierCurveTo(.19,.39,.42,.61,.85,.74);
 q.lineTo(.88,.87);q.lineTo(0,.87);q.closePath();
 return new T.ExtrudeGeometry(q,{depth:.115,curveSegments:8,bevelSize:.014,bevelThickness:.01,bevelSegments:1}).rotateY(-pi/2);
})();
function craftedBay31(p,w,bay,carve){
 const W=min(4.82,w*.65),center=w*.065,depth=.89,Y=3.11,Z=bay+depth;
 // Boxed-out upper room, beveled shoulders, and carved supporting knees.
 box(p,beam,center,Y+.057,bay+depth/2,W+.26,.114,depth+.016).userData.cover=true;
 box(p,oak,center,4.48,bay+depth*.45,W,2.65,depth*.90).userData.cover=true;
 box(p,beam,center,5.86,bay+depth*.45,W+.27,.18,depth+ .18).userData.cover=true;
 for(const t of [-1,1]){
  const wing=group(p,center+t*(W/2-.10),4.37,bay+depth*.54);
  wing.rotation.y=t*pi/2;
  box(wing,beam,0,0,.022,.73,1.78,.15);
  box(wing,glass,0,0,.11,.58,1.57,.06);
  for(const h of [-.39,.39])box(wing,oak,0,h,.155,.60,.061,.06);
 }
 for(let j=-1;j<=1;j++){
  const u=center+j*W*.306,span=W*.279;
  box(p,beam,u,4.56,Z,span+.13,1.88,.16);
  if((j+carve)%3!==0)trellis24(p,u,4.57,Z+.104,span,1.63);
  else box(p,glass,u,4.57,Z+.096,span,1.63,.07);
  const panel=mesh(p,plane,carvedWood31,u,3.46,Z+.122,span,.7,.59);panel.rotation.x=pi/2;
  for(const k of [-1,1])box(p,beam,u+k*span*.49,3.47,Z+.16,.075,.61,.092);
  mesh(p,brace31,oak,u+.056,2.30,bay,.86,.93,1);
 }
 for(let j=-2;j<=2;j++)mesh(p,panelFrame31,beam,center+j*W*.213,5.29,Z+.13,1,.88,1);
 for(const Y of [3.14,3.75,5.50,5.81])box(p,beam,center,Y,Z+.064,W+.19,.098,.22);
 box(p,oak,center,3.2,Z+.16,W+.32,.072,.33);
 // Profiled copper gutter and thin clay hood above the bay, with an open underside.
 const roof31=box(p,dockTile30,center,5.94,bay+depth*.61,W+.50,.15,depth+.40);roof31.rotation.x=.18;
 box(p,iron,center,5.82,Z+.27,W+.45,.088,.11);
}
function streetFront(p,w,h,bay,style,near){
 const x=w*.21
 if(style===0){
 // projecting timber bay
 const width=w*.47,z=bay+.72
 box(p,oak,x,4.5,z-.4,width,2.94,.8).userData.cover=true
 for(let y of [3.12,5.85])box(p,beam,x,y,z,width+.28,.2,.35)
 for(let j=-1;j<=1;j++){
 let u=x+j*width*.305
 box(p,beam,u,4.57,z+.05,width*.292,1.98,.11)
 if(j===0&&near)trellis24(p,u,4.57,z+.12,width*.25,1.76);else box(p,j===0?lit:glass,u,4.57,z+.12,width*.25,1.76,.06)
 if(near){
 box(p,oak,u,4.57,z+.17,.06,1.77,.04)
 for(let y of [4.24,4.98])box(p,oak,u,y,z+.17,width*.26,.065,.05)
 box(p,beam,u,2.78,z*.54,.14,Math.hypot(z,.69),.17).rotation.x=Math.atan2(z,.69)
 }}
 }else if(style===1){
 for(let d of [-1,1]){
 box(p,beam,d*w*.238,4.52,bay+.36,.16,w*.51,.12).rotation.z=d*.99
 box(p,base,d*(w*.5-.19),1.46,.12,.34,2.92,.36)
 }
 box(p,brick,-x,h+.7,-5.9,.72,2.34,.73)
 box(p,base,-x,h+1.91,-5.9,.86,.18,.86)
 }else if(style===2){
 box(p,beam,0,3.46,bay+.52,w*.86,.21,1.13).userData.cover=true
 box(p,oak,0,4.28,bay+1,w*.86,.095,.14)
 for(let j=-4;j<=4;j++)box(p,beam,j*w*.103,3.87,bay+1,.09,.79,.1)
 if(near)for(let j=-3;j<=3;j++){
 let u=j*w*.107
 box(p,j%2?red:wall,u,3.94,bay+1.09,w*.105,.8,.04)
 box(p,beam,u,2.96,bay+.58,.12,1.43,.14).rotation.x=.84
 }
 }else{
 box(p,wall,0,3.38,bay+.22,w,.26,.23)
 for(let d of [-1,1]){
 box(p,oak,d*w*.31,4.55,bay+.32,1.24,1.82,.13)
 if(near)for(let i=-3;i<=3;i++)box(p,beam,d*w*.31,4.55+i*.228,bay+.42,1.17,.086,.1).rotation.x=-.35
 }
 }
 if(near){
 // carved door surround and transom
 let u=-w*.26
 box(p,beam,u,2.55,.23,2.06,.29,.33)
 for(let j=-3;j<=3;j++)box(p,j%2?gold:oak,u+j*.25,2.55,.413,.105,.105,.04).rotation.z=pi/4
 }
}
const market32=[[-2.28,6,1],[2.3,-7,-1],[-2.35,-17,1],[9,-28,1],[-11,-28,-1]];
const shelterStop32={name:'Pazar Saçağı',to:[-1.17,6]};
const awningSpec32={span:1.73,back:-.82,front:1.27,hem:.23};
function awningY32(u,v){
 const a=awningSpec32,t=(v-a.back)/(a.front-a.back);
 return 2.63-.266*t-.21*sin(pi*t)-.047*(1-(u/a.span)**2);
}
const awning32=(()=>{
 const a=awningSpec32,g=new T.PlaneGeometry(a.span*2,a.front-a.back,18,12).rotateX(-pi/2);
 const p=g.attributes.position;for(let i=0;i<p.count;i++){
  const x=p.getX(i),v=p.getZ(i)+(a.front+a.back)/2;p.setXYZ(i,x,awningY32(x,v),v);
 }
 g.computeVertexNormals();return g;
})();
const hem32=(()=>{
 const a=awningSpec32,g=new T.PlaneGeometry(a.span*2,.24,28,4);
 const p=g.attributes.position,uv=g.attributes.uv;for(let i=0;i<p.count;i++){
  const x=p.getX(i),t=1-uv.getY(i);p.setXYZ(i,x,awningY32(x,a.front)-t*(.19+.04*cos(x*14)),a.front+.025+.016*t*sin(x*7));
 }
 g.computeVertexNormals();return g;
})();
const marketFabric32=[0xa7897c,0x797c91].map(c=>{
 const a=mat(c,canopy32,.85);a.side=T.DoubleSide;a.bumpMap=canopy32;a.bumpScale=.018;
 a.onBeforeCompile=q=>{
  q.uniforms.clothTime32=windClock;
  q.vertexShader='uniform float clothTime32;\n'+q.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   float gust32=clothTime32*2.0+instanceMatrix[3].x*1.7+instanceMatrix[3].z*.28;
   float free32=sin(uv.x*3.14159)*max(.0,1.-uv.y);
   transformed.y+=free32*(.029*sin(gust32+uv.x*8.)+.013*cos(gust32*1.44));
   transformed.z+=free32*.043*sin(gust32*.83+uv.x*10.);
  `);
 };return a;
});
const awningTrim32=mat(0x937048,cloth,.89);awningTrim32.side=T.DoubleSide;
const awningPole32=new T.CylinderGeometry(.053,.063,1,8);
function marketRoof32(x,z,y=null){
 const a=awningSpec32,pad=y===null?0:.11;
 if(abs(x)>13||z>8||z< -30)return 0;
 let high=0;
 for(const [X,Z,side] of market32){
  const u=side*(Z-z),v=side*(x-X);
  if(abs(u)>a.span+pad||v<a.back-pad||v>a.front+pad)continue;
  const h=awningY32(min(a.span,max(-a.span,u)),min(a.front,max(a.back,v)));
  const low=v>=a.front-.11?h-a.hem:h;
  if(y===null||y>=low-.125&&y<=h+.11)high=max(high,h+.043);
 }
 return high;
}
const eaveRain32=new Float32Array(market32.length*5*6);
const eaveGeom32=new T.BufferGeometry();eaveGeom32.setAttribute('position',new T.BufferAttribute(eaveRain32,3).setUsage(T.DynamicDrawUsage));
const eaveDrops32=new T.LineSegments(eaveGeom32,new T.LineBasicMaterial({color:0xa1bec5,transparent:true,opacity:.36,depthWrite:false}));
eaveDrops32.frustumCulled=false;eaveDrops32.visible=false;scene.add(eaveDrops32);
function marketDrips32(t){
 let n=0;
 if(quality>0&&precipitation.value>.16)for(let k=0;k<market32.length;k++){
  const [x,z,side]=market32[k];
  if((x-pos.x)**2+(z-pos.z)**2>19**2)continue;
  for(let j=0;j<5;j++){
   const u=(j-2)*.72,age=(t*(1.9+j*.08)+.167*j+.317*k)%1;
   if(age>.76)continue;
   const q=1.32+age*.10,X=x+side*q,Z=z-side*u,Y=awningY32(u,awningSpec32.front)-3.5*age*age;
   eaveRain32[n++]=X;eaveRain32[n++]=max(.021,Y);eaveRain32[n++]=Z;
   eaveRain32[n++]=X-side*.02;eaveRain32[n++]=max(.024,Y+.04+age*.12);eaveRain32[n++]=Z;
  }
 }
 eaveDrops32.visible=n>0;eaveGeom32.setDrawRange(0,n/3);
 if(n)eaveGeom32.attributes.position.needsUpdate=true;
}
function coveredStall32(p,bounds,ls,X,Z,side,kind){
 const stall=group(p,X,0,Z);stall.rotation.y=side*pi/2;
 // The counter cannot be walked through, but air above it isn't a solid wall.
 bounds.push([X,Z,.625,1.556,1.038]);
 const [width,depth,height]=waresBounds33[kind];
 bounds.push([X+side*.065,Z,depth,width,height,1.034]);
 for(const u of [-1.54,1.54])for(const v of [-.60,.52])
  bounds.push([X+side*v,Z-side*u,.069,.069,awningY32(u,v)]);
 const a=awningSpec32,f=marketFabric32[kind===1||kind===4?1:0];
 mesh(stall,awning32,f,0,0,0);mesh(stall,hem32,f,0,0,0);
 for(const u of [-1.54,1.54]){
  for(const v of [-.60,.52]){
   const h=awningY32(u,v);
   mesh(stall,awningPole32,beam,u,h*.5,v,1,h,1);
   box(stall,base,u,.085,v,.15,.17,.15);
  }
  for(const v of [-.75,.18,.98]){
   const h=awningY32(u,v),distance=.38;
   const brace=box(stall,oak,u,h-.17,v,.081,.10,distance);brace.rotation.x=.21;
  }
 }
 for(const v of [-.78,1.252])box(stall,beam,0,awningY32(0,v)-.049,v,3.46,.067,.068);
 for(let i=-9;i<=9;i++){
  const u=i*.176,h=awningY32(u,a.front)-.208-.035*cos(u*14);
  mesh(stall,slimCone,awningTrim32,u,h,a.front+.04,.031,.084,.03).rotation.z=pi;
 }
 box(stall,oak,0,.51,0,3.11,1.02,1.18);
 for(const Y of [.24,.70,.99])box(stall,beam,0,Y,.605,3.12,.047,.075);
 for(const u of [-1.46,0,1.46])box(stall,beam,u,.51,.616,.076,.92,.085);
 if(kind!==2)box(stall,f,0,.72,.66,1.53,.49,.035);
 merchandise33(stall,kind);
 const lx=1.34,lz=.894,ly=1.88;
 box(stall,iron,lx,2.12,lz,.034,.46,.034);lamp(stall,lx,ly,lz);
 const light=new V(X+side*lz,ly,Z-side*lx);light.power25=.69;ls.push(light);
}
// Shared profiles in metres for wares seen from the player lane, not billboard cards.
function turned33(profile,segments){
 const g=new T.LatheGeometry(profile.map(([r,h])=>new T.Vector2(r,h)),segments);
 g.userData.noShadow24=true;return g;
}
const basket33=turned33([[.02,0],[.27,0],[.31,.035],[.385,.22],[.394,.255],[.366,.255],[.351,.212],[.294,.043],[.02,.041]],20);
const basketRim33=new T.TorusGeometry(.381,.023,6,20).rotateX(pi/2);
const pot33=[
 turned33([[0,0],[.093,0],[.125,.056],[.176,.158],[.170,.245],[.139,.299],[.075,.322],[.067,.375],[.095,.393],[.088,.416],[.069,.415],[.058,.371],[.052,.331],[.057,.284],[0,.258]],20),
 turned33([[0,0],[.089,0],[.114,.051],[.126,.188],[.173,.311],[.166,.355],[.15,.361],[.145,.346],[.142,.316],[.1,.186],[.083,.03],[0,.03]],18)
];
const apple33=turned33([[0,.008],[.031,0],[.068,.011],[.087,.043],[.093,.078],[.085,.117],[.064,.152],[.038,.158],[.017,.147],[0,.147]],12);
const pear33=turned33([[0,.013],[.041,0],[.072,.017],[.082,.06],[.071,.114],[.046,.152],[.031,.199],[.02,.207],[0,.202]],12);
const fig33=turned33([[0,0],[.038,.01],[.063,.038],[.064,.064],[.051,.098],[.025,.123],[.013,.133],[0,.128]],10);
const stem33=new T.CylinderGeometry(.004,.007,.039,6);
const leaf33=(()=>{const g=new T.PlaneGeometry(.058,.029,2,1);const a=g.attributes.position;
 for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i);a.setY(i,abs(x)>.02?y*.07:y);a.setZ(i,abs(x)>.02?0:.009)}
 g.computeVertexNormals();return g;})();
const spice33=(()=>{const g=turned33([[0,0],[.29,0],[.342,.058],[.282,.10],[.22,.137],[.133,.182],[.054,.205],[0,.212]],24);
 const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i),y=p.getY(i);p.setY(i,y+min(1,y*10)*.012*(sin(x*69)+cos(z*61)+sin((z+x)*53)));}
 g.computeVertexNormals();return g;})();
const lid33=turned33([[0,0],[.163,0],[.164,.015],[.131,.026],[.116,.041],[.078,.054],[.026,.072],[.025,.096],[.018,.109],[0,.111]],18);
const lampBase33=turned33([[0,0],[.15,0],[.15,.019],[.126,.033],[.121,.055],[.111,.074],[0,.074]],16);
const basketMat33=mat(0xbca081,wicker33,.93);basketMat33.bumpMap=wicker33;basketMat33.bumpScale=.018;
const dye33=mat(0xffffff,null,.74);dye33.vertexColors=true;
const bareCopper33=mat(0xb66f4e,null,.49);bareCopper33.metalness=.38;bareCopper33.envMap=sky;bareCopper33.envMapIntensity=.28;
const slips33=mat(0xb0a198,porcelain,.52),glaze33=mat(0x627e79,porcelain,.42);
for(const m of [slips33,glaze33]){m.bumpMap=porcelain;m.bumpScale=.006;}
const clay33=mat(0x96614a,null,.78),reed33=mat(0x78644c,wood,.9);
const glass33=mat(0xc18c52,null,.36);glass33.emissive.setHex(0xe2a253);glass33.emissiveIntensity=.43;
const clothRoll33=turned33([[0,0],[.087,0],[.104,.023],[.103,.68],[.088,.716],[.024,.717],[.019,.69],[0,.69]],14);
const rollEnd33=new T.TorusGeometry(.058,.008,5,12).rotateX(pi/2);
const rugs33=[0x9d6154,0x949483,0x536e77].map(color=>{const m=mat(color,canopy32,.92);m.bumpMap=canopy32;m.bumpScale=.012;return m});
const waresBounds33=[[1.30,.44,1.43],[1.35,.31,1.55],[1.35,.34,1.56],[1.33,.46,1.46],[1.32,.37,1.56]];
const stallKits33=[];
function merchandise33(p,kind){
 if(stallKits33[kind]){
  for(const [g,m] of stallKits33[kind])mesh(p,g,m,0,0,0);
  return;
 }
 // Bake only the small, static wares in stall-local space. One batch per material,
 // rather than dozens of separately shadowed objects or an atlas of flat props.
 const pieces=new Map(),model=new T.Object3D(),c=new T.Color();
 function add(g,m,x,y,z,w=1,h=1,d=1,rx=0,ry=0,rz=0,tint=0xffffff){
  model.position.set(x,y,z);model.rotation.set(rx,ry,rz);model.scale.set(w,h,d);model.updateMatrix();
  const copy=g.clone();copy.applyMatrix4(model.matrix);
  if(m===dye33){
   const colors=new Float32Array(copy.attributes.position.count*3);c.setHex(tint);
   const a=copy.attributes.position;
   for(let i=0;i<a.count;i++){
    const base=.86+.15*sin((a.getX(i)-x)*19+(a.getZ(i)-z)*17)+.08*sin(a.getY(i)*44);
    const v=base*(.80+.20*min(1,max(0,(a.getY(i)-y)*11)));
    colors[i*3]=c.r*v;colors[i*3+1]=c.g*v;colors[i*3+2]=c.b*v;
   }
   copy.setAttribute('color',new T.BufferAttribute(colors,3));
  }
  if(!pieces.has(m))pieces.set(m,[]);pieces.get(m).push(copy);
 }
 function basket(x,z,r=1){
  add(basket33,basketMat33,x,1.036,z,r,.72,r);add(basketRim33,reed33,x,1.219,z,r,.83,r);
 }
 if(kind===0){
  const crops=[[[apple33,0xb95a40],[apple33,0x973c3c]],[[pear33,0xc6a25a],[pear33,0x9d8e48]],[[fig33,0x695371],[fig33,0x8e603f]]];
  for(let row=0;row<3;row++){
   const x=(row-1)*.903,z=.09+(row%2)*.037;
   basket(x,z,.99);
   for(let j=0;j<15;j++){
    const outer=j<11,angle=j*2.399+row*.43,rad=outer?.275*Math.sqrt((j+.95)/11):.116;
    const a=x+cos(angle)*rad,b=z+sin(angle)*rad,y=1.113+(outer?0:.089)+.024*cos(j*3.2);
    const [shape,tint]=crops[row][j%2],s=.79+.19*(.5+.5*sin(j*4.34));
    add(shape,dye33,a,y,b,s,s,s,.18*sin(j),angle,.14*cos(j),tint);
    if(j%3===0){
     const top=y+(row===0?.143:row===1?.196:.125)*s;
     add(stem33,dye33,a,top+.013,b,1,1,1,.25,angle,.22,0x8b6950);
     if(row<2)add(leaf33,dye33,a+.022,top+.019,b,1,1,1,-1.17,angle+j,.24,row?0x68733d:0x53613c);
    }
   }
  }
 }else if(kind===1){
  for(const [x,z,s,n,m] of [[-1.22,-.09,.94,0,slips33],[-.86,.24,.59,1,glaze33],[-.53,-.09,1.03,0,clay33],[-.15,.12,.83,1,slips33],[.23,-.09,1.12,0,glaze33],[.58,.25,.67,1,clay33],[.91,-.08,.94,0,slips33],[1.25,.18,.73,1,glaze33]]){
   add(pot33[n],m,x,1.036,z,s,s,s,0,x*3.1,0);
   if(n===0&&s>.99)add(lid33,m,x,1.036+.406*s,z,.55*s,.43*s,.55*s);
  }
 }else if(kind===2){
  for(let i=0;i<3;i++){
   const x=(i-1)*.91;
   for(let j=0;j<(i===1?4:3);j++){
    const z=-.08+(j%2)*.275,y=1.144+.181*Math.floor(j/2)+(j===3?.102:0);
    const a=pi/2+.08*sin(i+j*1.3),s=.95+.08*cos(i+j);
    add(clothRoll33,rugs33[(i+j)%3],x+.365,y,z,s,s,s,0,0,a);
    for(const u of [.024,.69])add(rollEnd33,reed33,x+.365-u*s,y,z,s,s,s,0,0,a);
   }
  }
  for(let i=0;i<2;i++){
   const cloth=new T.PlaneGeometry(.57,.59,6,8);const a=cloth.attributes.position;
   for(let j=0;j<a.count;j++){const x=a.getX(j),y=a.getY(j);a.setZ(j,.592+.015*cos(x*43)+.012*sin(y*16+x*6));}
   cloth.computeVertexNormals();add(cloth,rugs33[i+1],-.54+i*1.08,.725,.075);cloth.dispose();
  }
 }else if(kind===3){
  for(let k=0;k<3;k++){
   const x=(k-1)*.91,z=.075;basket(x,z,1);
   add(spice33,dye33,x,1.179,z,.97,.92+(.145*k),.97,0,k*2,0,[0xc47a3f,0xad5442,0xb5a16c][k]);
  }
 }else{
  for(const [x,z,s] of [[-1.15,.13,.82],[-.72,-.12,1.02],[-.23,.17,.65],[.24,-.10,.88],[.73,.14,.78],[1.21,-.07,.96]]){
   const foot=1.038,body=foot+.23*s;
   add(lampBase33,bareCopper33,x,foot,z,s,s,s);
   add(cyl,glass33,x,body,z,.101*s,.316*s,.101*s);
   add(lid33,bareCopper33,x,foot+.388*s,z,s,1.07*s,s);
   for(let j=0;j<6;j++){
    const a=j*pi/3;add(stem33,bareCopper33,x+sin(a)*.119*s,body,z,1.2,.329/.039*s,1.2);
   }
  }
 }
 const kit=[];
 for(const [m,geoms] of pieces){
  const g=mergeGeometries(geoms);if(!g)throw new Error('Pazar malzemesi birleştirilemedi');
  geoms.forEach(g=>g.dispose());g.userData.noShadow24=true;g.userData.marketWares33=kind;
  kit.push([g,m]);mesh(p,g,m,0,0,0);
 }
 stallKits33[kind]=kit;
}
function house(p,w,h,detail,style=-1,litFront24=false,cumba=0){
let finish=[wall,moss,brick,oak,wall][Math.floor(rand()*5)],bay=rand()>.28?.78:.18
if(style>=0){
 let first=p.children.length
 if(cumba)craftedBay31(p,w,bay,cumba);else streetFront(p,w,h,bay,style,detail)
 for(let i=first;i<p.children.length;i++){
 let o=p.children[i]
 if(o.scale.x<1.35&&o.scale.y<1&&o.scale.z<.6)o.userData.trim=true
 }
}
box(p,wall,0,1.52,-4,w,3.04,8);box(p,finish,0,(h+3)/2,-4+bay/2,w,h-3,8+bay)
box(p,base,0,.37,-4,w+.09,.74,8.18)
mesh(p,hip,roof,0,h+.69,-4+bay/2,(w+1.6)*.707,1.4,(9.6+bay)*.707)
for(let y of [3,h])box(p,beam,0,y,-4+bay/2,w+(y===h?1.5:.4),.21,8+bay+(y===h?1.5:.4))
for(let s of [-1,1]){box(p,beam,s*(w/2-.08),h/2,0,.2,h,.26);box(p,beam,s*(w/2-.08),(h+3)/2,bay,.2,h-3,.22)}
let dx=-w*.26
box(p,beam,dx,1.22,.06,1.7,2.44,.24);box(p,oak,dx,1.14,.21,1.4,2.28,.1)
for(let s of [-1,1]){box(p,iron,dx,1.1+s*.72,.28,1.42,.073,.05);box(p,gold,dx+s*.13,1.09,.29,.05,.06,.03)}
box(p,base,dx,.1,.32,1.9,.2,.8)
for(let level=0;level<=Math.round((h-3)/3);level++){
let n=level?Math.floor(w/1.65):2
for(let i=0;i<n;i++){
let x=level?w*((i+.5)/n-.5):w*.23+(i-.5)*1.38,y=level?1.55+level*3:1.66,z=level?bay:0
box(p,beam,x,y,z+.08,1.25,1.95,.2);const glowing=rand()<.39;
if(detail&&level&&(glowing||litFront24&&i%2===0))trellis24(p,x,y,z+.19,1.02,1.71);else box(p,glowing?lit:glass,x,y,z+.19,1.02,1.71,.04)
if(detail){for(let k of [-1,0,1]){box(p,beam,x+.26*k,y,z+.226,.047,1.72,.04);box(p,beam,x,y+.43*k,z+.23,1.06,.05,.045)}
box(p,oak,x,y-.99,z+.19,1.44,.13,.42)
if(level&&i===0&&w>7.5){
box(p,beam,x,y-.86,z+.43,1.32,.28,.31)
for(let j=0;j<8;j++){
let u=x+(j-3.5)*.153
mesh(p,fruit,j%3?moss:brick,u,y-.71+.07*sin(j),z+.52,.13,.15,.13)
if(j%2)mesh(p,fruit,moss,u,y-.99,z+.62,.092,.36+.15*cos(j),.073)
}}
if(level===1)box(p,beam,x,2.53,bay/2,.16,1.27,.17).rotation.x=.7}
}}
if(rand()<.5){let awning=box(p,red,w*.22,2.65,.89,3.5,.075,1.94);awning.rotation.x=.24;awning.userData.cover=true;box(p,red,w*.22,2.33,1.83,3.5,.24,.055)}
if(detail){
if(w>8.25){
for(let t of [-1,1]){
box(p,oak,dx+.36*t,1.14,.306,.61,1.92,.048)
for(let h of [.61,1.56])box(p,beam,dx+.36*t,h,.334,.47,.64,.034)
ball(p,gold,dx+.12*t,1.04,.39,.043,.063,.039)}
}
if(h>6){
box(p,brick,w*.27,h+.75,-1.4,.72,2.55,.74)
box(p,base,w*.27,h+2,-1.4,.91,.22,.94)}
for(let i=0;i<6;i++)box(p,beam,dx-.58+i*.23,1.13,.264,.018,2.24,.02)
for(let s of [-1,1]){box(p,oak,dx+s*.85,1.21,.2,.16,2.45,.2);box(p,beam,s*w*.375,1.58,.08,.12,3.45,.15).rotation.z=s*.47}
for(let i=0;i<9;i++)box(p,beam,(i-4)*w/9,h-.15,bay+.25,.11,.14,.83)
}
if(detail)mesh(p,wroughtArm36,patina36,dx+1.16,2.68,0);else box(p,beam,dx+1.16,2.78,.51,.10,.10,1.10);
lamp(p,dx+1.16,2.29,1)
return dx+1.16
}
function mosque(p,x,z){
let a=group(p,x,0,z)
box(a,wall,0,6,0,25,12,23)
for(let y of [1,5.1,10.4,11.85])box(a,base,0,y,11.62,25.7,.33,.65)
for(let k=-3;k<=3;k++){
box(a,wall,k*4,5.43,11.99,.84,10.86,1.64)
mesh(a,hip,roof,k*4,11.1,11.99,1,.72,1.55)
}
for(let j=-7;j<=7;j++){
let u=j*.186,bay=group(a);bay.rotation.y=u
box(bay,lit,0,16.4,10.01,.69,1.83,.18)
box(bay,base,.74,16.4,10.02,.14,2.85,.19)
}
for(let y of [14.95,17.85])mesh(a,cyl,base,0,y,0,10.18,.23,10.18)
for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
let d=!i&&!j?10:5,y=d===10?18:12
mesh(a,cyl,wall,i*9,y-3,j*8,d,6,d);mesh(a,fine,roof,i*9,y,j*8,d,d*.84,d);mesh(a,cone,gold,i*9,y+d*.84,j*8,.32,3,.32)
}
for(let s of [-1,1])for(let t of [-1,1]){
let x=s*16,z=t*13,h=t>0?32:38
mesh(a,cyl,wall,x,h/2,z,1,h,1)
mesh(a,cyl,base,x,4.85,z,1.76,9.7,1.76)
mesh(a,cone,wall,x,10.48,z,1.76,2.25,1.76)
mesh(a,cone,gold,x,h+8.8,z,.18,2,.18)
for(let y of [h-13,h-6]){mesh(a,cone,wall,x,y,z,1.9,2,1.9).rotation.z=pi;mesh(a,cyl,roof,x,y+1,z,1.94,.4,1.94)}
mesh(a,cone,roof,x,h+4,z,1.3,9,1.3)
}
for(let i=-5;i<=5;i+=2)for(let y of [3,8]){box(a,lit,i*2,y,11.76,.8,1.7,.12);ball(a,lit,i*2,y+.85,11.76,.4,.46,.1)}
}
let lastCull=new V(999,999,999),lastLOD=-1;
const fruit=new T.IcosahedronGeometry(1,0)
let chunks=new Map(),blocks=[],lamps=[],cx,cz,quality=2
const terrace=mat(0x95877a,tile(rock,13),.54);terrace.bumpMap=terrace.map;terrace.bumpScale=.055;terrace.envMap=sky;terrace.envMapRotation.y=nightRotation24;terrace.envMapIntensity=.105;terrace.onBeforeCompile=ground.onBeforeCompile
// One profile for rendered treads, ankle targets, movement, navigation and camera.
const garden29={west:40,east:94,lo:46,hi:82,rise:.18,tread:.5,steps:12,half:2.5,top:2.16,roof:6.89,radius:6.30};
const gardenVista29={name:'Servili Seyir Terası',to:[64,-13.25]};
const gardenWest29={name:'Köşk Merdiveni',to:[43,0]};
const gardenEast29={name:'Köşk Rampası',to:[88,0]};
const gardenTargets29=Object.fromEntries([gardenVista29,gardenWest29,gardenEast29].map(x=>[x.name,x.to]));
function gardenHeight29(x,z){
 const g=garden29;
 if(abs(z)>16||x<g.west||x>g.east)return 0;
 if(x>=g.lo&&x<=g.hi)return g.top;
 if(abs(z)>g.half)return 0;
 if(x<g.lo)return min(g.steps,1+Math.floor((x-g.west)/g.tread))*g.rise;
 return (g.east-x)*g.rise;
}
function gardenRoof29(x,z){
 const d=Math.hypot(x-64,z);
 if(d<garden29.radius)return garden29.roof;
 return 0;
}
function elevation(x,z){
 if(z>=40&&z<=92)return terraceHeight(x,z);
 return gardenHeight29(x,z);
}
const leafPlane=new T.PlaneGeometry(1,1,1,6)
const trees=[tall,wideTree].map(texture=>{
let m=new T.MeshLambertMaterial({map:texture,alphaTest:.52,side:T.DoubleSide,color:0xb7c1a9,emissive:0x0c1214})
m.onBeforeCompile=q=>{
q.uniforms.wind=windClock
q.vertexShader='uniform float wind;\n'+q.vertexShader.replace('#include <begin_vertex>',`
#include <begin_vertex>
transformed.x+=.014*uv.y*uv.y*sin(wind*1.7+instanceMatrix[3].x+uv.y*4.);`)
}
return m})
function cypress(p,x,y,z,h,style){
let angle=sin(x*17+z*5)
for(let j=0;j<3;j++)mesh(p,leafPlane,trees[style],x,y+h*.49,z,h*(style?.37:.31),h,1).rotation.y=angle+j*pi/3
}
let shape=new T.Shape()
shape.moveTo(-1.94,4.73);shape.lineTo(-1.94,2.63);shape.lineTo(-1.71,2.63)
shape.bezierCurveTo(-1.6,3.75,-.7,3.89,0,4.34)
shape.bezierCurveTo(.7,3.89,1.6,3.75,1.71,2.63)
shape.lineTo(1.94,2.63);shape.lineTo(1.94,4.73);shape.closePath()
let arcade=new T.ExtrudeGeometry(shape,{depth:.32,bevelSize:.026,bevelThickness:.023,bevelSegments:1,curveSegments:10})
const ceramic=mat(0xd6e6ea,porcelain,.28)
ceramic.envMap=sky;ceramic.envMapRotation.y=nightRotation24;ceramic.envMapIntensity=.28
const pool=mat(0x326969,null,.16)
pool.envMap=sky;pool.envMapRotation.y=nightRotation24;pool.envMapIntensity=.85;pool.bumpMap=sea.bumpMap;pool.bumpScale=.012
const paintedBand=new T.CylinderGeometry(1,1,1,48,1,true)
let beltUV=paintedBand.attributes.uv
for(let j=0;j<beltUV.count;j++)beltUV.setX(j,beltUV.getX(j)*12)
const streamMat=new T.MeshBasicMaterial({color:0x9bc8d2,transparent:true,opacity:.62,depthWrite:false})
streamMat.onBeforeCompile=q=>{
q.uniforms.flow=wave
q.fragmentShader='uniform float flow;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
outgoingLight*=.82+.46*sin(vFlowY*41.+flow*12.)+.25*cos(vFlowY*76.+flow*20.);
#include <opaque_fragment>`)
q.vertexShader='varying float vFlowY;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFlowY=position.y;')
q.fragmentShader='varying float vFlowY;\n'+q.fragmentShader
}
// All pool tops use local coordinates, independent of the loaded chunk.
const jetPath=new T.QuadraticBezierCurve3(new V(0,0,0),new V(0,.065,.36),new V(0,-.65,.72))
const jet=new T.TubeGeometry(jetPath,12,.019,6,false)
// A curved stem with folded, lobed leaves. All strands share a single mesh.
function ivyGeometry(){
 let geo=new T.BufferGeometry(),verts=[],colors=[]
 function face(a,b,c,tint){
  verts.push(...a,...b,...c)
  for(let j=0;j<3;j++)colors.push(...tint)
 }
 let spine=t=>[.068*sin(9*t),-t,.04+.03*cos(11*t)]
 for(let i=0;i<18;i++){
  let t=i/18,a=spine(t),b=spine(t+1/18),s=i%2?1:-1
  let u=[a[0]+.013,a[1],a[2]],v=[b[0]+.013,b[1],b[2]]
  face(a,b,u,[.13,.09,.04]);face(u,b,v,[.13,.09,.04])
  let leaf=(x,y,z)=>[a[0]+s*x*(1-.44*t),a[1]+y,a[2]+z]
  let heart=leaf(.072,-.04,.075),tint=i%6===0?[.32,.052,.023]:[.05+.03*cos(i),.13+.064*sin(i),.036]
  let outline=[a,leaf(.075,.024,.028),leaf(.083,-.009,.043),leaf(.19,-.088,.048),leaf(.084,-.081,.045),leaf(.056,-.118,.033)]
  outline.forEach((p,k)=>face(p,outline[(k+1)%outline.length],heart,tint))
 }
 geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 return geo
}
const ivy=ivyGeometry(),foliage=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
foliage.onBeforeCompile=q=>{
 q.uniforms.gust=windClock
 q.vertexShader='uniform float gust;\n'+q.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 transformed.x+=.024*position.y*sin(gust*1.9+position.y*4.+instanceMatrix[3].x);
 `)
}
const ivyAutumn24=ivy.clone();
const ivyTints24=ivyAutumn24.attributes.color;
for(let i=0;i<ivyTints24.count;i++){
 const leaf=i%24;
 if(leaf<6)continue;
 const n=Math.floor(i/24),tone=.5+.5*sin(n*2.3);
 ivyTints24.setXYZ(i,.21+.17*tone,.025+.048*tone,.019+.025*tone);
}
ivyAutumn24.userData.noShadow24=true;
function climbingIvy24(p,w,bay,side){
 for(let j=0;j<(side===1?12:8);j++){
  const lower=j>=8;
  const x=w*(side*.37+.047*((lower?j-7:j)-3.5));
  const stem=mesh(p,ivyAutumn24,foliage,x,(lower?4.25:5.92)+.25*sin(j*.84),bay+.35+.09*sin(j*2.5),1.55,1.28+.43*(j%4),1.6);
  stem.rotation.z=.24*sin(j*.79);
  stem.userData.trim=true;
 }
}
function vines(p,x,y,z,length){
 for(let j=-2;j<=2;j++){
  let o=mesh(p,ivy,foliage,x+.27*j,y,z+.04*cos(j),1.78,length*(.79+.21*sin(8*j+x)),1.2)
  o.userData.trim=true
 }
}
function tap(p,x,z,y){
 box(p,base,x,y-.14,z,.62,1.14,.31)
 box(p,ceramic,x,y-.08,z+.168,.49,.89,.052)
 box(p,wall,x,y+.45,z,.76,.12,.44)
 mesh(p,cyl,gold,x,y,z+.29,.065,.28,.065).rotation.x=pi/2
 mesh(p,jet,streamMat,x,y,z+.42)
}
pool.onBeforeCompile=q=>{
 Object.assign(q.uniforms,{clock:wave,fall:precipitation,breezeTime:windClock})
 q.vertexShader='varying vec2 basinXZ; varying float basinKind; varying float basinZ; varying float basinX;\n'+q.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 basinXZ=(instanceMatrix*vec4(position,0.)).xz;
 basinKind=instanceMatrix[3].y; basinZ=instanceMatrix[3].z; basinX=instanceMatrix[3].x;
 `)
 q.fragmentShader='varying vec2 basinXZ; varying float basinKind; varying float basinZ; varying float basinX; uniform float clock,fall,breezeTime;\n'+q.fragmentShader.replace('#include <normal_fragment_maps>',`
 #include <normal_fragment_maps>
 if(length(vViewPosition)<30.){
 vec2 p=basinXZ;
 vec2 delta=p-vec2(0.,basinKind>2.?0.:-.18);
 if(basinKind>.7&&basinKind<1.){
 float a=floor(atan(p.y,p.x)/.785398+.5)*.785398;
 delta=p-1.24*vec2(cos(a),sin(a));
 }
 if(abs(basinZ+3.3)<.04&&abs(basinX+2.34)<.05){delta=p-vec2(.24,0.);}
 if(basinZ>127.9&&basinZ<128.1){float a=floor(atan(p.y,p.x)/1.570796+.5)*1.570796;delta=p-1.27*vec2(cos(a),sin(a));}
 bool indoorBath=abs(basinZ-109.5)<.05&&(abs(basinX-49.)<.05||abs(basinX-79.)<.05);
 float d=length(delta);
 float fronts=indoorBath?0.:sin(36.*d-10.*clock)*exp(-2.9*d);
 vec2 drift=vec2(sin(p.y*12.+breezeTime*2.),cos(p.x*16.-breezeTime));
 vec2 tileP=p*2.7;
 float seed=fract(sin(dot(floor(tileP),vec2(19.2,37.1)))*1837.);
 float age=fract(clock*1.65+seed);
 vec2 ripple=fract(tileP)-.5;
 float drop=(indoorBath?0.:fall)*(1.-age)*(1.-smoothstep(.01,.065,abs(length(ripple)-.42*age)));
 vec2 n=drift*(indoorBath?.009:.024)+delta/(.001+d)*fronts*.21+ripple*drop*.42;
 normal=normalize(normal+mat3(viewMatrix)*vec3(n.x,0.,n.y));
 diffuseColor.rgb+=vec3(.22,.32,.31)*(max(0.,fronts)*.44+drop*.32+(indoorBath?0.:1.-smoothstep(.03,.13,d)));
 }
 `)
}
const basin=new T.CylinderGeometry(1,1,1,12)
// A real recess, raised lip and running water at a walkable street landmark.
const fountain25=Object.freeze({name:'Fener Çeşmesi',x:-2.96,z:-3.3,to:[.10,-3.3],water:.58});
const fountainStone25=mat(0xb8ad9e,fountainRelief25,.72);
fountainStone25.bumpMap=fountainRelief25;fountainStone25.bumpScale=.022;
const fountainArc25=(()=>{
 const s=new T.Shape();
 s.moveTo(-1.13,0);s.lineTo(-1.13,1.89);
 s.bezierCurveTo(-1.13,2.48,-.48,2.77,0,2.87);
 s.bezierCurveTo(.48,2.77,1.13,2.48,1.13,1.89);
 s.lineTo(1.13,0);s.lineTo(.83,0);s.lineTo(.83,1.84);
 s.bezierCurveTo(.83,2.13,.34,2.43,0,2.55);
 s.bezierCurveTo(-.34,2.43,-.83,2.13,-.83,1.84);
 s.lineTo(-.83,0);s.closePath();
 return new T.ExtrudeGeometry(s,{depth:.24,curveSegments:18,bevelEnabled:true,bevelSize:.022,bevelThickness:.018,bevelSegments:2});
})();
const fountainJetPath25=new T.QuadraticBezierCurve3(new V(),new V(0,.10,.41),new V(0,-.75,.57));
const fountainJet25=new T.TubeGeometry(fountainJetPath25,18,.019,7,false);
fountainJet25.userData.noShadow24=true;
function streetFountain25(p,bounds,lights){
 const {x,z,water}=fountain25,wallFace=group(p,x,0,z);
 wallFace.rotation.y=pi/2;
 box(wallFace,base,0,1.45,-.29,2.5,2.90,.50);
 box(wallFace,fountainStone25,0,1.54,.025,1.59,1.72,.055);
 mesh(wallFace,fountainArc25,wall,0,0,.06);
 box(wallFace,base,0,.16,.12,2.36,.105,.42);
 box(wallFace,base,0,2.927,-.12,2.59,.144,.86);
 for(const d of [-1,1]){
  box(wallFace,wall,d*1.04,1.19,.25,.15,1.82,.13);
  box(wallFace,ceramic,d*.91,1.62,.34,.11,1.32,.043);
  box(wallFace,base,d*.99,.44,.58,.17,.53,.85);
  box(wallFace,wall,d*.99,.615,.60,.22,.14,.92);
 }
 box(wallFace,base,0,.19,.57,2.17,.37,1.02);
 box(wallFace,wall,0,.46,1.0,2.17,.40,.19);
 box(wallFace,ceramic,0,.61,1.04,1.95,.09,.043);
 box(wallFace,wall,0,.654,1.01,2.22,.13,.22);
 mesh(wallFace,plane,pool,0,water,.62,1.8,1,.72);
 mesh(wallFace,cyl,gold,0,1.33,.27,.07,.27,.07).rotation.x=pi/2;
 mesh(wallFace,fountainJet25,streamMat,0,1.33,.29);
 lamp(wallFace,-1.06,2.25,.44);
 const light=new V(x+.44,2.25,z+1.06);light.power25=.66;lights.push(light);
 bounds.push([x+.30,z,.82,1.18,2.97]); // X depth, Z width; central road remains clear.
}
function caravan(p,bounds,ls){
let court=group(p,-64,0,0)
function block(x,z,w,d,h){bounds.push([x-64,z,w,d,h])}
function lantern(x,y,z){lamp(court,x,y,z);ls.push(new V(x-64,y,z))}
for(let side=0;side<4;side++){
let theta=side*pi/2,wing=group(court);wing.rotation.y=theta
function solid(x,z,w,d,h){
let a=Math.round(cos(theta)),b=Math.round(sin(theta))
block(x*a+z*b,z*a-x*b,abs(w*a+d*b),abs(d*a+w*b),h)}
for(let sign of [-1,1]){
box(wing,brick,sign*11,3.77,-17,17.8,7.54,6)
solid(sign*11,-17,8.9,3,7.6)
box(wing,base,sign*11,.46,-17,18,.92,6.14)
box(wing,wall,sign*11,5.66,-13.93,18,3.63,.18)
box(wing,beam,sign*11,3.93,-12.18,18,.25,4.25)
for(let u of [2.18,19.78])box(wing,ceramic,sign*u,1.88,-13.89,.48,3.75,.34)
}
box(wing,wall,0,5.8,-17,4.4,3.6,6.04)
box(wing,beam,0,7.62,-15.9,40.4,.28,9.1)
mesh(wing,hip,roof,0,8.75,-16,28.9,2.2,6.65)
for(let k=-3;k<=3;k++){
let x=k*3.84
mesh(wing,arcade,wall,x,-.72,-10.58)
box(wing,ceramic,x,3.78,-10.22,3.85,.49,.12)
for(let y of [3.48,4.06])box(wing,gold,x,y,-10.12,3.86,.054,.1)
for(let s of [-1,1]){
box(wing,beam,x+s*.76,5.67,-13.76,1.23,2.24,.19)
box(wing,(k+side+s)%3===0?glass:lit,x+s*.76,5.67,-13.65,.97,1.94,.06)
box(wing,beam,x+s*.76,5.67,-13.59,.055,1.99,.08)
box(wing,beam,x+s*.76,5.91,-13.59,1,.085,.08)
}
if(k){
box(wing,beam,x,1.37,-13.77,2.15,2.74,.22)
box(wing,oak,x,1.27,-13.62,1.88,2.54,.14)
box(wing,iron,x,1.24,-13.53,.07,2.49,.07)
}
box(wing,beam,x,4.88,-10.43,3.85,.11,.13)
for(let t=-3;t<=3;t++)box(wing,beam,x+t*.51,4.46,-10.43,.057,.86,.075)
if((k+side)%3===0)box(wing,red,x,4.26,-10.31,1.68,1.3,.075)
}
for(let k=-4;k<4;k++){
let x=(k+.5)*3.84
mesh(wing,cyl,base,x,1.61,-10.43,.208,3.22,.208)
for(let y of [.16,2.59])mesh(wing,cyl,wall,x,y,-10.43,.32,.29,.32)
solid(x,-10.43,.25,.25,3.95)
box(wing,beam,x,5.73,-10.43,.17,3.59,.17)
if(k===-1||k===0){
let z=-9.93
lantern(x*cos(theta)+z*sin(theta),2.35,z*cos(theta)-x*sin(theta))
}}
for(let k of [-1,1]){
box(wing,ceramic,k*2.36,2.49,-20.14,.79,5,.33)
box(wing,base,k*2.36,5.1,-20.12,1.05,.23,.49)
for(let j=0;j<5;j++){
let x=k*(4+j*3.3)
box(wing,beam,x,5.51,-20.07,1.47,2.41,.21)
box(wing,(side+j)%2?lit:glass,x,5.51,-20.23,1.2,2.12,.13)
box(wing,beam,x,5.51,-20.32,.08,2.15,.08)
box(wing,beam,x,5.71,-20.32,1.22,.09,.08)
}}
mesh(wing,arcade,wall,0,.45,-20.23)
box(wing,ceramic,0,5.35,-20.19,5.33,.56,.24)
}
for(let [h,r,d,m] of [[.09,3.18,.18,base],[.23,2.92,.16,wall],[.51,2.64,.48,ceramic],[.79,2.78,.11,wall],[.86,2.52,.05,pool],[1.28,.55,.87,ceramic],[1.76,1.27,.17,wall],[1.91,1.16,.16,ceramic],[2.06,1.23,.14,gold],[2.34,.26,.51,wall]])mesh(court,m===ceramic?paintedBand:basin,m,0,h,0,r,d,r)
ball(court,gold,0,2.67,0,.2,.25,.2)
block(0,0,2.99,2.99,1)
for(let a of [pi*.25,-pi*.25,pi*.75,-pi*.75]){
let x=2.57*cos(a),z=2.57*sin(a)
mesh(court,basin,base,x,.99,z,.21,.31,.21)
lantern(x,1.39,z)
}
for(let k=0;k<8;k++){
let a=k*pi/4
let spout=group(court);spout.rotation.y=a
mesh(spout,cyl,streamMat,0,1.43,1.24,.025,1.11,.025)
ball(spout,gold,0,1.99,1.22,.062,.062,.095)
}
for(let s of [-1,1])for(let t of [-1,1]){
let x=7.85*s,z=7.85*t
mesh(court,basin,brick,x,.53,z,.71,1.06,.71)
mesh(court,basin,ceramic,x,1.01,z,.77,.21,.77)
cypress(court,x,.95,z,5.7,0)
block(x,z,.67,.67,6.6)
lantern(x-s*.91,1.77,z)
box(court,beam,x-s*.91,.69,z,.11,1.38,.11)
}
}

// A continuous rib follows the meridian of the lead-covered cupola.
// Model only the upper shell; a full sphere's lower half hung through the ceiling.
const gardenDome29=new T.LatheGeometry(Array.from({length:21},(_,i)=>{
 const a=i*pi/40;return new T.Vector2(5.6*cos(a),2.65*sin(a));
}),48);
const gardenRib29=new T.TubeGeometry(new T.CatmullRomCurve3(Array.from({length:15},(_,i)=>{
 const a=i*pi/28;return new V(5.61*cos(a),5.14+2.66*sin(a),0);
})),24,.035,5,false);
// Avoid stretching one tile across a retaining wall or compressing it onto a riser.
const gardenBlocks29=new Map();
const gardenCeil29=new T.CircleGeometry(4.62,48).rotateX(pi/2);
const gardenDry29=new T.CircleGeometry(5.56,48).rotateX(-pi/2);
const gardenInlay29=new T.RingGeometry(5.49,5.56,48).rotateX(-pi/2);
const gardenBead29=new T.TorusGeometry(4.68,.05,6,48).rotateX(pi/2);
function gardenStone29(p,m,x,y,z,w,h,d){
 const key=[w,h,d].join(',');
 let geo=gardenBlocks29.get(key);
 if(!geo){
  geo=new T.BoxGeometry(w,h,d);
  const at=geo.attributes.position,n=geo.attributes.normal,uv=geo.attributes.uv;
  for(let j=0;j<at.count;j++){
   const a=at.getX(j),b=at.getY(j),c=at.getZ(j);
   const u=abs(n.getX(j))>.5?c:a,v=abs(n.getY(j))>.5?c:b;
   uv.setXY(j,.5+u*.66,.5+v*.66);
  }
  gardenBlocks29.set(key,geo);
 }
 return mesh(p,geo,m,x,y,z);
}
function garden(p,bounds,ls){
 const g=garden29,y=g.top;
 gardenStone29(p,quayAshlarMat27,64,1.055,0,36,2.11,32);
 gardenStone29(p,quayAshlarMat27,64,2.08,0,36.05,.14,32.05);
 mesh(p,plane,terrace,64,y,0,36,1,32);
 for(let j=0;j<g.steps;j++){
  const x=g.west+(j+.5)*g.tread,h=(j+1)*g.rise;
  gardenStone29(p,quayAshlarMat27,x,h/2,0,g.tread,h,2*g.half);
  gardenStone29(p,gardenPaving29,x,h-.021,0,g.tread,.042,2*g.half+.015);
  box(p,wall,x-g.tread/2+.023,h-.024,0,.046,.048,2*g.half+.034);
 }
 const tilt=Math.atan(g.rise),length=(g.east-g.hi)/cos(tilt);
 // Offset the slab perpendicular to its surface so its top meets both landings.
 gardenStone29(p,gardenPaving29,(g.hi+g.east)/2-.05*sin(tilt),y/2-.05*cos(tilt),0,length,.10,2*g.half).rotation.z=-tilt;
 for(const side of [-1,1]){
  const z=side*2.19;
  box(p,quayAshlarMat27,(g.hi+g.east)/2-.025*sin(tilt),y/2-.025*cos(tilt),z,length,.05,.17).rotation.z=-tilt;
  for(const X of [40.18,45.77,82.23,93.76]){
   const Z=side*2.64,H=gardenHeight29(X,0);
   mesh(p,quayPillar27,quayAshlarMat27,X,H,Z);
   bounds.push([X,Z,.25,.27,H+.83]);
   lamp(p,X,H+.95,Z);const light=new V(X,H+.95,Z);light.power25=.32;ls.push(light);
  }
  for(const X of [49,79])for(const Z of [-12.8,12.8]){
   // Side bays frame the vista; their furniture stays out of the through route.
   box(p,oak,X,y+.48,Z,2.64,.15,.64);
   for(const d of [-1,1])box(p,quayAshlarMat27,X+d*.92,y+.21,Z,.24,.42,.51);
   bounds.push([X,Z,1.32,.33,y+.56]);
  }
 }
 for(const z of [-2.14,2.14]){
  for(const x of [51.15,76.85]){
   box(p,base,x,y+.008,z,9.9,.016,.28);
   for(let j=0;j<13;j++)box(p,ceramic,x+(j-6)*.72,y+.019,z,.19,.02,.19).rotation.y=pi/4;
  }
 }
 for(const x of [61.5,66.5]){
  const z=-14.2;
  mesh(p,basin,quayAshlarMat27,x,y+.24,z,.47,.48,.47);
  mesh(p,paintedBand,ceramic,x,y+.50,z,.50,.15,.50);
  for(let j=0;j<3;j++)mesh(p,leafPlane,trees[1],x,y+.95,z,1.03,.98,1).rotation.y=j*pi/3;
  bounds.push([x,z,.49,.49,y+1.38]);
 }
 box(p,oak,64,y+.47,-14.63,2.42,.13,.59);
 for(const d of [-1,1])box(p,quayAshlarMat27,64+d*.84,y+.2,-14.63,.26,.40,.52);
 bounds.push([64,-14.63,1.21,.30,y+.55]);
for(let s of [-1,1]){
box(p,base,64,2.55,s*15.85,36,.78,.3)
box(p,wall,64,2.99,s*15.85,36,.11,.46)
bounds.push([64,s*15.85,18,.19,3.04])
for(let X of [46,82]){
let z=s*9.23
box(p,base,X,2.54,z,.35,.82,13.54)
box(p,wall,X,3,z,.5,.13,13.54)
bounds.push([X,z,.21,6.77,3.1])
}
for(let [a,b] of [[40,46],[82,94]]){
bounds.push([(a+b)/2,s*2.51,(b-a)/2,.12,3.1])
for(let k=a;k<=b;k++){
let h=gardenHeight29(k,0)
box(p,base,k,h/2+.32,s*2.51,.99,h+.64,.24)
box(p,wall,k,h+.67,s*2.51,1,.08,.31)}}
for(let X of [46,54,74,82]){
let Z=s*2.8
mesh(p,cyl,iron,X,3.38,Z,.072,2.44,.072)
lamp(p,X,4.63,Z);ls.push(new V(X,4.63,Z))
bounds.push([X,Z,.12,.12,4.95])}
for(let X of [52,76]){
let z=s*9
box(p,moss,X,y+.11,z,8,.22,8)
for(let q of [-1,1]){
box(p,base,X,y+.2,z+q*4,8,.4,.27)
box(p,base,X+q*4,y+.2,z,.27,.4,8)}
bounds.push([X,z,4.1,4.1,2.59])
for(let k=0;k<7;k++){
let a=k*2.4,x=X+cos(a)*2.55,b=z+sin(a)*2.55,h=4+rand()*6
mesh(p,cyl,beam,x,2.88,b,.088,1.18,.088)
cypress(p,x,2.36,b,h+1,k%2)
for(let n=0;n<5;n++)mesh(p,leafPlane,trees[n%2],x+rand()-.5,2.73,b+rand()-.5,1.54,.94,1).rotation.y=n*1.34
}}}
let a=group(p,64,y,0)
mesh(a,gardenDry29,gardenDryMat29,0,.013,0);
mesh(a,gardenInlay29,capstone27,0,.017,0);
for(let k=0;k<8;k++){
let angle=pi/8+k*pi/4,x=5*cos(angle),z=5*sin(angle)
mesh(a,cyl,wall,x,2.31,z,.22,4.62,.22)
bounds.push([64+x,z,.25,.25,6.9])
for(let h of [.16,.42,4.22,4.5])mesh(a,cyl,h===.42||h===4.22?gold:base,x,h,z,.36,.18,.36)
let arch=group(a,0,0,0);arch.rotation.y=k*pi/4
mesh(arch,arcade,wall,0,0,4.42)
box(arch,red,0,4.54,4.82,3.84,.26,.046)
for(let h of [4.38,4.7])box(arch,gold,0,h,4.84,3.84,.04,.06)
for(let t of [-1,1])box(arch,ceramic,t*1.65,3.77,4.82,.47,1.21,.05)
}
mesh(a,gardenCeil29,gardenCeilMat29,0,4.641,0);
mesh(a,gardenBead29,gold,0,4.626,0);
for(let j=0;j<8;j++){
 const t=j*pi/4;
 box(a,beam,2.3*cos(t),4.635,2.3*sin(t),4.37,.079,.105).rotation.y=-t;
}
for(let [h,w,m] of [[4.73,5.87,beam],[4.92,6.1,gold],[5.04,6.31,roof]])mesh(a,cyl,m,0,h,0,w,.16,w)
mesh(a,gardenDome29,roof,0,5.14,0)
for(let j=0;j<12;j++)mesh(a,gardenRib29,beam,0,0,0).rotation.y=j*pi/6
for(let j=0;j<24;j++){
 const t=j*pi/12;
 box(a,beam,5.63*cos(t),4.70,5.63*sin(t),.22,.23,.38).rotation.y=-t;
}
mesh(a,cone,gold,0,8.22,0,.18,1.4,.18)
mesh(a,cyl,iron,0,3.86,0,.037,2.5,.037)
lamp(a,0,2.69,0);ls.push(new V(64,4.82,0))
}
const mirror=new Reflector(new T.PlaneGeometry(220,63.99),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.002})
mirror.rotation.x=-pi/2
mirror.position.set(0,-.658,-64)
const wm=mirror.material
wm.uniforms.seconds=wave
wm.uniforms.airWet30=precipitation
wm.vertexShader='varying vec3 surface;\n'+wm.vertexShader.replace('vUv =','surface=(modelMatrix*vec4(position,1.)).xyz;vUv =')
wm.fragmentShader='uniform float seconds,airWet30; varying vec3 surface;\n'+wm.fragmentShader.replace(/vec4 base = texture2DProj[^;]+;\s*gl_FragColor[^;]+;/,`
vec2 p=surface.xz;
float t=seconds;
float a=sin(p.y*7.3+t*1.8+sin(p.x*2.5+t))*.54+sin(dot(p,vec2(2.8,13.2))-t*2.1)*.25;
float b=sin(dot(p,vec2(3.3,25.1))+t*3.2+sin(p.x*6.1-p.y*2.4+t))*.18;
float c=cos(p.x*4.1+p.y*1.9+t);
vec2 uv=vUv.xy/vUv.w+vec2(.003*c+.001*a,.024*(a+b));
vec3 reflectColor=texture2D(tDiffuse,clamp(uv,vec2(.003),vec2(.997))).rgb;
float grazing=pow(1.-clamp(normalize(cameraPosition-surface).y,0.,1.),3.);
vec3 body=vec3(.009,.027,.041)*(1.+a*.29);
float swell=.83+.17*cos(p.y*16.+t*4.4+sin(p.x*8.));
vec3 waterColor=mix(body,reflectColor*swell,.19+.52*grazing);
waterColor+=vec3(.09,.15,.19)*pow(max(0.,a+b),9.)*(.64+.28*airWet30);
gl_FragColor=vec4(waterColor,1.);`)
scene.add(mirror)
const reflectNow=mirror.onBeforeRender
let reflectionUpdates30=0,reflectedAt=-10,reflectedPos=new V(999,0,999),reflectedDir=new T.Quaternion()
mirror.onBeforeRender=function(renderer,world,eye){
if(eye!==cam)return
let t=wave.value
if(quality===2&&(t-reflectedAt<.085||t-reflectedAt<.24&&eye.position.distanceToSquared(reflectedPos)<.035&&reflectedDir.angleTo(eye.quaternion)<.012))return
reflectedAt=t;reflectedPos.copy(eye.position);reflectedDir.copy(eye.quaternion)
let wet=rain.visible
rain.visible=false
try{reflectNow.call(this,renderer,world,eye);reflectionUpdates30++}finally{rain.visible=wet}
}
function loftHull(){
let vertices=[],uv=[],indices=[]
for(let i=0;i<=32;i++){
let u=i/16-1,w=1.66*(1-Math.pow(abs(u),2.4))+.035,h=.64*u*u
let profile=[[-w,.69],[-w*.88,.09],[-w*.62,-.39],[0,-.74],[w*.62,-.39],[w*.88,.09],[w,.69],[w*.94,.69],[w*.78,.27],[-w*.78,.27],[-w*.94,.69],[-w,.69]]
profile.forEach(([dx,dy],j)=>{
vertices.push(dx,dy+h,u*6.8);uv.push(i/8,j*.25)
let n=i*12+j
if(i&&j)indices.push(n-13,n-1,n,n-13,n,n-12)
})}
let g=new T.BufferGeometry()
g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();return g
}
const hull=loftHull(),shipWood=mat(0x876047,tile(wood,1)),sailCloth=mat(0xceb995,lime)
shipWood.side=sailCloth.side=T.DoubleSide
const sail=new T.PlaneGeometry(1,1,12,14),spos=sail.attributes.position
for(let i=0;i<spos.count;i++){
let x=spos.getX(i),y=spos.getY(i)
spos.setXYZ(i,x*(1+.25*y),y+.055*x*x,.19*(1-4*y*y)*(1-2*x*x)+.009*sin(x*37))
}
sail.computeVertexNormals()
function coaster(p,x,z,scale,heading){
let boat=group(p,x,-.58,z);boat.scale.setScalar(scale);boat.rotation.y=heading
mesh(boat,hull,shipWood,0,0,0)
mesh(boat,cyl,beam,0,5.22,0,.092,10.8,.092)
for(let h of [3.1,9.1])box(boat,beam,0,h,-.1,h>5?6.9:5.4,.114,.114)
mesh(boat,sail,sailCloth,0,6.05,.03,5.74,5.96,4.4)
for(let side of [-1,1]){
box(boat,beam,0,4.88,side*2.98,.038,10.35,.038).rotation.x=-side*.609
box(boat,beam,side*1.64,9.74,0,.036,3.59,.036).rotation.z=side*1.18
for(let i=-4;i<=4;i++)mesh(boat,cyl,beam,side*1.54*(1-Math.pow(abs(i/5),2.4)),.76+.6*(i/5)**2,i*1.36,.044,.38,.044)
}
box(boat,red,.75,10.31,0,1.5,.53,.035)
box(boat,beam,0,.83,3.52,1.65,.84,1.92)
box(boat,roof,0,1.33,3.52,2.05,.16,2.25)
box(boat,lit,0,.91,4.51,1.2,.32,.05)
lamp(boat,0,1.84,4)
boat.userData.float=true
}
const mooring22=new T.LatheGeometry([
 new T.Vector2(0,0),new T.Vector2(.19,0),new T.Vector2(.2,.045),
 new T.Vector2(.158,.10),new T.Vector2(.112,.38),new T.Vector2(.178,.45),
 new T.Vector2(.187,.49),new T.Vector2(.14,.54),new T.Vector2(0,.55)
],14);
const coil22=new T.TorusGeometry(.27,.023,5,24).rotateX(-pi/2);
const rope22=new T.MeshLambertMaterial({color:0x74634b,map:wood});
const edgeStone22=mat(0x777773,lime,.75);
function quayEdge22(p,bounds){
 // Surface and parapet stay on the water chunk side; two pier mouths remain clear.
 for(const [lo,hi] of [[-31.9,-17.55],[-12.45,12.45],[17.55,31.9]]){
  const mid=(lo+hi)/2,span=hi-lo;
  box(p,edgeStone22,mid,-.25,-32.13,span,.44,.42);
  for(let i=0,n=Math.ceil(span/1.94);i<n;i++){
   const w=span/n,x=lo+(i+.5)*w;
   box(p,base,x,-.03+.008*sin(i),-32.05,w-.025,.18,.42).rotation.y=.013*sin(i*5);
  }
 }
 for(const [x,z] of [[-19,-31.05],[-11,-31.05],[11,-31.05],[19,-31.05]]){
  mesh(p,mooring22,iron,x,0,z);
  box(p,edgeStone22,x,.031,z,.47,.062,.45);
  for(let i=0;i<3;i++)mesh(p,coil22,rope22,x+.36,.043+i*.044,z+.22,.97-.05*i,1,.92-.06*i);
  bounds.push([x,z,.23,.23,.55]);
 }
}
// The deck rectangles are shared by geometry, minimap and pathfinding.
const eastLandmarks26=Object.freeze({'Kayıkhane':[64,-60.5],'Doğu İskelesi':[79,-33.1]});
const eastDeck=[[49,-47.5,5,31],[79,-47.5,5,31],[55,-60.5,7,5],[73,-60.5,7,5],[64,-60.5,11,11]]
function onDeck(x,z){
 if(x<47.19||x>80.81||z< -65.7||z> -31.62)return false
 let u=abs(x-64)
 // Leave 4 cm between the walkable lane and the railing. Compare both
 // edges in world coordinates to avoid subtractive rounding at the seams.
 return u>=12.8&&z>=-62.23||z>=-62.25&&z<=-58.75||u<=5.2&&abs(z+60.5)<=5.2
}
// Reuse a single wet-board material for all five walkable deck pieces.
const wetBoards26=mat(0x8e7667,wood,.72);
wetBoards26.envMap=sky;wetBoards26.envMapRotation.y=nightRotation24;wetBoards26.envMapIntensity=.13;
wetBoards26.onBeforeCompile=q=>{
 q.uniforms.deckWet=wetness;
 q.vertexShader='varying vec2 dockXZ;\n'+q.vertexShader.replace('#include <begin_vertex>',`
 #include <begin_vertex>
 dockXZ=(instanceMatrix*vec4(position,1.)).xz;
 `);
 q.fragmentShader='varying vec2 dockXZ; uniform float deckWet;\n'+q.fragmentShader.replace('#include <map_fragment>',`
 #ifdef USE_MAP
 vec4 boardSample=texture2D(map,dockXZ*vec2(.23,.38));
 diffuseColor*=boardSample;
 #endif
 `).replace('#include <roughnessmap_fragment>',`
 #include <roughnessmap_fragment>
 float grain=.5+.29*sin(dockXZ.x*2.4+dockXZ.y*.52)+.21*cos(dockXZ.y*1.57);
 roughnessFactor=mix(.77,mix(.67,.48,smoothstep(.34,.79,grain)),deckWet);
 `);
};
const quaySigns26=(()=>{
 const phrases=[['KAYIKHANE','İskeleye in'],['DOĞU İSKELESİ','Kayıkhane’ye geçiş']];
 return phrases.map(([title,sub])=>{
  const c=document.createElement('canvas');c.width=512;c.height=192;
  const g=c.getContext('2d');
  g.fillStyle='#263034';g.fillRect(0,0,512,192);
  g.strokeStyle='#a98a58';g.lineWidth=4;g.strokeRect(10,10,492,172);g.lineWidth=1;g.strokeRect(18,18,476,156);
  g.fillStyle='#e3c594';g.textAlign='center';g.font='600 38px Georgia';g.fillText(title,256,88);
  g.fillStyle='#c9ad81';g.font='24px Georgia';g.fillText(sub,256,135);
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;m.anisotropy=4;
  return new T.MeshBasicMaterial({map:m,color:0xb9ab94});
 });
})();
const signFace26=new T.PlaneGeometry(1,1);signFace26.userData.noShadow24=true;
function quayEntrySigns26(p,bounds,ls){
 for(const [i,x] of [[0,46.58],[1,81.42]]){
  const z=-30.15;
  box(p,beam,x,1.05,z,.16,2.10,.17);
  box(p,base,x,.19,z,.38,.38,.48);
  box(p,oak,x,1.63,z+.081,1.42,.60,.10);
  mesh(p,signFace26,quaySigns26[i],x,1.63,z+.135,1.40,.58,1);
  box(p,base,x,1.97,z,1.51,.09,.21);
  lamp(p,x,2.46,z+.16);ls.push(new V(x,2.46,z+.16));
  bounds.push([x,z,.20,.24,2.08]);
 }
}
function eastQuay(p,bounds,ls){
 quayEntrySigns26(p,bounds,ls);
 for(let [x,z,w,d] of eastDeck){
  box(p,beam,x,-.21,z,w,.26,d)
  let cross=w>d,n=Math.round((cross?w:d)/.55),step=(cross?w:d)/n
  for(let i=0;i<n;i++){
   let delta=(i+.5-n*.5)*step
   box(p,wetBoards26,x+(cross?delta:0),-.049,z+(cross?0:delta),cross?step-.012:w,.098,cross?d:step-.012)
  }
 }
 function post(x,z,litPost){
  mesh(p,cyl,beam,x,-.18,z,.16,2.54,.16)
  for(let y of [.22,.98])mesh(p,cyl,iron,x,y,z,.175,.092,.175)
  if(litPost){lamp(p,x,1.41,z);ls.push(new V(x,1.41,z))}
  bounds.push([x,z,.17,.17,litPost?1.95:1.12])
 }
 function rail(x,z,X,Z,n){
  let a=X-x,b=Z-z
  for(let i=0;i<=n;i++)post(x+a*i/n,z+b*i/n,i%3===0)
  for(let y of [.39,.86])box(p,oak,x+a/2,y,z+b/2,abs(a)+.1,.1,abs(b)+.1)
  bounds.push([x+a/2,z+b/2,abs(a)/2+.17,abs(b)/2+.17,.94])
 }
 for(let s of [-1,1]){
  let x=64+s*15
  rail(x+s*2.29,-32.4,x+s*2.29,-62.68,7)
  rail(x-s*2.29,-32.4,x-s*2.29,-57.8,6)
  rail(x+s*1.8,-62.75,64+s*5.71,-62.75,3)
  rail(x-s*2.56,-58.23,64+s*5.7,-58.23,2)
  rail(59,-60.5+s*5.25,69,-60.5+s*5.25,4)
  for(let j of [-1,1]){
   let X=64+s*4.74,Z=-60.5+j*4.4
   box(p,base,X,.29,Z,.78,.58,.78)
   mesh(p,cyl,ceramic,X,1.98,Z,.275,3.14,.275)
   mesh(p,cyl,gold,X,3.49,Z,.38,.18,.38)
   box(p,oak,X,3.94,Z,.54,.86,.54)
   bounds.push([X,Z,.39,.39,4.55])
   for(let k of [-1,1])box(p,beam,X+k*.62,3.7,Z,.16,1.79,.17).rotation.z=-k*.79
  }
  let Z=-60.5+s*3.58
  box(p,oak,64,.52,Z,4.46,.14,.72)
  for(let d of [-1,1])box(p,beam,64+d*1.84,.23,Z,.21,.46,.56)
  bounds.push([64,Z,2.23,.36,.6])
  for(let i of [-1,1]){
   mesh(p,pennant,i<0?blueSilk:fabric,64+i*3.51,3.11,-60.5+s*4.43,1.07,2.06,1)
  }
  for(let z of [-40,-54]){
   let u=x-s*1.79
   mesh(p,mooring22,iron,u,0,z)
   for(let j=0;j<3;j++)mesh(p,coil22,rope22,u-s*.33,.04+j*.047,z+.24,.95-.04*j,1,.91-.04*j)
   bounds.push([u,z,.25,.26,.53])
  }
  coaster(p,x+s*6.8,-49,.84,s*.14)
 }
 box(p,beam,64,4.33,-60.5,11.86,.28,11.86).userData.cover=true
 box(p,brick,64,4.56,-60.5,12.18,.19,12.18)
 mesh(p,hip,dockTile30,64,5.45,-60.5,8.83,1.72,8.83)
 mesh(p,cyl,wall,64,6.42,-60.5,2.54,.32,2.54)
 mesh(p,fine,roof,64,6.55,-60.5,2.48,1.81,2.48)
 mesh(p,cone,gold,64,8.62,-60.5,.16,1.41,.16)
 for(let k=0;k<8;k++){
  let x=64+cos(k*pi/4)*1.62,z=-60.5+sin(k*pi/4)*1.62
  box(p,iron,x,3.8,z,.028,.83,.028)
  lamp(p,x,3.18,z)
 }
 ls.push(new V(64,3.05,-60.5))
}
function quay(p,bounds,ls){
quayEdge22(p,bounds);
for(let sign of [-1,1]){
let x=15*sign
box(p,beam,x,-.139,-41,5,.13,18);for(let k=0;k<45;k++)box(p,oak,x,-.048,-32.2-k*.4,5,.096,.388)
for(let z of [-33,-38,-43,-45.5])for(let side of [-1,1]){
let X=x+side*2.39
mesh(p,cyl,beam,X,-.19,z,.15,2.04,.15)
mesh(p,cyl,iron,X,.68,z,.165,.12,.165)
bounds.push([X,z,.155,.155,.86])
}
for(let z of [-34.5,-45]){
let X=x+sign*2
mesh(p,cyl,iron,X,1.08,z,.082,2.2,.082)
lamp(p,X,2.38,z);ls.push(new V(X,2.38,z))
bounds.push([X,z,.18,.18,2.75])}
for(let j=0;j<4;j++){
let Z=-36.6-j*.83,X=x+sign*1.48
mesh(p,cyl,oak,X,.53,Z,.39,1.06,.39)
for(let h of [.16,.84])mesh(p,cyl,iron,X,h,Z,.404,.076,.404)
bounds.push([X,Z,.39,.39,1.08])
}
coaster(p,sign*21,-41,1,.22*sign)
coaster(p,sign*10,-64,.78,sign*.7)
}
box(p,beam,0,-.139,-48.1,25,.13,3.77);for(let k=-31;k<=31;k++)box(p,oak,k*.396,-.085,-48.1,.388,.17,3.77)
for(let k=-3;k<=3;k++){
let X=4*k
mesh(p,cyl,beam,X,-.28,-49.8,.16,2.36,.16)
bounds.push([X,-49.8,.17,.17,.9])
if(k%2===0){lamp(p,X,1.26,-49.8);ls.push(new V(X,1.26,-49.8))}
}
for(let x of [-8,8]){
box(p,oak,x,.36,-47,3.3,.14,.61)
for(let s of [-1,1])box(p,beam,x+s*1.35,.18,-47,.2,.36,.53)
bounds.push([x,-47,1.65,.35,.45])
}
}

const pennant=new T.PlaneGeometry(1,1,8,10)
let fabric=mat(0xb16b70,cloth),blueSilk=mat(0x81949a,porcelain)
for(let material of [fabric,blueSilk]){
material.side=T.DoubleSide
material.onBeforeCompile=shader=>{
shader.uniforms.windTime=windClock
shader.vertexShader='uniform float windTime;\n'+shader.vertexShader.replace('#include <begin_vertex>',`
#include <begin_vertex>
float lower=1.-uv.y;
float gust=windTime*2.+instanceMatrix[3].x*1.7;
transformed.z+=lower*(.17*sin(gust+lower*3.)+.085*cos(uv.x*14.+gust*.5));
transformed.y+=lower*(.037*sin(uv.x*9.+gust)-.08*cos(uv.x*6.283));
`)}
}
const spans=[[0,4,4.9],[0,-9,5.25],[-20,-15,4.7],[20,12,5.1],[20,-7,4.9]]
function garlands(p,ls){
for(let [x,z,height] of spans){
for(let j=-8;j<8;j++){
let u=j*.5+.25
box(p,beam,x+u,height+u*u*.054,z,.515,.038,.045).rotation.z=Math.atan(.108*u)}
for(let sign of [-1,1]){
for(let j=0;j<2;j++){
let offset=sign*(1.29+j*.92),h=1.16+.48*j
mesh(p,pennant,j?blueSilk:fabric,x+offset,height+offset*offset*.054-h*.5,z,.79,h,1)}
box(p,iron,x+sign*.55,height-.16,z,.025,.38,.025).rotation.z=sign*.42}
lamp(p,x,height-.57,z)
ls.push(new V(x,height-.69,z+.24))
}}
function terraceHeight(x,z){
if(abs(x)>7.5||z<40||z>92)return 0
return min(2.16,(z-40)*.18,(92-z)*.18)
}
function southernCourt(p,bounds,ls){
const terraceStone=mat(0xa2a0a0,tile(rock,5),.59)
let stoneArch=new T.Shape()
stoneArch.moveTo(-3.5,8.1);stoneArch.lineTo(-3.5,4.3)
stoneArch.quadraticCurveTo(-2.7,6.5,0,7.15)
stoneArch.quadraticCurveTo(2.7,6.5,3.5,4.3)
stoneArch.lineTo(3.5,8.1);stoneArch.closePath()
let vault=new T.ExtrudeGeometry(stoneArch,{depth:2.4,curveSegments:10,bevelEnabled:false})
const masonryUV=vault.attributes.uv
for(let i=0;i<masonryUV.count;i++)masonryUV.setXY(i,masonryUV.getX(i)*.39,masonryUV.getY(i)*.39)
p.userData.privateGeometry=[vault]
for(let x of [-21,-14,-7,0,7,14,21]){
mesh(p,vault,base,x,0,63)
box(p,brick,x,8.25,64.2,7.12,.32,2.61)
box(p,base,x,8.61,64.2,7.14,.42,2.81)
}
for(let x of [-24.5,-17.5,-10.5,-3.5,3.5,10.5,17.5,24.5]){
let y=terraceHeight(x,64)
box(p,base,x,(4.65+y)/2,64.2,1.06,4.65-y,2.44)
box(p,wall,x,4.31,64.2,1.26,.28,2.64)
box(p,brick,x,y+.23,64.2,1.39,.46,2.79)
bounds.push([x,64.2,.69,1.39,4.65])
}
box(p,base,0,1.03,66,15,2.06,28)
mesh(p,plane,terraceStone,0,2.16,66,15,1,28)
for(let z of [46,86]){
box(p,base,0,.42,z,15,1.32,12.16).rotation.x=z===46?-.178:.178
box(p,terraceStone,0,1.03,z,15,.1,12.18).rotation.x=z===46?-.178:.178
}
for(let side of [-1,1]){
for(let j=0;j<13;j++){
let z=42+j*4,x=side*7.57,y=terraceHeight(0,z)
box(p,base,x,y*.5+.31,z,.32,y+.62,4.04)
box(p,wall,x,y+.68,z,.48,.14,4.03)
bounds.push([x,z,.24,2,y+.75])
}
for(let z of [51,75,85]){
let x=side*5.82,y=terraceHeight(x,z)
mesh(p,cyl,beam,x,y+1.09,z,.087,2.18,.087)
lamp(p,x,y+2.35,z)
ls.push(new V(x,y+2.35,z))
bounds.push([x,z,.14,.14,y+2.6])
}
for(let j=0;j<5;j++){
let x=side*(10.1+j*3.42),z=76+sin(j*3)*4
mesh(p,cyl,beam,x,.56,z,.12,1.12,.12)
cypress(p,x,0,z,6+j*.43,j%2)
bounds.push([x,z,.26,.26,7])
}
for(let z of [46,56,79,87]){
let x=side*19.5,a=group(p,x,0,z)
a.rotation.y=-side*pi/2
house(a,7.8,6,true)
bounds.push([x+side*4,z,4.22,3.9,8])
}
}
for(let side of [-1,1]){
let x=side*5.2,z=73
box(p,wall,x,2.49,z,2.3,.66,1.7)
box(p,ceramic,x,2.87,z,2.34,.18,1.74)
box(p,pool,x,2.974,z,1.88,.038,1.33)
box(p,base,x,2.56,z-1.14,.62,.8,.31)
tap(p,x,z-1.14,3.643)
bounds.push([x,z-1.14,.38,.22,4.2])
bounds.push([x,z,1.17,.87,3.1])
}
}

function arasta(p,bounds,ls){
const a=group(p,-64,0,64)
function obstacle(x,z,w,d,h){bounds.push([x-64,z+64,w/2,d/2,h])}
for(let s of [-1,1]){
 for(let z of [-24,-17,17,24]){
 cypress(a,s*13,0,z,8+rand()*6,z>0?1:0);obstacle(s*13,z,.55,.55,8)
 }
 for(let t of [-1,1]){
 let x=s*9,z=t*9
 box(a,brick,x,3,z,10,6,10);obstacle(x,z,10,10,6)
 box(a,base,x,.46,z,10.3,.92,10.3)
 box(a,wall,x,5.65,z,10.4,.35,10.4)
 mesh(a,cyl,base,x,6.22,z,5,.66,5)
 mesh(a,fine,roof,x,6.54,z,4.89,3.85,4.89)
 mesh(a,cone,gold,x,10.68,z,.19,1.24,.19)
 for(let k of [-3,0,3]){
 box(a,base,x+k,3,t*14.1,1.65,3,.24)
 box(a,lit,x+k,3,t*14.25,1.26,2.64,.07)
 for(let j of [-.4,0,.4])box(a,iron,x+k+j,3,t*14.31,.055,2.68,.06)
 box(a,iron,x+k,3,t*14.32,1.34,.09,.06)
 box(a,ceramic,s*14.05,3,z+k,1/5,3,1.56)
 }
 for(let k of [5.8,9.6,13.4]){
 box(a,oak,s*3.96,2,t*k,.24,4,3.68)
 box(a,beam,s*3.77,2,t*k,.29,4,.19)
 box(a,oak,s*3.14,.46,t*k,1.54,.92,3.43)
 obstacle(s*3.14,t*k,1.54,3.43,.97)
 if(k===9.6){
 lamp(a,s*2.22,2.58,t*k);ls.push(new V(s*2.22-64,2.58,64+t*k))
 box(a,iron,s*2.22,3.13,t*k,.04,.56,.04)
 }
 if(s===t){
 for(let j=0;j<6;j++){
 const cloth=[red,ceramic,wall][(j+(k>6?1:0))%3]
 let Z=t*k+(j%3-1)*.84,Y=1.08+Math.floor(j/3)*.32
 mesh(a,cyl,cloth,s*3,Y,Z,.16,1.13,.16).rotation.z=pi/2
 for(let q of [-1,1])mesh(a,cyl,beam,s*3+q*.39,Y,Z,.17,.055,.17).rotation.z=pi/2
 }
 }else for(let j=-2;j<=2;j++){
 let h=.32+rand()*.48,m=[ceramic,gold,red][(j+2+(s+t+2))%3]
 mesh(a,sphere,m,s*2.94,.93+h*.44,t*k+j*.56,.21,h*.48,.21)
 mesh(a,cyl,m,s*2.94,.93+h*.87,t*k+j*.56,.107,h*.35,.107)
 }
 }
 box(a,roof,s*3.04,3.65,t*9,2.44,.14,10.4).rotation.z=s*.25
 for(let j=0;j<15;j++)box(a,j%2?red:wall,s*1.86,3.13,t*(4.1+j*.7),.11,.42,.69)
 }
 box(a,roof,0,6.22,s*17+.32,7.84,.24,4.96)
 for(let q of [-1,1])box(a,beam,q*3.36,4.3,s*17+.32,.33,.47,4.44)
 for(let z of [s*15,s*19]){
 mesh(a,arcade,base,0,0,z,1.85,1.24,2)
 for(let t of [-1,1]){
 box(a,base,t*3.39,1.65,z+.32,.59,3.3,.68);obstacle(t*3.39,z+.32,.62,.68,5.9)
 box(a,ceramic,t*3.39,.62,z+.32,.67,1.24,.75)
 }
 box(a,brick,0,5.99,z+.32,7.65,.34,1)
 lamp(a,0,4.8,z+.32);ls.push(new V(-64,4.8,64+z+.32))
 }
 for(let z of [-23,23]){
 let b=group(a,s*23,0,z);b.rotation.y=z>0?pi:0
 house(b,9,7,false);obstacle(s*23,z+Math.sign(z)*4,9,8,7)
 }
}
}
// Ruined gate, breached curtain wall and two abandoned courtyards.
function brokenGate(p,bounds,ls){
 function block(x,z,w,d,h,m=base){
  box(p,m,x,h/2,z,w,h,d)
  bounds.push([x,z,w/2,d/2,h])
 }
 function light(x,y,z){
  lamp(p,x,y,z);ls.push(new V(x,y,z))
  box(p,iron,x,y+.54,z-.32,.08,.08,.76)
 }
 function rubble(x,z,w,d,count){
  bounds.push([x,z,w*.5,d*.5,.68])
  for(let j=0;j<count;j++){
   let u=(rand()-.5)*.84,v=(rand()-.5)*.84
   let a=box(p,[brick,base,wall][j%3],x+w*u,.12+.42*(1-1.1*(abs(u)+abs(v))),z+d*v,.34+.45*rand(),.31+.21*rand(),.29+.33*rand())
   a.rotation.set(rand()*.45,rand()*pi,rand()*.64-.32)
  }
 }
 for(let side of [-1,1]){
  let x=64+side*7.5,h=side<0?12.6:9.2
  block(x,59,7.4,7.4,h)
  for(let y of [1.3,4.7,7.9,h-.3]){
   box(p,brick,x,y,59,7.66,.39,7.66)
   box(p,wall,x,y+.22,59,7.74,.09,7.74)
  }
  for(let k=-2;k<=2;k++){
   for(let s of [-1,1]){
    let a=.52+rand()*.94
    if(side<0||k<1)box(p,base,x+k*1.53,h+a/2,59+s*3.29,.93,a,.8)
    if(abs(k)<2)box(p,base,x+s*3.29,h+a/2,59+k*1.53,.8,a,.93)
    if(abs(k)<2){
     box(p,iron,x+k*1.72,6.44,59+s*3.71,.19,1.37,.05)
     box(p,brick,x+k*1.72,7.2,59+s*3.77,.65,.17,.21)
    }
   }
  }
  for(let s of [-1,1]){
   for(let k=0;k<7;k++)box(p,k%2?base:wall,x+s*3.48,.55+1.09*k,62.76,.65,1.01,.27)
  }
  // Tower standards hang from a projecting crossbar.
  box(p,beam,x,8.46,63.14,2.45,.13,.15)
  for(let d of [-1,1])box(p,iron,x+d*.91,8.46,62.88,.08,.08,.68)
  vines(p,x+side*2.4,7.93,62.99,3.45)
  vines(p,x-side*1.89,4.71,62.97,2.57)
  mesh(p,pennant,side<0?fabric:blueSilk,x,6.58,63.16,1.76,3.74,1)
  // Paired stone basins leave a clear north–south lane.
  let bx=64+side*5.58
  box(p,base,bx,.2,72,2.64,.4,3.66)
  box(p,ceramic,bx,.445,72,2.55,.12,3.59)
  box(p,pool,bx,.546,72,2.19,.08,3.24)
  tap(p,bx,70.68,1.236)
  for(let d of [-1,1]){
   box(p,wall,bx+d*1.2,.63,72,.21,.29,3.61)
   box(p,wall,bx,.63,72+d*1.7,2.36,.29,.2)
   let z=72+d*1.64
   mesh(p,cyl,base,bx,.99,z,.26,.68,.26)
   mesh(p,cyl,brick,bx,1.36,z,.34,.12,.34)
   mesh(p,cyl,iron,bx,1.93,z,.069,1.14,.069)
   lamp(p,bx,2.68,z);ls.push(new V(bx,2.68,z))
   bounds.push([bx,z,.29,.29,3.2])
  }
  bounds.push([bx,72,1.32,1.83,.8])
  cypress(p,64+side*9.5,0,71,10.5,0)
  bounds.push([64+side*9.5,71,.41,.41,10])
  block(64+side*3.54,59,.88,3.22,4.31)
  light(64+side*3.54,3.26,61.04)
  for(let z of [47,75,88]){
   let u=64+side*(14+rand()*5)
   cypress(p,u,0,z,8+rand()*6,side<0?1:0);bounds.push([u,z,.34,.34,9])
  }
  // Roofless homes with separate wall fragments and a walkable entrance.
  let X=64+side*23,Z=side<0?77:44
  block(X,Z,11,.76,4.5,brick)
  for(let s of [-1,1]){
   block(X+s*5.1,Z+3.8,.76,7.5,s<0?2.6:4.2)
   block(X+s*3.47,Z+7.5,3.9,.67,2.68,wall)
   box(p,beam,X+s*1.57,1.46,Z+7.5,.24,2.92,.76)
   for(let j=0;j<5;j++)box(p,beam,X+s*(1+j*.94),4.38-j*.12,Z+1.4,.18,.23,3.6+rand()*1.5).rotation.x=.22
  }
  box(p,oak,X,2.96,Z+7.5,4.3,.34,.78).userData.cover=true
  light(X,2.27,Z+8.13)
  rubble(X+2.9,Z+2.1,3,2.2,18)
  rubble(x,64.1,5,2.1,28)
 }
 mesh(p,arcade,base,64,0,57.4,1.86,1.58,10)
 for(let y of [7.57,8.17])box(p,brick,64,y,59,8,.31,3.34)
 box(p,base,64,7.86,59,8,.35,3.34)
 for(let k=-2;k<=2;k++)box(p,base,64+k*1.53,8.75,59,1,.93,3.32)
 for(let k=-6;k<=6;k++){
  let u=k*.49,y=6.92-2.21*(abs(u)/3)**1.57
  box(p,k%2?brick:wall,64+u,y,60.75,.45,.62,.22).rotation.z=-u*.31
 }
 for(let [x,h] of [[37,4],[41,6],[45,7],[49,6.5],[52,5],[77,4.5],[80,1.9],[87,2.4],[91,5.6]]){
  block(x,59,4.06,2.8,h)
  box(p,brick,x,h-.36,59,4.14,.28,3.08)
  for(let k=0;k<5;k++)box(p,base,x-1.6+k*.8,h+.08,59,.75,rand()*.96+.2,2.6)
 }
 rubble(80,61.6,3.2,2,20);rubble(87,57,3,2.2,18)
}
function gateRoof(x,z,y=null){
 let u=abs(x-64)
 if(u>3.6||abs(z-59)>1.77)return false
 return y===null||y>6.58-2.8*(u/3.25)**1.55&&y<9.5
}
// Metre-scaled horizontal surface. Geometry is owned by the chunk.
function pave21(p,x,z,w,d,y){
 const geo=new T.PlaneGeometry(w,d).rotateX(-pi/2), a=geo.attributes.position, uv=geo.attributes.uv;
 for(let k=0;k<a.count;k++)uv.setXY(k,(x+a.getX(k))/64+.5,.5-(z+a.getZ(k))/64);
 uv.needsUpdate=true;geo.userData.paving21=true;
 p.userData.privateGeometry=(p.userData.privateGeometry||[]).concat(geo);
 return mesh(p,geo,courtStone21,x,y,z);
}
const recessShape21=new T.Shape();
recessShape21.moveTo(-.48,0);recessShape21.lineTo(.48,0);recessShape21.lineTo(.48,1.05);
recessShape21.quadraticCurveTo(.48,1.42,0,1.63);
recessShape21.quadraticCurveTo(-.48,1.42,-.48,1.05);recessShape21.closePath();
const recess21=new T.ShapeGeometry(recessShape21,10);
const trim21=new T.ExtrudeGeometry(recessShape21,{depth:.055,bevelEnabled:false,curveSegments:10});
function blindArch21(p,x,y,z,angle){
 const a=group(p,x,y,z);a.rotation.y=angle;
 mesh(a,trim21,base,0,0,0,1.22,1.12,1);
 mesh(a,recess21,glass,0,.075,.061,1,1,1);
 for(let k=-1;k<=1;k++)box(a,iron,k*.22,.63,.084,.035,1.1,.035);
 for(let h of [.45,.85])box(a,iron,0,h,.084,.88,.035,.035);
 box(a,base,0,.01,.08,1.29,.12,.21);
}
function hamam20(p,bounds,lights,kit){
 const {box,mesh,lamp,cypress,V,cyl,cone,sphere,base,wall,brick,oak,beam,roof,gold,moss,ceramic,iron,pool}=kit;
 const X=64,Z=128;
 const floor=(m,x,z,w,d)=>m===base?pave21(p,x,z,w,d,.071):box(p,m,x,.035,z,w,.07,d);
 function solid(m,x,z,w,d,h){box(p,m,x,h/2,z,w,h,d);bounds.push([x,z,w/2,d/2,h])}
 function lantern(x,z){solid(iron,x,z,.16,.16,2.2);lamp(p,x,2.45,z);lights.push(new V(x,2.45,z))}
 floor(base,X,Z,63.8,7);for(const side of [-1,1])floor(base,X,Z+side*17.7,7,28.4);
 // Outer boundary broken at each street axis; capped masonry and entrance pilasters.
 for(const a of [-1,1])for(const b of [-1,1]){
  solid(base,X+b*17,Z+a*28,20,.72,1.5);box(p,wall,X+b*17,1.56,Z+a*28,20.2,.18,.96);
  solid(base,X+a*28,Z+b*17,.72,20,1.5);box(p,wall,X+a*28,1.56,Z+b*17,.96,.18,20.2);
  solid(brick,X+b*4,Z+a*28,.88,.88,2.95);mesh(p,cone,roof,X+b*4,3.22,Z+a*28,.66,.55,.66);
  solid(brick,X+a*28,Z+b*4,.88,.88,2.95);mesh(p,cone,roof,X+a*28,3.22,Z+b*4,.66,.55,.66);
  lantern(X+a*5,Z+b*24);lantern(X+a*24,Z+b*5);
 }
 // Two open-front heated chambers. Structural walls and tiled seating are collidable.
 const dome=sphere.clone(),a=dome.attributes.position;
 for(let i=0;i<a.count;i++)if(a.getY(i)<0)a.setY(i,0);
 dome.computeVertexNormals();dome.computeBoundingSphere();p.userData.privateGeometry=(p.userData.privateGeometry||[]).concat(dome);
 for(const sign of [-1,1]){
  const x=X+sign*15,z=Z-15;
  floor(ceramic,x,z,17,18);
  solid(wall,x,z-8.5,17,.7,4.3);
  for(const dx of [-8.2,8.2]){solid(wall,x+dx,z,.72,16.4,4.3);box(p,ceramic,x+dx*.954,1.32,z,.05,1.7,14.8)}
  for(const dx of [-5.4,5.4]){solid(brick,x+dx,z+8.5,5.7,.74,4.3);box(p,base,x+dx,4.36,z+8.5,5.9,.23,.98)}
  // Street-facing plinths, cornices and blind arches.
 const face=x-sign*8.2-sign*.37;
 for(const h of [.34,3.75,4.23])box(p,base,face-sign*.035,h,z,.19,h===.34?.52:.17,16.5);
 for(const dz of [-5.8,0,5.8]){
  blindArch21(p,face-sign*.12,1.18,z+dz,-sign*pi/2);
  for(const edge of [-1,1])box(p,brick,face-sign*.075,2.08,z+dz+edge*.83,.15,3.35,.19);
 }
 const cap=box(p,roof,x,4.55,z,17.8,.45,18.5);cap.userData.cover=true;
  mesh(p,dome,roof,x,4.78,z,7.7,4.6,7.7);mesh(p,cyl,base,x,4.83,z,7.9,.23,7.9);mesh(p,cone,gold,x,9.72,z,.15,.75,.15);
  for(const dx of [-6.7,6.7]){solid(base,x+dx,z,1.25,12,.48);box(p,ceramic,x+dx,.54,z,1.31,.14,12.1);}
  for(const dx of [-4,4]){box(p,ceramic,x+dx,2.32,z-8.08,2.15,2.3,.06);lamp(p,x+dx,2.8,z-7.85);lights.push(new V(x+dx,2.8,z-7.85))}
  // Stone washbasin with water surface; central entrance remains open.
  mesh(p,cyl,base,x,.36,z-3.5,2.25,.72,2.25);mesh(p,cyl,pool,x,.75,z-3.5,1.95,.055,1.95);
  for(let k=0;k<8;k++){let ang=k*Math.PI/4;box(p,ceramic,x+2.12*Math.sin(ang),.82,z-3.5+2.12*Math.cos(ang),1.6,.18,.28).rotation.y=ang;}
  bounds.push([x,z-3.5,2.28,2.28,.95]);
 }
 // Southern resting gardens and an open colonnade along the courtyard edge.
 for(const sign of [-1,1]){
  const x=X+sign*15,z=Z+15;floor(moss,x,z,16,16);
  for(const dx of [-7.8,7.8])for(const dz of [-7.8,7.8]){cypress(p,x+dx,0,z+dz,7.6+(dx>0?1.1:0),0);bounds.push([x+dx,z+dz,.37,.37,9])}
  for(const dz of [-3.7,3.7]){solid(base,x-1.2,z+dz,.42,.7,.48);solid(base,x+1.2,z+dz,.42,.7,.48);box(p,oak,x,.57,z+dz,3.1,.15,.76);bounds.push([x,z+dz,1.55,.38,.65]);}
  const tx=X+sign*15,tz=Z+25;
  for(const dx of [-4.3,0,4.3]){solid(base,tx+dx,tz,.62,.62,.55);mesh(p,cyl,wall,tx+dx,2.0,tz,.23,2.95,.23);bounds.push([tx+dx,tz,.3,.3,3.5]);}
  const cap=box(p,roof,tx,3.72,tz,10.4,.35,3.5);cap.userData.cover=true;
  lamp(p,tx,3.1,tz-1.15);lights.push(new V(tx,3.1,tz-1.15));
 }
}
function hazire19(p,bounds,lights,kit){
 const {box,mesh,lamp,cypress,V,cyl,cone,sphere,base,wall,brick,oak,beam,roof,gold,moss,ceramic,iron,Shape,Extrude}=kit;
 const X=-64,Z=128;
 const floor=(m,x,z,w,d)=>m===base?pave21(p,x,z,w,d,.051):box(p,m,x,.025,z,w,.05,d);
 function solid(m,x,z,w,d,h){box(p,m,x,h/2,z,w,h,d);bounds.push([x,z,w/2,d/2,h]);}
 function lantern(x,z){solid(iron,x,z,.17,.17,2.12);lamp(p,x,2.38,z);lights.push(new V(x,2.38,z));}
 function tree(x,z,h){cypress(p,x,0,z,h,0);bounds.push([x,z,.35,.35,h]);}
 const stones=[];
 for(let type=0;type<3;type++){
  const sh=new Shape();sh.moveTo(-.27,0);sh.lineTo(.27,0);sh.lineTo(.24,.95);
  if(type===0){sh.quadraticCurveTo(.24,1.19,0,1.27);sh.quadraticCurveTo(-.24,1.19,-.24,.95);}
  else if(type===1){sh.quadraticCurveTo(.14,1.15,0,1.38);sh.quadraticCurveTo(-.14,1.15,-.24,.95);}
  else {sh.lineTo(.25,1.07);sh.lineTo(.17,1.17);sh.lineTo(-.17,1.17);sh.lineTo(-.25,1.07);sh.lineTo(-.24,.95);}
  sh.closePath();const g=new Extrude(sh,{depth:.13,curveSegments:9,bevelEnabled:true,bevelThickness:.018,bevelSize:.018,bevelSegments:1});g.translate(0,0,-.065);stones.push(g);
 }
 p.userData.privateGeometry=(p.userData.privateGeometry||[]).concat(stones);
 floor(base,X,Z,63.8,7);for(const side of [-1,1])floor(base,X,Z+side*17.7,7,28.4);
 for(const sign of [-1,1]){
  for(const q of [-1,1]){
   solid(base,X+q*17,Z+sign*28,20,.75,1.65);box(p,wall,X+q*17,1.69,Z+sign*28,20.2,.17,.98);
   solid(base,X+sign*28,Z+q*17,.75,20,1.65);box(p,wall,X+sign*28,1.69,Z+q*17,.98,.17,20.2);
  }
  for(const d of [-1,1]){const x=X+sign*28,z=Z+d*3.8;solid(brick,x,z,.8,.8,3.05);mesh(p,cone,roof,x,3.28,z,.58,.48,.58);}
  for(const d of [-1,1]){const x=X+d*3.8,z=Z+sign*28;solid(brick,x,z,.8,.8,3.05);mesh(p,cone,roof,x,3.28,z,.58,.48,.58);}
  lantern(X+sign*4.7,Z-21);lantern(X+sign*4.7,Z+21);lantern(X+sign*21,Z-4.7);lantern(X+sign*21,Z+4.7);
 }
 // Three distinct grave gardens; central and outer walkways remain open.
 let serial=0;
 for(const [sx,sz] of [[-1,-1],[1,-1],[1,1]]){
  const cx=X+sx*15,cz=Z+sz*15;
  floor(moss,cx,cz,20,20);
  for(const dx of [-8.8,8.8])tree(cx+dx,cz+8.7,7.5+(serial%3));
  for(const dx of [-5.4,-1.8,1.8,5.4])for(const dz of [-4.7,2.4]){
   const x=cx+dx,z=cz+dz,variant=serial++%3,tilt=(serial%5-2)*.025,stone=variant===2?base:wall;
   box(p,base,x,.12,z,1.27,.24,2.5);box(p,moss,x,.25,z,1.04,.07,2.24);
   for(const a of [-.59,.59])box(p,stone,x+a,.31,z,.13,.27,2.53);
   for(const a of [-1.19,1.19])box(p,stone,x,.31,z+a,1.28,.27,.13);
   const head=mesh(p,stones[variant],stone,x,.43,z-1.05,1,1+(serial%4)*.12,1);head.rotation.z=tilt;
   mesh(p,stones[(variant+2)%3],base,x,.38,z+1.03,.66,.49,.8);
   box(p,base,x,.99,z-.958,.34,.36,.035);
   bounds.push([x,z,.65,1.27,1.95]);
  }
 }
 // A small open memorial loggia, shaded and reachable from the east.
 const tx=X-15,tz=Z+15;
 floor(base,tx,tz,12,11);
 solid(wall,tx-5.55,tz,.55,10.2,3.4);
 for(const q of [-1,1]){
  solid(wall,tx-2.1,tz+q*5.1,6.8,.48,3.4);
  solid(base,tx+5.3,tz+q*4.7,.72,.72,.56);
  mesh(p,cyl,wall,tx+5.3,2.03,tz+q*4.7,.24,3,.24);bounds.push([tx+5.3,tz+q*4.7,.31,.31,3.55]);
  mesh(p,cyl,base,tx+5.3,3.55,tz+q*4.7,.43,.23,.43);
  box(p,ceramic,tx-5.24,1.83,tz+q*2.3,.045,1.75,2.15);
 }
 const canopy=box(p,roof,tx,3.87,tz,12.4,.35,11.4);canopy.userData.cover=true;
 const dome=sphere.clone(),vertices=dome.attributes.position;
 for(let i=0;i<vertices.count;i++)if(vertices.getY(i)<0)vertices.setY(i,0);
 dome.computeVertexNormals();dome.computeBoundingSphere();p.userData.privateGeometry.push(dome);
 mesh(p,dome,roof,tx-1.1,4.03,tz,4.9,2.8,4.9);mesh(p,cone,gold,tx-1.1,7.05,tz,.15,.76,.15);
 box(p,beam,tx+5.65,3.59,tz,.3,.32,10.4);
 for(const z of [tz-2.5,tz+2.5]){lamp(p,tx-4.9,2.6,z);lights.push(new V(tx-4.9,2.6,z));}
 for(const z of [tz-3.5,tz+3.5]){box(p,oak,tx-3.6,.5,z,2.6,.2,.65);solid(base,tx-3.6,z,.55,.55,.43);bounds.push([tx-3.6,z,1.3,.33,.65]);}
 tree(X-23,Z+24,9);tree(X-23,Z+7,8);
}
// Swept tiled roof shared by both Selvi pavilions; interior clearance stays unchanged.
const pavilionRoof23=(()=>{
 const nx=46,nz=28,g=new T.PlaneGeometry(7.68,6.7,nx,nz).rotateX(-pi/2);
 const p=g.attributes.position,uv=g.attributes.uv;
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),z=p.getZ(i),span=abs(z)/3.35,end=abs(x)/3.84;
  const roll=.064*(.5+.5*cos(x*21.6))**3;
  p.setY(i,.945-.76*span**.84+.11*span**6+.115*end**6*span+roll);
  uv.setXY(i,x/2.4+.5,z/2.4+.5);
 }
 g.computeVertexNormals();
 return g;
})();
const stoneKerb31=mat(0x898173,tile(quayAshlar27,16),.84);
stoneKerb31.bumpMap=stoneKerb31.map;stoneKerb31.bumpScale=.024;
const dockTile30=mat(0x928581,tile(halicTiles30,2.9),.76);
dockTile30.bumpMap=dockTile30.map;dockTile30.bumpScale=.048;
const pavilionClay23=mat(0x66514d,tile(rock,2),.79);
pavilionClay23.bumpMap=pavilionClay23.map;pavilionClay23.bumpScale=.022;
function selviCourt18(p,bounds,lights,kit){
 const {box,mesh,lamp,cypress,group,V,cyl,cone,base,wall,brick,oak,beam,roof,gold,moss,ceramic,pool,iron,jet,streamMat}=kit;
 const Z=128;
 function slab(m,x,z,w,d,y=.035,h=.07){return m===base&&h<.04?pave21(p,x,z,w,d,y+h/2+.001):box(p,m,x,y,z,w,h,d)}
 function solid(m,x,z,w,d,h){box(p,m,x,h/2,z,w,h,d);bounds.push([x,z,w/2,d/2,h])}
 function lantern(x,z){mesh(p,cyl,iron,x,1.09,z,.085,2.18,.085);lamp(p,x,2.34,z);lights.push(new V(x,2.34,z));bounds.push([x,z,.16,.16,2.65])}
 function tree(x,z,h,k){cypress(p,x,0,z,h,k);bounds.push([x,z,.37,.37,h])}
 // Continuous stone promenade connects the existing south ramp to the next district.
 slab(base,0,Z,63.8,8,.014,.028);for(const side of [-1,1])slab(base,0,Z+side*17.95,8,27.9,.014,.028);
 for(const side of [-1,1]){
  // Enclosure fragments leave four six-metre entrances and no invisible barrier.
  for(const x of [-17,17]){solid(base,x,Z+side*27,20,.66,1.35);slab(wall,x,Z+side*27,20.2,.86,1.42,.14);}
  for(const z of [Z-17,Z+17]){solid(base,side*27,z,.66,20,1.35);slab(wall,side*27,z,.86,20.2,1.42,.14);}
  for(const x of [-3.4,3.4]){solid(brick,x,Z+side*27,.7,.7,2.85);slab(base,x,Z+side*27,1,1,2.91,.14);}
  for(const z of [Z-3.4,Z+3.4]){solid(brick,side*27,z,.7,.7,2.85);slab(base,side*27,z,1,1,2.91,.14);}
  for(const z of [Z-22,Z+22])lantern(side*4.8,z);
  for(const x of [-22,22])lantern(x,Z+side*4.8);
  // Four enclosed cypress gardens. Beds and benches are physical obstacles.
  for(const q of [-1,1]){
   const x=side*16,z=Z+q*16;
   slab(moss,x,z,15,15,.018,.035);
   for(const d of [-1,1]){solid(base,x+d*7.5,z,.35,15.35,.42);solid(base,x,z+d*7.5,15,.35,.42);}
   for(const dx of [-4.3,4.3])for(const dz of [-4.3,4.3])tree(x+dx,z+dz,7+Math.abs(dx+dz)*.25,q>0?1:0);
   const bz=Z+q*6.6;
   for(const dx of [-1.12,1.12])solid(base,side*15+dx,bz,.35,.63,.48);
   slab(oak,side*15,bz,3.05,.72,.55,.15);bounds.push([side*15,bz,1.525,.36,.63]);
  }
  // Open-front timber pavilion with a real shelter volume, no inaccessible fake interior.
  const x=side*13,z=Z;
  for(const dx of [-3.1,3.1])for(const dz of [-2.6,2.6]){
   solid(base,x+dx,z+dz,.66,.66,.47);
   box(p,beam,x+dx,1.99,z+dz,.34,3.1,.34);bounds.push([x+dx,z+dz,.19,.19,3.54]);
   slab(gold,x+dx,z+dz,.48,.48,3.49,.16);
  }
  for(const dz of [-2.7,2.7]){
   box(p,oak,x,3.55,z+dz,6.8,.28,.34);
   for(let k=-3;k<=3;k++)box(p,beam,x+k*.87,3.36,z+dz,.12,.32,.43);
   for(const d of [-1,1])box(p,beam,x+d*2.74,3.1,z+dz,.13,.79,.13).rotation.z=d*.57;
  }
  for(const dx of [-3.2,3.2])box(p,oak,x+dx,3.55,z,.34,.28,5.7);
  const canopy=box(p,beam,x,3.70,z,7.4,.23,6.31);canopy.userData.cover=true;
  mesh(p,pavilionRoof23,pavilionClay23,x,3.71,z);
  for(const d of [-1,1]){
   box(p,oak,x,3.95,z+d*3.32,7.70,.15,.14);
   box(p,ceramic,x,3.835,z+d*3.31,6.58,.07,.06);
   for(let k=-4;k<=4;k++){
    const px=x+k*.68;
    const brace=box(p,beam,px,3.22,z+d*2.76,.048,.5,.067);brace.rotation.z=(k%2===0?.58:-.58);
   }
  }
  mesh(p,cyl,pavilionClay23,x,4.693,z,.119,7.77,.119).rotation.z=pi/2;
  lamp(p,x,3.12,z);lights.push(new V(x,3.12,z));
 }
 // Octagonal tiled fountain, walkable on all sides; animated water uses the existing shader.
 mesh(p,cyl,base,0,.2,Z,3.05,.4,3.05);
 mesh(p,cyl,ceramic,0,.45,Z,2.97,.14,2.97);
 mesh(p,cyl,pool,0,.55,Z,2.78,.06,2.78);
 for(let k=0;k<8;k++){
  const a=Math.PI*k/4,x=2.87*Math.sin(a),z=Z+2.87*Math.cos(a);
  box(p,wall,x,.68,z,2.17,.35,.28).rotation.y=a;
  box(p,ceramic,x,.87,z,2.18,.10,.35).rotation.y=a;
 }
 bounds.push([0,Z,3.05,3.05,.95]);
 mesh(p,cyl,base,0,.95,Z,.52,.87,.52);mesh(p,cyl,gold,0,1.44,Z,.38,.12,.38);
 mesh(p,cone,ceramic,0,1.72,Z,.26,.46,.26);
 // Four brass outlets and curved flowing water streams land on the pool surface.
 if(jet&&streamMat)for(let k=0;k<4;k++){
  const a=Math.PI*k/2,dx=Math.sin(a),dz=Math.cos(a);
  const tap=mesh(p,cyl,gold,.48*dx,1.236,Z+.48*dz,.064,.25,.064);tap.rotation.set(Math.PI/2,0,-a);
  mesh(p,jet,streamMat,.55*dx,1.236,Z+.55*dz).rotation.y=a;
 }
 for(const side of [-1,1]){lantern(side*4.4,Z+4.4);lantern(side*4.4,Z-4.4);}
}
// Continuous landward walk between the old Fener pier and both eastern piers.
const shoreWalk27={name:'Rıhtım Seyirliği',to:[37,-27.4],x0:19.5,x1:95.5,z0:-30.72,z1:-24,
 rail:[[19.5,44.8],[53.2,74.8],[83.2,95.5]]};
const quayAshlarMat27=mat(0xa89b89,quayAshlar27,.82);
quayAshlarMat27.bumpMap=quayAshlar27;quayAshlarMat27.bumpScale=.034;
const gardenPaving29=mat(0xaaa393,basalt,.66);
gardenPaving29.bumpMap=basalt;gardenPaving29.bumpScale=.028;gardenPaving29.envMap=sky;gardenPaving29.envMapIntensity=.14;
const gardenDryMap29=tile(basalt,7);
const gardenDryMat29=mat(0x89877d,gardenDryMap29,.87);
gardenDryMat29.bumpMap=gardenDryMap29;gardenDryMat29.bumpScale=.035;
const gardenCeilMat29=mat(0xa19183,tile(porcelain,4),.81);
gardenCeilMat29.emissive.setHex(0xa47750);gardenCeilMat29.emissiveMap=gardenCeilMat29.map;gardenCeilMat29.emissiveIntensity=.27;
const capstone27=mat(0x9b8b74,rock,.82);
const quayPillar27=new T.LatheGeometry([
 new T.Vector2(.34,0),new T.Vector2(.34,.10),new T.Vector2(.26,.12),
 new T.Vector2(.23,.61),new T.Vector2(.32,.69),new T.Vector2(.19,.82)
],10);
const shoreHud27=(x,z)=>x>=shoreWalk27.x0&&x<=shoreWalk27.x1&&z>=-31.62&&z<shoreWalk27.z1;
function promenade27(p,bounds,ls,i){
 const {x0,x1,z0,z1,rail}=shoreWalk27,left=i*64-32,right=i*64+32;
 const from=max(left,x0),to=min(right,x1);
 if(to<=from)return;
 // Identical world UV on either side of the chunk seam.
 pave21(p,(from+to)/2,(z0+z1)/2,to-from,z1-z0,.014);
 for(const [a,b] of rail){
  const A=max(a,left),B=min(b,right),z=-31.03;
  if(B<=A)continue;
  const x=(A+B)/2,w=B-A;
  const n=Math.ceil(w/2.1),step=w/n;
  for(let j=0;j<n;j++)box(p,quayAshlarMat27,A+(j+.5)*step,.31,z,step-.012,.62,.32);
  box(p,capstone27,x,.672,z,w,.104,.47);
  bounds.push([x,z,w/2,.20,.72]);
  for(let k=Math.ceil(a/4)*4;k<b-.65;k+=4)if(k>=A&&k<B)
   mesh(p,quayPillar27,quayAshlarMat27,k,0,z);
 }
 if(i!==1)return;
 // Landward rest bay. Neither the roof nor the benches encroach on the coast path.
 const x=37,z=-21.9;
 pave21(p,x,z,9.8,4.18,.018);
 for(const side of [-1,1]){
  const X=x+side*3.98;
  for(const Z of [z-1.71,z+1.65]){
   box(p,capstone27,X,.18,Z,.58,.36,.58);
   mesh(p,cyl,quayAshlarMat27,X,1.85,Z,.22,3.22,.22);
   mesh(p,cyl,capstone27,X,3.36,Z,.32,.19,.32);
   bounds.push([X,Z,.31,.31,3.48]);
  }
  const b=x+side*1.93;
  box(p,oak,b,.53,z+1.42,2.72,.13,.62);
  for(const d of [-1,1])box(p,base,b+d*.95,.25,z+1.42,.33,.52,.55);
  bounds.push([b,z+1.42,1.36,.33,.62]);
  box(p,ceramic,x+side*4.67,.42,z-.12,.65,.84,.74);
  mesh(p,slimCone,moss,x+side*4.67,1.08,z-.12,.28,.94,.28);
  bounds.push([x+side*4.67,z-.12,.34,.39,.9]);
  lamp(p,x+side*2.73,2.83,z-1.67);
  ls.push(new V(x+side*2.73,2.83,z-1.67));
 }
 const eave=box(p,beam,x,3.43,z,8.94,.26,4.49);
 eave.userData.cover=true;
 mesh(p,pavilionRoof23,pavilionClay23,x,3.50,z,1.18,.84,.73);
 for(const side of [-1,1]){
  box(p,oak,x,3.635,z+side*2.34,9.01,.23,.26);
  box(p,beam,x+side*4.37,3.628,z,.23,.22,4.48);
 }
 const portal=mesh(p,arcade,quayAshlarMat27,x,1.06,z-1.72,1.75,.49,.82);
 portal.userData.cover=true;
}
// Shared arch dimensions for the visible voussoirs, vault, collision and map.
const balatGate28=Object.freeze({name:'Balat Geçidi',x:-31.2,z:0,to:[-31.2,0],rx:2.04,ry:1.44,spring:1.84,half:2.12,roof:4.05});
const gateStone28=mat(0xa09688,quayAshlar27,.84);
const gateDry28=mat(0x898781,paving,.65);
gateDry28.bumpMap=paving;gateDry28.bumpScale=.022;
function balatCeiling28(z){
 const u=abs(z-balatGate28.z)/balatGate28.rx;
 return balatGate28.spring+balatGate28.ry*Math.sqrt(max(0,1-u*u));
}
function balatFootprint28(x,z){
 return abs(x-balatGate28.x)<=balatGate28.half&&abs(z-balatGate28.z)<=balatGate28.rx+.39;
}
const balatVoussoirs28=(()=>{
 const {rx,ry,spring,half}=balatGate28;
 const segments=13,ordinary=[],key=[];
 for(let i=0;i<segments;i++){
  const a0=i*pi/segments+.006,a1=(i+1)*pi/segments-.006;
  const s=new T.Shape();
  for(let n=0;n<=4;n++){
   const a=T.MathUtils.lerp(a0,a1,n/4),x=rx*cos(a),y=spring+ry*sin(a);
   if(n===0)s.moveTo(x,y);else s.lineTo(x,y);
  }
  for(let n=4;n>=0;n--){
   const a=T.MathUtils.lerp(a0,a1,n/4);
   s.lineTo((rx+.34)*cos(a),spring+(ry+(i===6?.46:.34))*sin(a));
  }
  s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:.29,bevelEnabled:true,bevelSize:.015,bevelThickness:.014,bevelSegments:1,curveSegments:4});
  const bucket=i===6?key:ordinary;
  bucket.push(g.clone().translate(0,0,half-.27));bucket.push(g.translate(0,0,-half));
 }
 const result=[ordinary,key].map(a=>{const g=mergeGeometries(a);a.forEach(p=>p.dispose());return g;});
 return result;
})();
const balatVault28=(()=>{
 const {rx,ry,spring,half}=balatGate28;
 const n=32,m=5,g=new T.PlaneGeometry(1,1,n,m);
 const pos=g.attributes.position,uv=g.attributes.uv;
 for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){
  const angle=pi*i/n,z=-half+2*half*j/m,k=j*(n+1)+i;
  pos.setXYZ(k,rx*cos(angle),spring+ry*sin(angle),z);
  uv.setXY(k,angle*.83,z*.79);
 }
 g.computeVertexNormals();g.computeBoundingBox();
 return g;
})();
const vaultStone28=gateStone28.clone();vaultStone28.side=T.DoubleSide;
function balatPassage28(p,bounds,lights){
 const {x,z,half,rx}=balatGate28,b=group(p,x,0,z);
 b.rotation.y=pi/2;
 // Split the wet approach from the drier covered deck, keeping the roadway flat.
 pave21(p,x,z,2*half,4.07,.017).material=gateDry28;
 for(const d of [-1,1]){
  pave21(p,x+d*3.08,z,1.92,4.08,.012);
  const q=d*2.34;
  box(b,quayAshlarMat27,q,1.08,0,.62,2.16,4.28);
  box(b,capstone27,q,.15,0,.72,.30,4.35);
  box(b,capstone27,q,1.77,0,.73,.15,4.32);
  bounds.push([x,z-q,2.16,.35,3.88]);
  for(const e of [-1,1]){
   const zz=e*1.92;
   box(b,ceramic,q,1.45,zz+e*.25,.39,.56,.047);
   lamp(b,d*2.15,2.24,zz);
   const v=new V(x+zz,2.24,z-d*2.15);v.power25=.62;lights.push(v);
   box(b,beam,d*2.28,2.61,zz,.12,.10,.41);
  }
 }
 mesh(b,balatVoussoirs28[0],gateStone28,0,0,0);
 mesh(b,balatVoussoirs28[1],capstone27,0,0,0);
 mesh(b,balatVault28,vaultStone28,0,0,0);
 const lintel=box(b,quayAshlarMat27,0,3.78,0,5.38,.38,4.32);
 lintel.userData.cover=true;
 box(b,capstone27,0,4.015,0,5.63,.13,4.52);
 // Narrow verge details, kept outside the camera and walking aperture.
 for(const d of [-1,1]){
  const px=x+d*2.97,pz=z+d*2.34;
  mesh(p,quayPillar27,quayAshlarMat27,px,0,pz);
  bounds.push([px,pz,.25,.26,.82]);
 }
}
function chunk(i,j){
let p=new T.Group(),bounds=[],ls=[],x=i*64,z=j*64
seed=(i*48109+j*71239+545)>>>0
let water=j===-1,city=abs(i)<=3&&j>=0&&j<=3
mesh(p,plane,water?sea:city?ground:moss,x,water?-.68:0,z,64,1,64)
if(j===0&&(i===0||i===1))promenade27(p,bounds,ls,i);
if(i===0&&j===0)balatPassage28(p,bounds,ls);

if(j===-2)for(let k=0;k<15;k++){let h=4+rand()*9;box(p,wall,x+rand()*62-31,h/2,-134+rand()*31,6,h,7)}
if(water){
box(p,base,x,-1,-32.1,64,2,.24)
if(i===0)quay(p,bounds,ls)
else if(i===1)eastQuay(p,bounds,ls)
else for(let s of [-1,1]){
let a=x+s*15
box(p,oak,a,-.12,-39,5,.24,14)
for(let k=0;k<5;k++)for(let t of [-1,1])mesh(p,cyl,beam,a+t*2.45,-.4,-33-k*3,.14,2,.14)
if(abs(i)<=2&&i*s<0)coaster(p,a+6,-41,.79,.26)
}}
if(i===-1&&j===0)caravan(p,bounds,ls)
else if(i===1&&j===0)garden(p,bounds,ls)
else if(i===0&&j===1)southernCourt(p,bounds,ls)
else if(i===-1&&j===1)arasta(p,bounds,ls)
else if(i===1&&j===1)brokenGate(p,bounds,ls)
else if(i===1&&j===2)hamam20(p,bounds,ls,{box,mesh,lamp,cypress,V,cyl,cone,sphere,base,wall,brick,oak,beam,roof,gold,moss,ceramic,iron,pool})
else if(i===-1&&j===2)hazire19(p,bounds,ls,{box,mesh,lamp,cypress,V,cyl,cone,sphere,base,wall,brick,oak,beam,roof,gold,moss,ceramic,iron,Shape:T.Shape,Extrude:T.ExtrudeGeometry})
else if(i===0&&j===2)selviCourt18(p,bounds,ls,{box,mesh,lamp,cypress,group,V,cyl,cone,base,wall,brick,oak,beam,roof,gold,moss,ceramic,pool,iron,jet,streamMat})
else if(city){
for(let lane of [-1,0,1])for(let side of [-1,1])for(let row of [-1,1]){
let serial=0,at=z+(row<0?(j===0?-25:-29):3)
while(at<z+(row<0?-10:23)){
let w=7+rand()*2.6,b=at+w/2,front=x+lane*20+side*(3.25+rand()*.82)
if(at+w>z+(row<0?-2:31))break
let a=group(p,front,0,b);a.rotation.y=-side*pi/2
if(abs(i)+abs(j)<2)for(let end of (at===z+(row<0?(j===0?-25:-29):3)?[-1]:at+w>z+(row<0?-10:23)?[1]:[])){
let g=group(a,end*w/2,0,-4);g.rotation.y=end*pi/2
for(let k of [-3,-1,1,3]){
box(g,beam,k,3,.05,.14,6,.18)
box(g,beam,k*.95,4.56,.16,1.14,1.76,.13);box(g,glass,k*.95,4.56,.24,.96,1.58,.06)
box(g,oak,k*.95,4.56,.29,.064,1.61,.05);box(g,oak,k*.95,4.56,.29,1,.073,.05)}
}
let feature=i===0&&j===0&&lane===0&&serial===0?(side===1?2:1):0;
let lx=house(a,w,rand()>.67?9:6,abs(i)+abs(j)<=1,(serial++ + (side>0?2:0)+lane+row+i+j+16)&3,i===0&&j===0&&lane===0&&side===-1&&row===1,feature)
if(i===0&&j===0&&lane===0&&side===-1&&serial===1)climbingIvy24(a,w,.74,row);

bounds.push([front+side*4,b,4.22,w/2,10])
ls.push(new V(front-side,2.29,b+side*lx))
if(rand()<.55){
let k=w*.25
for(let t=0;t<2;t++){
let y=t?.4:.51,u=k-t*.88;mesh(a,cyl,oak,u,y,.54,.38,y*2,.38)
for(let m of [.4,1.6])mesh(a,cyl,iron,u,y*m,.54,.395,.062,.395)}
bounds.push([front-side*.54,b+side*(k-.44),.42,.87,1.05])}
at+=w+.13
}
}
}else if(!water)for(let k=0;k<38;k++){
let X=x+rand()*62-31,Z=z+rand()*62-31,h=4+rand()*8
if(j===-2&&abs(X)<21)continue
mesh(p,cyl,beam,X,1,Z,.18,2,.18);cypress(p,X,0,Z,h,k%2);bounds.push([X,Z,.39,.39,h])}
if(i===0&&j===0){
 garlands(p,ls);streetFountain25(p,bounds,ls);
 // Shared street paving, with gutter edges kept low enough not to create a step.
 pave21(p,0,-4.8,5.84,36.7,.007);
 for(const side of [-1,1]){
  pave21(p,side*2.58,-4.8,.66,36.7,.009).material=stoneKerb31;
  box(p,stoneKerb31,side*2.24,.007,-4.8,.077,.014,36.7);
 }

market32.forEach(([X,Z,side],kind)=>coveredStall32(p,bounds,ls,X,Z,side,kind));
for(let X of [-24,24]){
let wellZ=X>0?-28.86:-28;
let a=group(p,X,0,wellZ)
for(let [y,w,h,m] of [[.14,1.94,.28,base],[.44,1.62,.32,wall],[.62,1.74,.09,beam],[1.55,.64,2,wall],[2.52,.98,.19,base],[2.72,1.14,.18,wall]])mesh(a,cyl,m,0,y,0,w,h,w)
ball(a,roof,0,2.78,0,1.12,.75,1.12);mesh(a,cone,gold,0,3.68,0,.12,.57,.12)
for(let k=0;k<8;k++){let f=group(a);f.rotation.y=k*pi/4;ball(f,gold,0,1.42,.65,.08,.08,.19)}
bounds.push([X,wellZ,1.8,1.8,3.8])
}}
let vessels=p.children.filter(o=>o.userData.float)
for(let ship of vessels){
p.remove(ship)
let pivot=ship.position.clone(),bearing=ship.rotation.y,ratio=ship.scale.x;ship.rotation.y=0;ship.scale.setScalar(1)
ship.position.setScalar(0)
batch(ship);ship.position.copy(pivot);ship.rotation.y=bearing;ship.scale.setScalar(ratio)
}
const covers=[]
p.updateMatrixWorld(true)
p.traverse(o=>{
 if(!o.userData.cover)return
 let b=new T.Box3().setFromObject(o)
 covers.push(b)
})
batch(p)
for(let ship of vessels)p.add(ship)

return {p,bounds,ls,i,j,covers}
}
const cells=new Map()
const spatialKey=(x,z)=>x*4096+z
const roofs=new Map()
function overhead(x,z,y=null){
 let list=roofs.get(spatialKey(Math.floor(x/5),Math.floor(z/5)))
 const market=marketRoof32(x,z,y);
 if(!list)return market
 let pad=y===null?0:.16,top=market
 for(let b of list){
 if(x<b.min.x-pad||x>b.max.x+pad||z<b.min.z-pad||z>b.max.z+pad)continue
 if(y===null||y>=b.min.y-pad&&y<=b.max.y+pad)top=max(top,b.max.y)
 }
 return top
}
function indexBlocks(){
roofs.clear()
for(let c of chunks.values())for(let b of c.covers){
 for(let i=Math.floor((b.min.x-.2)/5);i<=Math.floor((b.max.x+.2)/5);i++)
 for(let j=Math.floor((b.min.z-.2)/5);j<=Math.floor((b.max.z+.2)/5);j++){
 let k=spatialKey(i,j)
 if(!roofs.has(k))roofs.set(k,[])
 roofs.get(k).push(b)
 }
}
cells.clear()
for(let b of blocks){
let [x,z,w,d]=b
for(let i=Math.floor((x-w-.4)/5);i<=Math.floor((x+w+.4)/5);i++)
for(let j=Math.floor((z-d-.4)/5);j<=Math.floor((z+d+.4)/5);j++){
let k=spatialKey(i,j)
if(!cells.has(k))cells.set(k,[])
cells.get(k).push(b)
}}}
const reserve=new Map()
let pending=false, reused=0, prepared=0
function remember(k,c){
reserve.set(k,c)
while(reserve.size>6){
let oldest=reserve.keys().next().value
reserve.get(oldest).p.userData.privateGeometry?.forEach(g=>g.dispose())
reserve.get(oldest).p.traverse(o=>{if(o.isInstancedMesh)o.dispose()})
reserve.delete(oldest)
}}
function warm(i,j){
let k=i+','+j
if(i< -64||i>63||j< -1||j>63||chunks.has(k)||reserve.has(k))return false
let c=chunk(i,j)
remember(k,c);prepared++;return true
}
function ahead(){
if(pending||document.hidden)return
let dx=pos.x-cx*64,dz=pos.z-cz*64
let ax=abs(dx)>16&&dx*vel.x>.8?Math.sign(dx):0
let az=abs(dz)>16&&dz*vel.z>.8?Math.sign(dz):0
if(!ax&&!az)return
let next=[]
for(let t of [0,-1,1]){
if(ax)next.push([cx+2*ax,cz+t])
if(az&&cz+2*az>=-1)next.push([cx+t,cz+2*az])}
let pair=next.find(([i,j])=>i>=-64&&i<64&&j>=-1&&j<64&&!chunks.has(i+','+j)&&!reserve.has(i+','+j))
if(!pair)return
pending=true
let origin=cx+','+cz
let run=()=>{pending=false;if(origin===cx+','+cz)warm(...pair)}
if(window.requestIdleCallback)requestIdleCallback(run,{timeout:450})
else setTimeout(run,30)
}
function stream(x,z){
let a=Math.floor((x+32)/64),b=Math.floor((z+32)/64)
if(cx===a&&cz===b)return
cx=a;cz=b;lastLOD=-1
let outgoing=[]
for(let [k,c] of chunks)if(abs(c.i-a)>1||abs(c.j-b)>1){
scene.remove(c.p);outgoing.push([k,c]);chunks.delete(k)}
for(let i=max(-64,a-1);i<=min(63,a+1);i++)for(let j=max(-64,b-1);j<=min(63,b+1);j++){
let k=i+','+j
if(chunks.has(k))continue
let c=reserve.get(k)
if(c){reserve.delete(k);reused++}else c=chunk(i,j)
scene.add(c.p);chunks.set(k,c)}
for(let pair of outgoing)remember(...pair)
lastCull.setScalar(999)
blocks=[...chunks.values()].flatMap(c=>c.bounds);indexBlocks();lamps=[...chunks.values()].flatMap(c=>c.ls)
}
const hero=group(scene),body=group(hero,0,.94,0),leather=mat(0xb5aba7,hide,.52),coat=mat(0xaaaebe,tile(brocade,2),.81),dark=mat(0x24232a),skin=mat(0xb98265)
function form(p,m,rings,x=0,z=0){
let g=new T.LatheGeometry(rings.map(([y,w])=>new T.Vector2(w,y)),32),a=g.attributes.position
for(let i=0;i<a.count;i++){let [,w,d,dz=0]=rings[i%rings.length];a.setZ(i,a.getZ(i)*d/w+dz)}
g.computeVertexNormals();return mesh(p,g,m,x,0,z)}
form(body,coat,[[-.31,.26,.18],[-.11,.21,.15],[.16,.168,.13],[.39,.23,.147],[.49,.25,.125],[.55,.092,.09]])
form(body,leather,[[.035,.207,.16],[.145,.19,.149]])
let head=group(body,0,.668,-.023)
let faceMaterial=mat(0xfff2e9,faceTex,.68)
faceMaterial.emissiveMap=faceTex
faceMaterial.emissive.setRGB(.12,.105,.09)
function skull(cols,rows){
const shape=[[0,.008,.015,-.052],[.055,.05,.045,-.039],[.16,.073,.068,-.021],[.32,.085,.089,-.006],[.52,.092,.104,0],[.7,.094,.109,.004],[.87,.081,.094,.008],[.97,.049,.062,.01],[1,.001,.002,.012]]
let xyz=[],uv=[],idx=[]
for(let j=0;j<=rows;j++){
let b=j/rows,y=(b-.5)*.242
let k=1;while(shape[k][0]<b)k++
let interp=n=>T.MathUtils.lerp(shape[k-1][n],shape[k][n],(b-shape[k-1][0])/(shape[k][0]-shape[k-1][0]))
for(let i=0;i<=cols;i++){
let a=(i/cols-.5)*2*pi,x=-sin(a)*interp(1),z=interp(3)-cos(a)*interp(2)
let relief=(u,v,w,h)=>Math.exp(-(((abs(x)-u)/w)**2+((y-v)/h)**2))
let tilt=max(0,cos(a))
z-=tilt*(.017*relief(0,.006,.013,.04)+.024*relief(0,-.013,.016,.016)+.008*relief(.014,-.019,.008,.009)+.008*relief(.037,.046,.033,.013)-.008*relief(.036,.029,.022,.011)+.011*relief(.046,.005,.022,.023)+.013*relief(0,-.051,.044,.019)+.011*relief(0,-.087,.042,.025))
xyz.push(x,y,z)
uv.push(.5-x/.222,b)
let n=j*(cols+1)+i
if(i&&j)idx.push(n-cols-2,n-cols-1,n,n-cols-2,n,n-1)
}}
let g=new T.BufferGeometry()
g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g}
let closeFace=skull(96,80),walkFace=skull(36,28)
let skullMesh=mesh(head,walkFace,faceMaterial,0,0,0)
// A rounded cloth hood: pinned nape, an open face and a gathered crown.
const hoodMat=mat(0xaaa8a9,tile(wool23,3),.92);
hoodMat.side=T.DoubleSide;
hoodMat.bumpMap=hoodMat.map;hoodMat.bumpScale=.005;
const hoodRows23=[
 [0,-.169,.110,.115,.033,1.02],[.21,-.105,.137,.146,.030,.95],
 [.47,-.025,.147,.159,.025,.86],[.66,.045,.143,.161,.023,.73],
 [.82,.107,.121,.152,.020,.54],[.93,.151,.081,.094,.021,.36],
 [1,.172,.004,.005,.020,.05]
];
function hoodPosition23(u,v,out){
 let k=1;while(hoodRows23[k][0]<v)k++;
 const a=hoodRows23[k-1],b=hoodRows23[k],f=(v-a[0])/(b[0]-a[0]);
 const n=j=>T.MathUtils.lerp(a[j],b[j],f);
 const angle=n(5)+u*(2*pi-2*n(5));
 const fold=.005*sin(angle*7+v*6)*sin(pi*v)+.004*cos(angle*11)*sin(pi*v)**2;
 return out.set((n(2)+fold)*sin(angle),n(1)+.004*sin(2*angle)*sin(pi*v),n(4)-(n(3)+fold)*cos(angle));
}
function buildHood23(cols,rows){
 const g=new T.PlaneGeometry(1,1,cols,rows),p=g.attributes.position,v=new V();
 for(let i=0;i<p.count;i++){
  hoodPosition23((i%(cols+1))/cols,1-Math.floor(i/(cols+1))/rows,v);
  p.setXYZ(i,v.x,v.y,v.z);
 }
 g.computeVertexNormals();g.computeBoundingBox();g.computeBoundingSphere();
 return g;
}
const hoodClose23=buildHood23(48,24),hoodFar23=buildHood23(26,16);
const hoodMesh23=mesh(head,hoodFar23,hoodMat,0,0,0);
const braidMat23=mat(0x62514b,brocade,.77);
const hoodEdge23=Array.from({length:33},(_,j)=>hoodPosition23(j<17?0:1,j<17?j/16:(32-j)/16,new V()));
mesh(head,new T.TubeGeometry(new T.CatmullRomCurve3(hoodEdge23),42,.0054,5,false),braidMat23,0,0,0);
form(body,dark,[[.46,.093,.086],[.606,.079,.078]]);
form(body,hoodMat,[[.424,.214,.159,.020],[.461,.197,.162,.026],[.498,.159,.137,.026],[.546,.132,.102,.027],[.591,.095,.085,.016]]);
for(const side of [-1,1])ball(body,leather,side*.122,.485,-.094,.046,.055,.028);
ball(body,gold,.084,.492,-.119,.015,.016,.006);
for(let s of [-1,1]){
let belt=new T.PlaneGeometry(1,1,4,24),bp=belt.attributes.position
for(let i=0;i<bp.count;i++){
let u=i%5/4-.5,v=1-Math.floor(i/5)/24
let x=s*(.039+.168*v+.042*u),y=.123+.414*v
let z=-.168+.063*v*v+.017*u*u
bp.setXYZ(i,x,y,z)}
if(s<0){let idx=belt.index.array;for(let i=0;i<idx.length;i+=3){let tmp=idx[i];idx[i]=idx[i+1];idx[i+1]=tmp}}
belt.computeVertexNormals()
let harness=leather.clone();harness.side=T.DoubleSide
mesh(body,belt,harness,0,0,0)
ball(body,gold,s*.169,.434,-.135,.024,.026,.009)
ball(body,red,s*.169,.434,-.145,.016,.018,.005)
for(let i=0;i<5;i++)ball(body,gold,s*.03,.154+i*.058,-.154,.009,.01,.009)
}
// The shoulder pieces have curved surfaces and a closed leather thickness.
const oilHide35=mat(0x928275,armourLeather35,.79),edgeHide35=mat(0x66554c,armourLeather35,.86);
oilHide35.bumpMap=armourLeather35;oilHide35.bumpScale=.006;
edgeHide35.bumpMap=armourLeather35;edgeHide35.bumpScale=.004;
const gearHide35=oilHide35.clone();gearHide35.vertexColors=true;
const stitch35=mat(0x95734f,null,.95),oldBronze35=mat(0x91724b,null,.49);
oldBronze35.metalness=.32;
function shoulderPoint35(side,k,u,t,out){
 const sharp=2*t-1,round=Math.sqrt(max(0,1-sharp*sharp*.77));
 return out.set(side*(.143+.036*k+u*(.157-.014*k)*round),
 .552-.039*k-u*.078-.047*sharp*sharp+.018*sin(u*pi)*sin(t*pi),
 .013+(t-.5)*(.294-.016*k)*(1-.21*u)+.018*u);
}
function shoulderShell35(s,k,cols,rows){
 const xyz=[],uv=[],indices=[],p=new V(),size=(cols+1)*(rows+1);
 for(const lower of [0,1])for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
  const u=i/cols,t=j/rows;shoulderPoint35(s,k,u,t,p);
  xyz.push(p.x,p.y-lower*.010,p.z);uv.push(u*.77+.16*k,t*.76);
 }
 function quad(a,b,c,d){
  if(s<0)indices.push(a,c,b,a,d,c);else indices.push(a,b,c,a,c,d);
 }
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
  const a=j*(cols+1)+i,b=a+1,c=b+cols+1,d=a+cols+1;
  quad(a,d,c,b);quad(a+size,b+size,c+size,d+size);
 }
 for(let i=0;i<cols;i++){
  const a=i,b=i+rows*(cols+1);quad(a,a+1,a+size+1,a+size);quad(b,b+size,b+size+1,b+1);
 }
 for(let j=0;j<rows;j++){
  const a=j*(cols+1),b=a+cols;quad(a,a+size,a+size+cols+1,a+cols+1);quad(b,b+cols+1,b+size+cols+1,b+size);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(indices);g.computeVertexNormals();
 const colors=new Float32Array(xyz.length);const dye=[.68,.93,.83][k];
 for(let i=0;i<colors.length;i+=3){colors[i]=dye;colors[i+1]=dye*.95;colors[i+2]=dye*.89;}
 g.setAttribute('color',new T.BufferAttribute(colors,3));return g;
}
const jointGear35=[],detailGear35=[];
const stitchTube35=new T.CylinderGeometry(1,1,1,5);
const gearUp35=new V(0,1,0),trimA35=new V(),trimB35=new V();
function sewnShoulder35(s){
 const rig=group(body,s*.223,.442,0),px=-rig.position.x,py=-rig.position.y;
 const trim=group(rig,px,py,0),close=[],far=[];
 for(let k=0;k<3;k++){
  close.push(shoulderShell35(s,k,8,16).translate(px,py,0));
  far.push(shoulderShell35(s,k,4,9).translate(px,py,0));
  const hem=[];
  for(let j=0;j<=16;j++){
   const p=shoulderPoint35(s,k,.962,j/16,new V());p.y+=.0015;hem.push(p);
  }
  mesh(trim,new T.TubeGeometry(new T.CatmullRomCurve3(hem),18,.0040,5,false),edgeHide35,0,0,0);
  for(let j=0;j<12;j++){
   const t=.070+j*.077;
   shoulderPoint35(s,k,.918,t,trimA35);shoulderPoint35(s,k,.919,t+.028,trimB35);
   trimA35.y+=.0017;trimB35.y+=.0017;
   const dx=trimA35.distanceTo(trimB35),o=mesh(trim,stitchTube35,stitch35,(trimA35.x+trimB35.x)/2,(trimA35.y+trimB35.y)/2,(trimA35.z+trimB35.z)/2,.0018,dx,.0018);
   o.quaternion.setFromUnitVectors(gearUp35,trimB35.sub(trimA35).normalize());
  }
  for(const t of [.15,.85]){
   const p=shoulderPoint35(s,k,.67,t,new V());
   mesh(trim,sphere,oldBronze35,p.x,p.y+.003,p.z,.013,.006,.013);
  }
 }
 const hi=mergeGeometries(close),lo=mergeGeometries(far);
 [...close,...far].forEach(g=>g.dispose());
 const plate=mesh(rig,hi,gearHide35,0,0,0);
 detailGear35.push({plate,hi,lo,layers:3});
 jointGear35.push({rig,trim});return rig;
}
const bootSections35=[
 [.077,.022,-.068,-.007],[.051,.055,-.073,.042],[-.015,.066,-.074,.072],
 [-.082,.070,-.074,.053],[-.142,.079,-.072,.038],[-.193,.073,-.061,.028],[-.221,.044,-.047,.012],[-.229,.006,-.038,-.020]
];
function bootShape35(sole=false){
 const steps=16,xyz=[],uv=[],idx=[];
 for(let j=0;j<bootSections35.length;j++){
  const [z,w,b,top]=bootSections35[j];
  for(let i=0;i<=steps;i++){
   const a=2*pi*i/steps,split=(i/steps);
   const upper=max(0,sin(a)),bottom=min(0,sin(a));
   const y=sole?b+.011+.011*upper+.009*bottom:b+.016+(top-b-.016)*upper+.014*bottom;
   xyz.push(w*cos(a)*(sole?1.018:1),y,z);
   uv.push(split*1.27,(.079-z)/.309);
  }
 }
 for(let j=0;j<bootSections35.length-1;j++)for(let i=0;i<steps;i++){
  const a=j*(steps+1)+i,b=a+1,c=a+steps+1;idx.push(a,c,b,b,c,c+1);
 }
 for(let j of [0,bootSections35.length-1]){
  const [z,,b,top]=bootSections35[j],n=xyz.length/3,d=j*(steps+1);
  xyz.push(0,sole?b+.013:(top+b+.003)/2,z);
  uv.push(.5,j===0?0:1);
  for(let i=0;i<steps;i++)if(j===0)idx.push(n,d+i,d+i+1);else idx.push(n,d+i+1,d+i);
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
}
const bootLeather35=bootShape35(),bootSole35=bootShape35(true);

function stitchLine35(parent,pts,n,r=.0019){
 const curve=new T.CatmullRomCurve3(pts.map(a=>new V(...a)));
 mesh(parent,new T.TubeGeometry(curve,n,r,5,false),stitch35,0,0,0);
}
// A stitched, shaped belt pouch with a flap; its silhouette is readable from three-quarter view.
const pouch35=group(body,-.206,.026,-.073);
pouch35.rotation.y=.55;pouch35.rotation.z=-.14;
const pouchFace35=new T.Shape();
pouchFace35.moveTo(-.061,.074);pouchFace35.quadraticCurveTo(-.070,.041,-.062,-.05);
pouchFace35.quadraticCurveTo(-.059,-.082,-.027,-.091);
pouchFace35.quadraticCurveTo(.015,-.093,.052,-.079);
pouchFace35.quadraticCurveTo(.064,-.065,.067,-.035);
pouchFace35.lineTo(.060,.060);pouchFace35.quadraticCurveTo(.016,.087,-.061,.074);
let pouchGeo35=new T.ExtrudeGeometry(pouchFace35,{depth:.047,bevelSegments:2,bevelSize:.008,bevelThickness:.008,curveSegments:8}).translate(0,0,-.049);
const pouchUV35=pouchGeo35.attributes.uv,pp35=pouchGeo35.attributes.position;
for(let i=0;i<pp35.count;i++)pouchUV35.setXY(i,.32+pp35.getX(i)*3.8,.48+pp35.getY(i)*3.1+pp35.getZ(i)*1.3);
const pouchModel35=mesh(pouch35,pouchGeo35,oilHide35,0,0,0);
const flap35=new T.Shape();flap35.moveTo(-.066,.074);flap35.lineTo(-.064,.014);
flap35.quadraticCurveTo(-.031,-.025,.017,-.020);
flap35.quadraticCurveTo(.047,-.018,.065,.022);flap35.lineTo(.063,.075);flap35.lineTo(-.066,.074);
const flapGeo35=new T.ExtrudeGeometry(flap35,{depth:.006,bevelSegments:1,bevelSize:.004,bevelThickness:.002,curveSegments:8});
const flapUV35=flapGeo35.attributes.uv,fp35=flapGeo35.attributes.position;
for(let i=0;i<fp35.count;i++)flapUV35.setXY(i,.55+fp35.getX(i)*4.1,.45+fp35.getY(i)*3.2);
mesh(pouch35,flapGeo35,edgeHide35,0,0,-.062);
stitchLine35(pouch35,[[-.057,.047,-.066],[-.054,.016,-.068],[-.021,-.009,-.068],[.027,-.008,-.068],[.057,.021,-.066]],18);
box(pouch35,oilHide35,.007,-.012,-.067,.027,.074,.008);
mesh(pouch35,sphere,oldBronze35,.007,-.024,-.073,.013,.013,.005);
const buckle35=new T.TorusGeometry(.036,.0055,7,24).scale(1.16,.86,1);
mesh(body,buckle35,oldBronze35,0,.092,-.178);
box(body,oldBronze35,.006,.093,-.179,.058,.006,.007);
let limbs=[]
for(let s of [-1,1]){
let hip=group(body,s*.105,0),knee=group(hip,0,-.435),arm=group(body,s*.223,.442),elbow=group(arm,0,-.314),gear=sewnShoulder35(s)
form(hip,dark,[[-.47,.07,.072],[-.32,.093,.091],[-.19,.112,.11],[.03,.093,.09]])
form(knee,oilHide35,[[-.44,.056,.064],[-.31,.059,.07],[-.175,.084,.09],[-.095,.085,.086]])
ball(knee,dark,0,-.05,0,.074,.095,.078)
let foot=group(knee,0,-.435)
mesh(foot,bootLeather35,oilHide35,0,0,0);
mesh(foot,bootSole35,dark,0,0,0);
box(foot,edgeHide35,0,-.062,.027,.098,.021,.076);
for(let [y,radius] of [[-.11,.091],[-.155,.09],[-.349,.072]]){
 mesh(knee,cyl,leather,0,y,0,radius,.026,radius+.004)
 box(knee,dark,s*radius,y,0,.009,.029,.041)
}
ball(arm,coat,0,-.132,0,.077,.204,.09)
form(elbow,red,[[-.247,.051,.055],[-.16,.064,.077],[-.05,.079,.08],[.055,.072,.077]])
ball(elbow,leather,0,-.294,0,.041,.066,.048)
for(let i=0;i<4;i++)ball(elbow,leather,0,-.344+.005*abs(i-1.5),(i-1.5)*.019,.029,.038,.012)
ball(elbow,leather,-s*.03,-.288,-.033,.019,.043,.022).rotation.x=.52
for(let h of [-.224,-.107])form(elbow,leather,[[h,.065,.068],[h+.02,.067,.072]])
limbs.push({s,hip,knee,arm,elbow,foot,gear})}
const redDye=new T.Color(0x62516c),ivoryDye=new T.Color(0xfff8ef)
let capeMat=mat(0xfff8ef,eagle,.59);capeMat.emissiveMap=eagle;capeMat.emissive.setRGB(.19,.17,.14);capeMat.side=T.DoubleSide
const capeLevels23=[[20,16],[32,26]].map(([cols,rows])=>{
 const geometry=new T.PlaneGeometry(1,1,cols,rows);
 geometry.attributes.position.setUsage(T.DynamicDrawUsage);
 geometry.attributes.normal.setUsage(T.DynamicDrawUsage);
 return {geometry,cols,rows,position:geometry.attributes.position};
});
let cape=mesh(body,capeLevels23[1].geometry,capeMat,0,0,0);
cape.frustumCulled=false;
let shadow=new T.MeshBasicMaterial({map:halo.map,color:0x000000,transparent:true,opacity:1,depthWrite:false});mesh(hero,plane,shadow,0,.009,0,2.4,1,1.6).castShadow=false
const rim=new T.DirectionalLight(0xaccfff,2.1);rim.position.set(4,3,-4);scene.add(rim)
let mantle=mesh(body,new T.PlaneGeometry(1,1,32,10),coat,0,0,0)
let mp=mantle.geometry.attributes.position
for(let i=0;i<mp.count;i++){
let u=i%33/16-1,b=Math.floor(i/33)/10
mp.setXYZ(i,u*(.215+.109*b),.536-.302*b+.138*b*u*u,.207+.104*b-.162*u*u+.012*sin(22*u))}
mantle.geometry.computeVertexNormals()
let chain=group(body);for(let j=0;j<23;j++){
let u=j/11-1
mesh(chain,fruit,gold,u*.323,.235+.138*u*u,.318-.162*u*u+.012*sin(22*u),.017,.008,.009)}
batch(chain);let medallion=mesh(body,cyl,gold,0,.363,.296,.052,.015,.052)
medallion.rotation.x=pi/2
ball(body,red,0,.363,.308,.035,.035,.014)
for(let s of [-1,1]){
let strap=box(body,leather,s*.147,.326,.183,.055,.44,.029);strap.rotation.z=s*.5
ball(body,gold,s*.175,.43,.196,.031,.031,.017)
}

// Combine only immutable geometry in the same joint space.
const garmentLOD=[]
function combineJoint(joint){
let groups=new Map()
for(let piece of joint.children){
if(!piece.isMesh||piece===cape||piece.isInstancedMesh)continue
let m=piece.material
if(!groups.has(m))groups.set(m,[])
groups.get(m).push(piece)}
for(let [material,list] of groups){
if(list.length<2)continue
let parts=list.map(o=>{o.updateMatrix();return (o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrix)})
let geom=mergeGeometries(parts)
if(geom){for(let o of list)joint.remove(o);let item=mesh(joint,geom,material,0,0,0)
if(list.some(o=>o.geometry===fine)){
let simple=parts.map((g,i)=>list[i].geometry===fine?sphere.toNonIndexed().applyMatrix4(list[i].matrix):g)
let low=mergeGeometries(simple)
if(low)garmentLOD.push({item,geom,low})
simple.forEach((g,i)=>{if(g!==parts[i])g.dispose()})
}}
parts.forEach(o=>o.dispose())}}
for(let l of limbs){combineJoint(l.elbow);combineJoint(l.foot);combineJoint(l.knee)}combineJoint(head);combineJoint(body);for(const {trim} of jointGear35)combineJoint(trim);combineJoint(pouch35)
hero.traverse(o=>{if(o.isMesh)o.castShadow=false})
const worldFoot=new V()
for(let leg of limbs){
let m=shadow.clone()
leg.contact=mesh(scene,plane,m,0,0,0,.57,1,.8)
leg.contact.castShadow=false;leg.contact.receiveShadow=false
}
function contactShadows(){
hero.updateMatrixWorld(true)
for(let leg of limbs){
leg.foot.getWorldPosition(worldFoot)
leg.ankle.copy(worldFoot);
leg.slip=leg.ankleValid&&leg.lockAge>0&&leg.down?Math.hypot(leg.previousAnkle.x-worldFoot.x,leg.previousAnkle.z-worldFoot.z):0;
leg.previousAnkle.copy(worldFoot);leg.ankleValid=true;
let y=elevation(worldFoot.x,worldFoot.z),gap=max(0,worldFoot.y-y-.075)
leg.contact.position.set(worldFoot.x,y+.012,worldFoot.z)
surfaceTilt(worldFoot.x,worldFoot.z,leg.contact.quaternion).multiply(jointQ.setFromAxisAngle(upAxis,hero.rotation.y))
leg.contact.material.opacity=.95*max(0,1-gap*5)
leg.contact.visible=hero.visible&&gap<.2}}
let tail=0,tailSpeed=0,dragBack=0,dragSpeed=0
function clothMotion(dt,speed){
let steps=max(1,Math.ceil(dt*90)),h=dt/steps
for(let i=0;i<steps;i++){
tailSpeed+=h*(76*(turnLean*1.02-lateral*speed*.016-tail)-11*tailSpeed)
tail+=h*tailSpeed
dragSpeed+=h*(64*(speed*.053-dragBack)-10*dragSpeed)
dragBack+=h*dragSpeed}}
let clearShoulder=0,phase=0,turnLean=0,forward=1,lateral=0,shoulder=0
function direction(dx,dz,angle){
let norm=Math.hypot(dx,dz)||1
return [(-dx*sin(angle)-dz*cos(angle))/norm,(dx*cos(angle)-dz*sin(angle))/norm]
}
// Terrain-relative ankle targets, kept in world space during stance.
const upAxis=new V(0,1,0),legDelta=new V(),slopeNormal=new V(),inverseTorso=new T.Quaternion(),soleTilt=new T.Quaternion(),jointQ=new T.Quaternion(),tempEuler=new T.Euler()
function surfaceTilt(x,z,q){
 let dx=elevation(x+.12,z)-elevation(x-.12,z),dz=elevation(x,z+.12)-elevation(x,z-.12)
 if(abs(dx)>.08)dx=0
 if(abs(dz)>.08)dz=0
 return q.setFromUnitVectors(upAxis,slopeNormal.set(-dx,.24,-dz).normalize())
}
const footOffset35=new V(),plantHip35=new V();
let stepCount35=0;
for(let l of limbs){
 l.goal=new V();l.plant=new V();l.release=new V();l.ankle=new V();l.previousAnkle=new V();
 l.down=false;l.released=false;l.ankleValid=false;l.slip=0;l.lockAge=0;l.grounded=false;
}
function terrainFoot35(x,z,base){
 return abs(elevation(x,z)-base)<=.224&&free(x,z,0,.065);
}
function placeFoot35(l,angle,stance,swing,speed,dt){
 const {goal,plant}=l;
 if(stance){
  const reach=.469+.132*min(1,max(0,(speed-1.7)/2.8));
  plantHip35.set(l.s*.105,0,0).applyAxisAngle(upAxis,angle).add(pos);
  if(!l.down||Math.hypot(plant.x-plantHip35.x,plant.z-plantHip35.z)>reach||!terrainFoot35(plant.x,plant.z,pos.y)){
   if(!terrainFoot35(goal.x,goal.z,pos.y)){
    goal.lerp(plantHip35,.60);
    if(!terrainFoot35(goal.x,goal.z,pos.y))goal.copy(pos);
   }
   plant.copy(goal);l.lockAge=0;
   if(!l.down){stepCount35++;impact(plant.x,plant.z,speed);}
  }else if(l.down)l.lockAge+=dt;
  goal.x=plant.x;goal.z=plant.z;
  l.released=false;
 }else if(speed>.34){
  if(l.down){l.release.copy(plant).sub(goal);l.release.y=0;l.release.clampLength(0,.25);l.released=true;}
  if(l.released)goal.addScaledVector(l.release,1-T.MathUtils.smoothstep(swing,.0,.48));
  if(!terrainFoot35(goal.x,goal.z,pos.y)){
   footOffset35.set(l.s*.105,0,0).applyAxisAngle(upAxis,angle).add(pos);
   goal.lerp(footOffset35,.42);
  }
 }else l.released=false;
 l.down=stance;
 l.grounded=stance&&terrainFoot35(goal.x,goal.z,pos.y);
}
const ripples=new T.InstancedMesh(new T.RingGeometry(.92,1,24).rotateX(-pi/2),new T.MeshBasicMaterial({color:0x98c9dc,transparent:true,opacity:.42,depthWrite:false,vertexColors:false}),40)
ripples.frustumCulled=false;ripples.count=0;scene.add(ripples)
const rings=Array.from({length:40},()=>({age:1,p:new V(),q:new T.Quaternion()})),ringMatrix=new T.Matrix4(),ringScale=new V()
let ringIndex=0,rainIndex=0
const ringTint=new T.Color()
function shelter(x,z){
 if(gateRoof(x,z))return 9.3
 let edge=max(abs(x+64),abs(z))
 if(edge>10&&edge<20.5)return 9.8
 if(abs(x)<25&&abs(z-64.2)<1.55)return 8.8
 if(gardenRoof29(x,z))return gardenRoof29(x,z)
 return max(arastaCover(x,z),overhead(x,z))
}
function rainHit(x,z,y){
 if(quality<1||(z< -31.6&&!onDeck(x,z))||shelter(x,z)||!free(x,z,0,.06))return
 let r=rings[8+rainIndex++%32]
 r.age=0;r.size=.055+.041*wetness.value*wetSurface34(x,z)
 r.p.set(x,y+.009,z);surfaceTilt(x,z,r.q)
}
function impact(x,z,speed){
 if(speed<.55||waterFilm34.value<.24||(z< -31.6&&!onDeck(x,z))||shelter(x,z)||wetSurface34(x,z)<.28)return
 let r=rings[ringIndex++%8]
 r.age=0;r.p.set(x,elevation(x,z)+.013,z);surfaceTilt(x,z,r.q);r.size=.13+.027*speed
}
function waterSteps(dt){
 let n=0
 for(let r of rings)if(r.age<.44&&(r.age+=dt)<.44){
 let u=r.age/.44,scale=r.size*(.15+.85*Math.sqrt(u))
 ripples.setColorAt(n,ringTint.setScalar((1-u)*(r.size<.1?.54:1)))
 ripples.setMatrixAt(n++,ringMatrix.compose(r.p,r.q,ringScale.set(scale,1,scale)))
 }
 ripples.count=n;ripples.visible=n>0
 if(n){ripples.instanceMatrix.needsUpdate=true;ripples.instanceColor.needsUpdate=true}
}
function solveLeg(l,angle,roll){
 const {hip,knee,foot,goal}=l
 legDelta.copy(goal).sub(pos).applyAxisAngle(upAxis,-angle).sub(body.position).applyQuaternion(inverseTorso).sub(hip.position)
 let drop=Math.hypot(legDelta.x,legDelta.y),bend=Math.acos(min(1,legDelta.length()/.87))
 hip.rotation.set(Math.atan2(-legDelta.z,drop)+bend,0,Math.atan2(legDelta.x,-legDelta.y),'ZXY')
 knee.rotation.x=-2*bend
 jointQ.copy(body.quaternion).multiply(hip.quaternion).multiply(knee.quaternion).invert()
 surfaceTilt(goal.x,goal.z,soleTilt)
 soleTilt.premultiply(foot.quaternion.setFromAxisAngle(upAxis,-angle)).multiply(foot.quaternion.setFromAxisAngle(upAxis,angle))
 foot.quaternion.copy(jointQ).multiply(soleTilt).multiply(soleTilt.setFromEuler(tempEuler.set(roll,0,0)))
}
function animate(t,v,dt){
let f=min(v/1.7,1),run=min(1,max(0,(v-1.7)/2.8))
const cadence=4.85/(1+run*.38)*(1+.53*abs(lateral))
phase=(phase+dt*v*cadence)%(2*pi)
body.position.y=.921-f*(.059+.068*run)*cos(phase)**2+.004*sin(t*2)
body.position.x=(.022*sin(phase)+.019*lateral)*f
body.rotation.z=.027*f*sin(phase)+turnLean
head.rotation.z=-body.rotation.z*.78
body.rotation.x=-v*.037*forward;body.rotation.y=.09*sin(phase)*f;head.rotation.y=-body.rotation.y+.044*sin(t*1.36)*(1-f);head.rotation.x=-body.rotation.x*.64+.014*sin(t*1.8)
let angle=hero.rotation.y,lower=0
for(let l of limbs){
 let {s,arm,elbow,goal,gear}=l
 let cycle=(phase/(2*pi)+(s<0?.5:0))%1,swing=max(0,cycle*2-1)
 let stride=f*pi/(2*cadence)*(cycle<.5?1-4*cycle:-cos(swing*pi))
 let reach=stride*forward,sideTravel=stride*lateral
 let offset=s*.105+sideTravel+s*.064*f*abs(lateral)
 goal.set(offset,0,-reach).applyAxisAngle(upAxis,angle).add(pos)
 const stance=cycle<.5&&f>(l.down?.25:.38);
 placeFoot35(l,angle,stance,swing,v,dt);
 let y=elevation(goal.x,goal.z);
 if(abs(y-pos.y)>.25)y=pos.y;
 // Arc is evaluated against both the landing stone and the stance origin when rising onto a tread.
 const vertical=sin(pi*swing)**2;
 const treadClearance=!stance&&l.released?max(0,elevation(l.plant.x,l.plant.z)-y)*sin(pi*swing)*.62:0;
 const lift=f*(.114+.155*run)*vertical+treadClearance;
 goal.y=y+.074+lift;
 l.roll=stance?0:-.23*sin(swing*pi*2)*f;
 legDelta.copy(l.hip.position).applyQuaternion(body.quaternion).add(body.position).applyAxisAngle(upAxis,angle).add(pos).sub(goal)
 lower=max(lower,legDelta.y-Math.sqrt(max(.01,.869**2-legDelta.x**2-legDelta.z**2)))
 let a=(reach+.45*sideTravel)/.36
 arm.rotation.x=-a*f*(.34+.29*run)-.11;
 arm.rotation.z=s*(.105+.027*sin(t*2)+.055*f*abs(lateral));
 elbow.rotation.x=.265+run*.70+.043*f*cos(phase+s*pi*.5);
 gear.rotation.x=arm.rotation.x*.32;gear.rotation.z=(arm.rotation.z-s*.10)*.59;
 gear.rotation.y=-s*.075*run+turnLean*.37;
}
body.position.y-=min(.235,lower)
inverseTorso.copy(body.quaternion).invert()
for(let l of limbs)solveLeg(l,angle,l.roll)
waterSteps(dt)
clothMotion(dt,v)
const clothDetail=capeLevels23[quality!==0&&(portrait||dist<5.6)?1:0];
cape.geometry=clothDetail.geometry;
const {cols,rows,position:cp}=clothDetail;
for(let row=0;row<=rows;row++){
let b=row/rows,flaring=b*b
let waveX=.021*wind*sin(windClock.value*2.15+b*3.9)+tail
let flutter=.031*b*sin(phase*2+b*6+t)
for(let col=0;col<=cols;col++){
let i=row*(cols+1)+col,u=col*2/cols-1
let folds=.021*cos(u*17+b*1.8)+flaring*.034*sin(10*u+2.65*t)
let back=.173+.14*b+dragBack*flaring+folds+flutter-.08*u*u
cp.setXYZ(i,u*(.207+.174*b)+flaring*waveX,.498-b*(1.105-.112*u*u)+flaring*(.022*sin(u*13+t*3)+dragBack*.36),max(.105+.08*b,back))}}
cp.needsUpdate=true;cape.geometry.computeVertexNormals()
}
const drops=new Float32Array(1400*6);for(let i=0;i<drops.length;i+=6){
drops[i]=drops[i+3]=rand()*26-13;drops[i+1]=(drops[i+4]=rand()*18)+.16;drops[i+2]=drops[i+5]=rand()*26-13}
let rg=new T.BufferGeometry();rg.setAttribute('position',new T.BufferAttribute(drops,3))
let rain=new T.LineSegments(rg,new T.LineBasicMaterial({transparent:true,opacity:.24,color:0xbddfff,depthWrite:false}));scene.add(rain)
let portrait=null,portraitDistance=1.04
function exitPortrait(){
if(!portrait)return
yaw=portrait.yaw;pitch=portrait.pitch;dist=portrait.dist;portrait=null
$('portrait').textContent='Portre · V'
cam.fov=portrait?32:+$('fov').value;cam.updateProjectionMatrix()
lastCull.setScalar(999)}
function togglePortrait(){
if(portrait)return exitPortrait()
portrait={yaw,pitch,dist}
yaw=hero.rotation.y+pi+.13;pitch=.038;vel.setScalar(0)
$('portrait').textContent='Geri · V'
cam.fov=32;cam.updateProjectionMatrix()
}
$('portrait').onclick=togglePortrait
let keys={},yaw=0,pitch=.093,dist=4.2,vel=new V(),aim=new V(),pos=hero.position,joy=[0,0],drag,run=false
function reset(){for(let l of limbs){l.down=l.released=l.ankleValid=l.grounded=false;l.slip=l.lockAge=0;}stepCount35=0;for(let r of rings)r.age=1;exitPortrait();clearShoulder=shoulder=lateral=0;forward=1;turnLean=phase=0;pos.set(0,0,11);yaw=0;hero.rotation.y=0;pitch=.093;aim.copy(pos);aim.y=1.44;vel.setScalar(0);stream(0,14)}
const far=group(scene);
const skylineMasonry24=mat(0x737989,quayAshlar27,.89);
const skylinePlaster30=mat(0x928278,lime,.88);
const skylineTimber30=mat(0x71606a,wood,.86);
const skylineShutter30=mat(0x464c53,null,.89);
const skylineLead30=mat(0x596776,null,.79);
const skylineRoof30=mat(0x887268,tile(halicTiles30,2),.85);
skylineRoof30.bumpMap=skylineRoof30.map;skylineRoof30.bumpScale=.055;
const skylineGlow30=new T.MeshBasicMaterial({color:0xd89058});
const skylineGlowAmber30=new T.MeshBasicMaterial({color:0xe5a255});
skylineGlow30.color.multiplyScalar(1.65);skylineGlowAmber30.color.multiplyScalar(1.55);
const arch30=new T.Shape();arch30.moveTo(-.5,0);arch30.lineTo(.5,0);arch30.lineTo(.5,.57);
arch30.quadraticCurveTo(.5,.81,0,1);arch30.quadraticCurveTo(-.5,.81,-.5,.57);arch30.closePath();
const skylineArch30=new T.ShapeGeometry(arch30,5);
const noise30=(i,salt)=>.5+.5*sin(i*17.37+salt*34.71);
function distantHouse30(x,y,z,w,h,d,k){
 const a=group(far,x,y,z),front=d/2,style=((k%4)+4)%4;
 box(a,style===2?skylineTimber30:style===1?skylinePlaster30:skylineMasonry24,0,h/2,0,w,h,d);
 if(style===2||style===0){
  box(a,style===2?skylineTimber30:skylinePlaster30,0,h*.73,front+.18,w*.91,h*.43,.54);
  box(a,skylineShutter30,0,h*.51,front+.27,w*.95,.21,.64);
 }
 const face=front+(style===2||style===0?.47:.026);
 mesh(a,hip,skylineRoof30,0,h+.51,0,(w+.70)*.706,1.08,(d+.72)*.706);
 if(style===3||style===1)box(a,skylineMasonry24,w*.23,h+.99,-.64,.52,1.41,.65);
 for(let j=0;j<(w>6.4?3:2);j++){
  const n=w>6.4?3:2,px=(j-(n-1)/2)*w*.26,warm=noise30(k+13*j,3)>.33;
  const m=warm?(style===0?skylineGlowAmber30:skylineGlow30):skylineShutter30;
  box(a,skylineShutter30,px,h-.93,face,.86,1.35,.16);
  mesh(a,skylineArch30,m,px,h-1.47,face+.085,.61,1.04,1);
  if(style===2)box(a,skylineTimber30,px,h-.99,face+.105,.09,.99,.06);
 }
 if(style===3)mesh(a,skylineArch30,skylineShutter30,-w*.19,.07,front+.028,.83,1.80,1);
}
const farTerrace24=group(far,18,6.4,-122);
mosque(farTerrace24,0,0);
box(far,skylineMasonry24,18,2.7,-122,31,5.4,22);
box(far,base,0,-.55,-126,480,1.1,48);
// Three authored depth bands; the front row is discontinuous masonry, not a flat backdrop.
for(let i=-15;i<=15;i++){
 const x=i*8.75+1.9*sin(i*1.36),y=4.1+6.8*Math.exp(-(((x-24)/66)**2)),z=-144-8*noise30(i,5);
 const w=4.95+2.24*noise30(i,1),h=3.2+4.9*noise30(i,3);
 box(far,skylineMasonry24,x,y*.5,z,w+.55,y,7.1);
 distantHouse30(x,y,z,w,h,6.3,i);
}
for(let i=-16;i<=16;i++){
 const x=i*8.12+1.74*sin(i*1.11),z=-116-3.4*noise30(i,2);
 if(abs(x-18)<18&&i%2===0||i%6===4)continue;
 const y=1.25+2.5*noise30(i,6),w=4.75+2.7*noise30(i,1),h=4.05+4.4*noise30(i,11);
 box(far,skylineMasonry24,x,y/2,z,w+.4,y,6.8);
 distantHouse30(x,y,z,w,h,6.65,i+70);
}
for(let i=-16;i<=16;i++){
 const x=i*8.15+.73*sin(i*2.22),z=-104-2.66*noise30(i,8),h=2.4+2.15*noise30(i,5);
 if(i%7===-3||i%7===2)continue;
 box(far,skylineMasonry24,x,h*.5,z,7.5,h,5.2);
 box(far,skylineLead30,x,h+.09,z,7.65,.19,5.42);
 if(i%3===0){
  mesh(far,skylineArch30,skylineShutter30,x,.28,z+2.611,2.35,h-.54,1);
  if(i%2===0)mesh(far,skylineArch30,skylineGlow30,x+.09,.81,z+2.621,.67,1.18,1);
 }
 if(i%2!==0)distantHouse30(x+.37,h,z-1.48,5.2,3.3+2.5*noise30(i,4),4.8,i+35);
}
for(let [x,z,h,k] of [[-40,-121,14,0],[-49,-134,13,1],[50,-135,17,0],[74,-133,23,1]]){
 const radius=k?2.24:1.66;
 mesh(far,cyl,skylineMasonry24,x,h/2,z,radius,h,radius);
 mesh(far,cyl,skylineMasonry24,x,h-1.24,z,radius+.25,.82,radius+.25);
 mesh(far,cyl,skylinePlaster30,x,h-.30,z,radius+.07,1.6,radius+.07);
 mesh(far,cone,skylineLead30,x,h+2.85,z,radius+.31,5.7,radius+.31);
 for(let j=-1;j<=1;j++)mesh(far,skylineArch30,skylineGlowAmber30,x+j*.73,h-2.2,z+Math.sqrt(radius**2-(j*.73)**2)+.025,.37,.84,1);
}
for(const [i,x,z] of [[1,-53,-106],[2,-39,-100],[3,-28,-109],[4,-23,-111],[5,-16,-112],[6,25,-106],[7,31,-118],[8,40,-115],[9,48,-108],[10,57,-114],[11,60,-106],[12,81,-121],[13,88,-111]]){
 cypress(far,x,0,z,7.3+5.6*noise30(i,3),0);
}
batch(far)
far.children.forEach(o=>o.castShadow=false)
// A horizontal separating plane rejects only when the *entire* coast is behind
// the camera, so the overview does not pop at a fixed yaw threshold.
function skylineVisible30(x,z,a){
 if(z>128||abs(x)>=310)return false;
 const fx=-sin(a),fz=-cos(a);
 return -x*fx+(-124-z)*fz+250*abs(fx)+42*abs(fz)>0;
}
reset()
let adaptScale=1,renderSamples=[],lastAdjust=0
function adapt(ms,now){
if(!$('auto').checked||document.hidden||document.querySelector('dialog[open]'))return
renderSamples.push(ms);if(renderSamples.length>240)renderSamples.shift()
if(renderSamples.length<24||now-lastAdjust<1350)return
const sorted=renderSamples.sort((a,b)=>a-b),median=sorted[Math.floor(sorted.length/2)],p90=sorted[Math.floor((sorted.length-1)*.9)];
renderSamples=[];lastAdjust=now
let next=median>21||p90>33?max(.65,adaptScale-.1):median<17.2&&p90<21?min(1,adaptScale+.05):adaptScale
if(next!==adaptScale){adaptScale=next;resize()}
}
$('auto').onchange=()=>{adaptScale=1;renderSamples=[];resize()}
function resize(){lastCull.setScalar(999);quality=$('quality').selectedIndex;reflectedAt=-10;if(mirror.getRenderTarget().width!==(quality===3?1024:512))mirror.getRenderTarget().setSize(quality===3?1024:512,quality===3?576:288);r.setPixelRatio(adaptScale*min(devicePixelRatio,[1,1,1.3,2][quality])*[.58,.8,1,1][quality]);r.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.fov=portrait?32:+$('fov').value;cam.updateProjectionMatrix();rg.setDrawRange(0,densityCount(quality,precipitation.value));sun.castShadow=quality>0;sun.shadow.needsUpdate=true}
onresize=resize;resize()
$('quality').onchange=resize;$('fov').oninput=()=>{cam.fov=portrait?32:+$('fov').value;cam.updateProjectionMatrix();lastCull.setScalar(999)}
$('east').onclick=()=>{reset();pos.set(49,0,-53);aim.set(49,1.44,-53);hero.rotation.y=yaw=-1.08;pitch=.115;stream(49,-53);closeGameDialog22($('options'))}
$('pier').onclick=()=>{reset();pos.set(15,0,-38);aim.set(15,1.44,-38);hero.rotation.y=yaw=.34;pitch=.028;stream(15,-38);closeGameDialog22($('options'))}
$('han').onclick=()=>{reset();pos.set(-55,0,.3);aim.set(-55,1.44,.3);hero.rotation.y=yaw=pi/2;pitch=.052;stream(-55,0);closeGameDialog22($('options'))}
$('water').onclick=()=>{reset();pos.set(61.3,0,74.6);aim.set(61.3,1.44,74.6);hero.rotation.y=yaw=1.15;pitch=.43;stream(61.3,74.6);closeGameDialog22($('options'))}
$('gate').onclick=()=>{reset();pos.set(64,0,80);aim.set(64,1.44,80);pitch=-.135;stream(64,80);closeGameDialog22($('options'))}
$('bazaar').onclick=()=>{reset();pos.set(-64,0,88);aim.set(-64,1.44,88);pitch=-.08;stream(-64,88);closeGameDialog22($('options'))}
$('slope').onclick=()=>{reset();pos.set(.35,0,38);aim.set(.35,1.44,38);hero.rotation.y=yaw=pi;pitch=.022;stream(.35,38);closeGameDialog22($('options'))}
$('garden').onclick=()=>{reset();pos.set(50,2.16,0);aim.set(50,3.6,0);hero.rotation.y=yaw=-pi/2;pitch=.025;stream(50,0);closeGameDialog22($('options'))}
$('home').onclick=()=>{reset();closeGameDialog22($('options'))}
$('prefs').onclick=()=>openGameDialog22($('options'))
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()
$('perf').onchange=()=>$('stats').hidden=!$('perf').checked
$('wet').onchange=()=>{if(!$('wet').checked){precipitation.value=0;rain.visible=false;rg.setDrawRange(0,0)}}
$('outfit').onchange=()=>{
let original=$('outfit').value==='red'
capeMat.map=original?cloth:eagle;capeMat.emissiveMap=capeMat.map
capeMat.color.set(original?0x62516c:0xfff8ef)
capeMat.emissiveIntensity=original?.03:1
}
const settingsKey='yedi-lanet-fener-preferences-08'
const optionsList=[...$('options').querySelectorAll('select,input')]
function saveOptions(){
try{localStorage.setItem(settingsKey,JSON.stringify(Object.fromEntries(optionsList.map(c=>[c.id,c.type==='checkbox'?c.checked:c.value]))))}catch{}
}
const mobile18=matchMedia('(pointer:coarse)').matches&&innerWidth<=1100;
function restoreOptions(){
if(mobile18){$('quality').selectedIndex=0;$('auto').checked=true}
try{
let state=JSON.parse(localStorage.getItem(settingsKey)||'{}')
for(let c of optionsList){
let v=state[c.id]
if(c.type==='checkbox'){if(typeof v==='boolean')c.checked=v}
else if(c.tagName==='SELECT'){if([...c.options].some(o=>o.value===v))c.value=v}
else if(typeof v==='string'&&Number.isFinite(+v))c.value=v
}
}catch{}
$('outfit').onchange();$('wet').onchange();$('perf').onchange();resize()
}
restoreOptions()
$('skyMode').onchange=()=>{cycleTime=0;$('wet').checked=$('skyMode').value!=='breeze';$('wet').onchange()}
$('options').addEventListener('change',saveOptions)
window.addEventListener('pagehide',saveOptions)
$('defaults').onclick=()=>{
for(let c of optionsList){
if(c.tagName==='SELECT')c.selectedIndex=c.id==='quality'?(mobile18?0:2):max(0,[...c.options].findIndex(o=>o.defaultSelected))
else if(c.type==='checkbox')c.checked=c.id==='auto'&&mobile18?true:c.defaultChecked
else c.value=c.defaultValue}
cycleTime=0;adaptScale=1;renderSamples=[];saveOptions();restoreOptions()
}
let labels=[],route=[],notice='',planned=[Infinity,Infinity],routeName25='',mapBlocks25=0
const distance2D=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1])
function loaded(x,z){return Number.isFinite(x)&&Number.isFinite(z)&&chunks.has(Math.floor((x+32)/64)+","+Math.floor((z+32)/64))&&abs(x-cx*64)<95.5&&abs(z-cz*64)<95.5}
function walkLine(a,b){
 let n=Math.ceil(distance2D(a,b)/.12),h=elevation(...a)
 for(let i=1;i<=n;i++){
 let x=a[0]+(b[0]-a[0])*i/n,z=a[1]+(b[1]-a[1])*i/n,y=elevation(x,z)
 if(!loaded(x,z)||!free(x,z)||abs(y-h)>.21)return false
 h=y
 }
 return true
}
// Eight-way local search. Reuse the queue and predecessor table between destinations.
const sideN=241,prevNode=new Int32Array(sideN*sideN),queue=new Int32Array(prevNode.length),routeCosts20=new Float64Array(prevNode.length)
// Indexed binary heap. Reuse one queue, with at most one live entry per cell.
const scores=new Float64Array(queue.length),costs=routeCosts20,slots=new Int32Array(queue.length)
let heapSize=0
function placeNode(i,k){queue[i]=k;slots[k]=i}
function relax(k,g,x,z){
 const dx=abs(x),dz=abs(z)
 scores[k]=g+max(0,Math.hypot(dx,dz)-1.35)
 costs[k]=g
 let i=slots[k]<0?heapSize++:slots[k]
 while(i>0){
  let parent=(i-1)>>1
  if(scores[queue[parent]]<=scores[k])break
  placeNode(i,queue[parent]);i=parent
 }
 placeNode(i,k)
}
function cheapest(){
 let id=queue[0],last=queue[--heapSize],i=0
 slots[id]=-2
 while(2*i+1<heapSize){
  let j=2*i+1
  if(j+1<heapSize&&scores[queue[j+1]]<scores[queue[j]])j++
  if(scores[last]<=scores[queue[j]])break
  placeNode(i,queue[j]);i=j
 }
 if(heapSize)placeNode(i,last)
 return id
}
function pathTo(start,end){
 if(!loaded(...start)||!loaded(...end)||!free(...end))return []
 if(walkLine(start,end))return [end]
 const center=120*sideN+120, step=.8, point=id=>[start[0]+(id%sideN-120)*step,start[1]+(Math.floor(id/sideN)-120)*step];
 slots.fill(-1);heapSize=0;prevNode[center]=center
 relax(center,0,start[0]-end[0],start[1]-end[1])
 while(heapSize){
 let id=cheapest(),a=point(id),g=costs[id]
 if(distance2D(a,end)<1.35&&walkLine(a,end)){
  const raw=[end];let k=id;while(k!==center){raw.push(point(k));k=prevNode[k]}
  const out=[];let from=start;for(let j=raw.length-1;j>=0;){let next=0;while(next<=j&&!walkLine(from,raw[next]))next++;if(next>j)return [];from=raw[next];out.push(from);j=next-1}return out;
 }
 for(const d of [1,-1,sideN,-sideN,sideN+1,sideN-1,1-sideN,-1-sideN]){const k=id+d;if(k<0||k>=prevNode.length||abs(k%sideN-id%sideN)>1)continue;const b=point(k),ng=g+distance2D(a,b);if(slots[k]===-2||slots[k]>=0&&ng>=costs[k]||!loaded(...b)||!free(...b)||!walkLine(a,b))continue;prevNode[k]=id;relax(k,ng,b[0]-end[0],b[1]-end[1])}
 }return [];
}
let routeArrived27=false,routeChunkX27=Infinity,routeChunkZ27=Infinity;
function guideRoute(force=false){
 let here=[pos.x,pos.z]
 if(!marker){route=[];return}
 if(cx!==routeChunkX27||cz!==routeChunkZ27){
  routeChunkX27=cx;routeChunkZ27=cz;force=true;
 }
 const gap=distance2D(here,marker);
 // Keep arrival steady while the player takes a small step to admire a landmark.
 if((gap<1.35||routeArrived27&&gap<2.55)&&loaded(...marker)&&walkLine(here,marker)){
  routeArrived27=true;route=[];notice='Hedefe ulaştın';planned=here;return;
 }
 if(routeArrived27){routeArrived27=false;force=true;}
 if(!force&&distance2D(here,planned)<.1)return
 if(!force&&route.length&&loaded(...marker)){
 while(route.length>1&&walkLine(here,route[1]))route.shift()
 if(walkLine(here,route[0])){planned=here;return}
 }
 if(!force&&!route.length&&distance2D(here,planned)<3)return
 planned=here;route=pathTo(here,marker)
 notice=route.length?'Yaya rotası':loaded(...marker)?'Geçiş bulunamadı':'Hedef yakın çevrenin dışında'
}
let selection19='';
function chooseTarget(x,z,name='Harita işareti'){
 if(!loaded(x,z)){selection19='Hedef yüklü yakın çevrenin dışında. Önce o yöne doğru ilerle veya Ayarlar içindeki konum kısayolunu kullan.';return false}
 if(!free(x,z)){selection19='Burası kapalı. Açık bir yürüyüş noktası seç.';return false}
 const here=[pos.x,pos.z],next=[x,z],candidate=pathTo(here,next);
 if(!candidate.length){selection19='Bu noktaya geçiş bulunamadı. Başka bir nokta seç.';return false}
 marker=next;route=candidate;planned=here;routeName25=name;notice='Yaya rotası';selection19='';routeArrived27=false;routeChunkX27=cx;routeChunkZ27=cz;return true
}
let localMap=true,marker=null
$('big').onclick=e=>{
 if(!localMap)return
 let b=e.currentTarget.getBoundingClientRect()
 let c=e.currentTarget,x=pos.x+((e.clientX-b.left-c.clientLeft)/c.clientWidth-.5)*c.width/5.8,z=pos.z+((e.clientY-b.top-c.clientTop)/c.clientHeight-.5)*c.height/5.8
 let label=labels.find(l=>abs(l.x-x)<l.w/2&&z>=l.z-5&&z<l.z+1.6)
 if(label)chooseTarget(...label.to,label.name)
 else chooseTarget(x,z)
 draw(true);draw(false)
}
function clearRoute25(){marker=null;route=[];notice='';selection19='';routeName25='';planned=[Infinity,Infinity];routeArrived27=false;routeChunkX27=routeChunkZ27=Infinity}
$('clearPin').onclick=()=>{clearRoute25();draw(true);draw(false)}

$('local').onclick=()=>{localMap=true;draw(true)}
$('globalMap').onclick=()=>{localMap=false;draw(true)}
function blocksInMap25(x,z,extent){
 return blocks.filter(b=>abs(b[0]-x)<=extent+b[2]&&abs(b[1]-z)<=extent+b[3]);
}
function draw(big){
guideRoute()
let local=big&&localMap

let c=$(big?'big':'map'),n=c.width,g=c.getContext('2d'),k=local?5.8:big?n/8192:2.6
g.fillStyle='#12252b';g.fillRect(0,0,n,n);g.save();g.translate(n/2,n/2);g.scale(k,k)
if(!big||local)g.translate(-pos.x,-pos.z)
g.fillStyle='#235373';g.fillRect(-4128,-96,8192,64)
const mapBlocks=big&&!local?[]:blocksInMap25(pos.x,pos.z,n/(2*k)+.4);
if(!big)mapBlocks25=mapBlocks.length;
g.fillStyle='#8c7756';if(big&&!local)g.fillRect(-224,-32,448,256);else for(let [x,z,w,h] of mapBlocks)g.fillRect(x-w,z-h,w*2,h*2)
if(!big||local){
 g.strokeStyle='#d3b77d';g.lineWidth=.22
 for(let [x,z,w,h] of mapBlocks)if(w>2&&h>2){
 g.strokeRect(x-w,z-h,w*2,h*2)
 g.fillStyle='#534a3c';g.fillRect(x-w+.42,z-h+.42,w*2-.84,h*2-.84)
 }
 for(let i of [-1,1])for(let j of [-1,1]){
 g.fillStyle='#967d5d';g.beginPath();g.arc(-64+i*9,64+j*9,4.3,0,2*pi);g.fill();g.stroke()
 }
 g.fillStyle='#64845d';g.fillRect(46,-16,36,32);
 g.fillStyle='#d3bc85';g.fillRect(40,-2.5,54,5);g.fillRect(61,-15.5,6,15.5);
 g.fillStyle='#a38766';for(let x=40;x<46;x+=garden29.tread)g.fillRect(x,-2.5,.09,5);
 g.strokeStyle='#a38766';g.strokeRect(82,-2.5,12,5);
 g.fillStyle='#d3bc85';g.beginPath();g.arc(64,0,garden29.radius,0,pi*2);g.fill()}
if(!big||local){
g.fillStyle='#837360';g.fillRect(-2.87,-23.15,5.74,36.70);
g.fillStyle='#9b624f';for(const [x,z,side] of market32)g.fillRect(side===1?x-.82:x-1.27,z-1.73,2.09,3.46);
g.fillStyle='#77adab';g.fillRect(fountain25.x+.15,fountain25.z-.75,1.04,1.5);
g.fillStyle='#9d8c72';g.fillRect(shoreWalk27.x0,shoreWalk27.z0,shoreWalk27.x1-shoreWalk27.x0,shoreWalk27.z1-shoreWalk27.z0);
for(const [a,b] of shoreWalk27.rail){g.fillStyle='#c7b089';g.fillRect(a,-31.3,b-a,.5)}
g.fillStyle='#b69d76';g.fillRect(balatGate28.x-balatGate28.half,-2.7,2*balatGate28.half,5.4);
g.fillStyle='#152a2a';g.fillRect(balatGate28.x-balatGate28.half,-1.73,2*balatGate28.half,3.46);
g.fillStyle='#be9963'
for(let i=cx-1;i<=cx+1;i++)if(i!==1)for(let sign of [-1,1])g.fillRect(i*64+sign*15-2.5,-46,5,14)
g.fillRect(-17.5,-50,35,3.8)
for(let [x,z,w,d] of eastDeck)if(abs(x-pos.x)<n/(2*k)+w/2&&abs(z-pos.z)<n/(2*k)+d/2)g.fillRect(x-w/2,z-d/2,w,d)
g.fillStyle='#c3a57c';g.beginPath();g.arc(64,-60.5,3.5,0,pi*2);g.fill()

g.fillStyle='#536949';for(const [sx,sz] of [[-1,-1],[1,-1],[1,1]])g.fillRect(-64+sx*15-10,128+sz*15-10,20,20);g.fillStyle='#8c7c64';g.fillRect(-67.5,96,7,64);g.fillRect(-96,124.5,64,7);g.fillStyle='#64845d';for(let s of [-1,1])for(let q of [-1,1])g.fillRect(s*16-7.5,128+q*16-7.5,15,15);g.fillStyle='#64845d';for(const side of [-1,1])g.fillRect(64+side*15-8,135,16,16);g.fillStyle='#8c7c64';g.fillRect(60.5,96,7,64);g.fillRect(32,124.5,64,7);g.fillRect(-4,96,8,64);g.fillRect(-32,124,64,8);g.fillStyle='#235373';g.beginPath();g.arc(0,128,2.8,0,2*pi);g.fill();g.fillStyle='#8c7c64';g.fillRect(-7.5,40,15,52);g.fillStyle='#b8ad96';g.fillRect(-25,63,50,2.4)
if(local){
if(!marker){g.lineWidth=.48;g.strokeStyle='#ead2a4';g.setLineDash([1,1])
g.beginPath();g.moveTo(0,14);g.lineTo(0,-29);g.lineTo(15,-29);g.lineTo(15,-48);g.lineTo(-15,-48);g.lineTo(-15,-29);g.moveTo(0,0);g.lineTo(64,0);g.moveTo(0,0);g.lineTo(-58,0);g.lineTo(-58,-6);g.lineTo(-64,-6);g.lineTo(-64,-29);g.moveTo(0,14);g.lineTo(0,92);g.stroke();g.setLineDash([])}
labels=[]
const doors={[shelterStop32.name]:shelterStop32.to,[balatGate28.name]:balatGate28.to,[fountain25.name]:fountain25.to,[cumba31.name]:cumba31.to,[shoreWalk27.name]:shoreWalk27.to,...eastLandmarks26,'Kırık Burç':[64,59],'Gedik':[83.5,59],'İskele':[15,-48],'Pazar':[0,-8],'Servili Köşk':[64,0],'Çinili Han':[-58,0],...gardenTargets29,'Kemerli Yokuş':[0,56],'Kubbeli Arasta':[-64,64],'Selvi Avlusu':[0,118],'Sessiz Hazire':[-64,118],'Çifte Hamam':[64,118]}
for(let [title,x,z] of [[shelterStop32.name,-7,9],[cumba31.name,8,-16],[fountain25.name,8,2],[shoreWalk27.name,35,-23],[balatGate28.name,-31.2,-3.2],['Kayıkhane',64,-60],['Doğu İskelesi',79,-34],['Kırık Burç',58,55],['Gedik',84,66],['Haliç',-21,-48],['İskele',15,-51],['Pazar',-9,-8],['Servili Köşk',53,-9],['Balat',-21,14],['Çinili Han',-54,10],[gardenWest29.name,42,7],[gardenEast29.name,87,7],[gardenVista29.name,64,-18],['Kemerli Yokuş',0,56],['Kubbeli Arasta',-64,54],['Selvi Avlusu',0,118],['Sessiz Hazire',-64,118],['Çifte Hamam',64,118]]){
if(abs(x-pos.x)>68.9||abs(z-pos.z)>68.9)continue
g.font='5.1px Georgia';g.textAlign='center';g.fillStyle='#09131dee';let w=g.measureText(title).width+2;let spanX=68-w/2;x=max(pos.x-spanX,min(pos.x+spanX,x));z=max(pos.z-62,min(pos.z+66,z));if(doors[title])labels.push({name:title,x,z,w,to:doors[title]});g.fillRect(x-w/2,z-5,w,6.6);g.fillStyle='#ffdfac';g.fillStyle=doors[title]?'#9cebdc':'#ffdfac';g.fillText(title,x,z)}
}}
if(route.length&&(!big||local)){
 g.save();g.lineJoin='round';g.lineCap='round';g.beginPath();g.moveTo(pos.x,pos.z)
 for(let p of route)g.lineTo(...p)
 g.lineWidth=6/k;g.strokeStyle='#092a32';g.stroke();g.lineWidth=3/k;g.strokeStyle='#69f7de';g.stroke();g.restore()
}
if(marker&&(!big||local)){
 let target=big?marker:route[0]||marker,dx=target[0]-pos.x,dz=target[1]-pos.z,dist=Math.hypot(dx,dz),a=Math.atan2(dz,dx)
 let edge=(n/2-13)/k,range=Math.min(dist,edge)
 g.save();g.translate(pos.x,pos.z);g.rotate(a);g.translate(range,0);g.scale(1/k,1/k)
 g.fillStyle=route.length?'#69f7de':'#ffb88c';g.strokeStyle='#102930';g.lineWidth=2;g.beginPath()
 if(dist>edge){g.moveTo(10,0);g.lineTo(-6,-7);g.lineTo(-6,7);g.closePath()}else g.arc(0,0,7,0,2*pi)
 g.fill();g.stroke();g.restore()
}
g.translate(pos.x,pos.z);g.rotate(-yaw);g.scale(1/k,1/k);g.fillStyle='#ffdda0';g.beginPath();g.moveTo(0,-13);g.lineTo(9,10);g.lineTo(0,6);g.lineTo(-9,10);g.fill();g.restore()
$('bearing').textContent=route.length?'➤':''
let guide=marker?Math.ceil(route.reduce((sum,v,i)=>sum+distance2D(i?route[i-1]:[pos.x,pos.z],v),0)):null
$('distance').textContent=guide===null?'':!route.length?(notice==='Hedefe ulaştın'?routeName25+' · Ulaştın':notice):'◆ '+routeName25+' · '+guide+' m';

if(big){$('clearPin').hidden=!marker;$('hint').textContent=local?(selection19||(marker?routeName25+' · '+(route.length?guide+' m':notice):'Turkuaz yer adına veya açık yola dokun')):'Hedef seçmek için yakın çevreyi aç'
g.fillStyle='#f7dfb5';g.font='22px Georgia';if(!local){g.fillText('Haliç',240,380);g.fillText('Fener',430,440)}else{g.fillRect(30,757,116,3);g.fillText('20 m',55,745)}g.fillText('K',386,39);$('pos').textContent=(local?'Çevre · ':'Dünya · ')+Math.round(pos.x+4128)+' / '+Math.round(pos.z+4128)+' m'}
}
$('map').onclick=()=>{draw(true);openGameDialog22($('world'))}
let clean=false
function hideUI(){
clean=!clean
for(let v of document.querySelectorAll('nav,header,footer,#stats'))v.style.visibility=clean?'hidden':''
}
onkeydown=e=>{if(e.code==='KeyV'&&!e.repeat&&!document.querySelector('dialog[open]'))togglePortrait();if(e.code==='Escape'&&portrait)exitPortrait();if(e.code==='KeyC'&&!e.repeat&&!document.querySelector('dialog[open]'))$('locked').click()
if(e.code==='KeyQ'&&!e.repeat)$('side').selectedIndex=($('side').selectedIndex+1)%3
if(e.code==='KeyH'&&!e.repeat)hideUI();keys[e.code]=1;if(e.repeat)return;if(e.code==='KeyM'&&!$('options').open)$('world').open?closeGameDialog22($('world')):$('map').onclick();if(e.code==='KeyP')$('perf').click()}
onkeyup=e=>keys[e.code]=0;onblur=()=>{keys={};joy=[0,0];run=false;drag=null}
const pointers=new Map()
function span(){let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
view.onpointerdown=e=>{if((e.pointerType==='mouse'&&e.button!==0)||pointers.size>=2)return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});view.setPointerCapture(e.pointerId)}
view.onpointermove=e=>{
let p=pointers.get(e.pointerId);if(!p)return
let gap=pointers.size===2?span():0,dx=e.clientX-p.x,dy=e.clientY-p.y
p.x=e.clientX;p.y=e.clientY
if(gap){if(portrait){portraitDistance=max(.53,min(3.55,portraitDistance+(gap-span())*.006));return}$('zoom').value=+$('zoom').value+(gap-span())*.025;lastCull.setScalar(999);return}
let factor=+$('sens').value*.001
yaw=Math.atan2(sin(yaw-dx*factor),cos(yaw-dx*factor));pitch=min(1.12,max(-.28,pitch+dy*factor*.83))}
view.onlostpointercapture=view.onpointercancel=e=>{if(pointers.delete(e.pointerId))saveOptions()}
window.addEventListener('blur',()=>pointers.clear())
view.onwheel=e=>{e.preventDefault();let delta=max(-160,min(160,e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?innerHeight:1)));if(portrait){portraitDistance=max(.53,min(3.55,portraitDistance+delta*.0015));return}$('zoom').value=+$('zoom').value+delta*.004;lastCull.setScalar(999);saveOptions()}
function joystick19(x,y,w,h){const dx=x-w/2,dy=y-h/2,range=Math.max(1,Math.min(w,h)*.32),mag=Math.hypot(dx,dy),dead=range*.12;if(mag<=dead)return [0,0,range];const f=Math.min(1,(mag-dead)/(range-dead))/mag;return [dx*f,dy*f,range]}
let stick=$('stick')
let stickOwner20=null;stick.onpointerdown=e=>{if(stickOwner20!==null)return;stickOwner20=e.pointerId;stick.setPointerCapture(e.pointerId);stick.onpointermove(e)}
stick.onpointermove=e=>{if(stickOwner20!==e.pointerId||!stick.hasPointerCapture(e.pointerId))return;let b=stick.getBoundingClientRect(),[x,y,r]=joystick19(e.clientX-b.left,e.clientY-b.top,b.width,b.height);joy=[x,y];stick.firstChild.style.transform='translate('+x*r+'px,'+y*r+'px)'}
stick.onlostpointercapture=stick.onpointercancel=e=>{if(e.pointerId!==stickOwner20)return;stickOwner20=null;joy=[0,0];stick.firstChild.style.transform=''}
let dashOwner21=null;
$('dash').onpointerdown=e=>{if(dashOwner21!==null)return;dashOwner21=e.pointerId;run=true;$('dash').setPointerCapture(e.pointerId)};
$('dash').onlostpointercapture=$('dash').onpointercancel=e=>{if(e.pointerId===dashOwner21){dashOwner21=null;run=false}}
function free(x,z,y=0,radius=.29){
if(![x,z,y,radius].every(Number.isFinite)||radius<0)return false
let mainPier=abs(x)<17.15&&z>=-49.47&&((abs(x)>12.84&&abs(x)<17.15)||z<=-46.54)
if(x<-4127.6||x>4063.6||z>4063.6||y===0&&!mainPier&&!onDeck(x,z)&&(z< -45.5||z< -31.62&&abs(abs(x-64*Math.round(x/64))-15)>2.05))return false
let hx=abs(x+64),hz=abs(z)
if(hx<3&&hz<3&&y<2.85&&hx*hx+hz*hz<.84)return false
if(max(hx,hz)<20.4&&max(hx,hz)>10&&y>3.38)return false
let candidates=cells.get(spatialKey(Math.floor(x/5),Math.floor(z/5)))
if(y>4.25&&y<8.88&&abs(x)<24.5&&abs(z-64.2)<1.45){
const distanceToArchCenter=abs(x-Math.round(x/7)*7)
const opening=7.15-2.85*(distanceToArchCenter/3.5)**1.65
if(y+radius>opening)return false
}
if(!candidates)return true
for(let [a,b,w,h,height,bottom=0] of candidates)if((bottom===0||y+radius>=bottom)&&y<height&&abs(x-a)<w+radius&&abs(z-b)<h+radius)return false
return true}
// A small prop is hidden only if the entire sight line bundle crosses masonry.
function behindHouse(houses,eye,dx,dy,dz,pad){
if(abs(dx)<.001||abs(dz)<.001)return false
let ix=1/dx,iz=1/dz
for(let b of houses){
let x=(b[0]-eye.x)*ix,z=(b[1]-eye.z)*iz
let rx=(3.92-pad)*abs(ix),rz=(b[3]-.14-pad)*abs(iz)
let a=max(x-rx,z-rz,.01),end=min(x+rx,z+rz,.95)
if(a<end&&eye.y+dy*a+pad<5.85)return true
}
return false}
function arastaCover(x,z){
 let u=abs(x+64),v=abs(z-64)
 if(u<3.92&&abs(v-17)<2.49)return 6.34
 if(u>1.8&&u<4.25&&v>3.8&&v<14.2)return 3.9
 return 0
}
function clearView(x,y,z,angle){
 if(!cameraPoint(x,y,z))return false
 if(y<1.37)return true
 // Reserve space above the eye on either side of the central ray.
 let u=cos(angle)*.31,v=-sin(angle)*.31
 return !overhead(x+u,z+v,y+.36)&&!overhead(x-u,z-v,y+.36)
}
function cameraPoint(x,y,z){
 const g=garden29,roof=gardenRoof29(x,z);
 if(roof&&y>roof-.13&&y<g.top+5.22+2.65*Math.sqrt(max(0,1-((x-64)**2+z*z)/31.36))+.14)return false;
 if(balatFootprint28(x,z)&&y>=balatCeiling28(z)-.10&&y<=balatGate28.roof+.14)return false;
if(abs(x-64)<6.21&&abs(z+60.5)<6.21&&y>3.96&&y<6.45)return false
if(gateRoof(x,z,y))return false
if(y>1.7&&overhead(x,z,y))return false
if(y>2.8){
 let cover=arastaCover(x,z)
 if(cover===3.9&&y<4.2||cover===6.34&&y>4.96-1.8*(abs(x+64)/3.3)**2&&y<6.6)return false
}
if(y<elevation(x,z)+.19||!free(x,z,y,.24))return false
if(abs(x)<30&&abs(z)<20&&y>3.15){
for(let [X,Z,H] of spans)if(abs(x-X)<2.9&&abs(z-Z)<.38&&y>H-1.76&&y<H+.44)return false}
return true}
let cullCamera19=new V(999,999,999);let lightOrigin=new V(999,0,0),lastYaw=99,lastPitch=99
sun.shadow.autoUpdate=false
function rainWrap20(n){return ((n+13)%26+26)%26-13}
function rainOffset20(dx,dz){return Math.hypot(dx,dz)>12?[0,0]:[dx,dz]}
let rainOrigin20=new V(999,0,999);
let simTime19=0;let last=performance.now(),frames=[],stamp=0,loadTime=Math.round(last-start)
const upAxis22=new V(0,1,0),inputVector22=new V(),oldPosition22=new V(),cameraArm22=new V(),cameraAnchor22=new V();
const moveAxes22=['x','z'];
let renderedFrames22=0;
function tick(now){
if(document.hidden||$('world').open||$('options').open||!$('contextNotice').hidden){last=now;vel.setScalar(0);requestAnimationFrame(tick);return}
let ms=max(.01,now-last),dt=min(.15,ms*.001),t=simTime19+=dt;last=now
let d=inputVector22.set(joy[0]+(+!!(keys.KeyD||keys.ArrowRight))-(+!!(keys.KeyA||keys.ArrowLeft)),0,joy[1]+(+!!(keys.KeyS||keys.ArrowDown))-(+!!(keys.KeyW||keys.ArrowUp))).clampLength(0,1).applyAxisAngle(upAxis22,yaw)
if(document.querySelector('dialog[open]'))d.setScalar(0)
if(portrait&&d.lengthSq()>.001){let diff=portrait.yaw-yaw;exitPortrait();d.applyAxisAngle(upAxis22,diff)}
let pace=run||keys.ShiftLeft||keys.ShiftRight?4.5:1.7
if(d.lengthSq()>.001){
let incline=(elevation(pos.x+d.x*.26,pos.z+d.z*.26)-pos.y)/.26
pace*=1-.22*min(1,max(0,incline)/.18)
}
if($('locked').checked)pace*=1-.3*max(0,d.x*sin(yaw)+d.z*cos(yaw))-.21*abs(d.x*cos(yaw)-d.z*sin(yaw))
vel.lerp(d.multiplyScalar(pace),1-Math.exp(-12*dt))
for(let axis of moveAxes22)if(abs(vel[axis])<.0001&&abs(d[axis])<.0001)vel[axis]=0
let old=oldPosition22.copy(pos)
let steps=max(1,Math.ceil(dt*vel.length()/.14))
for(let j=0;j<steps;j++)for(let axis of moveAxes22){let n=pos[axis],prevY=elevation(pos.x,pos.z);pos[axis]+=vel[axis]*dt/steps;if(!loaded(pos.x,pos.z)||!free(pos.x,pos.z)||abs(elevation(pos.x,pos.z)-prevY)>.21)pos[axis]=n}
let moved=Math.hypot(pos.x-old.x,pos.z-old.z),turn=0
let locked=!portrait&&$('locked').checked
if(moved>.0002||locked){let a=(locked?yaw:Math.atan2(old.x-pos.x,old.z-pos.z))-hero.rotation.y;turn=Math.atan2(sin(a),cos(a));hero.rotation.y+=turn*(1-Math.exp(-14*dt))}
let [fore,side]=locked&&moved>.0002?direction(pos.x-old.x,pos.z-old.z,hero.rotation.y):[1,0]
forward+=(fore-forward)*(1-Math.exp(-18*dt));lateral+=(side-lateral)*(1-Math.exp(-18*dt))
turnLean+=(-.12*Math.sin(turn)*min(1,vel.length()/3)-turnLean)*(1-Math.exp(-9*dt))
pos.y=elevation(pos.x,pos.z);stream(pos.x,pos.z);ahead();animate(t,moved/max(dt,.001),dt)
let track=1-Math.exp(-16*dt)
aim.x+=(pos.x-aim.x)*track;aim.z+=(pos.z-aim.z)*track
aim.y+=(pos.y+1.44-aim.y)*(1-Math.exp(-8*dt))
let arm=cameraArm22.set(sin(yaw)*cos(pitch),sin(pitch),cos(yaw)*cos(pitch)),limit=+$('zoom').value
shoulder+=(+$('side').value-shoulder)*(1-Math.exp(-9*dt))
let anchor=cameraAnchor22.copy(aim)
if(portrait){shoulder=0;limit=portraitDistance;anchor.y=pos.y+1.598-max(0,limit-.82)*.26;anchor.x=pos.x;anchor.z=pos.z}
let sideLimit=0
for(let j=1;abs(shoulder)>.0001&&j<=8;j++){
let x=anchor.x+cos(yaw)*shoulder*j/8,z=anchor.z-sin(yaw)*shoulder*j/8
if(!cameraPoint(x,anchor.y,z))break
sideLimit=shoulder*j/8}
if(clearShoulder*sideLimit<=0||abs(sideLimit)<abs(clearShoulder))clearShoulder=sideLimit
else clearShoulder+=(sideLimit-clearShoulder)*(1-Math.exp(-12*dt))
anchor.x+=cos(yaw)*clearShoulder;anchor.z-=sin(yaw)*clearShoulder
for(let s=.12;s<limit+.09;s+=.09){
if(!clearView(anchor.x+arm.x*s,anchor.y+arm.y*s,anchor.z+arm.z*s,yaw)){limit=max(.14,s-.11);break}}
dist=min(limit,dist+(limit-dist)*(1-Math.exp(-7*dt)));cam.position.copy(anchor).addScaledVector(arm,dist);cam.lookAt(anchor)
for(let {item,geom,low} of garmentLOD)item.geometry=dist<2.25?geom:low
for(const {plate,hi,lo} of detailGear35)plate.geometry=quality>0&&dist<4?hi:lo
for(const {trim} of jointGear35)trim.visible=quality>0&&dist<4.8
hero.visible=dist>(portrait?.23:.58);skullMesh.geometry=dist<1.9?closeFace:walkFace;hoodMesh23.geometry=dist<2.15?hoodClose23:hoodFar23;skullMesh.visible=cos(yaw-hero.rotation.y)<.71;contactShadows()
if(lightOrigin.distanceToSquared(pos)>1||quality!==lastLOD){
lightOrigin.copy(pos);sun.position.copy(pos).add(new V(-10,31,-22));sun.target.position.copy(pos);sun.shadow.needsUpdate=true}
weather(dt);streetLight(dt,t);marketDrips32(t)
if(rain.visible){
const [rainDX20,rainDZ20]=rainOffset20(pos.x-rainOrigin20.x,pos.z-rainOrigin20.z);rainOrigin20.copy(pos);rain.position.set(pos.x,0,pos.z)
for(let i=1;i<rg.drawRange.count*3;i+=6){
let before=drops[i+3]
drops[i+3]=(before+18-dt*(8+wind*2))%18
drops[i+2]=rainWrap20(drops[i+2]-rainDX20+dt*wind*1.8);drops[i+1]=rainWrap20(drops[i+1]-rainDZ20);drops[i+4]=drops[i+1]
let x=pos.x+drops[i+2],z=pos.z+drops[i+1],floorY=elevation(x,z)
let roofHeight=max(shelter(x,z),floorY)
if(i%18===1&&abs(x-pos.x)<7&&abs(z-pos.z)<7&&before>=floorY&&(drops[i+3]<floorY||drops[i+3]>before))rainHit(x,z,floorY)
drops[i-1]=drops[i+2]-(drops[i+3]<roofHeight?0:.034*wind)
drops[i]=drops[i+3]+(drops[i+3]<roofHeight?0:.18)
}
rg.attributes.position.clearUpdateRanges()
rg.attributes.position.addUpdateRange(0,rg.drawRange.count*3)
rg.attributes.position.needsUpdate=true}
sea.bumpMap.offset.x=windClock.value*.04;wave.value=t;scene.backgroundRotation.y=nightRotation24+.012*sin(t*.027)
let refresh=abs(yaw-lastYaw)>.13||abs(pitch-lastPitch)>.15||lastCull.distanceToSquared(pos)>1||cullCamera19.distanceToSquared(cam.position)>.25||lastLOD!==quality
let houses=refresh?blocks.filter(b=>b[2]===4.22&&abs(b[0]-cam.position.x)<24&&abs(b[1]-cam.position.z)<24):null
let dirX=-sin(yaw),dirZ=-cos(yaw),wide=Math.tan(cam.fov*pi/360)*cam.aspect
if(refresh){lastYaw=yaw;lastPitch=pitch;lastCull.copy(pos);cullCamera19.copy(cam.position);lastLOD=quality}
for(let c of chunks.values()){
let near=Math.hypot(pos.x-c.i*64,pos.z-c.j*64)
let chunkDepth=(c.i*64-cam.position.x)*dirX+(c.j*64-cam.position.z)*dirZ
let justEntered=!c.p.visible
c.p.visible=chunkDepth> -48||near<48
if(!c.p.visible)continue

for(let o of c.p.children)if(o.isInstancedMesh){
if(o.geometry===lanternFine36||o.geometry===lanternLow36){
 const best=quality>0&&near<54?lanternFine36:lanternLow36;
 if(o.geometry!==best){o.geometry=best;o.boundingSphere=null;}
}
if((refresh||justEntered)&&o.userData.source){
let {source,limits}=o.userData,n=0,scale=[.46,.72,1,1.6][quality]
for(let j=0;j<limits.length;j++){
let m=j*16,dx=source[m+12]-cam.position.x,dz=source[m+14]-cam.position.z,depth=dx*dirX+dz*dirZ
if((limits[j]<13000||o.geometry===leafPlane||o.geometry===arcade||o.geometry===cube&&limits[j]===19044&&Math.hypot(source[m],source[m+1],source[m+2])<12&&Math.hypot(source[m+8],source[m+9],source[m+10])<12)&&dx*dx+dz*dz>196&&(depth< -5||abs(dx*dirZ-dz*dirX)>max(0,depth)*(wide+.42)+10))continue
if(c.j===-1&&o.geometry===cube&&pos.z>0&&source[m+13]>-.1&&source[m+13]<0&&abs(source[m+12])<18)continue
if((source[m+12]-pos.x)**2+(source[m+14]-pos.z)**2>limits[j]*scale)continue
if(limits[j]<=2401&&depth>11&&(o.geometry===cube||o.geometry===slimCylinder||o.geometry===slimCone||o.geometry===fruit)&&houses&&behindHouse(houses,cam.position,dx,source[m+13]-cam.position.y,dz,limits[j]>1521?1.75:.83))continue
let offset=n++*16;for(let u=0;u<16;u++)o.instanceMatrix.array[offset+u]=source[m+u]}
o.count=n;o.boundingSphere=null;if(n){o.instanceMatrix.clearUpdateRanges();o.instanceMatrix.addUpdateRange(0,n*16);o.instanceMatrix.needsUpdate=true}}
o.visible=o.count>0
o.castShadow=near<56&&!o.geometry.userData.paving21&&!o.geometry.userData.noShadow24&&o.geometry!==fruit&&o.geometry!==sphere&&o.geometry!==plane&&o.material!==fire&&o.material!==lit&&o.material!==amberWindow24
}else if(o.userData.float){
let u=t*.92+o.position.x
o.rotation.z=.04*sin(u);o.rotation.x=.016*cos(u*1.34)
o.position.y=-.58+.072*sin(u*1.27)
let range=Math.hypot(pos.x-o.position.x,pos.z-o.position.z)
o.visible=range<100&&pos.z<30
if(o.visible)for(let part of o.children){
part.visible=range<42||part.geometry===hull||part.geometry===sail||part.geometry===cyl&&part.material===beam
part.castShadow=range<21&&part.geometry!==sail
}
}else if(o.isSprite)o.visible=o.position.distanceToSquared(pos)<900
}
far.visible=skylineVisible30(cam.position.x,cam.position.z,yaw)
mirror.position.x=cx*64
mirror.visible=quality>=2&&cam.position.z< -12&&cam.position.y>-.5
if(route.length){
 const [tx,tz]=route[0]
 $('bearing').style.transform='rotate('+(Math.atan2(tz-pos.z,tx-pos.x)+yaw)+'rad)'
}
r.render(scene,cam);renderedFrames22++
adapt(ms,now);frames.push(ms);if(frames.length>240)frames.shift()
if(now-stamp>220){
stamp=now;draw(false);$('place').textContent=onDeck(pos.x,pos.z)?'Kayıkhane':shoreHud27(pos.x,pos.z)?'Doğu Rıhtımı':abs(pos.x-balatGate28.x)<4.8&&abs(pos.z)<4.2?balatGate28.name:abs(pos.x-64)<31&&abs(pos.z-128)<31?'Çifte Hamam':abs(pos.x+64)<31&&abs(pos.z-128)<31?'Sessiz Hazire':abs(pos.x)<31&&abs(pos.z-128)<31?'Selvi Avlusu':max(abs(pos.x-64),abs(pos.z-64))<31?'Kırık Burç':max(abs(pos.x+64),abs(pos.z-64))<29?'Kubbeli Arasta':max(abs(pos.x+64),abs(pos.z))<20.4?'Çinili Han':abs(pos.x)<29&&pos.z>=34&&pos.z<=93?'Kemerli Yokuş':pos.y>0&&abs(pos.x-64)<5&&pos.z< -11.5?gardenVista29.name:pos.y>0?'Servili Köşk':pos.x>32&&pos.x<96&&abs(pos.z)<32?'Seyir Bahçesi':pos.z< -31.6?'Haliç İskelesi':pos.z< -24?'Fener Rıhtımı':abs(pos.x)>224||pos.z>224?'Servilik':abs(pos.x)<3.1&&pos.z>=-22&&pos.z<=-10?cumba31.name:abs(pos.z-6)<1.73&&marketRoof32(pos.x,pos.z)>0?shelterStop32.name:abs(pos.x)<4&&pos.z<9?'Fener Pazarı':pos.x< -12?'Balat':'Fener'
if(!$('stats').hidden){let sorted=[...frames].sort((a,b)=>b-a),avg=frames.reduce((a,b)=>a+b)/frames.length
$('stats').textContent=[(1000/avg).toFixed(1)+' FPS · '+view.width+'×'+view.height+' · '+avg.toFixed(1)+' ms · %1 '+(1000/sorted[Math.floor(sorted.length*.01)]).toFixed(1)+' FPS',chunks.size+' aktif · '+reserve.size+' yedek · '+reused+' tekrar · '+r.info.render.calls+' çizim · '+r.info.render.triangles+' üçgen',loadTime+' ms hazırlık · '+frames.filter(f=>f>50).length+'/'+frames.length+' kare >50ms',performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576)+' MB JS':''].join('\n')}}
requestAnimationFrame(tick)}
populateWetField34();
if(location.hash==='#bahce')$('garden').click()
if(location.hash==='#kontrol'){
const initial=chunks.get('-1,0'), bounds=blocks.find(([x,z,w,h])=>w===4.22&&Math.abs(x)<10)
const checks={pazar:!free(-2.28,6),gecit:free(0,6),cesme:!free(24,-28),sokak:free(0,14),bina:!free(bounds[0],bounds[1]),kamera:!free(bounds[0],bounds[1],2,.21),su:!free(0,-36),iskele:free(15,-36),sinir:!free(4065,0)}
checks.geriAdim=direction(0,1,0)[0]===-1
checks.yanAdim=direction(1,0,0)[1]===1
checks.iskeleBakis=cameraPoint(0,2,-36)&&!free(0,-36)
checks.kumas=chunks.get('0,0').p.children.filter(o=>o.geometry===pennant).reduce((n,o)=>n+o.count,0)===20
checks.ustEngel=!cameraPoint(0,4.4,4)&&cameraPoint(0,1.6,4)
checks.gizli=behindHouse([[5,5,4.22,4]],new V(0,2,0),15,0,15,1)
checks.acik=!behindHouse([[5,5,4.22,4]],new V(0,2,0),15,0,-15,1)
checks.pelerin=body.children.includes(cape)&&capeLevels23[1].position.count===891&&[cloth,eagle].includes(capeMat.map)
checks.temas=limbs.every(l=>l.contact.parent===scene)
checks.atalet=(()=>{clothMotion(.14,4.5);let a=dragBack;for(let j=0;j<20;j++)clothMotion(.1,0);return a>0&&abs(dragBack)<.001})()
checks.giysi=detailGear35.length===2&&garmentLOD.every(l=>l.low.attributes.position.count<l.geom.attributes.position.count)
checks.yuz=closeFace.attributes.position.count>walkFace.attributes.position.count&&skullMesh.parent===head
checks.kapusion=[hoodClose23,hoodFar23].every(g=>g.attributes.position.array.every(Number.isFinite)&&g.boundingBox.max.y>.16)&&hoodMesh23.parent===head;
checks.deriOmuz35=detailGear35.length===2&&detailGear35.every(({plate,hi,lo,layers})=>layers===3&&jointGear35.some(({rig})=>plate.parent===rig)&&hi.index.count>1.7*lo.index.count&&hi.attributes.normal.array.every(Number.isFinite))&&oilHide35.map.image.width===384;
checks.cizme35=bootLeather35.index.count>600&&bootSole35.attributes.position.array.every(Number.isFinite)&&limbs.every(l=>l.foot.children.some(o=>o.geometry===bootLeather35));
checks.kemerCanta35=pouch35.parent===body&&pouchModel35.geometry.attributes.uv.count===pouchModel35.geometry.attributes.position.count&&pouch35.children.length>=4;
checks.adimYeri35=terrainFoot35(0,6,0)&&!terrainFoot35(-2.28,6,0)&&terrainFoot35(43.22,.1,elevation(43.22,.1));
checks.pelerinLOD23=capeLevels23[0].position.count===357&&capeLevels23[0].geometry.index.count<capeLevels23[1].geometry.index.count;
checks.kapusionYuz23=hoodPosition23(0,.60,new V()).x>.085&&hoodPosition23(.5,.61,new V()).z>.16;
checks.portre=(()=>{let y=yaw;togglePortrait();let good=cam.fov===32;exitPortrait();return good&&yaw===y&&!portrait})()
checks.yokus=Array.from({length:225},(_,i)=>37+i*.25).every(z=>free(0,z)&&abs(elevation(0,z)-elevation(0,z-.25))<=.046)
checks.kemerAlti=cameraPoint(0,3.77,64.2)&&!cameraPoint(0,7.4,64.2)
checks.parapet=!free(7.6,58)&&free(0,58)
checks.tekne=chunks.get('0,-1').p.children.filter(o=>o.userData.float).length===4
checks.rihtim=Array.from({length:67},(_,i)=>-31-i*.25).every(z=>free(15,z)&&free(-15,z))
checks.yuruyus=Array.from({length:121},(_,i)=>free(-15+i*.25,-48.25)).every(Boolean)
checks.deniz=!free(0,-44)&&!free(0,-51)&&!free(19,-41)&&!free(8,-47)
checks.sadirvan=!free(-64,0,2)&&free(-64,0,3.5)
checks.han=free(-55,0)&&!free(-64,0)&&!free(-48,6)
checks.girisler=[0,1,2,3].every(k=>Array.from({length:81},(_,i)=>5+i*.25).every(d=>free(-64+cos(k*pi/2)*d,sin(k*pi/2)*d)))
checks.tavan=free(-48,0,1.8)&&!free(-48,0,4)
checks.indeks=Array.from({length:3000},(_,i)=>[sin(i*87.3)*92,cos(i*17)*29]).every(([x,z])=>free(x,z)===!blocks.some(([a,b,w,h])=>abs(x-a)<w+.29&&abs(z-b)<h+.29))
warm(2,0)
let prefetched=reserve.get('2,0')
checks.hazir=!!prefetched&&!prefetched.p.parent
stream(70,0)
checks.onbellek=chunks.get('2,0')===prefetched&&prefetched.p.parent===scene&&reused===1
checks.servi=chunks.get('1,0').p.children.filter(o=>o.geometry===leafPlane).reduce((a,o)=>a+o.count,0)===230
checks.kemer=chunks.get('1,0').p.children.some(o=>o.geometry===arcade&&o.count===8)
checks.kosk=free(64,0)&&!free(52,9)&&!free(64,15.8)
checks.yol=Array.from({length:241},(_,k)=>37+k*.25).every(x=>free(x,0)&&abs(elevation(x,0)-elevation(x-.25,0))<.19)
checks.basamak=elevation(43.25,0)===1.26&&elevation(64,0)===2.16&&elevation(88,0)===1.08
checks.koskKotu29=Array.from({length:12},(_,j)=>[40+j*.5+.002,40+(j+1)*.5-.002].every(x=>abs(elevation(x,0)-(j+1)*.18)<1e-8)).every(Boolean)&&elevation(39.99,0)===0&&elevation(44,3)===0
checks.koskSacak29=shelter(64,0)===garden29.roof&&cameraPoint(64,5.8,0)&&!cameraPoint(64,8.24,0)&&cameraPoint(64,10.5,0)&&shelter(64,-13.25)===0
checks.koskSeyir29=validRoute([38,0],gardenVista29.to,true)&&validRoute([64,0],[95,0])&&!free(64,-14.63)&&free(...gardenVista29.to)
checks.koskCephe29=chunks.get('1,0').p.children.some(o=>o.geometry===gardenRib29&&o.count===12)&&chunks.get('1,0').p.children.some(o=>o.geometry===gardenCeil29&&o.material===gardenCeilMat29)&&chunks.get('1,0').p.children.some(o=>o.geometry===gardenDome29)
checks.parca=chunks.size===9&&!initial.p.parent&&chunks.has('2,0')
stream(0,0)
checks.geri=chunks.get('-1,0')===initial&&reserve.size<=6
checks.donus=chunks.size===9&&chunks.has('-1,0')&&blocks.some(b=>b.join()===bounds.join())
pos.set(-6,0,-30);aim.set(-6,1.44,-30);pitch=.04
checks.arastaBoy=Array.from({length:241},(_,i)=>free(-64,34+i/4)).every(Boolean)
checks.arastaEn=Array.from({length:241},(_,i)=>free(-94+i/4,64)).every(Boolean)
checks.tezgah=!free(-61,70)&&free(-62,70)&&!free(-73,55)
checks.sacak=!cameraPoint(-66,3.3,73)&&cameraPoint(-66,2,73)
checks.revak=!cameraPoint(-64,5.4,81)&&cameraPoint(-64,2,81)&&arastaCover(-64,64)===0
function validRoute(a,b,bend=false){
 let r=pathTo(a,b)
 return r.length>(bend?1:0)&&r.every((v,i)=>walkLine(i?r[i-1]:a,v))&&distance2D(r.at(-1),b)<.01
}
checks.dolamac=validRoute([-70,64],[-70,84],true)
checks.rampaRota=validRoute([0,38],[0,93])
checks.iskeleRota=validRoute([0,-29],[15,-48],true)
checks.hanRota=validRoute([-70,0],[-58,0],true)
checks.kapaliHedef=!chooseTarget(-73,55)&&!chooseTarget(0,-41)&&!chooseTarget(120,0)
notice=''
let worst=0,slide=0
for(let [x,z,a] of [[0,11,0],[0,44,pi],[0,89,0],[44,0,-pi/2]]){
 hero.rotation.y=a
 for(let l of limbs)l.down=false
 for(let i=0;i<65;i++){
 let X=x-sin(a)*i*.024,Z=z-cos(a)*i*.024
 pos.set(X,elevation(X,Z),Z)
 animate(i/60,1.44,1/60);hero.updateMatrixWorld(true)
 for(let l of limbs){
 l.foot.getWorldPosition(worldFoot)
 worst=max(worst,worldFoot.distanceTo(l.goal))
 if(l.down&&l.was)slide=max(slide,worldFoot.distanceTo(l.was))
 l.was=l.down?worldFoot.clone():null
 }
 }
 for(let l of limbs)l.was=null
}
checks.bilek=worst<.025;checks.basissabiti=slide<.025
checks.dalga=ringIndex>0&&ripples.count<=8
waterSteps(.6);checks.sonum=!ripples.visible
let beforeRain=rainIndex
rainHit(0,64,2.16);rainHit(-64,81,0);rainHit(15,-39,0)
checks.ortu=rainIndex===beforeRain
rainHit(0,11,0);waterSteps(.02)
checks.yagmurTemasi=quality===0?rainIndex===beforeRain&&!ripples.visible:rainIndex===beforeRain+1&&ripples.count===1
waterSteps(.5)
window.gaitMetrics={worst,slide}
reset();pos.set(-6,0,-30);aim.set(-6,1.44,-30);pitch=.04
streetLight(.15,0)
checks.haleler=glows.count>0&&glows.count===min(quality===0?24:quality===1?48:128,visibleHalos36.filter(v=>v.distanceTo(pos)<30).length);
checks.fenerGovde36=lanternFine36.index.count>1.65*lanternLow36.index.count&&lanternGlass36.index.count===36&&bronzeTex36.image.width===384;
checks.fenerKaynak36=(()=>{
 const c=chunks.get('0,0'),shell=c.p.children.find(o=>o.geometry===lanternFine36),panes=c.p.children.find(o=>o.geometry===lanternGlass36);
 if(!shell||!panes||shell.count!==panes.count||shell.count<10)return false;
 const p=shell.instanceMatrix.array;
 return c.ls.slice(0,5).every(v=>Array.from({length:shell.count},(_,i)=>i*16+12).some(i=>abs(p[i]-v.x)+abs(p[i+1]-v.y)+abs(p[i+2]-v.z)<.003));
})();
checks.fenerDuvar36=lampHidden36(new V(8,2,7),new V(0,1.4,0),[[4,3.5,4.22,2.9,10]])&&!lampHidden36(new V(0,2,7),new V(0,1.4,0),[[4.5,3.5,4.22,2.9,10]]);
checks.aydinlatma=lights.every(l=>!l.userData.source||l.position.equals(l.userData.source))&&lights.some(l=>l.intensity>0)
checks.tekrar=new Set(lights.filter(l=>l.userData.source).map(l=>l.userData.source)).size===lights.filter(l=>l.userData.source).length
checks.tezgahCesit=[0,1,2,3,4].every(k=>stallKits33[k]?.length>0&&stallKits33[k].every(([g])=>g.userData.marketWares33===k));
checks.tente=overhead(-1.45,6)>2&&!cameraPoint(-1.45,2.34,6)&&free(-1.45,6,0,.1)
checks.cumba=chunks.get('0,0').covers.some(b=>b.max.y>5)
checks.yagmurPazar=shelter(-2.28,6)>2&&shelter(0,6)===0
checks.burc=Array.from({length:241},(_,j)=>free(64,34+j*.25)).every(Boolean)
checks.gedik=validRoute([83.5,72],[83.5,48])
checks.sur=validRoute([76,68],[76,50],true)&&!free(76,59)
checks.gecitTavani=cameraPoint(64,4,59)&&!cameraPoint(64,7,59)&&shelter(64,59)>9
checks.avlu=free(41,81)&&!free(41,77)&&free(41,84.5)
checks.sacakKose=cameraPoint(-1.12,1.83,6)&&!clearView(-1.12,1.83,6,0)
checks.tekneGecis=!free(58.42,72)&&free(64,72)&&!cameraPoint(58.42,2,73.64)
checks.sancak=chunks.get('1,1').p.children.some(o=>o.geometry===pennant)
checks.pazarTam=validRoute([0,11],[0,-29])&&Array.from({length:161},(_,i)=>free(0,11-i*.25)).every(Boolean)
checks.dongu=[0,55,110,165,220,275].map(skyAt).join()==='rain,storm,mist,breeze,mist,rain'
checks.damlalar=[0,1,2,3].every(q=>densityCount(q,0)===0&&densityCount(q,.18)<densityCount(q,1)&&densityCount(q,1)<=drops.length/3)
checks.kuruma=humidity(1,0,1)>.8&&humidity(1,0,4)<humidity(1,0,1)&&humidity(0,1,1)>.3
checks.suAkisi=['0,1','1,1'].every(k=>chunks.get(k).p.children.some(o=>o.geometry===jet&&o.count===2))
checks.havuz=['-1,0','0,1','1,1'].every(k=>chunks.get(k).p.children.some(o=>o.material===pool))
checks.musluk=!free(5.2,71.86)&&free(61.3,74.6)&&!free(58.42,72)
checks.ilkKare=skyAt(-.01)==='rain'&&skyAt(274.99)==='mist'
checks.sarmasik=chunks.get('1,1').p.children.some(o=>o.geometry===ivy&&o.count===20)
checks.jetHedef=abs(jetPath.getPoint(1).y+1.236-.586)<.0001
stream(0,106);
checks.doseme21=['-1,2','0,2','1,2'].every(k=>{let c=chunks.get(k);return c&&c.p.children.some(o=>o.material===courtStone21&&o.geometry.attributes.uv&&o.geometry.attributes.position.count===4)});
checks.rihtimDonati22=(()=>{
 stream(0,-29);
 const q=chunks.get('0,-1');
 return q.p.children.some(o=>o.geometry===mooring22&&o.count===4)
 &&[-15,15].every(x=>free(x,-33))&&[-19,-11,11,19].every(x=>!free(x,-31.05));
})();
stream(0,106);
checks.selviCati23=chunks.get('0,2').p.children.some(o=>o.geometry===pavilionRoof23&&o.count===2)&&free(13,128)&&shelter(13,128)>3;
checks.cephe21=chunks.get('1,2').p.children.some(o=>o.geometry===recess21&&o.count===6);
checks.aksham24=scene.background===sky&&scene.backgroundRotation.y===nightRotation24&&far.children.some(o=>o.material===skylineMasonry24&&o.count>24);
checks.halicCati30=skylineRoof30.map.image.width>=384&&far.children.some(o=>o.isInstancedMesh&&o.material===skylineRoof30&&o.count>58);
checks.halicCephe30=far.children.length<32&&far.children.every(o=>o.isInstancedMesh&&!o.castShadow)&&far.children.some(o=>o.geometry===skylineArch30&&o.material===skylineGlow30&&o.count>=48);
checks.halicBakis30=skylineVisible30(64,-9,0)&&skylineVisible30(64,-9,-pi/2)&&!skylineVisible30(64,-9,pi)&&!skylineVisible30(0,131,0);
checks.halicYagmur30=wm.uniforms.airWet30===precipitation&&ground.envMapIntensity===.105&&courtStone21.envMapIntensity===.105&&terrace.onBeforeCompile===ground.onBeforeCompile;
checks.sokakYagis34=wetSamples34>21000&&wetSurface34(0,6,0)>.9&&wetSurface34(-1.47,6,0)<.1&&wetSurface34(-31.2,0,0)<.1;
checks.dosemeSuyu34=wetTex34.image.data===wetData34&&wetSurface34(-1.47,6)===0&&Array.from({length:99},(_,j)=>wetSurface34(0,9-j*.25)).some(x=>x>.64);
checks.yansimaIsik34=lampImages34.value.length===lights.length&&lampImages34.value.every(x=>x.w===0)&&filmBudget34.value===0;
checks.pazarTente32=(()=>{stream(0,11);const c=chunks.get('0,0');return marketFabric32[0].map.image.width>=384&&[awning32,hem32].every(g=>c.p.children.filter(o=>o.geometry===g).reduce((n,o)=>n+o.count,0)===5)})();
checks.pazarAlti32=validRoute([0,11],shelterStop32.to)&&free(...shelterStop32.to)&&marketRoof32(...shelterStop32.to)>2.25&&marketRoof32(0,6)===0&&cameraPoint(-1.17,1.78,6)&&!cameraPoint(-1.17,2.31,6);
checks.pazarSagak32=marketRoof32(1.08,-7)>2.25&&marketRoof32(2.3,-2)===0&&marketRoof32(-1.17,9)===0;
checks.pazarEsya33=(()=>{
 const c=chunks.get('0,0'),stock=c.p.children.filter(o=>o.geometry.userData.marketWares33!==undefined);
 const kinds=new Set(stock.map(o=>o.geometry.userData.marketWares33));
 return kinds.size===5&&stock.length<=22&&stock.every(o=>o.isInstancedMesh&&!o.castShadow)&&basketMat33.map.image.width===384;
})();
checks.pazarKamera33=!cameraPoint(-2.28,1.24,6)&&cameraPoint(-2.28,1.75,6)&&!cameraPoint(-2.28,2.35,6);
checks.pazarAyak33=!free(-2.28,6)&&!free(-1.76,4.46,1.61,.07)&&free(-1.17,6)&&validRoute([0,11],shelterStop32.to);

checks.cumbaOyma31=(()=>{stream(0,11);const c=chunks.get('0,0');return carved31.image.width>=384&&c.p.children.some(o=>o.material===carvedWood31&&o.count===12)&&c.p.children.some(o=>o.geometry===brace31&&o.count===12)})();
checks.cumbaYol31=validRoute([0,11],cumba31.to)&&validRoute(cumba31.to,[0,-28])&&free(0,-15.5)&&shelter(0,-15.5)===0;
checks.cumbaOrtu31=(()=>{
 const c=chunks.get('0,0'),b=c.covers.find(k=>k.min.y>3.10&&k.min.y<3.13&&k.max.x< -1);
 if(!b)return false;
 const x=(b.min.x+b.max.x)/2,z=(b.min.z+b.max.z)/2;
 return overhead(x,z)>3.1&&!cameraPoint(x,3.16,z)&&!cameraPoint(x,4.65,z)&&cameraPoint(x,1.8,z);
})();
checks.fenerAsma24=(()=>{stream(0,11);const c=chunks.get('0,0');return c.p.children.some(o=>o.geometry===ivyAutumn24&&o.count===20)&&c.p.children.some(o=>o.geometry===windowLattice24&&o.count>=4)&&free(0,11)})();
stream(0,106);
checks.cesmeSokak25=(()=>{
 stream(0,11);
 const c=chunks.get('0,0');
 return c.p.children.some(o=>o.geometry===fountainArc25)&&c.p.children.some(o=>o.geometry===fountainJet25)
 &&abs(1.33+fountainJetPath25.getPoint(1).y-fountain25.water)<.001
 &&!free(-2.45,-3.3)&&validRoute([0,11],fountain25.to)&&free(0,-3.3);
})();
checks.haritaSinir25=blocksInMap25(0,11,12).length>0&&blocksInMap25(0,11,12).length<blocks.length
 &&blocksInMap25(9999,9999,12).length===0;
checks.hedefAdi25=(()=>{
 pos.set(0,0,11);
 const ok=chooseTarget(...fountain25.to,fountain25.name)&&!chooseTarget(-2.45,-3.3)
 &&routeName25===fountain25.name&&route.length>0;
 clearRoute25();return ok;
})();
checks.uv21=(()=>{let g=new T.Group();let o=pave21(g,64,128,8,64,.07),a=o.geometry.attributes.uv;let u=[],v=[];for(let i=0;i<a.count;i++){u.push(a.getX(i));v.push(a.getY(i))}o.geometry.dispose();return abs((Math.max(...u)-Math.min(...u))-.125)<.00001&&abs(Math.max(...v)-Math.min(...v)-1)<.00001})();
reset();
checks.kopru=Array.from({length:121},(_,i)=>free(49+i*.25,-60.5)).every(Boolean)
checks.doguYol=[49,79].every(x=>Array.from({length:121},(_,i)=>free(x,-31-i*.25)).every(Boolean))
checks.doguSu=!free(64,-50)&&!free(64,-67)&&!free(44,-42)&&!free(56,-56)
checks.doguKiremit30=chunks.get('1,-1').p.children.some(o=>o.geometry===hip&&o.material===dockTile30);
checks.doguCati=shelter(64,-60.5)>4&&!cameraPoint(64,4.1,-60)&&cameraPoint(64,2,-60)
checks.doguRota=validRoute([49,-41],[64,-60.5],true)&&validRoute([64,-60.5],[79,-33],true)
checks.doguTekne=chunks.get('1,-1').p.children.filter(o=>o.userData.float).length===2
checks.donusYolu=validRoute([79,-33],[64,-60.5],true)&&validRoute([64,-60.5],[49,-41],true)
checks.suHedef=pathTo([49,-41],[64,-48]).length===0
checks.yenidenHesap=validRoute([49,-53],[64,-60.5],true)&&validRoute([64,-60.5],[79,-40],true)
checks.kenarKopru=Array.from({length:319},(_,i)=>free(49+i*.1,-62.22)).every(Boolean)
checks.kenarRıhtım=Array.from({length:301},(_,i)=>free(80.8,-62.22+i*.1)).every(Boolean)
checks.koseHassas25=[-62.230000000000125,-62.23,-62.2499].every(z=>walkLine([49,z],[79,z]))
checks.kenarDisi25=!free(54,-62.32)&&!free(74,-58.63)
checks.kayikTabela26=chunks.get('1,-1').p.children.filter(o=>o.geometry===signFace26).reduce((n,o)=>n+o.count,0)===2
 &&[49,79].every(x=>free(x,-31.82));
checks.sahilYon26=validRoute(eastLandmarks26.Kayıkhane,eastLandmarks26['Doğu İskelesi'],true);
checks.rihtimSerit27=Array.from({length:301},(_,i)=>free(20+i*.25,-26.45)).every(Boolean)
 &&[49,79].every(x=>walkLine([x,-27.4],[x,-34.5]))&&!free(37,-31.03);
checks.seyirlik27=shelter(37,-21.9)>3.45&&free(37,-21.9)&&!cameraPoint(37,3.44,-21.9);
checks.kiyiRotasi27=validRoute([0,11],shoreWalk27.to,true)&&validRoute([15,-38],shoreWalk27.to,true)&&validRoute(shoreWalk27.to,[49,-40],true);
checks.varisPayi27=(()=>{
 pos.set(shoreWalk27.to[0],0,shoreWalk27.to[1]);
 if(!chooseTarget(...shoreWalk27.to,shoreWalk27.name))return false;
 guideRoute(true);
 const arrived=routeArrived27&&!route.length;
 pos.x+=1.85;guideRoute();const retained=routeArrived27&&!route.length;
 pos.x+=1.1;guideRoute();const left=!routeArrived27&&route.length>0;
 clearRoute25();reset();return arrived&&retained&&left;
})();
checks.balatAciklik28=validRoute([0,0],balatGate28.to)&&validRoute(balatGate28.to,[-58,0])
 &&free(-31.2,0)&&!free(-31.2,2.28)&&cameraPoint(-31.2,2.8,0)&&!cameraPoint(-31.2,3.21,0);
checks.balatKuru28=(()=>{
 const {x,z}=balatGate28,before=rainIndex;
 rainHit(x,z,0);
 return shelter(x,z)>3.9&&rainIndex===before&&shelter(x+4.4,z)===0;
})();
checks.balatGeometri28=chunks.get('0,0').p.children.some(o=>o.geometry===balatVault28)
 &&chunks.get('0,0').p.children.some(o=>o.geometry===balatVoussoirs28[0])
 &&chunks.get('0,0').p.children.some(o=>o.geometry===balatVoussoirs28[1]);
checks.deckYagmur26=(()=>{
 const before=rainIndex;
 rainHit(49,-48,0);
 const open=rainIndex===before+(quality>0?1:0);
 rainHit(64,-60.5,0);rainHit(64,-52,0);
 const isolated=rainIndex===before+(quality>0?1:0);
 waterSteps(.5);
 return open&&isolated;
})();
window.sonuc=checks
window.fenerDiagnostics=()=>({lanternHalos:glows.count,lanternSources:lights.filter(l=>l.intensity>.1).length,lanternBlocked:nearby.length-visibleHalos36.length,lanternMeshes:[...chunks.values()].filter(c=>c.p.visible).flatMap(c=>c.p.children).filter(o=>o.geometry===lanternFine36&&o.visible).length,stepsPlanted:stepCount35,footLocks:limbs.map(l=>l.grounded),footSlip:limbs.map(l=>+l.slip.toFixed(4)),shoulderVertices:detailGear35.reduce((n,l)=>n+l.plate.geometry.attributes.position.count,0),runLean:body.rotation.x,stoneWater:waterFilm34.value,stoneExposure:wetSurface34(pos.x,pos.z,0),stoneLightBudget:filmBudget34.value,stoneReflectors:lampImages34.value.filter(v=>v.w>.01).length,marketDripSegments:eaveGeom32.drawRange.count/2,marketRoof:marketRoof32(pos.x,pos.z),reflectionUpdates:reflectionUpdates30,reflectionVisible:mirror.visible,skylineVisible:far.visible,skylineBatches:far.children.length,renderedFrames:renderedFrames22,hoodVertices:hoodMesh23.geometry.attributes.position.count,capeVertices:cape.geometry.attributes.position.count,portrait:!!portrait,cameraDistance:dist,shoulderOffset:clearShoulder,weather:$('skyMode').value,fogDensity:scene.fog.density,rainAmount:precipitation.value,wind,activeKeys:Object.keys(keys).filter(k=>keys[k]),zoom:+$('zoom').value,x:pos.x,y:pos.y,z:pos.z,yaw,pitch,quality,route:route.length,marker:marker?.slice()??null,routeName:routeName25,routeNotice:notice,routeArrived:routeArrived27,chunk:[cx,cz],roofCover:shelter(pos.x,pos.z),mapBlocks:mapBlocks25,totalBlocks:blocks.length,frames:frames.slice(),activeChunks:chunks.size,cachedChunks:reserve.size,drawCalls:r.info.render.calls,triangles:r.info.render.triangles,geometries:r.info.memory.geometries,textures:r.info.memory.textures,loadTime});
}

$('selvi').onclick=()=>{reset();pos.set(0,0,106);aim.set(0,1.44,106);hero.rotation.y=yaw=pi;pitch=.02;stream(0,106);closeGameDialog22($('options'))};
$('hazire').onclick=()=>{reset();pos.set(-64,0,106);aim.set(-64,1.44,106);hero.rotation.y=yaw=pi;pitch=.02;stream(-64,106);closeGameDialog22($('options'))};
$('hamam').onclick=()=>{reset();pos.set(64,0,106);aim.set(64,1.44,106);hero.rotation.y=yaw=pi;pitch=.02;stream(64,106);closeGameDialog22($('options'))};
for(const id of ['east','pier','han','water','gate','bazaar','slope','garden','home','selvi','hazire','hamam']){const el=$(id),jump=el.onclick;el.onclick=()=>{clearRoute25();jump();draw(false)}};
const sites17={[shelterStop32.name]:shelterStop32.to,[cumba31.name]:cumba31.to,...eastLandmarks26,...gardenTargets29,[balatGate28.name]:balatGate28.to,[shoreWalk27.name]:shoreWalk27.to,[fountain25.name]:fountain25.to,"Fener Pazarı":[0,-8],"Haliç İskelesi":[15,-48],"Çinili Han":[-58,0],"Servili Köşk":[64,0],"Kemerli Yokuş":[0,56],"Kubbeli Arasta":[-64,64],"Kırık Burç":[64,59],"Gedik":[83.5,59],"Selvi Avlusu":[0,118],"Sessiz Hazire":[-64,118],"Çifte Hamam":[64,118]};
$('destination').onchange=()=>{let point=sites17[$('destination').value];if(point){localMap=true;chooseTarget(...point,$('destination').value);draw(true);draw(false)}$('destination').selectedIndex=0};
$('map').tabIndex=0;$('map').setAttribute('role','button');$('map').setAttribute('aria-label','Yakın çevre haritasını aç');$('map').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();$('map').onclick()}});
function stopInput17(){stickOwner20=null;dashOwner21=null;keys={};joy=[0,0];run=false;vel.setScalar(0);pointers.clear();stick.firstChild.style.transform=''}
window.addEventListener('blur',stopInput17);document.addEventListener('visibilitychange',()=>{stopInput17();frames=[];renderSamples=[];last=performance.now()});
function openGameDialog22(dlg){
 stopInput17();
 frames=[];renderSamples=[];
 dlg.showModal();
}
function closeGameDialog22(dlg){
 // Clear held input on opening, not in an asynchronous 'close' event:
 // on a slow renderer that event can arrive after the next genuine keydown.
 if(!dlg.open)return;
 dlg.close();
 last=performance.now();
 view.focus({preventScroll:true});
}
for(const dlg of [$('options'),$('world')]){
 dlg.addEventListener('cancel',e=>{e.preventDefault();closeGameDialog22(dlg)});
 dlg.querySelector('[data-close]').onclick=()=>closeGameDialog22(dlg);
}
const baseKey17=window.onkeydown;window.onkeydown=e=>{if(document.querySelector('dialog[open]')){if(e.code==='KeyM'&&$('world').open&&e.target.tagName!=='SELECT')closeGameDialog22($('world'));return}if(['INPUT','SELECT','BUTTON','TEXTAREA'].includes(e.target.tagName)&&['Space','Enter','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))return;if(e.code==='KeyR'&&!e.repeat){recenter18();return}if(e.code.startsWith('Arrow'))e.preventDefault();baseKey17(e);if(e.code==='KeyQ'&&!e.repeat)saveOptions()};
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('full').title='Bu tarayıcıda tam ekran kullanılamıyor'}};
function recenter18(){exitPortrait();yaw=hero.rotation.y;pitch=.093;lastCull.setScalar(999)}
$('recenter').onclick=recenter18;
const contextNotice18=$('contextNotice');
view.addEventListener('webglcontextlost',e=>{e.preventDefault();stopInput17();contextNotice18.hidden=false});
view.addEventListener('webglcontextrestored',()=>{contextNotice18.hidden=true;lastCull.setScalar(999);last=performance.now();frames=[];renderSamples=[]});
$('retryGraphics').onclick=()=>location.reload();
$('loading').remove();requestAnimationFrame(tick)
}
boot().catch(e=>{console.error(e);$('loading').textContent='3B sahne açılamadı. WebGL 2 desteğini kontrol et. '+e.message})
