$gwx88_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx88_XC_1 || [];
function gz$gwx88_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx88_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx88_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx88_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx88_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx88_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx88_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx88_XC_1=true;
var x=['./yimei-community/pages/transfer/transfer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx88_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx88_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx88_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yimei-community/pages/transfer/transfer.wxml'] = [$gwx88_XC_1, './yimei-community/pages/transfer/transfer.wxml'];else __wxAppCode__['yimei-community/pages/transfer/transfer.wxml'] = $gwx88_XC_1( './yimei-community/pages/transfer/transfer.wxml' );
	;__wxRoute = "yimei-community/pages/transfer/transfer";__wxRouteBegin = true;__wxAppCurrentFile__="yimei-community/pages/transfer/transfer.js";define("yimei-community/pages/transfer/transfer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../@babel/runtime/helpers/objectWithoutProperties"),o=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=["url","scene"],i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("yimei-community",{privacyMode:!1}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").request,u=/\.(51ping|dianping|meituan)\.com/,l=getApp();c({data:{},onLoad:function(e){var t=this;return o(r().mark((function o(){var c,s,d,p,m,g,h;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,l.accountSDK.getWxIds();case 2:console.log("options:",e),c=decodeURIComponent(e.q),s=t.getParams(c),d=s.url,p=s.scene,m=n(s,a),p?t.getCoinExchangeUrl(s):(g=d&&d.match(/https?:\/\/([-\w.]+)\//))&&g.length&&u.test(g[0])?(h=Object.keys(m).reduce((function(e,t){return"".concat(e,"&").concat(t,"=").concat(m[t])}),""),i.redirectTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(d)).concat(h)})):i.redirectTo({url:"/index/pages/mt/mt"});case 7:case"end":return r.stop()}}),o)})))()},getParams:function(e,r){if(e){var n=e.split("?"),o=n&&n.length&&n[1],a=o&&o.split("&").reduce((function(e,r){var n=r.split("="),o=t(n,2),a=o[0],i=o[1];return e[a]=decodeURIComponent(i),e}),{})||{};return r?a[r]:a}},getCoinExchangeUrl:function(t){var r=this;try{if(Object.keys(t||{}).length<=1&&"coin"===t.scene)return i.showToast({title:"订单id缺失",icon:"none",duration:2e3}),void setTimeout((function(){i.redirectTo({url:"/index/pages/mt/mt"})}),2e3);i.showLoading({title:"加载中"}),s({url:"".concat("https://i.meituan.com","/carnation/campaign/code/joy/doll/machine/redirect"),header:{"Content-Type":"application/json"},data:e(e({envType:2},t),{},{token:l.globalData&&l.globalData.token}),success:function(e){console.log("getCoinExchangeUrl",e);var n=e&&e.data||{},o=n.code,a=n.data,c=n.msg;200===o&&a&&a.orderUrl?"promo"===t.scene?r.getDrawCoupon(a.orderUrl):i.redirectTo({url:a.orderUrl}):(i.hideLoading(),i.showToast({title:c||"系统异常",icon:"none",duration:3e3}),setTimeout((function(){i.redirectTo({url:"/index/pages/mt/mt"})}),3e3))},fail:function(){i.hideLoading(),i.redirectTo({url:"/index/pages/mt/mt"})}})}catch(e){console.log("err",e),i.redirectTo({url:"/index/pages/mt/mt"})}},getDrawCoupon:function(e){var t=this.getParams(e,"weburl")||this.getParams(e,"webUrl"),r=this.getParams(t,"mtShopId");r?s({url:"".concat("https://i.meituan.com","/services/scan/draw"),header:{"Content-Type":"application/json"},method:"POST",data:{shopId:Number(r),token:l.globalData&&l.globalData.token,env:"",codeType:1,subscribe:!0,shopLongId:Number(r),sourceType:0,qrClientType:3},success:function(e){console.log("getDrawCoupon",e)},fail:function(e){console.log("getDrawCouponErr",e)},complete:function(){i.redirectTo({url:e})}}):i.redirectTo({url:e})}});
},{isPage:true,isComponent:true,currentFile:'yimei-community/pages/transfer/transfer.js'});require("yimei-community/pages/transfer/transfer.js");