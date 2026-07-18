$gwx56_XC_119=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_119 || [];
function gz$gwx56_XC_119_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_119_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_119_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_119_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_119_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_119_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_119=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_119=true;
var x=['./shangou/pages/restaurant/restaurant.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_119_1()
var lUKB=_n('tm')
_(r,lUKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_119";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_119();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/pages/restaurant/restaurant.wxml'] = [$gwx56_XC_119, './shangou/pages/restaurant/restaurant.wxml'];else __wxAppCode__['shangou/pages/restaurant/restaurant.wxml'] = $gwx56_XC_119( './shangou/pages/restaurant/restaurant.wxml' );
	;__wxRoute = "shangou/pages/restaurant/restaurant";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/pages/restaurant/restaurant.js";define("shangou/pages/restaurant/restaurant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e(require("../../app.js")),require("../../adapter/index.js")),n=require("../../utils/param.js"),u=require("../../api/index.js"),s=i.wxAPI.redirectTo,o={autoGoNew:function(e){s({url:"".concat("/sub-trade/restaurant/restaurant","?").concat((0,n.setQueryStringNew)(e))})},onLoad:function(e){var i=this;return a(r().mark((function a(){var n;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(r.prev=0,!(e&&Number(e.sg_gather_flag)&&e.hash_id)||e.spu_id){r.next=8;break}return r.next=4,(0,u.getFoodlist)({id:e.hash_id});case 4:n=r.sent,i.autoGoNew(t(t({},e),{},{hash_id:"",spu_id:n.foodlist.length?n.foodlist[0].id:"",sg_gather_flag:n.sg_gather_flag})),r.next=9;break;case 8:i.autoGoNew(e);case 9:r.next=14;break;case 11:r.prev=11,r.t0=r.catch(0),i.autoGoNew(e);case 14:case"end":return r.stop()}}),a,null,[[0,11]])})))()}};(0,i.InitPage)(o);
},{isPage:true,isComponent:true,currentFile:'shangou/pages/restaurant/restaurant.js'});require("shangou/pages/restaurant/restaurant.js");