$gwx102_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_67 || [];
function gz$gwx102_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_67=true;
var x=['./paotui/pages/h5CashierPage/h5CashierPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_67_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/h5CashierPage/h5CashierPage.wxml'] = [$gwx102_XC_67, './paotui/pages/h5CashierPage/h5CashierPage.wxml'];else __wxAppCode__['paotui/pages/h5CashierPage/h5CashierPage.wxml'] = $gwx102_XC_67( './paotui/pages/h5CashierPage/h5CashierPage.wxml' );
	;__wxRoute = "paotui/pages/h5CashierPage/h5CashierPage";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/h5CashierPage/h5CashierPage.js";define("paotui/pages/h5CashierPage/h5CashierPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../modules/api/monitor/cat.js"),r=require("../../modules/api/payment/interface.js"),i=require("../../modules/api/route.js"),t=e(require("../../modules/page.js")),n=require("../../modules/utils/storage.js"),o=require("../../interface/pageParams/h5CashierOptions.js"),s=e(require("../../modules/api/lx.js")),c=require("../../modules/api/payment/pay.js"),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("paotui",{privacyMode:!0});(0,t.default)({invitePayCallback:function(){},onLoad:function(e){var a=this,t=e||{},n=t.payType,s=t.from,l=t.orderViewId,d=t.businessType,y=t.pay_success_url;if(n!==r.PaymentType.INVITE_PAY){var f;switch(u.showLoading({title:"",mask:!0}),u.hideShareMenu(),s){case o.PayFrom.PayModifyFee:f=this.modifyPayCallback();break;case o.PayFrom.PayProductFee:f=this.productPayCallback(e);break;case o.PayFrom.PayListOrder:case o.PayFrom.PayDetailOrder:f=this.orderPayCallback();break;case o.PayFrom.PayServiceFee:f=this.servicePayCallback();break;case o.PayFrom.PayListTips:case o.PayFrom.PayDetailTips:f=this.tipsPayCallback();break;case o.PayFrom.PayReward:f=this.rewardPayCallback()}var m=this.failurePayCallback(s);(0,c.mtCashierPay)({orderViewId:l,businessType:d?Number(d):0,pay_success_url:y?decodeURIComponent(y):"",payFrom:s,successCallback:f,failureCallback:m,prePayFail:function(){return(0,i.navigateBack)()}})}else{var P=function(){a.invitePayCallback=function(){a.invitePayCallback=function(){},(0,i.navigateBack)()}};(0,c.invitePay)({orderViewId:l,prePaySuccess:P,prePayFail:P})}},onShow:function(){var e;null===(e=this.invitePayCallback)||void 0===e||e.call(this)},exitTransformPage:function(e){setTimeout((function(){(0,i.navigateBack)()}),e)},modifyPayCallback:function(){var e=this;return function(){return function(){(0,i.navigateBack)({delta:2,success:function(){setTimeout((function(){e.toast("修改订单成功","success")}),500)}}),(0,n.removeItem)("sendAddr"),(0,n.removeItem)("receiveAddr"),(0,n.removeItem)("originReceiveAddr")}}},productPayCallback:function(e){var r=this,i=e.orderViewId,t=e.orderStatus,n=e.businessType,o={order_id:i,order_status:t,businessType:n};return function(){return function(){s.default.order("b_rit6hllm",i,o),u.showToast({title:"商品费支付成功",icon:"none"}),(0,a.reportMetric)("product_pay_success"),r.exitTransformPage(1e3)}}},orderPayCallback:function(){return function(){return function(){(0,i.navigateBack)()}}},servicePayCallback:function(){var e=this;return function(){return function(){u.showToast({title:"购买服务费支付成功",icon:"none",duration:3e3}),e.exitTransformPage(3e3)}}},tipsPayCallback:function(){var e=this;return function(){return function(){u.showToast({title:"小费支付成功，已优先为您通知骑手，请耐心等待",icon:"none",duration:3e3}),(0,a.reportMetric)("tip_pay_success"),e.exitTransformPage(3e3)}}},rewardPayCallback:function(){var e=this;return function(){return function(){s.default.click("b_banma_oxm8q7s9_mv",{order_id:e.data.orderViewId}),u.showToast({title:"打赏成功",icon:"none"}),e.exitTransformPage(1e3)}}},failurePayCallback:function(e){var a=this;return e===o.PayFrom.PayReward?function(){return function(){u.showToast({title:"支付失败",icon:"none"}),a.exitTransformPage(1e3)}}:function(){return function(){(0,i.navigateBack)()}}}});
},{isPage:true,isComponent:true,currentFile:'paotui/pages/h5CashierPage/h5CashierPage.js'});require("paotui/pages/h5CashierPage/h5CashierPage.js");