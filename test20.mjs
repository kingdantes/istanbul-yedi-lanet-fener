import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const s=fs.readFileSync('game.js','utf8'),html=fs.readFileSync('Fener.html','utf8'),j=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
const cut=(v,a,b)=>{const i=v.indexOf(a),k=v.indexOf(b,i+1);assert(i>=0&&k>i);return v.slice(i,k)};
assert.equal(cut(s,'function hamam20(','function hazire19('),cut(j,'function hamam20(','function hazire19('));
assert.equal(cut(s,'function rainWrap20(','let rainOrigin20='),cut(j,'function rainWrap20(','let rainOrigin20='));
const {wrap,offset}=new vm.Script(cut(s,'function rainWrap20(','let rainOrigin20=')+';({wrap:rainWrap20,offset:rainOffset20})').runInNewContext();
let n=0;for(let x=-160;x<=160;x+=.25){const v=wrap(x);assert(v>=-13&&v<13);assert(Math.abs((x-v)/26-Math.round((x-v)/26))<1e-10);n++}
assert.deepEqual(Array.from(offset(0.5,-.25)),[.5,-.25]);assert.deepEqual(Array.from(offset(20,1)),[0,0]);
for(const v of [s,j]){assert(v.includes('bool indoorBath=abs(basinZ-109.5)'));assert(v.includes('float drop=(indoorBath?0.:fall)'));assert(v.includes('const costs=routeCosts20;'));assert(v.includes('stickOwner20!=='));}
assert.equal((html.match(/id="hamam"/g)||[]).length,1);assert.equal((html.match(/<option>Çifte Hamam<\/option>/g)||[]).length,1);new vm.Script(j);
console.log(`PASS ${n} rain-coordinate samples, source/bundle region and rain parity, offset, indoor-water shader code, cost-buffer reuse, joystick ownership and UI; shader not GPU-compiled.`);
