const EXHIBITS={
 d:{name:"Dinosaurs",gr:"Δεινόσαυροι",color:"#e5b465"},
 r:{name:"Robots",gr:"Ρομπότ",color:"#8cbbcf"},
 s:{name:"Space show",gr:"Παράσταση για το διάστημα",color:"#a698cf"},
 f:{name:"Fossils",gr:"Απολιθώματα",color:"#c8a479"},
 a:{name:"Art studio",gr:"Εργαστήριο τέχνης",color:"#e6a3ad"},
 o:{name:"Ocean animals",gr:"Ζώα του ωκεανού",color:"#8ec6bb"}
};
const SLOTS=[["d","r"],["s","f"],["a","r"],["d","s"],["f","o"],["a","o"]];
const EVENTS=SLOTS.flatMap((types,slot)=>types.map(type=>({id:type+slot,type,slot})));
const DEMO={id:"demo",name:"Mrs Green's class",level:"A1",text:"First see the dinosaurs at nine o’clock. Then go to the space show.",order:["d","s"],rules:[{i:0,op:"eq",slot:0}]};
const MISSIONS=[
 {id:"a01",name:"Mrs Lee's class",level:"A1",text:"Visit the dinosaurs at half past ten. Then see the ocean animals.",order:["d","o"],rules:[{i:0,op:"eq",slot:3}]},
 {id:"a02",name:"Aris and his friends",level:"A1",text:"Go to the space show at half past nine. See the ocean animals later.",order:["s","o"],rules:[{i:0,op:"eq",slot:1}]},
 {id:"a03",name:"Ms Brown's class",level:"A1",text:"See the fossils before ten o’clock. Then visit the art studio.",order:["f","a"],rules:[{i:0,op:"lt",slot:2}]},
 {id:"a04",name:"The Science Club",level:"A1",text:"Visit the robots at ten o’clock. Then go to the space show.",order:["r","s"],rules:[{i:0,op:"eq",slot:2}]},
 {id:"a05",name:"Eleni's group",level:"A1",text:"See the dinosaurs before ten o’clock. Then visit the robots.",order:["d","r"],rules:[{i:0,op:"lt",slot:2}]},
 {id:"a06",name:"The Creative Club",level:"A1",text:"Visit the art studio before half past eleven. Then see the fossils.",order:["a","f"],rules:[{i:0,op:"lt",slot:5}]},
 {id:"a07",name:"Leo's friends",level:"A1",text:"See the robots before half past ten. Then visit the art studio.",order:["r","a"],rules:[{i:0,op:"lt",slot:3}]},
 {id:"a08",name:"The Explorer Club",level:"A1",text:"Go to the space show. Then see the fossils at eleven o’clock.",order:["s","f"],rules:[{i:1,op:"eq",slot:4}]},
 {id:"b01",name:"Mrs Wilson's class",level:"A2",text:"First see the dinosaurs, then the space show, and finally the ocean animals. Finish by half past eleven.",order:["d","s","o"],rules:[{op:"end",slot:5}]},
 {id:"b02",name:"The Inventors",level:"A2",text:"Don't start before half past nine. See the robots first, then the fossils, and finally the art studio.",order:["r","f","a"],rules:[{i:0,op:"gte",slot:1}]},
 {id:"b03",name:"Nadia's group",level:"A2",text:"Start with the space show before ten o’clock. Visit the robots next and finish with the ocean animals.",order:["s","r","o"],rules:[{i:0,op:"lt",slot:2}]},
 {id:"b04",name:"The History Club",level:"A2",text:"See the fossils, then the dinosaurs, then the art studio. Leave at least half an hour free between the dinosaurs and the art studio.",order:["f","d","a"],rules:[{op:"gap",i:1,j:2,slot:1}]},
 {id:"b05",name:"The Young Scientists",level:"A2",text:"See the robots first, the space show next and the fossils last. Finish by half past eleven.",order:["r","s","f"],rules:[{op:"end",slot:5}]},
 {id:"b06",name:"Iris and friends",level:"A2",text:"See the dinosaurs before ten o’clock. Visit the art studio next, and the ocean animals last. Finish by midday.",order:["d","a","o"],rules:[{i:0,op:"lt",slot:2},{op:"end",slot:6}]},
 {id:"b07",name:"The Late Arrivals",level:"A2",text:"You arrive at half past ten. See the space show first, then the fossils and finally the ocean animals.",order:["s","f","o"],rules:[{i:0,op:"gte",slot:3}]},
 {id:"b08",name:"Mrs Patel's class",level:"A2",text:"See the fossils at half past nine, then visit the art studio and finish with the ocean animals. Leave at least half an hour free before the ocean animals.",order:["f","a","o"],rules:[{i:0,op:"eq",slot:1},{op:"gap",i:1,j:2,slot:1}]}
];
