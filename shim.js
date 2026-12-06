/* Giả lập phòng chung cho localhost: các tab trình duyệt trên CÙNG máy chơi chung với nhau qua BroadcastChannel. */
(function(){
  if(window.claude)return;
  const id=Math.random().toString(36).slice(2),bc=new BroadcastChannel('torch-room');
  const peers=new Map(),handlers={},peerFns=[];let mine=null;
  const list=()=>[...peers.entries()].filter(([k,v])=>Date.now()-v.t<4000).map(([k,v])=>({id:k,state:v.s}));
  const fire=()=>{const l=list();peerFns.forEach(f=>{try{f(l)}catch(e){console.error(e)}})};
  bc.onmessage=e=>{const m=e.data;if(!m)return;
    if(m.k==='pres'){const isNew=!peers.has(m.id);peers.set(m.id,{s:m.s,t:Date.now()});if(isNew&&mine)bc.postMessage({k:'pres',id,s:mine});fire()}
    else if(m.k==='bye'){peers.delete(m.id);fire()}
    else if(m.k==='emit'){(handlers[m.topic]||[]).forEach(f=>{try{f(m.data)}catch(e){console.error(e)}})}};
  setInterval(()=>{if(mine)bc.postMessage({k:'pres',id,s:mine});fire()},1000);
  addEventListener('beforeunload',()=>bc.postMessage({k:'bye',id}));
  const room={presence(s){mine=s;bc.postMessage({k:'pres',id,s})},emit(t,d){bc.postMessage({k:'emit',topic:t,data:d})},
    on(t,f){(handlers[t]=handlers[t]||[]).push(f)},onPeers(f){peerFns.push(f);fire()}};
  window.claude={use:async n=>n==='room'?room:null};
})();
