/* Kopfgrafik: Vor dem Abspielkopf liegt Material als loser Staub, dahinter als fertige Timeline. */
(function(){
'use strict';
var cv=document.getElementById('spur'), g=cv.getContext('2d'); if(!g) return;
var FARBEN=['#b592ff','#ff5fa2','#5b8cff','#3fd0b6','#dfe3ff'];
var ruhig=matchMedia('(prefers-reduced-motion: reduce)').matches;
var W=0,H=0,dpr=1,P=[],kopf=.62,ziel=null,sichtbar=true,laeuft=false,t0=0;

function zufall(s){return function(){s=(s*16807)%2147483647;return (s-1)/2147483646;};}
function glut(farbe){
  var c=document.createElement('canvas'),n=24;c.width=c.height=n;
  var x=c.getContext('2d'),v=x.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);
  v.addColorStop(0,'#fff');v.addColorStop(.12,farbe);v.addColorStop(.3,farbe+'55');v.addColorStop(1,farbe+'00');
  x.fillStyle=v;x.fillRect(0,0,n,n);return c;
}
var BILD=FARBEN.map(glut);

function bauen(){
  var r=cv.getBoundingClientRect();
  if(!r.width||!r.height) return;
  W=r.width;H=r.height;dpr=Math.min(window.devicePixelRatio||1,2);
  cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
  P=[];
  var z=zufall(11), oben=H*.16, hoch=H*.7, spur=hoch/4, luecke=spur*.2, dichte=Math.min(1,900/W+.25);
  function punkt(x,y,f,hell){
    var w=z()*6.283, d=Math.pow(z(),.6);
    P.push({x:x,y:y,f:f,a:hell*(.45+z()*.55),s:2.2+z()*3.4,dx:Math.cos(w)*d*90+30*z(),dy:Math.sin(w)*d*H*.42,p:z()*6.283});
  }
  function clip(x,y,b,h,f){
    var i,n=Math.round((b+h)*.62*dichte)+10;
    for(i=0;i<n;i++){var u=z()*2*(b+h);
      if(u<b)punkt(x+u,y,f,1);else if(u<2*b)punkt(x+u-b,y+h,f,1);
      else if(u<2*b+h)punkt(x,y+u-2*b,f,1);else punkt(x+b,y+u-2*b-h,f,1);}
    for(i=0,n=Math.round(b*h/95*dichte);i<n;i++)punkt(x+z()*b,y+z()*h,f,.42);
  }
  for(var s=0;s<3;s++){
    var x=-z()*60;
    while(x<W+20){
      var b=[150,95,210][s]*(.5+z()*1.1)*Math.max(.55,Math.min(1.25,W/1200));
      if(s!==0||z()>.38) clip(x,oben+s*spur,b-6,spur-luecke,s);
      x+=b;
    }
  }
  var my=oben+3*spur+(spur-luecke)/2;
  for(var q=0;q<W;q+=3){
    var u=q/W*30, laut=(Math.abs(Math.sin(u)*Math.sin(u*2.7+1))*.8+.12)*(spur-luecke)*.8, m=Math.max(3,Math.round(laut/3.4*dichte));
    for(var k=0;k<m;k++)punkt(q+z()*2,my+(z()*2-1)*laut,3,.8);
  }
  for(var st=0;st<W*H/9000;st++)P.push({x:z()*W,y:z()*H,f:4,a:.3+z()*.4,s:1.6+z()*1.6,dx:0,dy:0,p:z()*6.283});
}
function malen(t){
  g.setTransform(dpr,0,0,dpr,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.globalCompositeOperation='lighter';
  var kx=kopf*W, weich=Math.max(140,W*.3);
  for(var i=0;i<P.length;i++){
    var p=P[i], v=(p.x-kx)/weich; v=v<0?0:v>1?1:v; v=v*v*(3-2*v);
    var w=v*5, x=p.x+p.dx*v+Math.sin(t*.0006+p.p)*w, y=p.y+p.dy*v+Math.cos(t*.0005+p.p*2)*w, s=p.s*2.2;
    g.globalAlpha=p.a*(1-v*.55);
    g.drawImage(BILD[p.f],x-s/2,y-s/2,s,s);
  }
  g.globalAlpha=1;
  var a=H*.1,b=H*.94,l=g.createLinearGradient(kx-26,0,kx+26,0);
  l.addColorStop(0,'rgba(255,84,54,0)');l.addColorStop(.5,'rgba(255,84,54,.34)');l.addColorStop(1,'rgba(255,84,54,0)');
  g.fillStyle=l;g.fillRect(kx-26,a,52,b-a);
  g.globalCompositeOperation='source-over';g.fillStyle='#ff5436';g.fillRect(kx-1,a,2,b-a);
  g.beginPath();g.moveTo(kx-8,a-6);g.lineTo(kx+8,a-6);g.lineTo(kx+8,a+4);g.lineTo(kx,a+13);g.lineTo(kx-8,a+4);g.closePath();g.fill();
}
function bild(t){
  if(!sichtbar||document.hidden){laeuft=false;return;}
  var soll=ziel!==null?ziel:.58+.24*Math.sin((t-t0)*.00022);
  kopf+=(soll-kopf)*(ziel!==null?.12:.03);
  malen(t);requestAnimationFrame(bild);
}
function los(){if(ruhig){malen(0);return;}if(!laeuft){laeuft=true;if(!t0)t0=performance.now();requestAnimationFrame(bild);}}

cv.addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();ziel=Math.max(.04,Math.min(.96,(e.clientX-r.left)/r.width));if(ruhig){kopf=ziel;malen(0);}});
cv.addEventListener('pointerleave',function(){if(ziel!==null){t0=performance.now()-Math.asin(Math.max(-1,Math.min(1,(kopf-.58)/.24)))/.00022;ziel=null;}});
document.addEventListener('visibilitychange',function(){if(!document.hidden&&sichtbar)los();});
new IntersectionObserver(function(e){sichtbar=e[0].isIntersecting;if(sichtbar)los();}).observe(cv);
/* Am Handy ändert die Adressleiste beim Scrollen ständig die Höhe, deshalb erst ab spürbarer Änderung neu bauen. */
new ResizeObserver(function(){var r=cv.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>90){bauen();malen(0);}}).observe(cv);
bauen();los();
})();

