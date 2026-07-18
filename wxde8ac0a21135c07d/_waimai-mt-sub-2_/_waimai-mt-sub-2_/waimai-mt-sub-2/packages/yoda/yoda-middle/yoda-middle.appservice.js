$gwx67_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_76 || [];
function gz$gwx67_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_76=true;
var x=['./waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_76_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.wxml'] = [$gwx67_XC_76, './waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.wxml'] = $gwx67_XC_76( './waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.js";define("waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../waimai-mt/mt-app-adaptor.js"),a=e.wx,t=e.getApp,r=e.getCurrentPages,i=require("../../../../waimai-mt/npm/babel/runtime7_2_0/helpers/interopRequireDefault.js"),n=i(require("../../../../waimai-mt/npm/babel/runtime7_2_0/regenerator/index.js")),o=require("../../../../waimai-mt/npm/wmfe/mp-perf1_0_7-beta_1/index.js"),s=i(require("../../../../waimai-mt/utils/order-risk.js")),u=require("../../../../waimai-mt/utils/mix.js"),d={pageName:"yoda验证",data:{},redirect:!1,requestCode:0,onShow:function(){},onLoad:function(e){var i=a.getStorageSync("yodaOptionsData")||{},o=i.redirect,u=i.redirect_url,d=i.delta,c=i.requestCode,p=i.isPositive,m=void 0!==p&&p;this.redirect=o||!1,this.requestCode=c;var l=u;if(o){var f=l.split("?")[0];["/pages/index/index"].indexOf(f)>=0?a.reLaunch({url:"/pages/index/index"}):["/pages/orders/orders","/pages/mine/mine"].indexOf(f)>=0?a.reLaunch({url:l}):m?a.navigateBack({delta:1}):a.redirectTo({url:l})}else{var g=Object.create(null);g.requestCode=e.requestCode,g.responseCode=e.responseCode,g.status=e.status,t().yodaVerifyData=g;try{a.getStorage({key:"yodaOptionsData",success:function(e){var t;return n.default.async((function(i){for(;;)switch(i.prev=i.next){case 0:if(void 0===e&&(e={}),e){i.next=3;break}return i.abrupt("return");case 3:if(!(void 0===(t=e.data)?{}:t).fromBargain){i.next=20;break}return i.prev=5,i.next=8,n.default.awrap(s.default.verify());case 8:return i.sent,a.removeStorage({key:"yodaOptionsData",complete:function(){var e=r();e[e.length-2].setData({fromYoda:!0}),a.navigateBack({delta:d})}}),i.abrupt("return");case 13:return i.prev=13,i.t0=i.catch(5),this.toast({message:i.t0.message}),a.removeStorage({key:"yodaOptionsData",complete:function(){a.navigateBack({delta:d})}}),i.abrupt("return");case 18:i.next=21;break;case 20:a.removeStorage({key:"yodaOptionsData",complete:function(){a.navigateBack({delta:d})}});case 21:case"end":return i.stop()}}),null,this,[[5,13]])},fail:function(){a.removeStorage({key:"yodaOptionsData",complete:function(){a.navigateBack({delta:d})}})}})}catch(e){a.removeStorage({key:"yodaOptionsData",complete:function(){a.navigateBack({delta:d})}})}}},onHide:function(){},onUnload:function(){}};(0,o.page)(u(d));
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.js'});require("waimai-mt-sub-2/packages/yoda/yoda-middle/yoda-middle.js");