(function(){
var $=function(s){return document.querySelector(s)},S=[].slice.call(document.querySelectorAll('.s')),cur=0,counted=false;
function go(i){S[Math.max(0,Math.min(S.length-1,i))].scrollIntoView({behavior:'smooth'})}
document.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(+b.dataset.go)}});
$('#pv').onclick=function(){go(cur-1)};$('#nx').onclick=function(){go(cur+1)};
addEventListener('keydown',function(e){var k=e.key;
if(k=='ArrowRight'||k=='ArrowDown'||k=='PageDown'){e.preventDefault();go(cur+1)}
else if(k=='ArrowLeft'||k=='ArrowUp'||k=='PageUp'){e.preventDefault();go(cur-1)}
else if(k=='Home')go(0);else if(k=='End')go(S.length-1)});
// clock
var M=['January','February','March','April','May','June','July','August','September','October','November','December'];
function clk(){var d=new Date(),h=d.getHours();$('#tm').textContent=(h%12||12)+':'+String(d.getMinutes()).padStart(2,'0')+(h<12?'am':'pm');$('#dt').textContent=d.getDate()+' '+M[d.getMonth()]+', '+d.getFullYear()}
clk();setInterval(clk,1000);
// count-up
function count(){if(counted)return;counted=true;var t0=performance.now();
var els=[].slice.call(document.querySelectorAll('[data-to]'));
(function f(t){var p=Math.min((t-t0)/1500,1),e=1-Math.pow(1-p,3);
els.forEach(function(el){var v=(+el.dataset.to*e).toFixed(+el.dataset.dec||0);el.textContent=(el.dataset.pre||'')+v+(el.dataset.suf||'')});
if(p<1)requestAnimationFrame(f)})(t0)}
// three.js scene
var cv=$('#gl'),R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true}),Sc=new THREE.Scene(),C=new THREE.PerspectiveCamera(50,1,.1,100);
var G=new THREE.Group(),W=new THREE.Group();Sc.add(G);G.add(W);
var core=new THREE.Mesh(new THREE.IcosahedronGeometry(2.2,2),new THREE.MeshBasicMaterial({color:0x3f86f0,wireframe:true,transparent:true,opacity:.35}));
var inner=new THREE.Mesh(new THREE.IcosahedronGeometry(1.15,1),new THREE.MeshBasicMaterial({color:0x8be07a,wireframe:true,transparent:true,opacity:.6}));
W.add(core,inner);
var N=180,P=[],i,j;
for(i=0;i<N;i++){var th=Math.random()*6.2832,ph=Math.acos(2*Math.random()-1),r=3.2+Math.random()*1.7;P.push(new THREE.Vector3(r*Math.sin(ph)*Math.cos(th),r*Math.sin(ph)*Math.sin(th),r*Math.cos(ph)))}
var tc=document.createElement('canvas');tc.width=tc.height=64;var x=tc.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);
gr.addColorStop(0,'#fff');gr.addColorStop(.3,'rgba(255,255,255,.6)');gr.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gr;x.fillRect(0,0,64,64);
W.add(new THREE.Points(new THREE.BufferGeometry().setFromPoints(P),new THREE.PointsMaterial({size:.3,map:new THREE.CanvasTexture(tc),color:0x6fd35a,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending})));
var L=[];for(i=0;i<N;i++)for(j=i+1;j<N;j++)if(P[i].distanceTo(P[j])<1.8)L.push(P[i],P[j]);
W.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(L),new THREE.LineBasicMaterial({color:0x3f86f0,transparent:true,opacity:.4})));
var rm=new THREE.MeshBasicMaterial({color:0x6fd35a,transparent:true,opacity:.5}),r1=new THREE.Mesh(new THREE.TorusGeometry(3,.012,8,240),rm),r2=new THREE.Mesh(new THREE.TorusGeometry(5.4,.012,8,240),rm);
r1.rotation.x=1.2;r2.rotation.set(.5,.6,0);W.add(r1,r2);
var TX=[[3.8,0,1,0x3f86f0],[0,0,1.2,0x6fd35a],[0,0,1.3,0x3f86f0],[0,0,1.4,0x6fd35a],[0,.2,1.1,0x3f86f0],[0,0,1.6,0x6fd35a],[0,0,1.2,0x3f86f0]],T=TX[0],tcol=new THREE.Color(T[3]),spin=0,mx=0,my=0;
var rmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
function setT(){var a=innerWidth<innerHeight;T=TX[cur].slice();if(a){T[0]=0;T[2]*=.8;if(cur==0)T[1]=3.2}tcol.set(TX[cur][3])}
function rs(){var w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(window.devicePixelRatio||1,2));R.setSize(w,h,false);C.aspect=w/h;C.position.z=w<h?15:9;C.updateProjectionMatrix();setT()}
addEventListener('resize',rs);rs();
addEventListener('pointermove',function(e){mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
(function tick(){requestAnimationFrame(tick);
spin*=.96;W.rotation.y+=(rmo?0:.0022)+spin;core.rotation.y-=.004;inner.rotation.x+=.006;r1.rotation.z+=.004;r2.rotation.y-=.002;
G.rotation.x+=(my*.5-G.rotation.x)*.04;G.rotation.z+=(mx*-.25-G.rotation.z)*.04;
G.position.x+=(T[0]-G.position.x)*.05;G.position.y+=(T[1]-G.position.y)*.05;
var s=G.scale.x+(T[2]-G.scale.x)*.05;G.scale.setScalar(s);
core.material.color.lerp(tcol,.04);R.render(Sc,C)})();
// slide tracking
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;
e.target.classList.add('in');var k=S.indexOf(e.target);
if(k!=cur){spin=.05}cur=k;$('#n').textContent='0'+(k+1)+' / 0'+S.length;$('#bar').style.width=(k+1)/S.length*100+'%';setT();
if(e.target.id=='s4')count()})},{rootMargin:'-45% 0px -45% 0px'});
S.forEach(function(s){io.observe(s)});
document.querySelectorAll('.dd>button').forEach(function(b){b.onclick=function(e){e.stopPropagation();var d=b.parentNode,o=d.classList.contains('on');document.querySelectorAll('.dd').forEach(function(x){x.classList.remove('on');x.firstElementChild.setAttribute('aria-expanded','false')});if(!o){d.classList.add('on');b.setAttribute('aria-expanded','true')}}});
document.addEventListener('click',function(){document.querySelectorAll('.dd').forEach(function(x){x.classList.remove('on')})});
addEventListener('keydown',function(e){if(e.key=='Escape')document.querySelectorAll('.dd').forEach(function(x){x.classList.remove('on')})});
})();
