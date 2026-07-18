$gwx78_XC_107=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_107 || [];
function gz$gwx78_XC_107_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_107_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_107_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_107_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_107_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_107_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_107=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_107=true;
var x=['./ticket/pages/map-middle-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_107_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_107";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_107();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/map-middle-page/index.wxml'] = [$gwx78_XC_107, './ticket/pages/map-middle-page/index.wxml'];else __wxAppCode__['ticket/pages/map-middle-page/index.wxml'] = $gwx78_XC_107( './ticket/pages/map-middle-page/index.wxml' );
	;__wxRoute = "ticket/pages/map-middle-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/map-middle-page/index.js";define("ticket/pages/map-middle-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,n,i,o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,l=u(require("../../common/WXAPI")),r=u(require("../../common/utils/getSceneToken"));function u(e){return e&&e.__esModule?e:{default:e}}function c(){return(c=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e}).apply(this,arguments)}var s=null===(e=global.TripLibs)||void 0===e?void 0:e.qs;(null===(t=global)||void 0===t||null===(n=t.TripLibs)||void 0===n||null===(i=n.owl)||void 0===i?void 0:i.page)({onLoad:function(e){l.default.showLoading({title:"加载中"}),this.init(e)},init:function(e){void 0===e&&(e={});var t=decodeURIComponent(e.paramObj),n=s.parse(t);this.openMap(n)},openMap:function(e){var t=c({},e),n=t.lat,i=t.lng,a=t.title;n&&i&&l.default.getLocation({sceneToken:r.default.poiMapLocateOnce,type:"gcj02",success:function(){o.openLocation({latitude:parseFloat(n),longitude:parseFloat(i),scale:14,name:a||""}),setTimeout((function(){l.default.navigateBack()}),1e3)},fail:function(){l.default.showLoading({title:"获取地理位置信息失败"}),l.default.navigateBack()}})}},a);
},{isPage:true,isComponent:true,currentFile:'ticket/pages/map-middle-page/index.js'});require("ticket/pages/map-middle-page/index.js");