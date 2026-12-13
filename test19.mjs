import fs from 'node:fs';import vm from 'node:vm';import assert from 'node:assert/strict';
const s=fs.readFileSync('game.js','utf8'),h=fs.readFileSync('Fener.html','utf8'),j=h.slice(h.indexOf('<script>')+8,h.lastIndexOf('</script>'));
const cut=(v,a,b)=>{const i=v.indexOf(a),k=v.indexOf(b,i);assert(i>=0&&k>i);return v.slice(i,k)};
const region=cut(s,'function hazire19(','function selviCourt18(');assert.equal(region,cut(j,'function hazire19(','function selviCourt18('));
const f=cut(s,'function joystick19(',"let stick=$('stick')");assert.equal(f,cut(j,'function joystick19(','let $i=Ee("stick")'));
const joy=new vm.Script(f+';joystick19').runInNewContext();let n=0;
for(const [w,h] of [[90,90],[120,90],[180,180]]){assert.equal(JSON.stringify(joy(w/2,h/2,w,h).slice(0,2)),'[0,0]');assert.equal(JSON.stringify(joy(w/2+1,h/2+1,w,h).slice(0,2)),'[0,0]');for(const [x,y] of [[0,0],[w,0],[0,h],[w,h]])assert(Math.abs(Math.hypot(...joy(x,y,w,h).slice(0,2))-1)<1e-10);assert(Math.abs(joy(w,h/2,w,h)[0]-1)<1e-10);n+=7;}
for(const v of [s,j]){assert(v.includes('basinZ>127.9&&basinZ<128.1'));assert(v.includes('p.userData.privateGeometry.push(dome)'));assert(v.includes('selection19=\'Bu noktaya geçiş bulunamadı. Başka bir nokta seç.\''));}
assert.equal((h.match(/id="hazire"/g)||[]).length,1);assert.equal((h.match(/<option>Sessiz Hazire<\/option>/g)||[]).length,1);new vm.Script(j);
console.log('PASS region and joystick source/bundle parity; '+n+' joystick geometry assertions; fountain shader, private geometry, invalid route feedback, UI and syntax verified');
