$gwx78_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_97 || [];
function gz$gwx78_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_97=true;
var x=['./ticket/pages/hotel-package/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_97_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/hotel-package/index.wxml'] = [$gwx78_XC_97, './ticket/pages/hotel-package/index.wxml'];else __wxAppCode__['ticket/pages/hotel-package/index.wxml'] = $gwx78_XC_97( './ticket/pages/hotel-package/index.wxml' );
	;__wxRoute = "ticket/pages/hotel-package/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/hotel-package/index.js";define("ticket/pages/hotel-package/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,o,t,a,r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),n=c(require("../../common/WXAPI")),i=c(require("../../controller/index")),d=c(require("../../common/fetch/request")),u=require("./mge");function c(e){return e&&e.__esModule?e:{default:e}}function l(){return(l=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var t=arguments[o];for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(e[a]=t[a])}return e}).apply(this,arguments)}var s=i.default.getInstance(),p=null===(e=global.TripLibs)||void 0===e?void 0:e.qs;(null===(o=global)||void 0===o||null===(t=o.TripLibs)||void 0===t||null===(a=t.owl)||void 0===a?void 0:a.page)({onLoad:function(e){this.init(e),(0,u.pv)()},submitPromise:function(e,o,t){return new Promise((function(a,r){d.default.loading(!0).stream(!1).post("hotelPackageBuySubmitAPI",o,e,t).then((function(e){a(e)}),(function(e){r(e)}))}))},continuePayPromise:function(e,o,t){return new Promise((function(a,r){d.default.loading(!0).stream(!1).get("hotelPackageContinueBuySubmitAPI",o,e,t).then((function(e){a(e)}),(function(e){r(e)}))}))},firstPay:function(e){var o=decodeURIComponent(e),t=JSON.parse(o),a=t.pageQuery,i=t.requestBody,d=s.get("$user"),c=d.userId,f=d.token,g=d.openId,m=a.packageId,h=s.get("globalData").wechatAppId,I=s.get("source");a.source="weChat_dp"===I?"dp":"mt",a.app_name=I,a.supportDowngrade=!0,i.supportDowngrade=!0,this.submitPromise({token:f},l({},i,{goodsTag:"mt_ticket",openId:g,userId:c,token:f,wechatAppId:h},{packageId:m}),a).then((function(e){if(n.default.showLoading({mask:!0}),e&&e.error&&e.error.code){if("2010".indexOf(e.error.code)>-1)return void r.showModal({title:e.error.message||"系统异常请稍后重试!",confirm:function(){n.default.navigateBack()}});if("2012".indexOf(e.error.code)>-1)return n.default.hideLoading(),void n.default.showModal({title:e.error.message||"系统异常请稍后重试!",confirm:function(){n.default.navigateBack()}})}if(e.error)return n.default.hideLoading(),void n.default.showModal({title:e.error&&e.error.message||"系统异常请稍后重试!",confirm:function(){n.default.navigateBack()}});r.showLoading({title:"订单提交中..."});var o=e.data,t=o.orderId;(0,u.hotelOrderBo)({orderId:t,dealId:a.dealId,packageId:a.packageId}),o.returnUrl="https://i.meituan.com/awp/h5/trip/result/hotel-package/index.html?orderId="+t+"&source="+a.source+"&bookable="+a.bookable;var i=l({},o,o.weChatPayModel);i.package=i.packageValue,i.orderId?n.default.redirectTo({url:"/pages/wxpay-middle-page/index?paramObj="+encodeURIComponent(p.stringify(i))}):n.default.showModal({title:"参数不完整",confirm:function(){n.default.navigateBack()}})}),(function(e){console.log(e)}))},continuePay:function(e){var o=decodeURIComponent(e),t=JSON.parse(o),a=s.get("$user"),i=a.userId,d=a.token,u=a.openId,c=s.get("globalData").wechatAppId,f=s.get("source");t.source="weChat_dp"===f?"dp":"mt",t.app_name=f;var g=t.returnUrl;t.supportDowngrade=!0,this.continuePayPromise({token:d},l({},t,{goodsTag:"mt_ticket",openId:u,userId:i,token:d,wechatAppId:c}),t).then((function(e){if(console.log(e),e&&e.error&&e.error.message)n.default.showModal({title:e.error.message||"系统异常请稍后重试!",confirm:function(){n.default.navigateBack()}});else if(e&&0===e.code){var o=e.data;r.showLoading({title:"订单提交中..."});var t=l({},o,o.weChatPayModel,{returnUrl:g});t.package=t.packageValue,t.orderId?n.default.redirectTo({url:"/pages/wxpay-middle-page/index?paramObj="+encodeURIComponent(p.stringify(t))}):r.showModal({title:"参数不完整",success:function(e){e.confirm&&r.navigateBack()}})}}),(function(e){console.log(e)}))},init:function(e){void 0===e&&(e={}),"firstPay"===e.type?this.firstPay(e.payload):"continuePay"===e.type&&this.continuePay(e.payload)}});
},{isPage:true,isComponent:true,currentFile:'ticket/pages/hotel-package/index.js'});require("ticket/pages/hotel-package/index.js");