/* Anfrage: baut eine E-Mail. Es wird nichts gespeichert oder an einen Server geschickt. */
(function(){
'use strict';
var AN='thomas@kipp-alcantara.de', $=function(i){return document.getElementById(i);}, f=$('formular');
var ART={check:'Workflow-Check',workshop:'Workshop',offen:'KI in der Videoproduktion'};
function art(){return f.elements.art.value;}
function zeigen(){$('nur-workshop').hidden=art()!=='workshop';}
f.addEventListener('change',zeigen);
document.querySelectorAll('[data-wahl]').forEach(function(a){a.addEventListener('click',function(){$('art-'+a.dataset.wahl).checked=true;zeigen();});});
function pruefen(id){
  var leer=!$(id).value.trim();
  $(id+'-f').hidden=!leer;
  if(leer)$(id).setAttribute('aria-invalid','true');else $(id).removeAttribute('aria-invalid');
  return !leer;
}
['name','text'].forEach(function(id){$(id).addEventListener('input',function(){if($(id).hasAttribute('aria-invalid'))pruefen(id);});});
f.addEventListener('submit',function(e){
  e.preventDefault();
  var n=pruefen('name'), t=pruefen('text');
  if(!n||!t){$(n?'text':'name').focus();return;}
  var z=['Hallo Thomas,','',art()==='offen'?'ich interessiere mich für KI in unserer Videoproduktion.':'ich interessiere mich für den '+ART[art()]+'.','',$('text').value.trim(),''];
  if(art()==='workshop')z.push('Ort: '+$('ort').value,'Personen: '+$('anzahl').value,'');
  z.push('Viele Grüße',$('name').value.trim());
  if($('firma').value.trim())z.push($('firma').value.trim());
  var text=z.join('\n');
  $('entwurf').textContent=text;$('kopiert').textContent='';$('fertig').hidden=false;$('fertig').focus();
  location.href='mailto:'+AN+'?subject='+encodeURIComponent('Anfrage: '+ART[art()])+'&body='+encodeURIComponent(text.replace(/\n/g,'\r\n'));
});
$('kopieren').addEventListener('click',function(){
  var ok=function(){$('kopiert').textContent='Kopiert';};
  var nein=function(){var r=document.createRange();r.selectNodeContents($('entwurf'));var s=getSelection();s.removeAllRanges();s.addRange(r);$('kopiert').textContent='Text ist markiert, bitte selbst kopieren';};
  if(navigator.clipboard)navigator.clipboard.writeText($('entwurf').textContent).then(ok,nein);else nein();
});
})();
