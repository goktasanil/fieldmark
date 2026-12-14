const fs=require('node:fs'),assert=require('node:assert/strict');
const src=fs.readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('const el=id=>')[0];
const {train,test,run}=Function(src+';return {train,test,run}')();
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
