$gwx29_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_83 || [];
function gz$gwx29_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'addCustomPerformance'])
Z([3,'handleLogin'])
Z([3,'real-filter-content'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_83=true;
var x=['./zhenguo/subpackage/products/laputa-filter-mt-proxy/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_83_1()
var bGW=_mz(z,'laputa-filter',['bind:add-custom-performance',0,'bind:handle-login',1,'id',1],[],e,s,gg)
_(r,bGW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/subpackage/products/laputa-filter-mt-proxy/index.wxml'] = [$gwx29_XC_83, './zhenguo/subpackage/products/laputa-filter-mt-proxy/index.wxml'];else __wxAppCode__['zhenguo/subpackage/products/laputa-filter-mt-proxy/index.wxml'] = $gwx29_XC_83( './zhenguo/subpackage/products/laputa-filter-mt-proxy/index.wxml' );
	;__wxRoute = "zhenguo/subpackage/products/laputa-filter-mt-proxy/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/subpackage/products/laputa-filter-mt-proxy/index.js";define("zhenguo/subpackage/products/laputa-filter-mt-proxy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,n=require("../../../npm/core/config.js"),o=require("../../../helpers/performanceReport");function t(){return(t=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var o=arguments[n];for(var t in o)Object.prototype.hasOwnProperty.call(o,t)&&(e[t]=o[t])}return e}).apply(this,arguments)}e({properties:{options:{type:Object,value:{}},customPerformance:{type:Array,value:[]}},lifetimes:{attached:function(){this.realPage=this.selectComponent("#real-filter-content"),this.realPage.onLoad(t({},this.properties.options||{},{isPrefetch:1,isIndependentMode:!0})),this.realPage.onShow()},detached:function(){var e,n;null===(e=this.realPage)||void 0===e||null===(n=e.onUnload)||void 0===n||n.call(e)}},pageLifetimes:{show:function(){var e,n;null===(e=this.realPage)||void 0===e||null===(n=e.onShow)||void 0===n||n.call(e)},ready:function(){var e,n;null===(e=this.realPage)||void 0===e||null===(n=e.onReady)||void 0===n||n.call(e)},hide:function(){var e,n;null===(e=this.realPage)||void 0===e||null===(n=e.onHide)||void 0===n||n.call(e)}},methods:{handleLogin:function(){var e,o;null===(e=(o=(0,n.getAppIndependentData)()).reloadPromotionPage)||void 0===e||e.call(o)},onShareAppMessage:function(){var e,n;return null===(e=this.realPage)||void 0===e||null===(n=e.onShareAppMessage)||void 0===n?void 0:n.call(e)},addCustomPerformance:function(){var e;null!==(e=this.properties.customPerformance)&&void 0!==e&&e.length&&this.properties.customPerformance.forEach((function(e){var n=e||{},t=n.name,r=function(e,n){if(null==e)return{};var o,t,r={},a=Object.keys(e);for(t=0;t<a.length;t++)o=a[t],n.indexOf(o)>=0||(r[o]=e[o]);return r}(n,["name"]);t&&(0,o.addPoint)(t,r)}))}}});
},{isPage:true,isComponent:true,currentFile:'zhenguo/subpackage/products/laputa-filter-mt-proxy/index.js'});require("zhenguo/subpackage/products/laputa-filter-mt-proxy/index.js");