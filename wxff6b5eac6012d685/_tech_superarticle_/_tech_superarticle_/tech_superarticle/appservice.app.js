/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx1 || [];
function gz$gwx1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_1
__WXML_GLOBAL__.ops_cached.$gwx1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadingCell'])
Z([3,'adcell'])
Z([[7],[3,'isAdExist']])
Z([3,'ad-area'])
Z([[2,'=='],[[7],[3,'adtype']],[1,1]])
Z([[2,'=='],[[7],[3,'adtype']],[1,2]])
Z([[2,'=='],[[7],[3,'adtype']],[1,3]])
Z([[2,'=='],[[7],[3,'adtype']],[1,4]])
Z([3,'commentCell'])
Z([[2,'?:'],[[7],[3,'author_comment']],[1,true],[1,false]])
Z([3,'toutiao'])
Z([3,'loadMore_line'])
Z([3,'loadMore_loading'])
Z([3,'viewCell'])
Z([[2,'=='],[[7],[3,'ad']],[1,0]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,1]],[1,true],[1,false]])
Z([3,'weui-panel__bd'])
Z([[2,'=='],[[7],[3,'webview']],[1,0]])
Z([[2,'=='],[[7],[3,'webview']],[1,1]])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,2]],[1,true],[1,false]])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'?:'],[[2,'=='],[[7],[3,'type']],[1,3]],[1,true],[1,false]])
Z(z[16])
Z(z[17])
Z(z[18])
Z([[2,'=='],[[7],[3,'ad']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_1
}
__WXML_GLOBAL__.ops_set.$gwx1=z;
__WXML_GLOBAL__.ops_init.$gwx1=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./tech_superarticle/pages/templates/view-cell.wxml'];d_[x[0]]={}
d_[x[0]]["loadingCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadingCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["adcell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':adcell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,2,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',3,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,4,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,5,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(xC,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(xC,hG)
if(_oz(z,7,e,s,gg)){hG.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["commentCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':commentCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,9,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["toutiao"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':toutiao'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["loadMore_line"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadMore_line'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["loadMore_loading"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':loadMore_loading'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["viewCell"]=function(e,s,r,gg){
var z=gz$gwx1_1()
var b=x[0]+':viewCell'
r.wxVkey=b
gg.f=$gdc(f_["./tech_superarticle/pages/templates/view-cell.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,14,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,15,e,s,gg)){xC.wxVkey=1
var cF=_n('view')
_rz(z,cF,'class',16,e,s,gg)
var hG=_v()
_(cF,hG)
if(_oz(z,17,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,18,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(xC,cF)
}
var oD=_v()
_(oB,oD)
if(_oz(z,19,e,s,gg)){oD.wxVkey=1
var cI=_n('view')
_rz(z,cI,'class',20,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,21,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,22,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oD,cI)
}
var fE=_v()
_(oB,fE)
if(_oz(z,23,e,s,gg)){fE.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',24,e,s,gg)
var tM=_v()
_(aL,tM)
if(_oz(z,25,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,26,e,s,gg)){eN.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
_(fE,aL)
}
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
}
else if(_oz(z,27,e,s,gg)){oB.wxVkey=2
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tech_superarticle/pages/templates/view-cell.wxml'] = [$gwx1, './tech_superarticle/pages/templates/view-cell.wxml'];else __wxAppCode__['tech_superarticle/pages/templates/view-cell.wxml'] = $gwx1( './tech_superarticle/pages/templates/view-cell.wxml' );
	