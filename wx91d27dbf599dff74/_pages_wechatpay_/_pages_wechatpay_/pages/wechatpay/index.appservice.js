$gwx3_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_0 || [];
function gz$gwx3_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_0=true;
var x=['./pages/wechatpay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wechatpay/index.wxml'] = [$gwx3_XC_0, './pages/wechatpay/index.wxml'];else __wxAppCode__['pages/wechatpay/index.wxml'] = $gwx3_XC_0( './pages/wechatpay/index.wxml' );
	;__wxRoute = "pages/wechatpay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wechatpay/index.js";define("pages/wechatpay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var a={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(a[t]=e[t]);return a.default=e,a}var a=Object.assign||function(e){for(var a=1;a<arguments.length;a++){var t=arguments[a];for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&(e[r]=t[r])}return e},t=e(require("../../models/pay/wechat_pay.js")),r=function(e){return e&&e.__esModule?e:{default:e}}(require("../../models/pay/btwlog")),s=require("../../bases/page.js"),i=e(require("../../common/url_utils.js")),c=e(require("../../common/cookie-v2/cookie.js")),o=require("../../common/request/request.js"),d=require("./jdpayWepay/jdpayWePay.js");new s.JDPage({data:{price:0},onLoad:function(e){var t=this;console.log("wechatpay options",e);var s=e.dealId,o=e.contract,n=e.price,l=e.source,p=e.failRedirectUrl,u=e.successRedirectUrl,f=e.wdref,y=e.extId,I=e.extVal,g=e.payparam,m=l||getApp().appId;if(!g&&!s)return r.default.payPage(m,"paypage-miss-dealId",{dealId:s,contract:o,price:n,source:l,failRedirectUrl:p,successRedirectUrl:u,wdref:f,extId:y,extVal:I,appid:e.appid}),void wx.showToast({title:"缺少dealId参数",icon:"error",duration:2e3});this.setData(a({},e));var b=decodeURIComponent(p);"oilcard"==l&&"closewindow"!=b&&"undefined"!=b&&(b=i.setUrlParamByObject(b,{wxapp_type:c.getCookie("wxapp_type")}));var h=u?decodeURIComponent(u):"/pages/pay_second/done/done";if(this.setData({appId:m,orderRedirectUrl:b,successUrl:h,price:n||0}),r.default.payPage(m,"paypage-params",{dealId:s,contract:o,price:n,source:l,failRedirectUrl:p,successRedirectUrl:u,wdref:f,extId:y,extVal:I}),wx.showLoading({title:"支付加载中"}),g){var w=c.getCookie("wxapp_openid")||c.getCookie("open_id")||c.getCookie("openId")||"";this.setData({price:100*n||0});var v={appId:e.appid||"",openId:w,payParam:g};(0,d.jdWepay)(v,function(a){var i=a&&a.code;r.default.payPage(e.appid,"payparam-paypage-finish",{dealId:s,openId:w,payCode:i,payparam:g}),"1"==i?t.paySuccessHandle.call():t.payfailHandle.call()})}else this.noticeGate().then(function(e){var a=e.body,r=a&&a.subscribe||!1;t.setData({subcribeStatus:r},function(){t.pay()})},function(){t.setData({subcribeStatus:!1},function(){t.pay()})})},pay:function(){var e=this,a=this.data,s=a.appId,i=a.dealId,c=a.contract,o=a.source,d=a.extId,n=a.extVal,l=a.price,p=a.failRedirectUrl,u=a.successRedirectUrl,f=a.wdref,y=a.subFailTempId,I=a.subSuccessTempId,g=a.subcribeStatus;t.requestPay({appId:s,dealId:i,wxpap:c?"1":"",source:o,extId:d,extVal:n,callback:function(a,t){r.default.payPage(s,"paypage-finish",{dealId:t,contract:c,price:l,source:o,failRedirectUrl:p,successRedirectUrl:u,wdref:f,extId:d,extVal:n,err:a}),a?g&&!0===Boolean(g)&&y?e.subcribeMessage(y,"payfail"):e.payfailHandle.call(e):g&&!0===Boolean(g)&&I?e.subcribeMessage(I,"paysuccess"):e.paySuccessHandle.call(e)}})},subcribeMessage:function(e,a){var t=this,s=this.data,i=s.appId,c=s.dealId,o=s.contract,d=s.source,n=s.price,l=s.failRedirectUrl,p=s.successRedirectUrl,u=s.wdref,f=s.subFailTempId,y=s.subSuccessTempId,I=s.subcribeStatus,g=(e=decodeURIComponent(e)).split(","),m=null,b=null;"paysuccess"===a?(m=this.paySuccessHandle,b=t.data.subSuccessActivityId):(m=this.payfailHandle,b=t.data.subFailActivityId),wx.requestSubscribeMessage({tmplIds:g,success:function(e){if("requestsubscribemessage:ok"===e.errMsg.toLowerCase()){var a=[],s=[];g.length&&g.some(function(t){return e[t]&&"accept"===e[t]?(a.push(t),!0):(s.push(t),!1)})?(r.default.payPage(i,"paypage-noticeaccept",{dealId:c,contract:o,price:n,source:d,failRedirectUrl:l,successRedirectUrl:p,wdref:u,subFailTempId:f,subSuccessTempId:y,subcribeStatus:I,noticeAcceptList:a.join(",")}),t.reportNoticeInfo({activityId:b,templateIds:a.join(","),status:2})):(r.default.payPage(i,"paypage-noticereject",{dealId:c,contract:o,price:n,source:d,failRedirectUrl:l,successRedirectUrl:p,wdref:u,subFailTempId:f,subSuccessTempId:y,subcribeStatus:I,noticeAcceptList:s.join(",")}),t.reportNoticeInfo({activityId:b,templateIds:s.join(","),status:1})),m.call(t)}else m.call(t)},fail:function(e){m.call(t)}})},paySuccessHandle:function(){var e=this.data,a=e.successUrl,t=e.dealId,r=e.source,s=e.orderRedirectUrl;if("closewindow"==a)wx.showToast({title:"支付成功",icon:"success",duration:2e3}),setTimeout(function(){wx.navigateBack()},2e3);else if(a.indexOf("https://")>-1)this.$goto("/pages/h5/index",{url:a},"redirectTo");else{var i={};"/pages/pay_second/done/done"==a?i={dealId:t,orderType:r||"",orderRedirectUrl:s}:a.indexOf("?")>-1&&(a=this.getUrlParams(a,i)),this.$goto(a,i,"redirectTo")}},payfailHandle:function(){var e=this,a=this.data,t=a.dealId,r=a.orderRedirectUrl;wx.showToast({title:"支付失败",icon:"error",duration:2e3}),setTimeout(function(){if("closewindow"==r)wx.navigateBack();else if(r&&"undefined"!=r)if(r.indexOf("https://")>-1)e.$goto("/pages/h5/index",{url:r},"redirectTo");else{var a={};r.indexOf("?")>-1&&(r=e.getUrlParams(r,a)),e.$goto(r,a,"redirectTo")}else e.$goto("/pages/order/detail/detail",{deal_id:t},"redirectTo")},2e3)},noticeGate:function(){var e={};return e.url="https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/f6f4fa38-d40e-4b09-ad7c-468a3b2ddf55.json?_t="+100*Math.random(),e.channel="http-direct",o.request.get(e)},reportNoticeInfo:function(e){var a=e.activityId,t=e.templateIds,r=e.status,s={};return s.url="https://api.m.jd.com/api",s.channel="http-direct",s.data={functionId:"subscribeMsgReport",appid:"platpay-mini",client:"wxminiapp",clientVersion:"1.0.0",loginType:11,body:JSON.stringify({activityId:a,templateIds:t,status:r})},o.request.post(s)},getUrlParams:function(e,a){var t=e.indexOf("?");if(t>-1){var r=e.slice(t+1).split("&");e=e.slice(0,t);for(var s=0;s<r.length;s++){var i=r[s].split("=");a[i[0]]=i[1]}}return e}});
},{isPage:true,isComponent:true,currentFile:'pages/wechatpay/index.js'});require("pages/wechatpay/index.js");