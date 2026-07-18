$gwx91_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_10 || [];
function gz$gwx91_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_10=true;
var x=['./fup-wallet/pages/verification/preauth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_10_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/verification/preauth.wxml'] = [$gwx91_XC_10, './fup-wallet/pages/verification/preauth.wxml'];else __wxAppCode__['fup-wallet/pages/verification/preauth.wxml'] = $gwx91_XC_10( './fup-wallet/pages/verification/preauth.wxml' );
	;__wxRoute = "fup-wallet/pages/verification/preauth";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/verification/preauth.js";define("fup-wallet/pages/verification/preauth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,n=getApp(),r=require("../../utils/injections").wx,i=require("../../utils/url"),c=i.isWaiMai,s=i.isPinHaoFan,l=i.getAppName,u=i.getAppVersion,d=i.getAuthUrl,p=require("../../utils/util").getToken;console.log(r.env),a({data:{from:"",modelId:"",link:"",requestId:"",nextPage:"",isFirst:!0},onLoad:function(e){console.log(n);var o=decodeURIComponent(e.modeId||e.modelId);this.setData({from:decodeURIComponent(e.from),modelId:o}),this.loadAuthPage(o)},onShow:function(){if(!this.data.isFirst)return"ocr"===this.data.nextPage?(this.setData({nextPage:""}),void this.gotoVerifyUpdatePage()):void this.loadAuthResult()},loadAuthPage:function(e){var a=this;return t(o().mark((function t(){var i;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return r.showLoading({title:""}),o.next=3,p();case 3:i=o.sent,a.request({url:"/conch/verify/queryLink",data:{modelId:e},successCallBack:function(e){console.log(e);var o=e||{},t=o.status,u=o.result,d=o.error;if("success"===t){var p=u.link,g=u.modelId,f=u.requestId;a.setData({link:p,modelId:g,requestId:f});var w="0_0",m="",v="",h="",b="";switch(l()){case"wechatmini-waimai":var I=n.store.getState(),k=I.wx,_=void 0===k?{}:k,C=I.dev,R=void 0===C?{}:C;w="".concat(_.orig_latitude||0,"_").concat(_.orig_longitude||0),m=-1,h=n.globalData.appid,b=R?R.uuid:"",v=n.globalData.openId;break;case"wechatmini-group":w="0_0",m=214,h=n.globalData.appid,b=n.globalData.uuid,v=n.globalData.openId;break;case"wechatmini-pinhaofan":var x=n.store.getState(),y=x.wx,U=void 0===y?{}:y,q=x.dev,D=void 0===q?{}:q;w="".concat(U.orig_latitude||0,"_").concat(U.orig_longitude||0),m=-1,h="wxfd2e340553ce980d",b=D?D.uuid:"",v=n.globalData.openId}var E="".concat(p,"&uuid=").concat(b,"&app=").concat(m,"&platform=").concat("wx-miniprogram","&location=").concat(w,"&wechatAppId=").concat(h,"&openId=").concat(v,"&token=").concat(i);E=c()?"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&webviewUrl=".concat(encodeURIComponent(E)):s()?"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(E)):"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(E)),a.setData({isFirst:!1}),console.log(E),r.navigateTo({url:E})}else a.onError(d?d.message:"请求失败，请稍后重试")},failCallBack:function(e){a.onError("请求失败，请稍后重试")}});case 5:case"end":return o.stop()}}),t)})))()},gotoVerifyUpdatePage:function(){var e,o=this.data.from;e=c()?"/pages/web-view/web-view?type=DIRECT&wxapp_force_login=1&webviewUrl=".concat(encodeURIComponent(d(o))):s()?"/pages/web-view/web-view?type=DIRECT&wxapp_force_login=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(d(o))):"/index/pages/h5/h5?f_token=1&f_userId=1&f_onShowReload=1&weburl=".concat(encodeURIComponent(d(o))),console.log(e),r.redirectTo({url:e})},loadOcrStatus:function(){var e=this;this.request({url:"/conch/verify/queryVerifyStatus",data:{certifyItem:3},successCallBack:function(o){console.log(o);var t,a=o||{},n=a.status,i=a.result,l=void 0===i?{}:i;a.error;"success"===n&&"-1"==l.status&&l.link?(t=c()||s()?"/pages/web-view/web-view?type=DIRECT&onHideRemain=1&wxapp_force_login=1&needLogin=1&webviewUrl=".concat(encodeURIComponent(l.link)):"/index/pages/h5/h5?f_token=1&f_userId=1&weburl=".concat(encodeURIComponent(l.link)),console.log(t),e.setData({nextPage:"ocr"}),r.navigateTo({url:t})):e.gotoVerifyUpdatePage()},failCallBack:function(o){e.gotoVerifyUpdatePage()}})},loadAuthResult:function(){var e=this,o=this.data,t=o.modelId,a=o.requestId;o.from;this.request({url:"/conch/verify/doVerifyQuery",data:{modelId:t,requestId:a},successCallBack:function(o){console.log(o);var t=o||{},a=t.status,n=t.result,r=void 0===n?{}:n,i=t.error;if("success"===a)switch(r.status){case 1:e.loadOcrStatus();break;case 0:e.onError("认证中，请稍等");break;case-1:e.onError("认证失败，请稍后重试");break;default:e.onError("认证失败，请稍后重试")}else e.onError(i?i.message:"请求失败，请稍后重试")},failCallBack:function(o){e.onError("请求失败，请稍后重试")}})},onError:function(e){r.hideLoading({}),r.showToast({title:e,icon:"none"}),setTimeout((function(){r.navigateBack({delta:1})}),1e3)},request:function(a){return t(o().mark((function t(){var n,i;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return o.next=2,p();case 2:n=o.sent,i="https://npay.meituan.com".concat(a.url),a.method=a.method||"POST",r.request({url:i,method:a.method,data:e({token:n,nb_app:l(),nb_appversion:u(),nb_ci:"0",nb_location:"0_0",nb_osversion:"0",nb_uuid:"0",nb_platform:"0",nb_device_model:"0"},a.data),header:{"content-type":"application/x-www-form-urlencoded"},success:function(e){a.successCallBack&&a.successCallBack(e.data)},fail:function(e){console.log("接口".concat(a.url,"请求失败"),e),a.failCallBack&&a.failCallBack(e)}});case 6:case"end":return o.stop()}}),t)})))()}});
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/verification/preauth.js'});require("fup-wallet/pages/verification/preauth.js");