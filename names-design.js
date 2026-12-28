/* وحدة تصميم الأسماء المشتركة (الموقع + صفحة الاستديو) — تُحمَّل عند الحاجة */
(function(w){
var FONTS=[['ruqaa','رقعة'],['naskh','نسخ مائل'],['classic','نسخ كلاسيكي'],['brush','فرشاة'],['mirza','ميرزا'],['ruqaaink','رقعة سميكة'],['kufi','كوفي'],['messiri','المسيري'],['gulzar','نستعليق',.9,.45],['nastaliq','نستعليق ثقيل',.7,.55],['lateef','لطيف',1.1,.1],['harmattan','هرمتان',1]];
/* خطوط إضافية تُحمَّل من Google Fonts عند الحاجة؛ إن تعذّر تحميلها يُستعمل خط الرقعة المضمّن بدل خط النظام */
var WEBF={mirza:'Mirza',ruqaaink:'Aref Ruqaa Ink'};
var WAW_D='M164 0 162 0 162 3 156 10 142 40 129 72 110 134 110 138 108 145 108 148 104 158 104 162 102 171 102 176 100 180 100 184 99 188 99 198 98 199 98 231 100 242 105 256 113 274 116 276 120 286 136 310 146 321 149 325 149 326 124 363 122 368 104 395 101 402 95 410 80 437 78 441 68 462 65 464 59 476 58 480 54 486 48 500 47 504 41 516 23 562 10 610 10 614 7 622 6 636 4 639 4 644 2 648 2 658 1 660 1 673 0 674 0 698 1 700 1 711 2 714 2 720 4 725 4 730 8 748 16 772 26 792 41 817 58 837 61 838 66 844 77 852 92 859 114 865 124 865 128 866 134 866 138 865 150 865 154 864 164 862 176 858 194 848 204 842 217 830 234 810 241 798 258 762 268 732 268 730 272 716 272 712 274 708 276 696 276 694 276 688 278 684 278 674 280 670 280 620 278 616 276 604 271 586 268 578 260 564 256 558 244 546 233 539 224 536 214 532 204 532 201 532 188 534 180 540 172 548 166 554 158 570 152 583 148 598 146 612 146 614 146 633 150 646 153 654 158 661 168 672 178 677 186 679 197 680 199 679 206 678 218 673 224 669 232 660 239 646 240 646 247 652 250 658 254 674 254 688 250 704 244 714 234 728 228 736 214 750 206 756 190 766 168 774 164 774 160 776 144 776 143 777 140 777 138 776 131 776 114 772 100 765 88 758 76 748 60 732 47 714 42 702 38 690 38 686 36 682 36 645 38 641 38 630 39 627 39 619 42 608 42 604 43 600 47 580 52 564 52 561 60 540 70 519 70 515 81 494 88 484 94 471 102 460 104 454 115 438 118 431 133 407 148 380 152 374 163 356 168 351 188 374 195 384 222 416 274 485 293 514 296 521 305 534 320 566 332 592 340 616 345 636 345 640 346 644 346 648 349 657 349 663 350 667 350 676 352 680 352 722 350 726 350 731 350 732 349 738 345 753 332 784 313 812 304 824 294 834 292 838 254 874 250 876 243 882 240 884 219 902 210 909 204 914 197 919 186 929 160 946 158 949 154 950 141 960 132 964 124 970 108 978 90 990 85 994 84 1000 101 1000 111 996 114 996 146 984 200 961 238 942 254 933 275 919 286 910 290 908 310 888 312 884 321 873 336 850 344 834 355 810 362 788 369 760 369 757 370 754 370 750 373 739 373 733 374 729 374 722 376 718 376 706 378 700 378 620 376 614 376 604 374 600 374 594 373 590 373 585 372 583 370 571 369 568 369 564 368 560 365 548 354 513 346 493 339 479 339 478 325 451 300 413 264 364 200 286 212 252 212 250 216 234 218 223 220 222 220 218 221 214 221 209 224 198 224 188 225 184 225 168 224 164 224 150 222 148 222 144 221 140 221 134 220 131 220 128 216 112 210 98 210 92 208 88 200 68 193 52 192 48 179 22ZM152 91 154 91 156 94 171 116 182 134 192 157 198 181 200 203 198 204 198 211 197 214 196 223 189 240 184 250 180 256 178 258 176 258 162 242 150 226 142 214 128 189 126 182 126 178 124 174 124 168 128 155 136 131 146 106Z',WAW_A=0.379,WAWP=null;
function wawPath(){if(!WAWP){try{WAWP=new Path2D(WAW_D)}catch(e){WAWP=0}}return WAWP}
/* الواو الزخرفية: h = الارتفاع، (cx,cy) = المركز */
function drawWaw(c,cx,cy,h){var p=wawPath();if(!p)return false;var k=h/1000,w=WAW_A*1000*k;c.save();c.translate(cx-w/2,cy-h/2);c.scale(k,k);c.fill(p,'evenodd');c.lineWidth=6;c.lineJoin='round';c.strokeStyle=c.fillStyle;c.stroke(p);c.restore();return true}
function wawW(h){return WAW_A*h}
function indic(t){return String(t).replace(/[0-9]/g,function(x){return String.fromCharCode(0x660+(+x))})}
var EN=[['vibes','Great Vibes',1.3],['allura','Allura',1.3],['dancing','Dancing Script',1.05],['cardoi','Cardo Italic',1.05],['playfairi','Playfair Italic',.95],['cormi','Cormorant Italic',1.15],['cinzel','Cinzel',.85],['mont','Montserrat',.8],['pinyon','Pinyon Script',1.2],['italianno','Italianno',1.7],['alexbrush','Alex Brush',1.25],['parisienne','Parisienne',1.15],['tangerine','Tangerine',1.9]];
function isLat(s){s=String(s||'');return /[A-Za-z]/.test(s)&&!/[\u0600-\u06FF]/.test(s)}
function drawEn(c,W,H,a,b,d,fam,sc,l,wm){
 c.direction='ltr';c.textAlign='center';var cx=W/2,sep=wm==1?'&':wm==0?'and':'',two=a&&b,ds0=1.3;
 function fitS(txt,bs,mx){c.font=bs+'px '+fam;var w=c.measureText(txt).width;if(w>mx){bs*=mx/w;c.font=bs+'px '+fam}return bs}
 if(!two||l==='ov'){var big=b||a,small=two?a:'',bs=fitS(big,H*.4*sc,W*.8),by=H*(d?.56:.64);c.fillText(big,cx,by);
  if(small){var bw=c.measureText(big).width,ss=bs*.5;c.font=ss+'px '+fam;c.textAlign='left';c.fillText(small,cx-bw/2,by-bs*.8);c.textAlign='center'}
  if(d){c.font=bs*.3*ds0+'px '+fam;c.fillText(d,cx,by+bs*.7)}return}
 if(l==='side'){var str=sep?a+' '+sep+' '+b:a+'  '+b,bs=fitS(str,H*.3*sc,W*.88),by=H*(d?.5:.58);c.fillText(str,cx,by);
  if(d){c.font=bs*.34*ds0+'px '+fam;c.fillText(d,cx,by+bs*.75)}return}
 var bs=H*.22*Math.min(sc,1.05);c.font=bs+'px '+fam;var m=Math.max(c.measureText(a).width,c.measureText(b).width);if(m>W*.8)bs*=W*.8/m;
 var ya=H*(d?.3:.38),pit=sep?1.75:1.2,yb=ya+bs*pit;c.font=bs+'px '+fam;c.fillText(a,cx,ya);c.fillText(b,cx,yb);
 if(sep){c.font=bs*.7+'px '+fam;c.fillText(sep,cx,ya+bs*.95)}
 if(d){c.font=bs*.34*ds0+'px '+fam;c.fillText(d,cx,yb+bs*.7)}}
var LAYS=[['side','بجانب بعض'],['ov','متداخل'],['stack','تحت بعض']];
/* مكان لوح الأسماء على صورة كل شكل (نسب من الصورة) — معاينة تقريبية */
var ANCH=[{x:.45,y:.28,w:.42,r:-2,ink:'#ead7a0'},{x:.45,y:.62,w:.34,r:-6,ink:'#d9b46a'},{x:.69,y:.54,w:.34,r:-12,ink:'#ead7a0'},{x:.28,y:.72,w:.26,r:-32,ink:'#ffffff'},{x:.52,y:.56,w:.34,r:-6,ink:'#4a3b2c'},{x:.47,y:.6,w:.4,r:-6,ink:'#f3e4c4'},{x:.37,y:.59,w:.24,r:-30,ink:'#ffffff'},{x:.48,y:.4,w:.26,r:0,ink:'#ffffff'}];
var loading=null,DK=1,SC=1,DD=0;
function loadFonts(){
 if(loading)return loading;
 function web(){return Promise.all(Object.keys(WEBF).map(function(k){
  return new Promise(function(res){
   try{var id='nf-web-'+k,fm=WEBF[k],T='\u0627\u0644\u0623';if(!document.getElementById(id)){var l=document.createElement('link');l.id=id;l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+fm.replace(/ /g,'+')+'&display=swap';var t0=setTimeout(res,6000);l.onerror=function(){clearTimeout(t0);res()};document.head.appendChild(l)}
   var t=setTimeout(res,6000);
   (function tryLoad(n){document.fonts.load('40px "'+fm+'"',T).then(function(){if(document.fonts.check('40px "'+fm+'"',T)||n>8){clearTimeout(t);res()}else setTimeout(function(){tryLoad(n+1)},500)}).catch(function(){clearTimeout(t);res()})})(0)}catch(e){res()}})}))}
 function go(){var F=w.NF_FONTS||{};return Promise.all(Object.keys(F).map(function(k){try{var f=new FontFace('FN_'+k,'url('+F[k]+')');return f.load().then(function(x){document.fonts.add(x)}).catch(function(){})}catch(e){return 0}}).concat([web()]))}
 if(w.NF_FONTS)loading=go();
 else loading=new Promise(function(res){var s=document.createElement('script');s.src='names-fonts.js';s.onload=function(){go().then(res)};s.onerror=function(){loading=null;res()};document.head.appendChild(s)});
 return loading}
function fit(c,txt,font,max){c.font=font;var w=c.measureText(txt).width;return w}
function drawOv(c,W,H,a,b,d,fam){
 var big=b||a,small=b?a:'';
 var bs=H*.44*SC;c.font=bs+'px '+fam;var bw=c.measureText(big).width;var mx=W*.74;if(bw>mx){bs*=mx/bw;c.font=bs+'px '+fam;bw=mx}
 var cx=W/2,by=H*(d?.56:.64)-bs*DD*.25;c.textAlign='center';c.fillText(big,cx,by);
 if(small){var ss=bs*.52;c.font=ss+'px '+fam;var sw=c.measureText(small).width,ms=bw*.78;if(sw>ms){ss*=ms/sw;c.font=ss+'px '+fam}
  c.textAlign='right';c.fillText(small,cx+bw*.5,by-bs*(.76+DD*.2))}
 if(d){var ds=bs*.3*DK;c.font=ds+'px '+fam;c.direction='ltr';c.textAlign='center';c.fillText(d,cx,by+bs*(.72+(DK-1)*.12+DD*.4));c.direction='rtl'}
}
function drawSide(c,W,H,a,b,d,fam,wm){
 var sep='و',bs=H*.34*SC;c.font=bs+'px '+fam;var wa=c.measureText(a).width,wb=c.measureText(b).width;
 var ss=bs*.5,wh=bs*1.5;c.font=ss+'px '+fam;var wp=wm==1?wawW(wh):wm==2?0:c.measureText(sep).width,gap=wm==2?bs*.5:wm==1?bs*.22:bs*.3;
 var tot=wa+wb+wp+gap*2,mx=W*.86;if(tot>mx){var k=mx/tot;bs*=k;ss*=k;gap*=k;wa*=k;wb*=k;wp*=k;tot=mx;wh*=k}
 var cx=W/2,by=H*(d?(wm==1?.46:.52):.6),xr=cx+tot/2;
 c.textAlign='right';c.font=bs+'px '+fam;c.fillText(a,xr,by);
 if(wm==1)drawWaw(c,xr-wa-gap-wp/2,by-bs*.27,wh);else if(wm!=2){c.textAlign='center';c.font=ss+'px '+fam;c.fillText(sep,xr-wa-gap-wp/2,by-bs*.1)}
 c.textAlign='right';c.font=bs+'px '+fam;c.fillText(b,xr-wa-gap-wp-gap,by);
 if(d){var ds=bs*.32*DK;c.font=ds+'px '+fam;c.direction='ltr';c.textAlign='center';c.fillText(d,cx,by+bs*((wm==1?.9:.66)+(DK-1)*.14+DD));c.direction='rtl'}
}
function drawStack(c,W,H,a,b,d,fam,wm){
 var bs=H*(wm==1?.22:.26)*SC;c.font=bs+'px '+fam;var m=Math.max(c.measureText(a).width,c.measureText(b).width),mx=W*.72;if(m>mx)bs*=mx/m;
 var pit=(wm==1?2.15:1.25)+DD*.8,cx=W/2,ya=H*(d?(wm==1?.26:.3):(wm==1?.3:.36)),yb=ya+bs*pit;c.textAlign='center';c.font=bs+'px '+fam;c.fillText(a,cx,ya);c.fillText(b,cx,yb);
 if(wm==1)drawWaw(c,cx,ya+bs*(pit/2-.2),bs*1.35);else if(wm!=2){c.font=bs*.42+'px '+fam;c.fillText('و',cx,ya+bs*.62)}
 if(d){c.font=bs*.34*DK+'px '+fam;c.direction='ltr';c.fillText(d,cx,yb+bs*(.62+(DK-1)*.15+DD));c.direction='rtl'}
}
/* o = {a,b,d,f(0-3),l(0-2)} ; opt = {ink,bg} */
function draw(c,W,H,o,opt){
 opt=opt||{};if(opt.bg){c.fillStyle=opt.bg;c.fillRect(0,0,W,H)}
 c.save();c.fillStyle=opt.ink||'#000';c.direction='rtl';c.textBaseline='alphabetic';
 var a=String(o.a||'').trim(),b=String(o.b||'').trim(),d=String(o.d||'').trim();
 if(!a&&!b){c.restore();return}
 var fk=FONTS[Math.max(0,Math.min(FONTS.length-1,o.f|0))][0],fam=WEBF[fk]?'"'+WEBF[fk]+'","FN_ruqaa",serif':'"FN_'+fk+'",serif',l=LAYS[Math.max(0,Math.min(2,o.l|0))][0];
 if(o.e!=null&&isLat(a+' '+b)){var ei=EN[Math.max(0,Math.min(EN.length-1,o.e|0))];drawEn(c,W,H,a,b,d,'"FN_'+ei[0]+'",serif',ei[2],l,o.w==null?0:(o.w|0));c.restore();return}
 var fi0=FONTS[Math.max(0,Math.min(FONTS.length-1,o.f|0))];SC=fi0[2]||1;DD=fi0[3]||0;DK=(o.w==null&&o.n==null)?1:1.8;if(o.n==1&&d)d=indic(d);var wm=o.w==null?0:(o.w|0);
 if(!(a&&b)||l==='ov')drawOv(c,W,H,a,b,d,fam);else if(l==='side')drawSide(c,W,H,a,b,d,fam,wm);else drawStack(c,W,H,a,b,d,fam,wm);
 c.restore()}
function render(o,W,H,opt){var cv=document.createElement('canvas');cv.width=W||1200;cv.height=H||800;draw(cv.getContext('2d'),cv.width,cv.height,o,opt||{bg:'#fff'});return cv}
/* معاينة على صورة الشكل. img: عنصر Image جاهز، fi: رقم الشكل (أو -1 لشكل خاص) */
function onBox(cv,img,fi,o){
 var c=cv.getContext('2d'),W=cv.width,H=cv.height;c.fillStyle='#eee';c.fillRect(0,0,W,H);
 if(img){var s=Math.max(W/img.width,H/img.height),sw=W/s,sh=H/s;c.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,0,0,W,H)}
 var an=ANCH[fi]||{x:.5,y:.5,w:.4,r:0,ink:'#ffffff'};
 var t=render(o,900,600,{ink:an.ink,bg:null}),tw=an.w*W*1.35,th=tw*2/3;
 c.save();c.translate(an.x*W,an.y*H);c.rotate(an.r*Math.PI/180);c.drawImage(t,-tw/2,-th/2,tw,th);c.restore()}
w.NDesign={EN:EN,isLat:isLat,WEBF:WEBF,FONTS:FONTS,LAYS:LAYS,ANCH:ANCH,loadFonts:loadFonts,draw:draw,render:render,onBox:onBox};
})(window);
