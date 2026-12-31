const assert=require('assert'),vm=require('vm'),fs=require('fs');
const D=require('./data.js');
const expected={
 demo:{bus:'slower'},a01:{bus:'slower',ferry:'slower'},a02:{train:'more expensive',plane:'more expensive'},a03:{bus:'faster'},a04:{bus:'cheaper',ferry:'cheaper'},a05:{ferry:'cheaper',plane:'more expensive'},a06:{train:'faster',plane:'faster'},a07:{train:'more expensive',plane:'more expensive'},a08:{bus:'slower'},
 b01:{ferry:'slower'},b02:{train:'more expensive',ferry:'more expensive'},b03:{bus:'cheaper'},b04:{train:'faster',plane:'faster'},b05:{ferry:'faster'},b06:{ferry:'cheaper'},b07:{ferry:'slower'},b08:{plane:'more expensive'}
};
let cases=0;
for(const m of D.missions){
 let exp=expected[m.id];assert.deepEqual(D.valid(m).sort(),Object.keys(exp).sort());assert(D.valid(m).length>0&&D.valid(m).length<4);
 assert(D.prompt(m).includes(D.places[m.place].name));for(const c of m.conditions)assert(D.prompt(m).includes(D.term(c[0],c[1])+' than the '+c[2]));
 for(const [id,word] of Object.entries(exp)){const p=D.proof(m,id);assert.equal(p.correct,word);assert.equal(p.options.filter(x=>x===word).length,1);assert(D.explainProof(m,id,p).en.includes(word));cases++}
 for(const id of D.modes.map(x=>x.id).filter(id=>!exp[id]))assert(m.conditions.some(c=>!D.meets(m,id,c)));
}
assert.equal(D.missions.length,17);console.log('PASS 17 exact mission solution sets and '+cases+' valid proof comparisons');
class E{
 constructor(tag='div',id=''){this.tag=tag;this.id=id;this.children=[];this.dataset={};this.style={};this.hidden=false;this.disabled=false;this.attrs={};this.textContent='';this.className=''}
 append(...e){this.children.push(...e)}replaceChildren(...e){this.children=[...e]}setAttribute(k,v){this.attrs[k]=String(v)}querySelector(){return this.children[0]||null}focus(){}scrollIntoView(){}
}
function setup(){let els=new Map;let get=id=>els.get(id)||els.set(id,new E('div',id)).get(id);get('help').hidden=true;get('audioPlayer').pause=()=>{};get('audioPlayer').play=()=>{assert(fs.existsSync(get('audioPlayer').src));return Promise.resolve()};let document={getElementById:get,createElement:t=>new E(t)};class Audio{constructor(src){assert(fs.existsSync(src),src);this.src=src}pause(){}play(){return Promise.resolve()}}
 let c=vm.createContext({document,window:{scrollTo(){}},Audio,TravelData:D,console});vm.runInContext(fs.readFileSync('game-v2.js','utf8'),c);return get}
let get=setup();get('demoBtn').onclick();assert.equal(get('customer').textContent,'Ellie');let select=id=>get('tickets').children.find(b=>b.dataset.mode===id).onclick();let choose=w=>get('proofOptions').children.find(b=>b.dataset.word===w).onclick();
select('plane');get('checkTicket').onclick();assert(!get('feedback').hidden&&get('feedback').children[0].textContent.includes('Why'));
select('bus');get('checkTicket').onclick();assert(!get('proof').hidden);choose('faster');get('checkProof').onclick();assert(!get('proofFeedback').hidden&&get('proofFeedback').children[0].textContent.includes('Why'));choose('slower');get('checkProof').onclick();assert(!get('finish').hidden);get('next').onclick();assert(!get('start').hidden);
for(let level of ['a1','a2']){
 for(let run=0;run<100;run++){
  get(level+'Btn').onclick();let names=new Set;
  for(let n=0;n<6;n++){
   let person=get('customer').textContent, m=D.missions.find(x=>x.person===person);names.add(person);assert.equal(m.level,level.toUpperCase());assert.equal(get('feedback').hidden,true);
   const id=D.valid(m)[run%D.valid(m).length],p=D.proof(m,id);if(n===0&&run%2===0)get('listen').onclick();else if(n===0&&run%2===1)get('translate').onclick();
   select(id);get('checkTicket').onclick();assert(!get('proof').hidden);choose(p.correct);get('checkProof').onclick();assert(!get('finish').hidden);get('next').onclick();
  }assert.equal(names.size,6);assert.equal(get('finalScore').textContent,'5 / 6');assert(!get('result').hidden);get('other').onclick();
 }
}
for(const level of ['a1','a2']){get(level+'Btn').onclick();for(let n=0;n<6;n++){let m=D.missions.find(x=>x.person===get('customer').textContent);let id=D.valid(m)[0];select(id);get('checkTicket').onclick();choose(D.proof(m,id).correct);get('checkProof').onclick();get('next').onclick();}assert.equal(get('finalScore').textContent,'6 / 6');get('other').onclick()}
console.log('PASS demo wrong/retry, 200 six-round sessions, distinct questions, assistance, 2 perfect sessions, score and review');
