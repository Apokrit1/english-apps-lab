'use strict';
const TravelData=(()=>{
 const modes=[
  {id:'bus',name:'Bus',el:'λεωφορείο'},
  {id:'train',name:'Train',el:'τρένο'},
  {id:'ferry',name:'Ferry',el:'φέρι μποτ'},
  {id:'plane',name:'Plane',el:'αεροπλάνο'}
 ];
 const places={
  coral:{name:'Coral Bay',tickets:[[8,90],[14,55],[11,75],[28,35]]},
  harbour:{name:'Harbour Town',tickets:[[10,85],[20,45],[15,100],[35,30]]},
  pine:{name:'Pine Island',tickets:[[12,110],[18,90],[9,75],[34,40]]},
  sunset:{name:'Sunset City',tickets:[[7,120],[16,50],[13,80],[27,40]]}
 };
 // A condition is [metric, direction, reference mode]. Direction -1 = less; +1 = more.
 const missions=[
  {id:'demo',level:'demo',person:'Ellie',place:'coral',conditions:[['price',-1,'ferry']]},
  {id:'a01',level:'A1',person:'Luca',place:'coral',conditions:[['price',-1,'train']]},
  {id:'a02',level:'A1',person:'Amira',place:'coral',conditions:[['time',-1,'ferry']]},
  {id:'a03',level:'A1',person:'Ben',place:'harbour',conditions:[['price',-1,'ferry']]},
  {id:'a04',level:'A1',person:'Maya',place:'harbour',conditions:[['time',1,'train']]},
  {id:'a05',level:'A1',person:'Jack',place:'pine',conditions:[['time',-1,'train']]},
  {id:'a06',level:'A1',person:'Sofia',place:'pine',conditions:[['price',1,'bus']]},
  {id:'a07',level:'A1',person:'Noah',place:'sunset',conditions:[['time',-1,'ferry']]},
  {id:'a08',level:'A1',person:'Zoe',place:'sunset',conditions:[['price',-1,'ferry']]},
  {id:'b01',level:'A2',person:'Ella',place:'coral',conditions:[['price',-1,'train'],['time',-1,'bus']]},
  {id:'b02',level:'A2',person:'Omar',place:'coral',conditions:[['time',-1,'bus'],['price',-1,'plane']]},
  {id:'b03',level:'A2',person:'Mina',place:'harbour',conditions:[['time',-1,'ferry'],['price',-1,'train']]},
  {id:'b04',level:'A2',person:'Tom',place:'harbour',conditions:[['price',1,'ferry'],['time',-1,'bus']]},
  {id:'b05',level:'A2',person:'Alex',place:'pine',conditions:[['price',-1,'train'],['time',-1,'bus']]},
  {id:'b06',level:'A2',person:'Leila',place:'pine',conditions:[['time',-1,'train'],['price',-1,'plane']]},
  {id:'b07',level:'A2',person:'Leo',place:'sunset',conditions:[['price',-1,'train'],['time',-1,'bus']]},
  {id:'b08',level:'A2',person:'Anna',place:'sunset',conditions:[['time',-1,'ferry'],['price',1,'train']]}
 ];
 const terms={
  cheaper:{el:'φθηνότερο',base:'cheap',how:'cheap + -er',greek:'λιγότερα χρήματα'},
  'more expensive':{el:'ακριβότερο',base:'expensive',how:'more + expensive',greek:'περισσότερα χρήματα'},
  faster:{el:'γρηγορότερο',base:'fast',how:'fast + -er',greek:'λιγότερα λεπτά'},
  slower:{el:'πιο αργό',base:'slow',how:'slow + -er',greek:'περισσότερα λεπτά'}
 };
 const mode=id=>modes.find(x=>x.id===id);
 const term=(metric,dir)=>metric==='price'?(dir===-1?'cheaper':'more expensive'):(dir===-1?'faster':'slower');
 function value(m,id,metric){return places[m.place].tickets[modes.findIndex(x=>x.id===id)][metric==='price'?0:1]}
 function format(v,metric){return metric==='price'?'£'+v:v+' min'}
 function meets(m,id,c){const [metric,dir,ref]=c;return (value(m,id,metric)-value(m,ref,metric))*dir>0}
 const valid=m=>modes.map(x=>x.id).filter(id=>m.conditions.every(c=>meets(m,id,c)));
 const prompt=m=>{const comparison=m.conditions.map(c=>term(c[0],c[1])+' than the '+c[2]).join(' and ');if(m.id==='a04')return 'I want a long, relaxing journey to '+places[m.place].name+'. Show me a journey that is '+comparison+'.';if(m.conditions.some(c=>c[0]==='price'&&c[1]===1))return 'I am comparing fares for a school project. For '+places[m.place].name+', find a journey that is '+comparison+'.';return 'Hello! I want to go to '+places[m.place].name+'. Find me a journey that is '+comparison+'.';};
 const promptEl=m=>{const comparison=m.conditions.map(c=>terms[term(c[0],c[1])].el+' από το '+mode(c[2]).el).join(' και ');if(m.id==='a04')return 'Θέλω ένα μακρύ, χαλαρό ταξίδι για '+places[m.place].name+'. Δείξε μου διαδρομή που είναι '+comparison+'.';if(m.conditions.some(c=>c[0]==='price'&&c[1]===1))return 'Συγκρίνω τιμές για μια σχολική εργασία. Για '+places[m.place].name+', βρες διαδρομή που είναι '+comparison+'.';return 'Θέλω να πάω στο '+places[m.place].name+'. Βρες διαδρομή που είναι '+comparison+'.';};
 function proof(m,id){const metric=m.conditions[0][0]==='price'?'time':'price',ref=m.conditions[0][2],a=value(m,id,metric),b=value(m,ref,metric);if(a===b||id===ref)throw Error('Ambiguous proof');return {metric,ref,a,b,correct:term(metric,a<b?-1:1),options:metric==='price'?['cheap','cheaper','more expensive','expensiver']:['fast','faster','slower','more slow']}}
 function explainCondition(m,id,c){const [metric,dir,ref]=c,required=term(metric,dir),a=value(m,id,metric),b=value(m,ref,metric),en=`The ${id}: ${format(a,metric)}. The ${ref}: ${format(b,metric)}. “${required}” means ${dir===-1?'less':'more'} ${metric==='price'?'money':'time'}.`,el=`${mode(id).el}: ${format(a,metric)}. ${mode(ref).el}: ${format(b,metric)}. Το “${required}” σημαίνει ${terms[required].greek}.`;return {en,el}}
 function explainProof(m,id,p){const t=terms[p.correct],verb=p.metric==='price'?'costs':'takes';return {en:`The ${id} ${verb} ${format(p.a,p.metric)}; the ${p.ref} ${verb} ${format(p.b,p.metric)}. So the ${id} is ${p.correct} than the ${p.ref}. Form: ${t.how}.`,el:`${mode(id).el}: ${format(p.a,p.metric)}· ${mode(p.ref).el}: ${format(p.b,p.metric)}. Άρα “${p.correct} than”. Σχηματισμός: ${t.how}.`}}
 return {modes,places,missions,terms,mode,term,value,format,meets,valid,prompt,promptEl,proof,explainCondition,explainProof};
})();
if(typeof module!=='undefined')module.exports=TravelData;
