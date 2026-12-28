// Integrated loudness (ITU-R BS.1770, gated) of one song, in the hidden measuring window.
const RATE=48000;async function measure(url){try{const r=await fetch(url);if(!r.ok)return{error:'read'};const b=await new OfflineAudioContext(2,1,RATE).decodeAudioData(await r.arrayBuffer());
 const n=b.length,step=RATE/10,m=Math.floor(n/step),E=new Float64Array(Math.max(1,m));let peak=0;
 for(let c=0;c<Math.min(2,b.numberOfChannels);c++){const x=b.getChannelData(c);let a1=0,a2=0,b1=0,b2=0;for(let k=0;k<m;k++){let s=0;for(let i=k*step,e=i+step;i<e;i++){const v=x[i],p=v<0?-v:v;if(p>peak)peak=p;
   const w=v+1.69065929318241*a1-.73248077421585*a2,y=1.53512485958697*w-2.69169618940638*a1+1.19839281085285*a2;a2=a1;a1=w; // head shelf
   const q=y+1.99004745483398*b1-.99007225036621*b2,z=q-2*b1+b2;b2=b1;b1=q;s+=z*z}E[k]+=s/step}} // low cut
 if(b.numberOfChannels==1)for(let k=0;k<m;k++)E[k]*=2; // a mono song plays from both speakers
 const B=[];for(let k=0;k+3<m;k++)B.push((E[k]+E[k+1]+E[k+2]+E[k+3])/4);const L=e=>-.691+10*Math.log10(e+1e-20),avg=a=>a.reduce((x,y)=>x+y,0)/a.length;let g=B.filter(e=>L(e)>-70);if(!g.length)return{error:'silent'};const th=L(avg(g))-10;g=g.filter(e=>L(e)>th);return{lufs:L(avg(g)),peak}}catch(e){return{error:String(e.name||e)}}}
