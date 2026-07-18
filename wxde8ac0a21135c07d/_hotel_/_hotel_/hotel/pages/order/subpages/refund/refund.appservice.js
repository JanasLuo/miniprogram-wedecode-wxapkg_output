$gwx35_XC_175=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_175 || [];
function gz$gwx35_XC_175_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_175_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_175_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_175_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refund'])
Z([[2,'!'],[[7],[3,'waitPay']]])
Z([[7],[3,'canRefund']])
Z([[7],[3,'refundChargeMoney']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_175_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_175_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_175=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_175=true;
var x=['./hotel/pages/order/subpages/refund/refund.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_175_1()
var oN5B=_n('view')
_rz(z,oN5B,'class',0,e,s,gg)
var lO5B=_v()
_(oN5B,lO5B)
if(_oz(z,1,e,s,gg)){lO5B.wxVkey=1
var aP5B=_v()
_(lO5B,aP5B)
if(_oz(z,2,e,s,gg)){aP5B.wxVkey=1
var tQ5B=_v()
_(aP5B,tQ5B)
if(_oz(z,3,e,s,gg)){tQ5B.wxVkey=1
}
tQ5B.wxXCkey=1
}
aP5B.wxXCkey=1
}
var eR5B=_n('htasComponent')
_(oN5B,eR5B)
lO5B.wxXCkey=1
_(r,oN5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_175";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_175();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/order/subpages/refund/refund.wxml'] = [$gwx35_XC_175, './hotel/pages/order/subpages/refund/refund.wxml'];else __wxAppCode__['hotel/pages/order/subpages/refund/refund.wxml'] = $gwx35_XC_175( './hotel/pages/order/subpages/refund/refund.wxml' );
	;__wxRoute = "hotel/pages/order/subpages/refund/refund";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/order/subpages/refund/refund.js";define("hotel/pages/order/subpages/refund/refund.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,r=(require("../../../../npm/regenerator-runtime/runtime.js"),require("../../../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js")),o=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");function a(e,n){var t=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);n&&(r=r.filter((function(n){return Object.getOwnPropertyDescriptor(e,n).enumerable}))),t.push.apply(t,r)}return t}function i(e){for(var n=1;n<arguments.length;n++){var t=null!=arguments[n]?arguments[n]:{};n%2?a(Object(t),!0).forEach((function(n){c(e,n,t[n])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(t)):a(Object(t)).forEach((function(n){Object.defineProperty(e,n,Object.getOwnPropertyDescriptor(t,n))}))}return e}function c(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function s(e,n,t,r,o,a,i){try{var c=e[a](i),s=c.value}catch(e){return void t(e)}c.done?n(s):Promise.resolve(s).then(r,o)}function d(e){return function(){var n=this,t=arguments;return new Promise((function(r,o){var a=e.apply(n,t);function i(e){s(a,r,o,i,c,"next",e)}function c(e){s(a,r,o,i,c,"throw",e)}i(void 0)}))}}var l=o.Nifty.Config.getConfig().api.order,u={ci:1,client:"iphone",biz_type:1,platformid:"dp"===o.Nifty.Core.env.getEnv().hostEnv?2:1};(0,r.monitorPage)({data:{canSubmit:!1,checkedArr:[],reasons:[]},onLoad:function(n){var t=this;return d(e().mark((function r(){var a,i,c,s,d,l,u;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.poiId,i=n.orderId,c=n.isFromOffline,s=n.cancelInfo?JSON.parse(decodeURIComponent(n.cancelInfo)):{},t.bizType=Number(n.bizType||1),e.next=5,t.initCancelReason(t.bizType,i);case 5:if(e.t0=e.sent,e.t0){e.next=8;break}e.t0={};case 8:d=e.t0,l=d.cancelReasons||[],u=d.isNotPay,t.setData({orderId:i,poiId:a,cancelInfo:s,isFromOffline:c,reasons:l.map((function(e){return e.icon_color="#c9c9c9",e.icon_type="circle",e})),refundPayMoney:s.payMoney/100,refundTotalMoney:s.money/100,refundChargeMoney:s.chargeMoney/100,canRefund:s.canRefund,waitPay:u}),t.data.waitPay&&t.applyRefund(),o.Nifty.Core.lx.pageView("c_hotel_3idu1hau",{order_id:i});case 14:case"end":return e.stop()}}),r)})))()},onUnload:function(){var e;null===(e=o.Nifty.Core.lx.lx)||void 0===e||e.pageDisappear("c_hotel_3idu1hau")},checkboxChange:function(e){var n=e.detail.value||[],t=this.data.reasons,r={};n.forEach((function(e){r[e]=e})),t.forEach((function(e){var n=e.key,t=r[n]===n;e.icon_color=t?"#06c1ae":"#c9c9c9",e.icon_type=t?"success":"circle"})),this.setData({reasons:t,checkedArr:n,canSubmit:n.length>0})},initCancelReason:function(t,r){var a=this;return d(e().mark((function c(){var s,d,f,p,h,y,m,v,g,b,w,C;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,o.Nifty.Core.httpClient.get({url:l+"/hotelorder/hotelorderCanceldetail.json",data:i({},u,{bizType:t,orderId:r})});case 2:return p=e.sent,h=(null==p||null===(s=p.data)||void 0===s?void 0:s.data)||{},y=h.cancelDetailResult||{},m=y.cancelReasons||[],v={cancelType:null!==(d=y.cancelType)&&void 0!==d?d:0,chargeMoney:null!==(f=y.chargeMoney)&&void 0!==f?f:0,payingCancel:y.payingCancel?1:0},a.orderV2Params=v,g=0===y.cancelType,b=y.payingCancel,m.length||b||(C=(C=g?null===(w=y.dialog)||void 0===w?void 0:w.confirmTips:"")||"抱歉，您的订单信息需要更新，请重试",a.refundFailReport({data:h,content:C}),n.showModal({title:"提示",content:C,showCancel:!1,success:function(){a.backToOrderAndRefresh()}})),e.abrupt("return",{cancelReasons:m,isNotPay:b});case 12:case"end":return e.stop()}}),c)})))()},applyRefund:function(){var t=this;return d(e().mark((function r(){var a,c,s,f,p,h,y,m,v,g;return e().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(c=(a=t).data,s=c.checkedArr,f=void 0===s?[]:s,p=c.orderId,h=c.cancelInfo,y=c.waitPay,m=c.reasons,!(!y&&f.length<1&&m.length)){r.next=4;break}return r.abrupt("return",n.showToast({title:"请选择至少一种退款原因",icon:"none",duration:1e3}));case 4:return n.showToast({title:"加载中",icon:"loading"}),r.next=7,o.Nifty.Core.location.getCityInfo({force:!0,useIp:!0,_mt:{sceneToken:"dd-20e810d0789638a0"}});case 7:v=r.sent,g=Object.assign(i({order_id:p,refund_type:h.type,cancel_money:h.money,cancel_reason_ids:f.join(","),lat:null==v?void 0:v.lat,lng:null==v?void 0:v.lng,dp_cancel_new:!1,gps_cityid:null==v?void 0:v.id},t.orderV2Params),u),3===a.bizType&&(g.biz_type=3),o.Nifty.Core.httpClient.post({url:l+"/hotelorder/hotelOrderCancelOrderV2.json",header:{"content-type":"application/x-www-form-urlencoded"},data:g,success:function(t){var r,c,s,l=(null==t||null===(r=t.data)||void 0===r?void 0:r.data)||{},u=l.StatusCode,f=l.cancelActionResult,h=void 0===f?{}:f,m=l.message,v=void 0===m?"":m,g=h.confirmDialog||{},b=200!==u||h.confirmDialog,w=g.confirmTips||v||"抱歉，您的订单取消失败，如操作不成功，可联系客服进行操作：10107888",C=b?w:y?"订单已取消":"已发起退款，预计1-3个工作日到账",_=((null==h||null===(c=h.cancelSucResult)||void 0===c?void 0:c.algorithmRecommend)||{}).showRecommend;b&&a.refundFailReport({res:t,content:C}),_&&o.Nifty.Core.lx.moduleView("b_hotel_64b18w4f_mv",{order_id:p}),n.showModal({title:b?"提示":"订单已成功取消",content:C,showCancel:Boolean(_),cancelText:"关闭",cancelColor:"#222222",confirmColor:_?"#FE4F50":"#00429B",confirmText:_?"查看推荐":"确定",success:(s=d(e().mark((function n(t){var r,c,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.confirm&&_?(r=o.Nifty.Core.lx,c="b_hotel_64b18w4f_mc",s={order_id:p},r.setTag("hotel",{c_hotel_3idu1hau:i({bid:c},s)}),r.moduleClick(c,i({},s)),a.goToRecommendPoi()):a.backToOrderAndRefresh();case 1:case"end":return e.stop()}}),n)}))),function(){return s.apply(this,arguments)})})},fail:function(e){return a.refundFailReport(e)},complete:function(){return n.hideToast()}});case 11:case"end":return r.stop()}}),r)})))()},backToOrderAndRefresh:function(){var e=getCurrentPages(),t=e[e.length-2];t&&t.setData({refresh:!0}),"true"!==this.data.isFromOffline&&o.Nifty.Core.navigate.setResult({refundStatus:!0}),o.Nifty.Core.cache("hotel_order_list_refresh").setSync(!0),n.navigateBack({delta:1})},refundFailReport:function(e){try{r.monitor.pushError({sec_category:"取消订单失败",category:"jsError",level:"info",content:JSON.stringify({contentObj:e})})}catch(e){}},onShareAppMessage:function(){return{title:"美团酒店预订 - 订单",desc:"取消订单",path:"/pages/poi/pages/index/index?poiId="+this.data.poiId}},goToRecommendPoi:function(){var t=this;return d(e().mark((function r(){var a,i,c,s,d,u,f,p;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return d="dp"===o.Nifty.Core.env.getEnv().hostEnv,n.showLoading({title:"加载中"}),e.next=4,o.Nifty.Request.get({url:l+"/hotelorder/v1/algorithmrecommendpoi.json",data:{platformid:d?2:1,orderId:t.data.orderId,sceneId:2}});case 4:u=e.sent,n.hideLoading(),(f=d?null==u||null===(a=u.data)||void 0===a||null===(i=a.data)||void 0===i?void 0:i.dpShopId:null==u||null===(c=u.data)||void 0===c||null===(s=c.data)||void 0===s?void 0:s.poiId)?o.Nifty.Core.navigate.redirectTo("/pages/poi/pages/index/index",((p={})[d?"shopId":"poiId"]=f,p)):(n.showToast({title:"获取推荐酒店失败",icon:"none"}),t.backToOrderAndRefresh());case 8:case"end":return e.stop()}}),r)})))()}},t);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/order/subpages/refund/refund.js'});require("hotel/pages/order/subpages/refund/refund.js");