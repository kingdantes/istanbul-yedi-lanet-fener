import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const source=fs.readFileSync('game.js','utf8'), html=fs.readFileSync('Fener.html','utf8');
const script=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
new vm.Script(script);console.log('OK standalone JS syntax');
const checks=[];
for(const [name,code,from,to,vars] of [
 ['source',source,'function pathTo(','function guideRoute(',['pathTo','loaded','free','walkLine','sideN','prevNode','distance2D','abs']],
 ['standalone',script,'function nf(','function rf(',['nf','hs','rt','Lr','Wn','Br','us','Re']]
]){
 const [route,loaded,free,line,size,prev,dist,abs]=vars;
 const piece=code.slice(code.indexOf(from),code.indexOf(to,code.indexOf(from)));
 const sandbox={Math,Float64Array,Int32Array};
 const factory=new vm.Script(`(function(obstacle,limit=15){const ${size}=241,${prev}=new Int32Array(${size}*${size}),routeCosts20=new Float64Array(${prev}.length),${dist}=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),${abs}=Math.abs,${loaded}=(x,z)=>Math.abs(x)<=limit&&Math.abs(z)<=limit,${free}=(x,z)=>${loaded}(x,z)&&!obstacle(x,z),${line}=(a,b)=>{let n=Math.max(1,Math.ceil(${dist}(a,b)/.12));return Array.from({length:n+1},(_,i)=>${free}(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n)).every(Boolean)};${piece};return {route:${route},line:${line}}})`).runInNewContext(sandbox);
 const run=(test,fn)=>{fn();checks.push(name+': '+test)};
 run('direct line',()=>{let q=factory(()=>false);assert.equal(JSON.stringify(q.route([0,0],[8,8])),JSON.stringify([[8,8]]))});
 run('obstacle bypass and all smoothed segments safe',()=>{let q=factory((x,z)=>Math.abs(x)<1.1&&Math.abs(z)<4),a=[-6,0],b=[6,0],r=q.route(a,b);assert.ok(r.length>1);assert.equal(JSON.stringify(r.at(-1)),JSON.stringify(b));assert.ok(r.every((v,i)=>q.line(i?r[i-1]:a,v)))});
 run('blocked destination',()=>{let q=factory((x,z)=>x>5);assert.equal(q.route([0,0],[8,0]).length,0)});
 run('outside loaded region',()=>{let q=factory(()=>false);assert.equal(q.route([0,0],[80,0]).length,0)});
 run('unreachable wall',()=>{let q=factory((x,z)=>Math.abs(x)<1.1);assert.equal(q.route([-4,0],[4,0]).length,0)});
 run('near boundary detour',()=>{let q=factory((x,z)=>x>3&&x<5&&z<3);let r=q.route([0,0],[8,0]);assert.ok(r.length>1);assert.ok(r.every((v,i)=>q.line(i?r[i-1]:[0,0],v)))});
 run('same point',()=>{let q=factory(()=>false);assert.equal(JSON.stringify(q.route([1,1],[1,1])),JSON.stringify([[1,1]]))});
}
for(const check of checks)console.log('OK',check);
assert.equal((html.match(/id="destination"/g)||[]).length,1);
assert.ok(source.includes('document.hidden||$(\'world\').open||$(\'options\').open'));
assert.ok(script.includes("document.hidden||Ee('world').open||Ee('options').open"));
console.log('OK standalone and source include same modal pause; destination selector exists');
console.log(`${checks.length} route assertions passed, in both source and standalone`);
