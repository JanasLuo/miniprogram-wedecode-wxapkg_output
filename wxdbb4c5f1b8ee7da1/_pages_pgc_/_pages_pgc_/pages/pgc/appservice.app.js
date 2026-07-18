/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
function gz$gwx35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_1)return __WXML_GLOBAL__.ops_cached.$gwx35_1
__WXML_GLOBAL__.ops_cached.$gwx35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'news'])
Z([3,'onRedirect'])
Z([3,'container scroll-view-stats'])
Z([a,[3,'/pages/pgc/index?from\x3dpgc\x26videoId\x3d'],[[7],[3,'id']]])
Z([3,'b_movie_d77l0ai1_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'custom',[[8],'video_id',[[7],[3,'id']]]]])
Z([3,'b_movie_d77l0ai1_mv'])
Z([[7],[3,'user']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_1);return __WXML_GLOBAL__.ops_cached.$gwx35_1
}
function gz$gwx35_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_2)return __WXML_GLOBAL__.ops_cached.$gwx35_2
__WXML_GLOBAL__.ops_cached.$gwx35_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stardynamics'])
Z([[7],[3,'starDynamics']])
Z([[7],[3,'simpleStar']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_2);return __WXML_GLOBAL__.ops_cached.$gwx35_2
}
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/pgc/_news.wxml','./pages/pgc/_stardynamics.wxml'];d_[x[0]]={}
d_[x[0]]["news"]=function(e,s,r,gg){
var z=gz$gwx35_1()
var b=x[0]+':news'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pgc/_news.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',1,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx35_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["stardynamics"]=function(e,s,r,gg){
var z=gz$gwx35_2()
var b=x[1]+':stardynamics'
r.wxVkey=b
gg.f=$gdc(f_["./pages/pgc/_stardynamics.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx35_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/_news.wxml'] = [$gwx35, './pages/pgc/_news.wxml'];else __wxAppCode__['pages/pgc/_news.wxml'] = $gwx35( './pages/pgc/_news.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/_stardynamics.wxml'] = [$gwx35, './pages/pgc/_stardynamics.wxml'];else __wxAppCode__['pages/pgc/_stardynamics.wxml'] = $gwx35( './pages/pgc/_stardynamics.wxml' );
	