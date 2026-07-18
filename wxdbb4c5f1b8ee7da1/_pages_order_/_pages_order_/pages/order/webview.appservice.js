$gwx8_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_23 || [];
function gz$gwx8_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_23=true;
var x=['./pages/order/webview.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_23_1()
var x3Q=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
x3Q.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/webview.wxml'] = [$gwx8_XC_23, './pages/order/webview.wxml'];else __wxAppCode__['pages/order/webview.wxml'] = $gwx8_XC_23( './pages/order/webview.wxml' );
	;__wxRoute = "pages/order/webview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/webview.js";define("pages/order/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=function(t,r){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,r){var e=[],n=!0,i=!1,a=void 0;try{for(var o,u=t[Symbol.iterator]();!(n=(o=u.next()).done)&&(e.push(o.value),!r||e.length!==r);n=!0);}catch(t){i=!0,a=t}finally{try{!n&&u.return&&u.return()}finally{if(i)throw a}}return e}(t,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=requirePlugin("mini-activity");Page({data:{src:""},onLoad:function(e){var n=decodeURIComponent(e.url).split("?"),i=t(n,2),a=i[0],o=i[1],u={};o&&(u=o.split("&").reduce((function(r,e){var n=e.split("="),i=t(n,2),a=i[0],o=i[1];return r[a]=o,r}),{}));var l=a.split("/"),c=l[0]+"//"+l[2],s=r.getActivityUrl({domain:c,appKey:u.appKey,adslotId:u.adslotId});this.setData({src:s})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/webview.js'});require("pages/order/webview.js");