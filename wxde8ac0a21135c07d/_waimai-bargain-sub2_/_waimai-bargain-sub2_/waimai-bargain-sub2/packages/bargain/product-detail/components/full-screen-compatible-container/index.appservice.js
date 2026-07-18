$gwx47_XC_75=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_75 || [];
function gz$gwx47_XC_75_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_75_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_75_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_75_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_75_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_75_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_75=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_75=true;
var x=['./waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_75_1()
var o69=_n('slot')
_(r,o69)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_75";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_75();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.wxml'] = [$gwx47_XC_75, './waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.wxml'] = $gwx47_XC_75( './waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.js";define("waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js"),n=require("../../../../../../waimai-bargain-sub1/npm/promise-polyfill/promise.js"),i=require("../../../../../../waimai-bargain-sub1/utils/ipx.js");(0,r.baseComponent)({options:{multipleSlots:!0},properties:{containerStyle:{type:String,default:""}},data:{isFullScreen:i(),styleCompatFullScreen:i()?"padding-bottom:40rpx;":""},methods:{getLayoutInfo:function(){var e=this;return new n((function(t){e.createSelectorQuery().select(".full-screen-compatible-container").boundingClientRect((function(e){var r={height:e&&e.height?"".concat(e.height,"px"):"60px"};t(r)})).exec()}))}},attached:function(){var r=this;return t(e().mark((function t(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getLayoutInfo();case 2:n=e.sent,r.triggerEvent("onLayoutConfirmed",n);case 4:case"end":return e.stop()}}),t)})))()}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.js'});require("waimai-bargain-sub2/packages/bargain/product-detail/components/full-screen-compatible-container/index.js");