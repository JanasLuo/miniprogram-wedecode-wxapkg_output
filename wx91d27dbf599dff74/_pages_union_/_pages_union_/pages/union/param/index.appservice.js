$gwx34_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_5 || [];
function gz$gwx34_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_5=true;
var x=['./pages/union/param/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/union/param/index.wxml'] = [$gwx34_XC_5, './pages/union/param/index.wxml'];else __wxAppCode__['pages/union/param/index.wxml'] = $gwx34_XC_5( './pages/union/param/index.wxml' );
	;__wxRoute = "pages/union/param/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/union/param/index.js";define("pages/union/param/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var r={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r.default=e,r}var r=e(require("../core/common/pay_util/payUtil.js")),n=e(require("../core/common/navigator.js")),o=require("../core/npm_base/cookie/index.js"),t=require("../core/utils/common.js"),i=require("../core/common/fe_report/drasdk.js");Page({onLoad:function(e){(0,i.draCustomPerfReport)({path:"pages/union/param/index"}),(0,o.initCookie)(),wx.showToast({title:"正在加载...",icon:"loading",duration:1e4,mask:!0}),console.log("【H5唤起联盟页】-> 初始化参数:",e);var r=this.checkRedirectUrl(e);console.log("【H5唤起联盟页】-> 跳转目标:",r),console.log("【H5唤起联盟页】-> 写入unpl的长度:",e.unpl&&e.unpl.length),this.setUnpl(e.unpl);var t=this.getRedirectParams(e);n.goto(r,t,"redirectTo")},checkRedirectUrl:function(e){var r=(0,t.getIndependentScene)();return(e.ignoreScene||1167==r)&&(e.unpl&&e.returnUrl||e.returnUrl)?decodeURIComponent(e.returnUrl):"/pages/index/index"},getRedirectParams:function(e){var r={};return["utm_source","utm_campaign","utm_medium","utm_term","active"].forEach(function(n){e[n]&&(r[n]=e[n])}),r},setUnpl:function(e){r.setUnpl([{unpl:e}])}});
},{isPage:true,isComponent:true,currentFile:'pages/union/param/index.js'});require("pages/union/param/index.js");