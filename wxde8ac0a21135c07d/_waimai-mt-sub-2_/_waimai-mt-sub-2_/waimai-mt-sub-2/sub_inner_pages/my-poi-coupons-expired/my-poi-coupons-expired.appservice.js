$gwx67_XC_112=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_112 || [];
function gz$gwx67_XC_112_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_112_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_112_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_112_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_112_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_112_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_112=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_112=true;
var x=['./waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_112_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_112";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_112();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.wxml'] = [$gwx67_XC_112, './waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.wxml'];else __wxAppCode__['waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.wxml'] = $gwx67_XC_112( './waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.wxml' );
	;__wxRoute = "waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.js";define("waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../waimai-mt/mt-app-adaptor.js"),a=e.Page,t=e.wx,i=(0,e.getApp)().store.getState().dev.env,o="https://i.waimai.meituan.com";"qa"===i?o="https://i.waimai.test.sankuai.com":"st"===i&&(o="https://i.waimai.st.meituan.com");var p=o+"/shooter/coupon/h5/invalid-coupon?page_from=1&wxapp_force_loc=1&used_pay_scene=1&wxapp_force_login=1";a({onLoad:function(){t.redirectTo({url:"/pages/web-view/web-view?isHideShareMenu=1&type=DIRECT&webviewUrl="+encodeURIComponent(p)})}});
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.js'});require("waimai-mt-sub-2/sub_inner_pages/my-poi-coupons-expired/my-poi-coupons-expired.js");