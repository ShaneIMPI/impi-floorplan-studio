/* ---------- export sheet ---------- */
function loadLogo(){return new Promise(function(res){var src=(isAdmin()&&S.meta.logo)?S.meta.logo:BRAND_LOGO;if(S.logoImg&&S.logoSrc===src)return res(S.logoImg);var im=new Image();im.onload=function(){S.logoImg=im;S.logoSrc=src;res(im)};im.onerror=function(){S.logoImg=null;res(null)};im.src=src})}
function wrapText(c,s,maxW){var words=String(s).split(/\s+/),lines=[],cur='';words.forEach(function(w){var t=cur?cur+' '+w:w;if(c.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t});if(cur)lines.push(cur);return lines}
async function renderSheet(){
 enforceBrand();
 if(document.fonts&&document.fonts.ready)await document.fonts.ready;
 var m=S.meta,P=paperOf(m),kk=Math.min(1.8,Math.max(.85,Math.max(P.w,P.h)/420*(P.w>=P.h?1:.7))),coarse=matchMedia('(pointer:coarse)').matches,ppm=Math.min(200/25.4,Math.sqrt((coarse?16e6:60e6)/(P.w*P.h)),(coarse?4900:14000)/Math.max(P.w,P.h)),W=Math.round(P.w*ppm),H=Math.round(P.h*ppm);
 var cx=document.createElement('canvas');cx.width=W;cx.height=H;var c=cx.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,W,H);
 function mm(v){return v*ppm}
 var brand=await loadBrand(),flogos=[],fl=(isAdmin()&&m.logo?[m.logo]:[]).concat(brand.logos||[]);
  var fhs=[];
  function logoHash(im){var S0=96,cn=document.createElement('canvas');cn.width=S0;cn.height=S0;var g=cn.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,S0,S0);var sc=Math.min(S0/im.width,S0/im.height),dw=im.width*sc,dh=im.height*sc;g.drawImage(im,(S0-dw)/2,(S0-dh)/2,dw,dh);var d=g.getImageData(0,0,S0,S0).data,x0=S0,y0=S0,x1=0,y1=0,x,y;for(y=0;y<S0;y++)for(x=0;x<S0;x++){var i=(y*S0+x)*4;if(d[i]*.3+d[i+1]*.59+d[i+2]*.11<225){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}
   if(x1<=x0||y1<=y0)return null;var k=16,c2=document.createElement('canvas');c2.width=k;c2.height=k;var g2=c2.getContext('2d');g2.fillStyle='#fff';g2.fillRect(0,0,k,k);g2.drawImage(cn,x0,y0,x1-x0+1,y1-y0+1,0,0,k,k);var d2=g2.getImageData(0,0,k,k).data,v=[],s=0,i2;for(i2=0;i2<k*k;i2++){var l=d2[i2*4]*.3+d2[i2*4+1]*.59+d2[i2*4+2]*.11;v.push(l);s+=l}s/=k*k;var r=v.map(function(l){return l<s?1:0});r.ar=(x1-x0+1)/(y1-y0+1);return r}
  for(var fi=0;fi<fl.length;fi++){var fim=await loadImgCached(fl[fi]);if(!fim)continue;
   var dup=false;try{var hh=logoHash(fim);if(hh){fhs.forEach(function(o){var df=0;for(var q=0;q<hh.length;q++)if(hh[q]!==o[q])df++;if(df<=hh.length*.18&&Math.abs(Math.log(hh.ar/o.ar))<.15)dup=true});if(!dup)fhs.push(hh)}}catch(e){}
   if(!dup)flogos.push(fim)}
  var flines=(brand.lines||[]).filter(Boolean);var gat={};S.layers.forEach(function(L){if(L.vis!==false&&L.geo&&L.geo.att)gat[L.geo.att]=1});if(Object.keys(gat).length)flines=flines.concat(['Aerial imagery: '+Object.keys(gat).join('; ')]);var FH=(flogos.length||flines.length)?20*kk:0;
  var M=8,panW=Math.round(88*kk),A={x0:M,y0:M,x1:P.w-M-panW,y1:P.h-M-FH};
 var b=(m.scale==='auto')?(planBounds()||layerBounds()||viewBounds()):((m.extent==='view'&&!m.only)?viewBounds():(objBounds()||layerBounds()||viewBounds()));if(b&&b.left)toast(b.left+' small item'+(b.left===1?'':'s')+' far from the plan '+(b.left===1?'was':'were')+' left off the sheet so the plan fills the page',6000);
 var bw=Math.max(b.x1-b.x0,1),bh=Math.max(b.y1-b.y0,1),inF=FH>0,aw=(A.x1-A.x0)-4-(inF?9:30)*kk,ah=(A.y1-A.y0)-4-(inF?9:30)*kk,N;
 if(m.scale==='auto'){var need=Math.max(bw*1000/aw,bh*1000/ah,1),stp=need<100?5:need<300?10:need<1000?25:need<2000?50:100;N=Math.max(10,Math.ceil(need/stp-1e-9)*stp)}else if(m.scale==='custom')N=Math.max(1,+m.scaleC||500);else N=+m.scale||500;
 var z=ppm*1000/N,ox=mm((A.x0+A.x1)/2)-((b.x0+b.x1)/2)*z,oy=mm((A.y0+A.y1)/2)-((b.y0+b.y1)/2)*z,u=ppm*0.2646*kk;
 c.save();c.beginPath();c.rect(mm(A.x0+1),mm(A.y0+1),mm(A.x1-A.x0-2),mm(A.y1-A.y0-2));c.clip();
 c.setTransform(z,0,0,z,ox,oy);var sv=R;R={z:z,u:u,exp:1};
 if(m.bg&&!m.only)S.layers.forEach(function(L){drawLayer(c,L)});
 var pvb={x0:(mm(A.x0+1)-ox)/z,y0:(mm(A.y0+1)-oy)/z,x1:(mm(A.x1-1)-ox)/z,y1:(mm(A.y1-1)-oy)/z},pgrid=m.scale!=='auto'&&m.gridPrint!==false&&(m.gridMod>0||m.gridShow!==false);
 if(pgrid)drawModuleGrid(c,pvb,m,'lines');
 drawObjs(c);
 if(pgrid)drawModuleGrid(c,pvb,m,'labels');
 R=sv;c.restore();
 c.setTransform(1,0,0,1,0,0);
 var ink='#0f2a43',GOLD='#f2b705',SOFT='#d9e0e6',BAND='#eef2f6',GREEN='#12804a';c.strokeStyle=ink;c.lineWidth=mm(.6);c.strokeRect(mm(M-3),mm(M-3),mm(P.w-2*M+6),mm(P.h-2*M+6));c.fillStyle=GOLD;c.fillRect(mm(M-3),mm(M-3),mm(P.w-2*M+6),mm(1.6*kk));c.strokeStyle='#8795a3';c.lineWidth=mm(.3);c.strokeRect(mm(A.x0),mm(A.y0),mm(A.x1-A.x0),mm(A.y1-A.y0));
 function T(s,x,y,sz,o){o=o||{};c.font=fontStr(mm(sz),o.bold);c.fillStyle=o.col||ink;c.textAlign=o.align||'left';c.textBaseline=o.base||'alphabetic';c.fillText(s,mm(x),mm(y))}
 function line(x0,y0,x1,y1,w,col){c.lineWidth=mm(w||.3);c.strokeStyle=col||ink;c.beginPath();c.moveTo(mm(x0),mm(y0));c.lineTo(mm(x1),mm(y1));c.stroke()}
 /* scale bar and north arrow: in the footer strip when there is one, so the plan gets the whole drawing area */
 var nice=[1,2,5,10,20,25,50,100,200,250,500,1000,2000],L0=nice[0],sbMax=(inF?50:62)*kk;nice.forEach(function(n){if(n*1000/N<=sbMax)L0=n});
 var fpx=P.w-M-panW,sbx=inF?fpx+25*kk:A.x0+7*kk,sby=inF?(P.h-M-FH)+8.6*kk:A.y1-12*kk,sbw=L0*1000/N;
 if(!inF){c.fillStyle='rgba(255,255,255,.88)';c.fillRect(mm(sbx-4*kk),mm(sby-8*kk),mm(sbw+16*kk),mm(18*kk))}
 for(var i=0;i<4;i++){c.fillStyle=i%2?'#fff':ink;c.fillRect(mm(sbx+sbw*i/4),mm(sby),mm(sbw/4),mm(2*kk));}
 c.lineWidth=mm(.3);c.strokeStyle=ink;c.strokeRect(mm(sbx),mm(sby),mm(sbw),mm(2*kk));
 T('0',sbx,sby-1.3*kk,2.5*kk,{align:'center',col:'#33444f'});T(String(L0/2),sbx+sbw/2,sby-1.3*kk,2.5*kk,{align:'center',col:'#33444f'});T(L0+' m',sbx+sbw,sby-1.3*kk,2.5*kk,{align:'center',col:'#33444f'});
 T('SCALE  1 : '+N,sbx,sby+6.6*kk,3*kk,{bold:true});T('@ '+m.paper+' at 100%',sbx,sby+10*kk,2.2*kk,{col:'#5b6b78'});
 var nr=inF?5.2*kk:8*kk,nx=inF?fpx+12*kk:A.x1-14*kk,ny=inF?(P.h-M-FH)+FH/2+1.6*kk:A.y0+16*kk;
 if(!inF){c.fillStyle='rgba(255,255,255,.88)';c.beginPath();c.arc(mm(nx),mm(ny),mm(nr+2),0,TAU);c.fill()}
 c.save();c.translate(mm(nx),mm(ny));c.rotate((m.north||0)*D2R);c.strokeStyle=SOFT;c.lineWidth=mm(.3);c.beginPath();c.arc(0,0,mm(nr*1.02),0,TAU);c.stroke();c.fillStyle=ink;c.beginPath();c.moveTo(0,-mm(nr));c.lineTo(mm(nr*.45),mm(nr*.7));c.lineTo(0,mm(nr*.3));c.closePath();c.fill();c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=mm(.3);c.beginPath();c.moveTo(0,-mm(nr));c.lineTo(-mm(nr*.45),mm(nr*.7));c.lineTo(0,mm(nr*.3));c.closePath();c.fill();c.stroke();
 c.font=fontStr(mm(3*kk),true);c.fillStyle=ink;c.textAlign='center';c.textBaseline='alphabetic';c.fillText('N',0,-mm(nr+1.2*kk));c.restore();
 /* panel */
 var px0=P.w-M-panW,px1=P.w-M,pw=panW,y=M;
 c.lineWidth=mm(.4);c.strokeStyle=ink;c.strokeRect(mm(px0),mm(M),mm(pw),mm(P.h-2*M-FH));
 var elog=await loadImgCached(m.eventLogo),lh=elog?34*kk:0;
 if(elog){var sc=Math.min((pw-10)/elog.width,(lh-6)/elog.height),lw2=elog.width*sc,lh2=elog.height*sc;c.drawImage(elog,mm(px0+pw/2-lw2/2),mm(y+lh/2-lh2/2),mm(lw2),mm(lh2));y+=lh;line(px0,y,px1,y,.4)}
 var tbY=y,tbTitle=(m.evac?((m.only&&layoutOf(m.only))?'EMERGENCY EVACUATION – '+layoutOf(m.only).name:'EMERGENCY EVACUATION PLAN'):((m.only&&layoutOf(m.only))?layoutOf(m.only).name+' – internal layout':(m.title||'SITE & FLOOR PLAN')));
 c.font=fontStr(mm(6.4*kk),true);var tbEl=wrapText(c,m.event||'',mm(pw-8)).slice(0,3),tbH=14*kk+Math.max(1,tbEl.length)*7.4*kk+1*kk;
 c.fillStyle=ink;c.fillRect(mm(px0),mm(tbY),mm(pw),mm(tbH));c.fillStyle=GOLD;c.fillRect(mm(px0),mm(tbY),mm(1.8*kk),mm(tbH));
 T((m.evac?((m.only&&layoutOf(m.only))?'EMERGENCY EVACUATION – '+layoutOf(m.only).name:'EMERGENCY EVACUATION PLAN'):((m.only&&layoutOf(m.only))?layoutOf(m.only).name+' – internal layout':(m.title||'SITE & FLOOR PLAN'))),px0+5.5*kk,y+6.2*kk,3*kk,{col:GOLD,bold:true});
 c.font=fontStr(mm(6.4*kk),true);var el=wrapText(c,m.event||'',mm(pw-8)).slice(0,3);el.forEach(function(s,i){T(s,px0+5.5*kk,y+14*kk+i*7.4*kk,6.4*kk,{bold:true,col:'#ffffff'})});
 y+=14*kk+Math.max(1,el.length)*7.4*kk+1*kk;
 var tmS=(m.tstart||m.tend)?((m.tstart||'')+(m.tend?' – '+m.tend:'')):'',attS=(+m.attend>0)?Math.round(+m.attend).toLocaleString('en-ZA'):'',rows=[['Venue',m.venue],['Client',m.client],['Date',m.date]].concat(tmS?[['Event times',tmS]]:[]).concat(attS?[['Exp. attendance',attS]]:[]).concat([['Revision',m.rev],['Drawn by',m.drawn],['Ref no.',m.ref],['Sheet',m.paper+'  ·  1 : '+N]]).concat(pgrid&&(m.gridMod>0||m.gridShow!==false)?[['Grid',(m.gridMod>0?m.gridMod+' m module':'')+((m.gridMinor===undefined?1:m.gridMinor)>0&&m.gridShow!==false?(m.gridMod>0?' · ':'')+(m.gridMinor===undefined?1:m.gridMinor)+' m lines':'')]]:[]),rh=5.3*kk;
 rows.forEach(function(r,i){if(i%2===0){c.fillStyle='#f7f9fb';c.fillRect(mm(px0+.2),mm(y),mm(pw-.4),mm(rh))}T(r[0],px0+4,y+rh*.68,2.3*kk,{col:'#5b6b78'});c.font=fontStr(mm(3*kk),true);var v=String(r[1]||''),sz=3*kk;while(c.measureText(v).width>mm(pw-30*kk)&&sz>1.8*kk){sz-=.2*kk;c.font=fontStr(mm(sz),true)}T(v,px0+26*kk,y+rh*.68,sz,{bold:true});y+=rh;line(px0,y,px1,y,.12,SOFT)});
 var CL=m.crowd===false?[]:crowdLines();if(!m.only&&legendData().length>20)CL=CL.filter(function(r){return !(/^ {3}/.test(r[0])&&r[0].indexOf('Open ground')<0&&r[0].indexOf('Calculated')<0)});
 if(CL.length){y+=1;c.fillStyle=BAND;c.fillRect(mm(px0+.2),mm(y),mm(pw-.4),mm(7*kk));c.fillStyle=GOLD;c.fillRect(mm(px0+.2),mm(y),mm(1.8*kk),mm(7*kk));T(m.only?'CAPACITY OF THIS STRUCTURE':'CROWD & CAPACITY',px0+5.5*kk,y+4.9*kk,3.2*kk,{bold:true});y+=8.4*kk;var crh=4.6*kk;
  CL.forEach(function(r){var sz=2.5*kk;c.font=fontStr(mm(sz),false);var nm2=r[0];var cmx=(r[1]===''?pw-8:pw-34*kk);while(c.measureText(nm2).width>mm(cmx)&&nm2.length>6)nm2=nm2.slice(0,-2);
   T(nm2,px0+4,y+crh*.68,sz,{col:'#33444f'});if(r[1]!==''){c.font=fontStr(mm(2.7*kk),true);var vv=String(r[1]),vs=2.7*kk;while(c.measureText(vv).width>mm(pw*.52)&&vs>1.5*kk){vs-=.1*kk;c.font=fontStr(mm(vs),true)}T(vv,px1-4,y+crh*.68,vs,{bold:true,align:'right',col:r[2]||(/\bOK$/.test(vv)?GREEN:ink)})}y+=crh});
  line(px0,y,px1,y,.12,SOFT)}
 y+=1.5;c.fillStyle=BAND;c.fillRect(mm(px0+.2),mm(y),mm(pw-.4),mm(7.4*kk));c.fillStyle=GOLD;c.fillRect(mm(px0+.2),mm(y),mm(1.8*kk),mm(7.4*kk));T('LEGEND',px0+5.5*kk,y+5.1*kk,3.4*kk,{bold:true});y+=9*kk;
 var sat=S.layers.some(function(l){return l.vis&&l.kind==='sat'})&&m.bg;
 var note='All dimensions in metres. Scale applies only when printed at '+m.paper+' at 100%; otherwise use the scale bar. Indicative layout for approval purposes: verify on site before setting out.'+(m.showFront!==false?' Orange edge = front of the structure.':'')+(m.evac?' Evacuation routes are indicative (shortest clear walking path to the nearest exit): confirm exit widths, travel distances and capacity against the approved event safety plan.':'')+(sat?' Aerial imagery © Google and/or third parties.':'');
 c.font=fontStr(mm(2.2*kk),false);var noteL=wrapText(c,note,mm(pw-8)).slice(0,7);
 var bottomH=Math.max(16*kk,(noteL.length*3.1+10)*kk),avail=(P.h-M-FH)-bottomH-y-1.5*kk,LD=legendData();
 /* legend: biggest readable text that fits; up to 3 balanced columns, split kept contiguous (so categories stay grouped).
    If even the smallest font / most columns can't fit everything, the list is trimmed and a "+N more" line is
    shown instead of letting rows spill into the note/footer below. */
 var lay=null,ibL=6*kk,dropped=0;
 function measureFor(fs,cc,list,force){var nsz=fs*kk,cw=(pw-6)/cc,ml=1,hs=[],ls=[],qb=[];
  list.forEach(function(e){c.font=fontStr(mm(nsz),true);var qw=c.measureText(e.q).width/ppm,twIn=cw-ibL*.78-4-qw-2.5,twFull=cw-ibL*.78-4-2.5;
   c.font=fontStr(mm(nsz),false);
   if(twIn>=10*kk){
    var l=wrapText(c,e.name,mm(twIn));if(l.length>2){if(!force)ml=9;else{l=l.slice(0,2);var s=l[1];while(c.measureText(s+'…').width>mm(twIn)&&s.length>2)s=s.slice(0,-1);l[1]=s+'…'}}
    ml=Math.max(ml,l.length);ls.push(l);qb.push(false);hs.push(Math.max(nsz*1.2+1.5*kk,l.length*nsz*1.2+1.8*kk))
   }else{
    /* not enough room beside the quantity at this column width: wrap the name across the full column
       and put the quantity on its own line underneath, instead of letting the two collide */
    var l2=wrapText(c,e.name,mm(twFull));if(l2.length>2){if(!force)ml=9;else{l2=l2.slice(0,2);var s2=l2[1];while(c.measureText(s2+'…').width>mm(twFull)&&s2.length>2)s2=s2.slice(0,-1);l2[1]=s2+'…'}}
    ml=Math.max(ml,l2.length+1);ls.push(l2);qb.push(true);hs.push((l2.length+1)*nsz*1.2+1.8*kk)
   }});
  return {nsz:nsz,cw:cw,ml:ml,hs:hs,ls:ls,qb:qb}}
 function splitCols(hs,cc){var n=hs.length,pre=[0],i;for(i=0;i<n;i++)pre.push(pre[i]+hs[i]);
  if(cc===1)return {splits:[],H:pre[n]};
  if(cc===2){var sa=n,bh=pre[n];for(i=0;i<=n;i++){var h=Math.max(pre[i],pre[n]-pre[i]);if(h<bh){bh=h;sa=i}}return {splits:[sa],H:bh}}
  var bh=pre[n],s1=0,s2=n,a,b;for(a=0;a<=n;a++)for(b=a;b<=n;b++){var h=Math.max(pre[a],pre[b]-pre[a],pre[n]-pre[b]);if(h<bh){bh=h;s1=a;s2=b}}
  return {splits:[s1,s2],H:bh}}
 function tryLay(fs,cc,list,force){var ms=measureFor(fs,cc,list,force);if(ms.ml>2&&!force)return null;
  var sp=splitCols(ms.hs,cc);if(!force&&sp.H>avail)return null;
  return {nsz:ms.nsz,cc:cc,cw:ms.cw,hs:ms.hs,ls:ms.ls,qb:ms.qb,splits:sp.splits,H:sp.H}}
 for(var fs0=3.8;fs0>=1.5&&!lay;fs0-=.1)for(var cc0=1;cc0<=3&&!lay;cc0++)lay=tryLay(fs0,cc0,LD,false);
 var LD2=LD;
 if(!lay){lay=tryLay(1.5,3,LD2,true);
  while(lay&&lay.H>avail&&LD2.length>4){LD2=LD2.slice(0,-1);dropped++;lay=tryLay(1.5,3,LD2,true)}}
 if(lay&&LD2.length){var yc=[y,y,y],bounds=[0].concat(lay.splits).concat([LD2.length]),ibU=Math.min(ibL,Math.min.apply(null,lay.hs)-.8*kk);
  c.save();c.beginPath();c.rect(mm(px0),mm(y),mm(pw),mm(avail));c.clip();
  for(var ci=0;ci<lay.cc;ci++){var from=bounds[ci],to=bounds[ci+1],ex=px0+3+ci*lay.cw;
   for(var i=from;i<to;i++){var e=LD2[i],h=lay.hs[i],ey=yc[ci],mid=ey+h/2;yc[ci]+=h;
    var sv2=R;iconDraw(c,e,mm(ex+ibL/2+.5),mm(mid),mm(ibU),ppm*0.2646*kk*.7);R=sv2;
    var ln=lay.ls[i],qb=lay.qb[i],nl2=ln.length+(qb?1:0);
    ln.forEach(function(s,j){T(s,ex+ibL+2.5,mid+(j-(nl2-1)/2)*lay.nsz*1.2+lay.nsz*.34,lay.nsz)});
    if(qb)T(e.q,ex+lay.cw-2,mid+(ln.length-(nl2-1)/2)*lay.nsz*1.2+lay.nsz*.34,lay.nsz,{align:'right',bold:true,col:'#22313d'});
    else T(e.q,ex+lay.cw-2,mid+lay.nsz*.34,lay.nsz,{align:'right',bold:true,col:'#22313d'});
    if(i<to-1)line(ex,ey,ex+lay.cw-3,ey,.1,SOFT)}}
  c.restore();
  if(dropped){var mci=0;for(var k4=1;k4<lay.cc;k4++)if(yc[k4]<yc[mci])mci=k4;
   T('+'+dropped+' more item'+(dropped>1?'s':'')+' — full list in the app',px0+3+mci*lay.cw,Math.min(yc[mci]+lay.nsz*1.1,y+avail-1*kk),Math.max(1.8*kk,lay.nsz*.85),{col:'#5b6b78'})}}
 var by=P.h-M-FH-bottomH;line(px0,by,px1,by,.4);
 c.font=fontStr(mm(2.2*kk),false);
 c.fillStyle='#33444f';noteL.forEach(function(s,i){c.textAlign='left';c.textBaseline='alphabetic';c.fillText(s,mm(px0+4),mm(by+5*kk+i*3.1*kk))});
 T((m.ref||'')+'  ·  Rev '+m.rev,px0+4,P.h-M-FH-3*kk,2.2*kk,{bold:true});
  if(FH>0){
   var fy=P.h-M-FH;line(M,fy,P.w-M,fy,.4);line(fpx,fy,fpx,fy+FH+3,.4);
   var lx=M+4,lhh=FH-6;
   flogos.slice(0,5).forEach(function(im){var scl=Math.min(lhh/im.height,(P.w*.12)/im.width),w1=im.width*scl,h1=im.height*scl;c.drawImage(im,mm(lx),mm(fy+FH/2-h1/2),mm(w1),mm(h1));lx+=w1+5});
   var tx=lx+(flogos.length?3:0),tw1=(fpx-4)-tx,nl=Math.min(4,flines.length);
   if(nl&&tw1>40){var fs=Math.min(3*kk,(FH-4)/(nl*1.35));flines.slice(0,4).forEach(function(ln,i){var sz=fs;c.font=fontStr(mm(sz),i===0);while(c.measureText(ln).width>mm(tw1)&&sz>1.4){sz-=.1;c.font=fontStr(mm(sz),i===0)}T(ln,tx,fy+FH/2-(nl-1)*fs*.675+i*fs*1.35+fs*.34,sz,{bold:i===0,col:i===0?ink:'#33444f'})})}
  }
 /* watermark (optional, off by default) */
 if(m.watermark){ c.save();c.globalAlpha=.075;c.fillStyle='#0b3d6b';var wt=((m.company||'')+'  ·  '+(m.ref||'')).toUpperCase(),wsz=mm(6.5*kk);c.font=fontStr(wsz,true);c.textAlign='center';c.textBaseline='middle';
 var tw0=c.measureText(wt).width,stepX=tw0+mm(40*kk),stepY=mm(42*kk);c.translate(W/2,H/2);c.rotate(-28*D2R);
 for(var yy=-H;yy<H;yy+=stepY){var off=(Math.round(yy/stepY)%2)*stepX/2;for(var xx=-W-stepX;xx<W+stepX;xx+=stepX)c.fillText(wt,xx+off,yy)}
 c.restore();}
 return {canvas:cx,N:N,P:P};
}
async function exportSheet(kind){
 if(!S.objs.length&&!S.layers.length){toast('Draw something first');return}
 toast('Rendering sheet…',8000);
 try{
  var r=await renderSheet(),name=(S.meta.event||'plan').replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'_')+'_'+S.meta.ref+'_Rev'+S.meta.rev+((S.meta.only&&layoutOf(S.meta.only))?'_'+layoutOf(S.meta.only).name.replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'_'):'');
  var blob;
  if(kind==='pdf'){var jsPDF=window.jspdf&&window.jspdf.jsPDF;if(!jsPDF)throw new Error('PDF library did not load. Try PNG export.');var pdf=new jsPDF({orientation:r.P.w>=r.P.h?'landscape':'portrait',unit:'mm',format:[r.P.w,r.P.h]});pdf.addImage(r.canvas.toDataURL('image/jpeg',.93),'JPEG',0,0,r.P.w,r.P.h,undefined,'FAST');pdf.setProperties({title:(S.meta.event||'')+' – '+S.meta.title,author:S.meta.company,subject:'Ref '+S.meta.ref});blob=pdf.output('blob');name+='.pdf'}
  else{blob=await new Promise(function(res){r.canvas.toBlob(res,'image/png')});name+='.png'}
  var ok=await download(name,blob);
  if(!ok){var url=r.canvas.toDataURL('image/jpeg',.9);box('<h3>Your sheet is ready</h3><p class="note">Saving to a file is not available here. Press and hold the image to save or share it, or use your browser menu.</p><img alt="Rendered plan sheet" src="'+url+'">')}
  else toast('1 : '+r.N+' on '+S.meta.paper+' — saved')
 }catch(err){toast(err.message||'Export failed',5000)}
}
$('#bExport').onclick=function(){S.tab='sheet';openPanel();if(!matchMedia('(max-width:820px)').matches)renderPanel()};


