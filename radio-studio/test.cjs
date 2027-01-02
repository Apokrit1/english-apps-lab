const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),cp=require('child_process');
const rows=require('./data.js'),{newSession,chooseQuestion,chooseAnswer,advance}=require('./game.js');
assert.equal(rows.length,17);assert.equal(new Set(rows.map(r=>r.id)).size,17);
for(const level of ['A1','A2']) assert.equal(rows.filter(r=>r.level===level).length,8);
for(const r of rows){
 assert.equal(r.questions.length,3); assert.equal(new Set(r.questions).size,3);
 assert.equal(r.questionWhy.length,2); assert.equal(r.options.length,3);assert.equal(new Set(r.options).size,3);
 assert(r.script&&r.answerWhy.length===2&&r.exampleEl&&r.taskEl);
 const f=path.join(__dirname,'assets/audio',r.id+'.mp3');
 assert(fs.statSync(f).size>5000);const dur=Number(cp.execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',f],{encoding:'utf8'})); assert(dur>0&&dur<30);
 const s={...newSession(r.level),rounds:[r]};
 assert.equal(chooseAnswer(s,0),null);assert.equal(chooseQuestion(s,1),false);
 assert.equal(chooseQuestion(s,2),false);assert.equal(chooseQuestion(s,0),true);
 assert.equal(chooseQuestion(s,0),null);assert.equal(chooseAnswer(s,0),null);
 s.listened=true;assert.equal(chooseAnswer(s,2),false);assert.equal(chooseAnswer(s,0),true);
 assert.deepEqual(s.log[0],{id:r.id,questionFirst:false,listenFirst:false,assisted:false});
 assert.equal(advance(s),true);assert.equal(s.stage,'finish');assert.equal(advance(s),false);
 const a={...newSession(r.level),rounds:[r]};chooseQuestion(a,0);a.assisted=true;chooseAnswer(a,0);assert(a.log[0].questionFirst&&!a.log[0].listenFirst&&a.log[0].assisted);
 const b={...newSession(r.level),rounds:[r]};chooseQuestion(b,0);b.listened=true;chooseAnswer(b,0);assert(b.log[0].questionFirst&&b.log[0].listenFirst&&!b.log[0].assisted);
}
for (const level of ['A1','A2']) {const s=newSession(level);assert.equal(s.rounds.length,6);assert.equal(new Set(s.rounds.map(r=>r.id)).size,6);for(let i=0;i<6;i++){chooseQuestion(s,0);s.listened=true;chooseAnswer(s,0);advance(s)}assert.equal(s.log.length,6);assert.equal(s.stage,'finish')}
console.log('17 item schemas, all answer-key and retry paths, transcript accounting, full A1/A2 sessions and 17 MP3 durations passed.');
