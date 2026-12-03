/* وحدة تصميم الأسماء المشتركة (الموقع + صفحة الاستديو) — تُحمَّل عند الحاجة */
(function(w){
var FONTS=[['ruqaa','رقعة'],['naskh','نسخ مائل'],['classic','نسخ كلاسيكي'],['brush','فرشاة']];
var LAYS=[['side','بجانب بعض'],['ov','متداخل'],['stack','تحت بعض']];
/* مكان لوح الأسماء على صورة كل شكل (نسب من الصورة) — معاينة تقريبية */
var ANCH=[{x:.45,y:.28,w:.42,r:-2,ink:'#ead7a0'},{x:.45,y:.62,w:.34,r:-6,ink:'#d9b46a'},{x:.69,y:.54,w:.34,r:-12,ink:'#ead7a0'},{x:.28,y:.72,w:.26,r:-32,ink:'#ffffff'},{x:.52,y:.56,w:.34,r:-6,ink:'#4a3b2c'},{x:.47,y:.6,w:.4,r:-6,ink:'#f3e4c4'},{x:.37,y:.59,w:.24,r:-30,ink:'#ffffff'},{x:.48,y:.4,w:.26,r:0,ink:'#ffffff'}];
var loading=null;
function loadFonts(){
 if(loading)return loading;
 function go(){var F=w.NF_FONTS||{};return Promise.all(Object.keys(F).map(function(k){try{var f=new FontFace('FN_'+k,'url('+F[k]+')');return f.load().then(function(x){document.fonts.add(x)}).catch(function(){})}catch(e){return 0}}))}
 if(w.NF_FONTS)loading=go();
 else loading=new Promise(function(res){var s=document.createElement('script');s.src='names-fonts.js';s.onload=function(){go().then(res)};s.onerror=function(){loading=null;res()};document.head.appendChild(s)});
 return loading}
function fit(c,txt,font,max){c.font=font;var w=c.measureText(txt).width;return w}
function drawOv(c,W,H,a,b,d,fam){
 var big=b||a,small=b?a:'';
 var bs=H*.44;c.font=bs+'px '+fam;var bw=c.measureText(big).width;var mx=W*.74;if(bw>mx){bs*=mx/bw;c.font=bs+'px '+fam;bw=mx}
 var cx=W/2,by=H*(d?.56:.64);c.textAlign='center';c.fillText(big,cx,by);
 if(small){var ss=bs*.52;c.font=ss+'px '+fam;var sw=c.measureText(small).width,ms=bw*.78;if(sw>ms){ss*=ms/sw;c.font=ss+'px '+fam}
  c.textAlign='right';c.fillText(small,cx+bw*.5,by-bs*.76)}
 if(d){var ds=bs*.3;c.font=ds+'px '+fam;c.direction='ltr';c.textAlign='center';c.fillText(d,cx,by+bs*.72);c.direction='rtl'}
}
function drawSide(c,W,H,a,b,d,fam){
 var sep='و',bs=H*.34;c.font=bs+'px '+fam;var wa=c.measureText(a).width,wb=c.measureText(b).width;
 var ss=bs*.5;c.font=ss+'px '+fam;var wp=c.measureText(sep).width,gap=bs*.3;
 var tot=wa+wb+wp+gap*2,mx=W*.86;if(tot>mx){var k=mx/tot;bs*=k;ss*=k;gap*=k;wa*=k;wb*=k;wp*=k;tot=mx}
 var cx=W/2,by=H*(d?.52:.6),xr=cx+tot/2;
 c.textAlign='right';c.font=bs+'px '+fam;c.fillText(a,xr,by);
 c.textAlign='center';c.font=ss+'px '+fam;c.fillText(sep,xr-wa-gap-wp/2,by-bs*.1);
 c.textAlign='right';c.font=bs+'px '+fam;c.fillText(b,xr-wa-gap-wp-gap,by);
 if(d){var ds=bs*.32;c.font=ds+'px '+fam;c.direction='ltr';c.textAlign='center';c.fillText(d,cx,by+bs*.66);c.direction='rtl'}
}
function drawStack(c,W,H,a,b,d,fam){
 var bs=H*.26;c.font=bs+'px '+fam;var m=Math.max(c.measureText(a).width,c.measureText(b).width),mx=W*.72;if(m>mx)bs*=mx/m;
 var cx=W/2,ya=H*(d?.34:.4),yb=ya+bs*1.25;c.textAlign='center';c.font=bs+'px '+fam;c.fillText(a,cx,ya);c.fillText(b,cx,yb);
 c.font=bs*.42+'px '+fam;c.fillText('و',cx,ya+bs*.62);
 if(d){c.font=bs*.34+'px '+fam;c.direction='ltr';c.fillText(d,cx,yb+bs*.62);c.direction='rtl'}
}
/* o = {a,b,d,f(0-3),l(0-2)} ; opt = {ink,bg} */
function draw(c,W,H,o,opt){
 opt=opt||{};if(opt.bg){c.fillStyle=opt.bg;c.fillRect(0,0,W,H)}
 c.save();c.fillStyle=opt.ink||'#000';c.direction='rtl';c.textBaseline='alphabetic';
 var a=String(o.a||'').trim(),b=String(o.b||'').trim(),d=String(o.d||'').trim();
 if(!a&&!b){c.restore();return}
 var fam='"FN_'+FONTS[Math.max(0,Math.min(3,o.f|0))][0]+'",serif',l=LAYS[Math.max(0,Math.min(2,o.l|0))][0];
 if(!(a&&b)||l==='ov')drawOv(c,W,H,a,b,d,fam);else if(l==='side')drawSide(c,W,H,a,b,d,fam);else drawStack(c,W,H,a,b,d,fam);
 c.restore()}
function render(o,W,H,opt){var cv=document.createElement('canvas');cv.width=W||1200;cv.height=H||800;draw(cv.getContext('2d'),cv.width,cv.height,o,opt||{bg:'#fff'});return cv}
/* معاينة على صورة الشكل. img: عنصر Image جاهز، fi: رقم الشكل (أو -1 لشكل خاص) */
function onBox(cv,img,fi,o){
 var c=cv.getContext('2d'),W=cv.width,H=cv.height;c.fillStyle='#eee';c.fillRect(0,0,W,H);
 if(img){var s=Math.max(W/img.width,H/img.height),sw=W/s,sh=H/s;c.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,W,H)}
 var an=ANCH[fi]||{x:.5,y:.5,w:.4,r:0,ink:'#ffffff'};
 var t=render(o,900,600,{ink:an.ink,bg:null}),tw=an.w*W*1.35,th=tw*2/3;
 c.save();c.translate(an.x*W,an.y*H);c.rotate(an.r*Math.PI/180);c.drawImage(t,-tw/2,-th/2,tw,th);c.restore()}
w.NDesign={FONTS:FONTS,LAYS:LAYS,ANCH:ANCH,loadFonts:loadFonts,draw:draw,render:render,onBox:onBox};
})(window);
