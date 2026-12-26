
// Downloads runtime/model assets only. Inference and prompts remain local in this worker.
let engine=null, busy=false;
self.onmessage=async({data:m})=>{
  if(m.type==="load"){
    try{
      const {CreateMLCEngine}=await import("https://cdn.jsdelivr.net/npm/@mlc-ai/web-llm@0.2.89/+esm");
      engine=await CreateMLCEngine(m.model,{initProgressCallback:p=>self.postMessage({type:"progress",progress:p.progress})},{context_window_size:1024});
      self.postMessage({type:"ready"});
    }catch(e){self.postMessage({type:"error",error:String(e.message||e)});}
  }
  if(m.type==="generate"){
    if(!engine||busy){self.postMessage({type:"reply",id:m.id,error:"Local engine unavailable"});return;}
    busy=true;
    try{
      const response=await engine.chat.completions.create({messages:[{role:"system",content:m.system},{role:"user",content:m.user}],temperature:0.1,max_tokens:m.maxTokens});
      self.postMessage({type:"reply",id:m.id,text:response.choices[0].message.content||""});
    }catch(e){self.postMessage({type:"reply",id:m.id,error:String(e.message||e)});}
    finally{busy=false;}
  }
};
