const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('const el=id=>')[0];
const {train,test,run,inspect}=Function(src+';return {train,test,run,inspect}')();
assert.equal(train.length,80);
assert.equal(test.length,24);
assert.equal(train.filter(t=>t.y>0).length,40);
for(let m=0;m<3;m++){
 const z=run(m,false,0);
 assert.deepEqual(z.sums,m===0?[24,0]:[22,22]);
 assert.equal(z.changed,m===0?24:0);
 for(let i=0;i<24;i++){
  const a=z.groups[0][i],b=z.groups[1][i];
  assert.equal(a.x,b.x);assert.equal(a.y,b.y);assert.equal(a.p,-b.p);
  assert.equal(a.u,b.u);assert.equal(Math.abs(a.v+b.v),0);
  if(m===2) assert.equal(a.prob,b.prob);
 }
 console.log(m,z.sums,z.changed,'passed');
}

const simple=inspect(0,48),strict=inspect(0,55),unattainable=inspect(0,60);
assert.deepEqual(simple.trials.map(t=>[t.a,t.b,t.flips]),[[64,0,64],[58,53,5],[57,57,0]]);
assert.equal(simple.decision,2);
assert.equal(simple.check.low,52);
assert.equal(strict.decision,null);
assert.equal(strict.check.low,52);
assert.equal(unattainable.check,null);
assert.equal(inspect(2,48).trials.length,1);
console.log('Probe, retrain, verify, abstain and early stop passed.');
