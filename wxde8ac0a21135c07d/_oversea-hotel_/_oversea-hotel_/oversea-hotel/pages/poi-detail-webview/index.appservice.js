$gwx52_XC_102=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_102 || [];
function gz$gwx52_XC_102_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_102_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_102_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_102_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_102_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_102_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_102=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_102=true;
var x=['./oversea-hotel/pages/poi-detail-webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_102_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_102";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_102();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/poi-detail-webview/index.wxml'] = [$gwx52_XC_102, './oversea-hotel/pages/poi-detail-webview/index.wxml'];else __wxAppCode__['oversea-hotel/pages/poi-detail-webview/index.wxml'] = $gwx52_XC_102( './oversea-hotel/pages/poi-detail-webview/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/poi-detail-webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/poi-detail-webview/index.js";define("oversea-hotel/pages/poi-detail-webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/typeof"),n=(require("../../npm/regenerator-runtime/runtime.js"),function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!==r(e)&&"function"!=typeof e)return{default:e};var a=d(t);if(a&&a.has(e))return a.get(e);var n={},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var u=o?Object.getOwnPropertyDescriptor(e,i):null;u&&(u.get||u.set)?Object.defineProperty(n,i,u):n[i]=e[i]}n.default=e,a&&a.set(e,n);return n}(require("../../services/app"))),o=require("../../services/login"),i=require("../../utils/resolveURI"),u=(e=require("../../common/routes"))&&e.__esModule?e:{default:e},s=require("../../common/env-app-consts"),l=require("../../utils/monitor-page"),c=require("../../utils/track/track"),p=require("../../services/router");function d(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(d=function(e){return e?a:t})(e)}function h(e,t,a,r,n,o,i){try{var u=e[o](i),s=u.value}catch(e){return void a(e)}u.done?t(s):Promise.resolve(s).then(r,n)}function f(e,t){var a=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),a.push.apply(a,r)}return a}function v(e){for(var t=1;t<arguments.length;t++){var a=null!=arguments[t]?arguments[t]:{};t%2?f(Object(a),!0).forEach((function(t){g(e,t,a[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(a)):f(Object(a)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(a,t))}))}return e}function g(e,t,a){return t in e?Object.defineProperty(e,t,{value:a,enumerable:!0,configurable:!0,writable:!0}):e[t]=a,e}function D(e,t){if(null==e)return{};var a,r,n=function(e,t){if(null==e)return{};var a,r,n={},o=Object.keys(e);for(r=0;r<o.length;r++)a=o[r],t.indexOf(a)>=0||(n[a]=e[a]);return n}(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(r=0;r<o.length;r++)a=o[r],t.indexOf(a)>=0||Object.prototype.propertyIsEnumerable.call(e,a)&&(n[a]=e[a])}return n}var I="https://i.meituan.com/awp/hfe/hotel-fe-overseas-i/poidetail-weapp/index.html",b={onShareAppMessage:function(){var e=this.data,t=e.shareText,a=e.shareImage,r=e.poiId;return{title:t,path:(0,i.spliceURL)(u.default.poiDetailUrl,{poiId:r}),imageUrl:a}},data:{url:"",passData:""},internalData:{entryTimes:0,curLoginState:Number(null===n.default||void 0===n.default||null===(t=n.default.userInfo)||void 0===t?void 0:t.userId)>0,_isTester:!1,propagateData:"",isShowTaxTotal:!0,poiId:"",shopuuid:"",shopId:""},onLoad:function(e){var t,a,r=this;this.setData({passData:(null===c.LX||void 0===c.LX||null===(t=c.LX.setURLEnv)||void 0===t?void 0:t.call(c.LX))||""});var u=e.poiId,l=void 0===u?"":u,p=e.checkInDate,d=void 0===p?"":p,h=e.checkOutDate,f=void 0===h?"":h,g=e.shopuuid,b=void 0===g?"":g,O=e._isTester,m=void 0===O?"false":O,y=D(e,["poiId","checkInDate","checkOutDate","shopuuid","_isTester"]),k=n.default.cityId,w=void 0===k?"":k,T=n.default.lat,j=void 0===T?"":T,P=n.default.lng,x=void 0===P?"":P,L=(null===(a=this.data.passData)||void 0===a?void 0:a.split("&"))||[],S=L[0]||"";if(L.length>1)for(var _=1;_<L.length;_++)S+="&"+L[_];var q=v({poiId:l,checkInDate:d,checkOutDate:f,appnm:s.LXAPPNAME.MT,isNewWayToMerge:"true",isNewMaxFacility:"true",cityId:w,lat:j,lng:x,_isTester:m,__lxsdk_params:S},y);b&&(q.shopuuid=b),this.internalData.poiId=e.poiId||"",this.internalData.shopuuid=e.shopuuid||"",this.internalData.shopId=e.shopId||"",this.handleInternalData({_isTester:q._isTester,propagateData:q.propagateData,isShowTaxTotal:q.isShowTaxTotal});var M=Boolean(e.forceLogin||"true"===e.forceLogin);(0,o.getUser)(M).then((function(t){r.setData({url:decodeURIComponent((0,i.spliceURL)(I,v({uuid:t.uuid,userId:t.userId,token:t.token},q))),poiId:e.poiId,shopuuid:e.shopuuid}),r.internalData.curLoginState=Number(t.userId)>0})).catch((function(){r.setData({url:decodeURIComponent((0,i.spliceURL)(I,q)),poiId:e.poiId,shopuuid:e.shopuuid})}))},onShow:function(){var e,t=this;return(e=a().mark((function e(){var r,i,u,s,l,c,p,d,h;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.internalData.entryTimes+=1,s=t.data.url,l=null===(r=getApp())||void 0===r||null===(i=r.globalData)||void 0===i||null===(u=i.overseaHotel)||void 0===u?void 0:u.goodsInfo,c=n.default.goodsInfo,(null==(p=l||c)?void 0:p.goodsId)&&t.setData({url:s.split("#")[0]+"#goodsId="+p.goodsId+"&bookable="+p.bookable}),(0,n.updateAppData)({goodsInfo:{goodsId:"",bookable:0}}),1!==t.internalData.entryTimes){e.next=9;break}return e.abrupt("return");case 9:return e.next=11,(0,o.loginChange)();case 11:d=e.sent,h=d.hasLogin,!t.internalData.curLoginState&&h&&t.loginChangeHandler();case 14:case"end":return e.stop()}}),e)})),function(){var t=this,a=arguments;return new Promise((function(r,n){var o=e.apply(t,a);function i(e){h(o,r,n,i,u,"next",e)}function u(e){h(o,r,n,i,u,"throw",e)}i(void 0)}))})()},onGetMessage:function(e){var t=this,a=e.detail.data;a.length&&a.forEach((function(e){e.checkInDate&&(0,n.updateAppData)({checkInDate:e.checkInDate,checkOutDate:e.checkOutDate}),e.text&&t.setData({shareText:e.text,shareImage:e.image})}))},loginChangeHandler:function(){(0,p.redirectToPoiDetail)({poiId:this.internalData.poiId||"",shopuuid:this.internalData.shopuuid||"",shopId:this.internalData.shopId||"",checkInDate:n.default.checkInDate,checkOutDate:n.default.checkOutDate,_isTester:this.internalData._isTester,isShowTaxTotal:this.internalData.isShowTaxTotal,propagateData:this.internalData.propagateData}),this.internalData.curLoginState=Number(n.default.userId)>0},handleInternalData:function(e){for(var t in e)this.internalData[t]=e[t]}};(0,l.monitorAppPage)(b);
},{isPage:true,isComponent:true,currentFile:'oversea-hotel/pages/poi-detail-webview/index.js'});require("oversea-hotel/pages/poi-detail-webview/index.js");