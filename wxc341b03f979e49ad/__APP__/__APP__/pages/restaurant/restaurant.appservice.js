$gwx_XC_128=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_128 || [];
function gz$gwx_XC_128_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_128_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_128_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_128_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_128_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_128_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_128=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_128=true;
var x=['./pages/restaurant/restaurant.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_128_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_128";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_128();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/restaurant/restaurant.wxml'] = [$gwx_XC_128, './pages/restaurant/restaurant.wxml'];else __wxAppCode__['pages/restaurant/restaurant.wxml'] = $gwx_XC_128( './pages/restaurant/restaurant.wxml' );
	;__wxRoute = "pages/restaurant/restaurant";__wxRouteBegin = true;__wxAppCurrentFile__="pages/restaurant/restaurant.js";define("pages/restaurant/restaurant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../adapter/index.js"),n=require("../../utils/param.js"),s=require("../../api/index.js"),i=a.wxAPI.redirectTo,u={autoGoNew:function(e){i({url:"".concat("/sub-trade/restaurant/restaurant","?").concat((0,n.setQueryStringNew)(e))})},onLoad:function(a){var n=this;return t(e().mark((function t(){var i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,!(a&&Number(a.sg_gather_flag)&&a.hash_id)||a.spu_id){e.next=8;break}return e.next=4,(0,s.getFoodlist)({id:a.hash_id});case 4:i=e.sent,n.autoGoNew(r(r({},a),{},{hash_id:"",spu_id:i.foodlist.length?i.foodlist[0].id:"",sg_gather_flag:i.sg_gather_flag})),e.next=9;break;case 8:n.autoGoNew(a);case 9:e.next=14;break;case 11:e.prev=11,e.t0=e.catch(0),n.autoGoNew(a);case 14:case"end":return e.stop()}}),t,null,[[0,11]])})))()}};(0,a.InitPage)(u);
},{isPage:true,isComponent:true,currentFile:'pages/restaurant/restaurant.js'});require("pages/restaurant/restaurant.js");