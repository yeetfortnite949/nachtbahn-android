// Final safety limiter: 3 ms look-ahead, transparent below the ceiling. The game alone peaks at 0.89, so without music it does nothing.
registerProcessor('limiter',class extends AudioWorkletProcessor{constructor(){super();this.n=Math.round(sampleRate*.003);this.d=[0,1].map(()=>new Float32Array(this.n));this.i=0;this.g=1;this.hold=0;this.want=1;this.r=1-Math.exp(-1/(sampleRate*.18));this.a=1-Math.exp(-5/this.n);this.z();
  this.port.onmessage=()=>{this.port.postMessage({...this.s});this.z()}}
 z(){this.s={peakIn:0,peakOut:0,clipped:0,minGain:1,over3dB:0,samples:0}}
 process([I],[O]){const C=.94,s=this.s,N=O[0].length,L=I[0],R=I[1]||I[0];for(let k=0;k<N;k++){const l=L?L[k]:0,r=R?R[k]:0,p=Math.max(Math.abs(l),Math.abs(r));if(p>s.peakIn)s.peakIn=p;const w=p>C?C/p:1;
   if(w<=this.want||this.hold<=0){if(w<1||this.hold<=0){this.want=w;this.hold=w<1?this.n+2:0}}else this.hold--;
   this.g+=(this.want-this.g)*(this.want<this.g?this.a:this.r);if(this.g<s.minGain)s.minGain=this.g;if(this.g<.708)s.over3dB++;s.samples++;
   for(let c=0;c<2;c++){const d=this.d[c],v=d[this.i]*this.g,q=v>.985?.985:v<-.985?-.985:v;if(q!=v)s.clipped++;d[this.i]=c?r:l;if(O[c])O[c][k]=q;const a=Math.abs(q);if(a>s.peakOut)s.peakOut=a}this.i=(this.i+1)%this.n}return true}});
