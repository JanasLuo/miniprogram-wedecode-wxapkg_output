$gwx71_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_13 || [];
function gz$gwx71_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_13=true;
var x=['./waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.wxml'] = [$gwx71_XC_13, './waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.wxml'];else __wxAppCode__['waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.wxml'] = $gwx71_XC_13( './waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.wxml' );
	;__wxRoute = "waimai-mt-sub-6/packages/mprn/pages/mprn-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.js";define("waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../waimai-mt/mt-app-adaptor.js"),d=e.Page,u=e.wx,a=require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/objectWithoutPropertiesLoose.js")),i=["lazy_bundle","lazy_module"],t=require("../../../../../waimai-mt/utils/redirParam.js"),o=[{bundle:"waimai_wmmp_poicoupons",module:"default",path:"/static_bundles/my-poi-coupons/my-poi-coupons"},{bundle:"waimai_wmmp_poicoupons",module:"expired",path:"/static_bundles/poi-coupons-expired/poi-coupons-expired"},{bundle:"wxapp_coin",module:"coinDetail",path:"/static_bundles/points-detail/points-detail"},{bundle:"waimai-wmmp-order-address-modify",module:"orderAddressModify",path:"/static_bundles/order-address-modify/orderAddressModify"},{bundle:"mprn-page-order-remark",module:"default",path:"/static_bundles/order-remark/index"},{bundle:"refund",module:"status",path:"/static_bundles/refund-status/index"},{bundle:"refund",module:"appeal",path:"/static_bundles/refund-appeal/index"},{bundle:"wmCommunity",module:"personal",path:"/static_bundles/wmCommunity/pages/personal/index"},{bundle:"wmCommunity",module:"group",path:"/static_bundles/wmCommunity/pages/group/index"},{bundle:"wmCommunity",module:"union",path:"/static_bundles/wmCommunity/pages/union/index"}].reduce((function(e,d){var u=d.bundle+"_"+d.module;return e[u]||(e[u]=d.path),e}),{});d({onLoad:function(e){var d=e.lazy_bundle,n=e.lazy_module,r=void 0===n?"default":n,m=(0,a.default)(e,i),l=o[d+"_"+r];if(l){var s=t(m);return s=s?"?"+s:"",void u.redirectTo({url:""+l+s})}}});
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.js'});require("waimai-mt-sub-6/packages/mprn/pages/mprn-page/index.js");