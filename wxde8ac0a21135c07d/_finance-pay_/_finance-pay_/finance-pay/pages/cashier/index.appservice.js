$gwx10_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_16 || [];
function gz$gwx10_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'mt-pay-container'])
Z([[7],[3,'alreadySucceed']])
Z([3,'triggerSetPayResultInfo'])
Z([[7],[3,'orderData']])
Z([3,'pay-type-container'])
Z([[7],[3,'wxPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'WX_JSPAY']]])
Z([[7],[3,'showECNYPay']])
Z([[7],[3,'ecnyPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
Z([[7],[3,'selectedBankIndex']])
Z([[7],[3,'showCreditPay']])
Z([[7],[3,'creditPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'CREDIT_PAY']]])
Z([[7],[3,'showMTPay']])
Z([[7],[3,'mtPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'MT_BACKUP_PAY']]])
Z([[7],[3,'bonus']])
Z([[7],[3,'selectedPayType']])
Z([[2,'||'],[[7],[3,'showECNYWallet']],[[7],[3,'showPassVerify']]])
Z([3,'modal'])
Z([[7],[3,'showECNYWallet']])
Z([3,'triggerCloseECNYWallet'])
Z([3,'triggerSetECNYOrderInfo'])
Z([3,'triggerSetSelectedBank'])
Z([3,'triggerShowPassVerify'])
Z([[7],[3,'ecnyWalletInfo']])
Z([[7],[3,'originTotalFee']])
Z(z[11])
Z(z[22])
Z([[7],[3,'showPassVerify']])
Z([[7],[3,'bankLength']])
Z([3,'triggerClosePassVerify'])
Z([3,'triggerShowECNYWallet'])
Z([3,'triggerVerifySuccess'])
Z([[7],[3,'cashdeskInfo']])
Z([[7],[3,'ecnyOrderInfo']])
Z([[6],[[7],[3,'orderData']],[3,'final_fee']])
Z(z[28])
Z(z[19])
Z([[7],[3,'selectedBank']])
Z(z[31])
Z([[7],[3,'transInfo']])
Z([[7],[3,'showBeforePop']])
Z([3,'hidePopup'])
Z([3,'beforePopClick'])
Z([[7],[3,'popData']])
Z(z[44])
Z([[7],[3,'showNopassSignPopup']])
Z(z[45])
Z([3,'cancelAndPay'])
Z(z[46])
Z(z[47])
Z(z[49])
Z([[7],[3,'showRiskPopup']])
Z([[7],[3,'payOrderNo']])
Z([[6],[[7],[3,'riskVerifyData']],[3,'popupData']])
Z(z[19])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_16=true;
var x=['./finance-pay/pages/cashier/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_16_1()
var oZD=_v()
_(r,oZD)
if(_oz(z,0,e,s,gg)){oZD.wxVkey=1
var c1D=_n('view')
_rz(z,c1D,'class',1,e,s,gg)
var e6D=_mz(z,'cashier-order-fee',['alreadySucceed',2,'bind:updateresult',1,'orderData',2],[],e,s,gg)
_(c1D,e6D)
var b7D=_n('view')
_rz(z,b7D,'class',5,e,s,gg)
var fAE=_mz(z,'pay-type',['payInfo',6,'selected',1],[],e,s,gg)
_(b7D,fAE)
var o8D=_v()
_(b7D,o8D)
if(_oz(z,8,e,s,gg)){o8D.wxVkey=1
var cBE=_mz(z,'ecny-pay-type',['payInfo',9,'selected',1,'selectedBankIndex',2],[],e,s,gg)
_(o8D,cBE)
}
var x9D=_v()
_(b7D,x9D)
if(_oz(z,12,e,s,gg)){x9D.wxVkey=1
var hCE=_mz(z,'credit-pay-type',['payInfo',13,'selected',1],[],e,s,gg)
_(x9D,hCE)
}
var o0D=_v()
_(b7D,o0D)
if(_oz(z,15,e,s,gg)){o0D.wxVkey=1
var oDE=_mz(z,'mt-pay-type',['payInfo',16,'selected',1],[],e,s,gg)
_(o0D,oDE)
}
var cEE=_mz(z,'bonus-pay-type',['bonus',18,'selectedPayType',1],[],e,s,gg)
_(b7D,cEE)
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
x9D.wxXCkey=3
o0D.wxXCkey=1
o0D.wxXCkey=3
_(c1D,b7D)
var o2D=_v()
_(c1D,o2D)
if(_oz(z,20,e,s,gg)){o2D.wxVkey=1
var oFE=_n('view')
_rz(z,oFE,'class',21,e,s,gg)
var lGE=_v()
_(oFE,lGE)
if(_oz(z,22,e,s,gg)){lGE.wxVkey=1
var tIE=_mz(z,'ecny-wallet',['bind:closeECNYWallet',23,'bind:setECNYOrderInfo',1,'bind:setSelectedBank',2,'bind:showPassVerify',3,'ecnyWalletInfo',4,'originalFee',5,'selectedBankIndex',6,'showECNYWallet',7],[],e,s,gg)
_(lGE,tIE)
}
var aHE=_v()
_(oFE,aHE)
if(_oz(z,31,e,s,gg)){aHE.wxVkey=1
var eJE=_mz(z,'pass-verify',['bankLength',32,'bind:closePassVerify',1,'bind:showECNYWallet',2,'bind:verifySuccess',3,'cashdeskInfo',4,'ecnyOrderInfo',5,'finalFee',6,'originalFee',7,'payType',8,'selectedBank',9,'showPassVerify',10,'transInfo',11],[],e,s,gg)
_(aHE,eJE)
}
lGE.wxXCkey=1
lGE.wxXCkey=3
aHE.wxXCkey=1
aHE.wxXCkey=3
_(o2D,oFE)
}
var l3D=_v()
_(c1D,l3D)
if(_oz(z,44,e,s,gg)){l3D.wxVkey=1
var bKE=_mz(z,'nopass-check-popup',['bind:hidePopup',45,'bind:rBtnClick',1,'popData',2,'show',3],[],e,s,gg)
_(l3D,bKE)
}
var a4D=_v()
_(c1D,a4D)
if(_oz(z,49,e,s,gg)){a4D.wxVkey=1
var oLE=_mz(z,'nopass-sign-popup',['bind:closeNoPassPopup',50,'bind:lBtnClick',1,'bind:rBtnClick',2,'popData',3,'show',4],[],e,s,gg)
_(a4D,oLE)
}
var t5D=_v()
_(c1D,t5D)
if(_oz(z,55,e,s,gg)){t5D.wxVkey=1
var xME=_mz(z,'risk-popup',['payOrderNo',56,'popupData',1,'selectedPayType',2],[],e,s,gg)
_(t5D,xME)
}
o2D.wxXCkey=1
o2D.wxXCkey=3
l3D.wxXCkey=1
l3D.wxXCkey=3
a4D.wxXCkey=1
a4D.wxXCkey=3
t5D.wxXCkey=1
t5D.wxXCkey=3
_(oZD,c1D)
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = [$gwx10_XC_16, './finance-pay/pages/cashier/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = $gwx10_XC_16( './finance-pay/pages/cashier/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/index.js";define("finance-pay/pages/cashier/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/objectSpread2"),t=e(require("../../common/mitt.js")),r=require("../../common/initialize.js"),o=e(require("../../common/ajax.js")),s=e(require("../../common/env.js")),i=e(require("../../common/util.js")),n=e(require("./components/mt-pay-class/index.js")),c=require("../../common/analytics.js"),d=require("../../business/common-callback.js"),l=require("../../common/monitor.js"),u=e(require("../../common/constants.js")),p=require("../../business/subscribe.js"),f=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),y=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,h=getApp(),m="staging"===s.default.envRuntime,_="cashier-start",P="cashier-fetch-success",g="cashier-fetch-success-session",b="cashier-submit-btn",T="cashier-directpay-success",w="cashier-pay-success",v="cashier-pay-fail",k="pay_result",D="cashier_onready",S="show_ECNY",C="show_credit_pay",I=u.default.SHOW_MTPAY_EVENT,M=u.default.WX_JSPAY,E=u.default.ECNY_PAY,x=u.default.MT_BACKUP_PAY,N=u.default.DATA_SWITCH_EVENT,V=u.default.DISABLED_BONUS_EVENT,A=u.default.CHANGE_PAY_TYPE,R=u.default.CHANGE_BANKLIST,q=u.default.STORAGE_RESULT,B=u.default.PAY_TYPE_FOR_BUSINESS,O=u.default.PAY_TYPE_STATUS,U=u.default.CREDIT_PAY;y({data:{constants:u.default,ttiStartTime:0,originTotalFee:0,orderData:{},bonus:{},bonusUseSwitch:!1,selectedPayType:M,showPage:!1,manualChangePayType:!1,eventSwitchResponse:!1,wxPayInfo:{},wxUsable:!0,degradeMode:!1,showMTPay:!1,cashdeskInfo:{},transInfo:{},mtPayInfo:{name:"美团支付",status:0,pay_type:x,status_info:"",icon:{disable:"https://p0.meituan.net/pay/f541441e59a1a2bf7974214486ce74671164.png",enable:"https://p1.meituan.net/pay/18c284e4fda1d48765e5d4a22f694dab1766.png"}},alreadySucceed:!1,showECNYPay:!1,showECNYWallet:!1,showCreditPay:!1,creditPayInfo:{},ecnyPayInfo:{},ecnyWalletInfo:{},bankLength:0,showPassVerify:!1,selectedBank:{},ecnyOrderInfo:{},showBeforePop:!1,showNopassSignPopup:!1,pop_window:{},popData:{},hasClickBeforePop:!1,popupAlreadyPop:!1,selectedBankIndex:-1,livePay:"0",riskVerifyData:{},showRiskPopup:!1,payOrderNo:"",pageUnload:!1},pageCustomData:{payResultStatus:"",resultSouceType:"",errorMessage:{},speedStartTime:0,hasReported:!1,throttlePayBtn:!1,standardParam:"",callICashier:!1,pop_scene:1},onShow:function(){var e=this;if(this.data.hasClickBeforePop){var a=f.getStorageSync("passwordFreeSignSuccess");f.removeStorageSync("passwordFreeSignSuccess");var r=0;a?this.setData({"wxPayInfo.no_password_status":!0}):(f.showToast({title:"未查询到开通结果或开通失败，将正常使用验密支付",icon:"none",duration:3e3,mask:!0}),r=3e3),setTimeout((function(){e.requestThirdDirectpay()}),r),this.setData({hasClickBeforePop:!1})}s.default.verifyToken&&(t.default.emit("risk-pay",{verifyToken:s.default.verifyToken}),s.default.setVerifyToken("")),"1"===s.default.verifyResult&&(t.default.emit("risk-pay"),s.default.setVerifyResult("2"))},onLoad:function(e){var a=e.fromSDK||"0";(0,r.init)(e),(0,l.reportMetric)("miniprogram_cashier_onload_start",{fromSDK:a}),(0,c.systemCheck)("b_pay_77f1ad4y_sc",{entry:a}),this.setData({ttiStartTime:Date.now(),livePay:e.live_pay},(function(){(0,l.reportMetric)("miniprogram_cashier_onload_end",{fromSDK:a})})),(0,l.reportPageLoad)(),(0,l.reportMetric)(_),this.pageCustomData.speedStartTime=this.data.ttiStartTime||Date.now(),this.removeResultStorageSync(),i.default.getFingerPrint().then((function(e){s.default.setCommonParams({nb_fingerprint:e})})).catch((function(e){(0,l.reportDetailJsError)("收银台 finger print 格式化异常",{error:i.default.formatError(e)})})),this.setCommonParams(),this.initQueryParams(e),this.checkParams(e),s.default.setSubscribeMessage(),s.default.setPayResultInfo(),s.default.setPromotion(),this.fetchPageData()},onReady:function(){(0,l.reportMetric)(D),(0,c.systemCheck)("b_pay_9vinmi13_sc",{entry:s.default.fromSDK,duration:Date.now()-this.pageCustomData.speedStartTime})},onUnload:function(){this.setData({pageUnload:!0}),t.default.all.forEach((function(e,a){t.default.off(a)}));var e=s.default.payResultInfo,r=e.payResultStatus,o=e.resultSouceType,i=void 0===o?"":o,n=e.errorMessage;r||(r=q.default),(0,d.setResultStorageSync)(r);var c=Object.keys(s.default.promotion||{}).length>0;if(!this.pageCustomData.callICashier&&!c){var u=s.default.subscribeMessage,p=a(a({},n),{},{resultSouceType:i,cashierType:"standard-miniprogram-cashier"});Object.keys(u).length>0&&(p.subscribeMessage=u),(0,d.callbackSDKPay)(r,p),(0,l.owlDestroy)()}},setCommonParams:function(){var e=h.globalData,a=e.userId,t=e.openId,r=e.uuid,o=e.cityId,i=e.token,n=e.appid,c=e.location,d=void 0===c?{}:c,l=e.sysInfo,u=void 0===l?{}:l,p=e.mt_localCity,f=void 0===p?{}:p,y=e.mtpayCityId;s.default.setCommonParams({token:i,userid:a||"",openid:t,app_id:n,nb_uuid:r,nb_ci:y||f&&f.id||o||"",nb_location:d?"".concat(d.orig_latitude||d.latitude||0,"_").concat(d.orig_longitude||d.longitude||0):"0_0",nb_appversion:u&&u.version,nb_os:u&&u.platform,wxSDKVersion:u&&u.SDKVersion,outer_business_data:s.default.queryUrlParams.ext_param||""})},initQueryParams:function(e){var a={};Object.keys(e).forEach((function(t){a[t]=decodeURIComponent(e[t])})),e.callback_app_id===s.default.commonParams.app_id&&s.default.setIsSameMiniprogram(!0),"1"!==a.fromSDK&&(h.financePay={}),s.default.setSwimlane(a.swimlane),s.default.setTradeNo(a.tradeno),s.default.setPayToken(a.pay_token),s.default.setMerchantQueryParams({callbackAppId:a.callback_app_id,callbackPath:a.callback_path,from:a.from,extParam:a.ext_param||"",h5Scheme:a.h5_scheme||"/index/pages/h5/h5?weburl=",callbackType:a.callback_type||"redirectTo",rootPath:a.root_path||s.default.merchantQueryParams.rootPath}),s.default.setEnvRuntime(a.runtime||"production"),s.default.setFromSDK(a.fromSDK||"0");var t=a.tmplIds||"";if(t)try{s.default.setTmplIds(JSON.parse(t)),s.default.setSubscribeInfo({bizType:a.bizType||"",scenesType:a.scenesType||""})}catch(e){(0,l.reportDetailJsError)("tmplIds 入参异常",{queryUrlParams:a})}try{this.pageCustomData.standardParam=a.standardParam;var r=JSON.parse(a.standardParam||"{}");s.default.setPayMemberId(r.payMemberId||""),s.default.setCif(r.cif||"")}catch(e){(0,l.reportDetailJsError)("业务入参 standardParam 通过 JSON.parse 转换失败",{error:i.default.formatError(e)},"error")}},fetchPageData:function(){var e=this,t="".concat(i.default.getOrigin(),"/cashier/dispatcher");s.default.payMemberId&&(t="".concat(t,"?member_id=").concat(s.default.payMemberId)),s.default.commonParams.token&&s.default.commonParams.openid||this.setCommonParams(),(0,o.default)(t,a(a(a({},s.default.commonParams),s.default.staticData),{},{tradeno:s.default.tradeno,pay_token:s.default.payToken})).then((function(a){if(!e.data.pageUnload){e.addEventListeners();var t=a.cashier_info,r=a.cashier_type,o=a.pop_window,s=void 0===o?{}:o,i=t[r]||{},d=i.subject,u=i.total_fee,p=i.expire_time,f=i.current_time,y=i.order_info,h=i.pay_info,m=i.bonus,_=void 0===m?{}:m;e.setData({bonus:_,showPage:!0,originTotalFee:u,bonusUseSwitch:_.bonusUseSwitch,pop_window:s,orderData:{subject:d,total_fee:u,final_fee:u,expire_time:p,current_time:f,order_info:y}},(function(){e.reportTTIPoint()})),e.reportPageView(h),s&&"beforePay"===s.pop_scene&&(7===s.type?(e.setData({popData:s.pop_detail_info,showBeforePop:!0}),(0,c.moduleView)("b_pay_mqiifhpz_mv")):2===s.type&&1===h.length&&e.filterPayInfoArray(h,M).length),n.default.setCashierType(r),e.filterWxjspay(h),e.filterECNYPay(h),e.filterCreditPay(h),e.autoDirectpayFun(h,_),e.pageCustomData.hasReported||(e.pageCustomData.hasReported=!0,(0,l.reportMetric)(g)),(0,l.reportMetric)(P)}})).catch((function(a){e.callbackSpecialStorage(a.code,a.message),(0,d.handleCommonError)(a)}))},reportTTIPoint:function(){(0,l.reportPoint)(20,Date.now()-this.pageCustomData.speedStartTime)},filterWxjspay:function(e){var a=e.filter((function(e){return e.pay_type===M}));a.length>0?(this.setData({wxPayInfo:a[0]}),this.data.selectedPayType===M&&this.data.wxPayInfo.no_password_status&&(0,c.moduleView)("b_pay_2axvq77o_mv")):(t.default.emit(I,{show:!0,selected:!0,wxUsable:!1}),(0,l.reportDetailAjaxError)("收银台首页未下发微信支付,请尽快排查",{payInfo:e}))},filterECNYPay:function(e){var a=e.filter((function(e){return e.pay_type===E}));if(a.length>0){var t=a[0]||{},r=t.banklist_page||{},o=r.banklist||[],s=o.find((function(e){return e.selected}))||o[0],n=i.default.getProp(s,["discounts","no_balance","reduce"],0),c=0;c=this.data.originTotalFee-n>0?(this.data.originTotalFee-n).toFixed(2):0,this.setData({showECNYPay:!0,ecnyWalletInfo:r,selectedBank:s,bankLength:o.length,ecnyPayInfo:{name:t.name||"",status:t.status||-1,pay_type:t.pay_type||"",status_info:t.status_info||"",exceed_desc:t.exceed_desc||"",icon:t.icon||"",banklist:o},ecnyOrderInfo:{totalFee:c}}),(0,l.reportMetric)(S)}},filterCreditPay:function(e){var a=e.filter((function(e){return e.pay_type===U}));if(a.length>0){var t=a[0]||{};this.setData({showCreditPay:!0,creditPayInfo:t}),(0,l.reportMetric)(C)}},addEventListeners:function(){this.bonusSwitchListener(),this.showMTPayListener(),this.changePayTypeListener(),this.showMTPayPasswordVerifyListener(),this.changeBankListListener(),this.riskVerifyListener()},showMTPayListener:function(){var e=this;t.default.on(I,(function(a){e.setData({showMTPay:a.show,wxUsable:a.wxUsable}),a.show&&a.selected&&t.default.emit(A,x)}))},changePayTypeListener:function(){var e=this;t.default.on(A,(function(a){e.setData({selectedPayType:a,manualChangePayType:!0,"orderData.showTotalFee":!1,"orderData.total_fee":e.data.originTotalFee,"orderData.final_fee":e.data.originTotalFee},(function(){t.default.emit(V,a===x||a===E)}))}))},changeBankListListener:function(){var e=this;t.default.on(R,(function(a){var r=a.payType,o=a.bankIndex,s=i.default.getProp(e.data,["ecnyWalletInfo","banklist"],[]),n=i.default.getProp(s[o],["discounts","no_balance","reduce"],0),c=0;c=e.data.originTotalFee-n>0?(e.data.originTotalFee-n).toFixed(2):0;var d=Number(e.data.originTotalFee)!==Number(c);e.setData({selectedPayType:r,selectedBankIndex:o,selectedBank:s[o],"orderData.showTotalFee":d,"orderData.final_fee":c,ecnyOrderInfo:{totalFee:c}}),t.default.emit(V,r===E)}))},bonusSwitchListener:function(){var e=this;t.default.on(N,(function(a){var t=Math.round(100*(e.data.originTotalFee-e.data.bonus.bonusReduce))/100;t<=.01&&(t=.01);var r=a.switchStatus?t:e.data.originTotalFee,o=e.data.originTotalFee!==r;e.setData({eventSwitchResponse:!0,bonusUseSwitch:a.switchStatus}),e.data.selectedPayType!==E&&e.setData({"orderData.showTotalFee":o,"orderData.final_fee":r})}))},showMTPayPasswordVerifyListener:function(){var e=this;t.default.on("show-mtpay-password",(function(t){e.setData({showPassVerify:t.show,cashdeskInfo:t.cashdeskInfo,transInfo:a(a({},i.default.getProp(t.cashdeskInfo,["trans_info"],{})),{},{bonusUseSwitch:e.data.bonusUseSwitch})})}))},autoDirectpayFun:function(e,a){var t=e.length,r=this.filterPayInfoArray(e,M),o=1===t&&1===r.length,s=i.default.isValidObject(a),n=!(s&&a.bonusReduce<=0)&&a.bonusUseSwitch,c=!0;0===this.filterPayInfoArray(e,E).length&&(c=!1);var d=!0;0===this.filterPayInfoArray(e,U).length&&(d=!1),this.data.degradeMode||this.data.showBeforePop||this.data.showNopassSignPopup||!(o&&!s||o&&s&&n||t>1&&1===r.length&&!c&&!d)||this.submitPay()},filterPayInfoArray:function(e,a){return e.filter((function(e){return e.pay_type===a&&(e.status===O.normal||e.status===O.unstable)}))},triggerCloseECNYWallet:function(){this.setData({showECNYWallet:!1})},triggerShowPassVerify:function(){this.setData({showPassVerify:!0,showECNYWallet:!1})},triggerClosePassVerify:function(){this.setData({showPassVerify:!1})},triggerSetSelectedBank:function(e){var a=this;t.default.emit(R,{payType:this.data.selectedPayType,bankIndex:e.detail.selectedBankIndex}),this.setData({showECNYWallet:!1}),f.showLoading({title:"加载中"}),setTimeout((function(){f.hideLoading(),a.triggerShowPassVerify(),a.requestThirdDirectpay()}),300)},triggerSetECNYOrderInfo:function(e){this.setData({ecnyOrderInfo:e.detail.ecnyOrderInfo})},triggerShowECNYWallet:function(){i.default.getProp(this.data,["ecnyWalletInfo","banklist"],[]).length<2||this.setData({showECNYWallet:!0,showPassVerify:!1})},triggerVerifySuccess:function(){this.requestThirdDirectpay(s.default.verifyToken)},submitPay:function(){(0,c.moduleClick)("b_pay_oy0os0td_mc"),(0,c.moduleClick)("b_5l4Io");var e=this.data.selectedPayType;this.hidePopup(),e===x?this.degradeToICashier():e===U?this.requestMTPay():e===M&&this.data.pop_window&&2===this.data.pop_window.type&&!this.data.popupAlreadyPop?(this.pageCustomData.pop_scene=2,this.showNopassSignPopup()):this.requestThirdDirectpay()},requestMTPay:function(){var e=this,a=this.data.selectedPayType;if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,l.reportMetric)(b,{payType:this.data.selectedPayType});var t={pay_type:a,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam};this.data.bonusUseSwitch&&(t.bonus_reduce_switchs=1,t.payExtendParams=JSON.stringify({bonus_reduce_switchs:1})),n.default.initMTPay(t,(function(a){e.showPassVerify&&e.setData({showPassVerify:!1}),e.paySuccessAction(a)}),(function(){e.resetThrottle()}))}},requestThirdDirectpay:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var u=a(a(a(a({},s.default.commonParams),s.default.staticData),n),{},{tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_type:this.data.selectedPayType});if("1"===this.data.livePay&&(u.ext_param=JSON.stringify({live_pay:"1"})),this.data.selectedPayType===M&&(u.no_password_status=this.data.wxPayInfo.no_password_status?"true":"false",this.data.wxPayInfo.no_password_status&&((0,c.setTag)("c_PJmoK",{bid:"b_pay_2axvq77o_mc"}),(0,c.moduleClick)("b_pay_2axvq77o_mc"))),this.data.selectedPayType===E){var p=i.default.getProp(this.data,["selectedBank","card_info","token_id"],"");u.token_id=p,r&&(u.verify_token=r,u.cashticket_code=i.default.getProp(this.data.selectedBank,["discounts","no_balance","cashticket_code"],""),u.campaign_id=i.default.getProp(this.data.selectedBank,["discounts","no_balance","campaign_id"],""))}this.data.bonusUseSwitch&&(u.bonus_reduce=this.data.bonus.bonusReduce.toString()),this.data.payOrderNo&&(u.verify_pay_order_id=this.data.payOrderNo),r&&(u.verify_token=r);var y="".concat(i.default.getOrigin(),"/cashier/directpay");s.default.payMemberId&&(y="".concat(y,"?member_id=").concat(s.default.payMemberId)),s.default.commonParams.token&&s.default.commonParams.openid||this.setCommonParams(),(0,o.default)(y,u).then((function(a){if(!e.data.pageUnload){if(e.data.selectedPayType===E)e.resetThrottle(),r?e.paySuccessAction(a):e.callECNYPay(a);else if(e.data.selectedPayType===M){if(a&&a.riskVerifyData){var o={riskVerifyFlag:"1"};return a.riskVerifyData.riskVerifyToken&&(o.verify_token=a.riskVerifyData.riskVerifyToken),e.resetThrottle(),e.data.payOrderNo=a.payOrderNo||"",t.default.off("risk-pay"),t.default.on("risk-pay",(function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.requestThirdDirectpay(a.verifyToken||"",o)})),void(2===a.riskVerifyData.navigateType?(f.showToast({title:a.riskVerifyData.verifyData.toastBeforeVerify,mask:!0,duration:2e3,icon:"none"}),setTimeout((function(){f.navigateTo({url:i.default.formatVerifyUrl(a.riskVerifyData.verifyData)})}),2e3)):(e.setData({payOrderNo:e.data.payOrderNo}),t.default.emit("risk-verify",a.riskVerifyData)))}if(e.data.wxPayInfo.no_password_status&&!a.no_password_pay_status)return f.showToast({title:"因网络原因，部分订单需输入密码",icon:"none",duration:2e3,mask:!0}),(0,c.moduleView)("b_pay_5356q2ri_mv"),void setTimeout((function(){e.callWXPayment(a)}),2e3);e.callWXPayment(a)}(0,c.systemCheck)("b_pay_gh8rhzi0_sc"),(e.data.selectedPayType===M||e.data.selectedPayType===E&&r)&&(0,l.reportMetric)(T,{payType:e.data.selectedPayType})}})).catch((function(a){e.resetThrottle(),e.callbackSpecialStorage(a.code,a.message),(0,d.handleCommonError)(a),a.level!==d.CommonErrorLevel.MODAL_EXIT&&a.level!==d.CommonErrorLevel.EXIT&&e.data.selectedPayType===M&&e.failToShowMTPay()})),(0,l.reportMetric)(b,{payType:this.data.selectedPayType})}},callECNYPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=i.default.urlParse(e.verify_url).orderNo||"";s.default.setOrderNo(a),this.triggerShowPassVerify()},callWXPayment:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("alipaywap"!==a.pay_type){var t={};try{t=JSON.parse(a.url)}catch(e){return void(0,l.reportDetailJsError)("收银台 directpay JSON.parse 转换失败",{error:i.default.formatError(e),url:a.url},"error")}delete t.appId,t.success=function(){a.promotion?e.paySuccessAction(a):(0,p.subscribeHandler)(e.paySuccessAction,a)},t.fail=function(a){(0,l.reportMetric)(v,a),"requestPayment:fail:cancel"===a.errMsg||"requestPayment:fail cancel"===a.errMsg||"requestPayment:fail user close qrcode"===a.errMsg?(s.default.setPayResultInfo(q.cancel,B.wx,a),(0,l.reportMetric)(k,{result:"cancel"})):(e.failToShowMTPay(),s.default.setPayResultInfo(q.fail,B.wx,a),(0,l.reportMetric)(k,{result:"fail"}),(0,l.reportDetailJsError)("收银台支付失败",{error:a}))},t.complete=function(){e.resetThrottle()},"1"===this.data.livePay?f.requestOrderPayment(t):f.requestPayment(t)}else a.promotion?this.paySuccessAction(a):(0,p.subscribeHandler)(this.paySuccessAction,a)},paySuccessAction:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};(0,c.moduleClick)("b_293fe8or"),(0,l.reportMetric)(w,{payType:this.data.selectedPayType}),(0,l.reportMetric)(k,{result:"success",payType:this.data.selectedPayType}),t.default.emit("on-order-success"),this.submitCallback(e)},resetThrottle:function(){this.pageCustomData.throttlePayBtn=!1},failToShowMTPay:function(){t.default.emit(I,{show:!0,selected:!1,wxUsable:!0}),this.setData({degradeMode:!0})},submitCallback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.setData({alreadySucceed:!0}),s.default.setPayResultInfo(q.success,B.wx),e.promotion){s.default.setPromotion(e.promotion);var a="".concat(s.default.merchantQueryParams.rootPath||"","/finance-pay/pages/promotion/index?tradeno=").concat(s.default.tradeno,"&timestamp=").concat((new Date).getTime());return(0,c.systemCheck)("b_pay_miniprogram_payed_dialog_start_sc"),void(0,d.redirectToCurrMiniprogram)(a)}"navigateBack"!==s.default.merchantQueryParams.callbackType?s.default.isSameMiniprogram?(0,d.redirectToCurrMiniprogram)(s.default.merchantQueryParams.callbackPath):(0,d.backOtherMiniprogram)(s.default.tradeno,!0):(0,d.backMiniprogram)()},checkParams:function(e){["tradeno","pay_token","callback_app_id","callback_path","from"].forEach((function(a){e[a]||(m&&f.showModal({content:"接入参数错误 ".concat(a," 字段未传"),confirmText:"知道了",showCancel:!1}),(0,l.reportDetailJsError)("接入参数错误 ".concat(a," 未传"),{params:e}))}))},degradeToICashier:function(){if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,l.reportMetric)(b,{payType:x});var e={auth:"v2",token:s.default.commonParams.token,tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_success_url:s.default.merchantQueryParams.callbackPath,nb_app:s.default.staticData.nb_app,nb_location:s.default.commonParams.nb_location,nb_ci:s.default.commonParams.nb_ci,openid:s.default.commonParams.openid,app_id:s.default.commonParams.app_id,nb_uuid:s.default.commonParams.nb_uuid,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam,degrade_ext_param:this.pageCustomData.standardParam,degradeFromMiniprogramSDK:1,callback_type:s.default.merchantQueryParams.callbackType},a={tradeno:s.default.tradeno,from:s.default.merchantQueryParams.from,icashier:"1"},t=i.default.getOrigin(),r="".concat(t,"/i/cashier/show/index?").concat(i.default.stringify(e));this.pageCustomData.callICashier=!0;var o="/finance-pay/pages/h5/index?weburl=".concat(encodeURIComponent(r),"&").concat(i.default.stringify(a));s.default.merchantQueryParams.rootPath&&(o="".concat(s.default.merchantQueryParams.rootPath).concat(o)),(0,d.redirectToCurrMiniprogram)(o)}},removeResultStorageSync:function(){f.removeStorageSync("FINANCE_PAY_RESULT")},callbackSpecialStorage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";"117003"===e?s.default.setPayResultInfo(q.success,B.mt):s.default.setPayResultInfo(q.fail,B.mt,{message:"".concat(a,"(").concat(e,")")})},triggerSetPayResultInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};s.default.setPayResultInfo(e.detail.payResultStatus,e.detail.resultSouceType,e.detail.errorMessage)},reportPageView:function(e){var a="-999";e&&e.length&&(a=(a=e.reduce((function(e,a){return e+"|".concat(a.pay_type)}),"")).replace(/\|/,"")),(0,c.pageView)("c_PJmoK",{credit_style:"-999",merchant_no:"-999",mtcreditpay_status:"-999",open_source:"-999",sub_type:"0",pay_type:this.data.selectedPayType,sub_pay_type:a})},hidePopup:function(){this.data.showNopassSignPopup&&(0,c.moduleClick)("b_pay_t95w3p9t_mc",{pop_scene:this.pageCustomData.pop_scene}),this.setData({showBeforePop:!1,showNopassSignPopup:!1})},beforePopClick:function(){var e=this;if(this.data.showNopassSignPopup){this.setData({hasClickBeforePop:!0}),(0,c.setTag)("c_PJmoK",{bid:"b_pay_ib1chjo6_mc",pop_scene:this.pageCustomData.pop_scene}),(0,c.moduleClick)("b_pay_ib1chjo6_mc",{pop_scene:this.pageCustomData.pop_scene}),this.hidePopup();var a=setTimeout((function(){clearTimeout(a),f.navigateTo({url:e.data.popData.redirect_url})}),100)}else(0,c.moduleClick)("b_pay_6objva15_mc"),this.submitPay()},cancelAndPay:function(){(0,c.moduleClick)("b_pay_yhgtopz3_mc",{pop_scene:this.pageCustomData.pop_scene}),this.hidePopup(),this.requestThirdDirectpay()},showNopassSignPopup:function(){(0,c.moduleView)("b_pay_zau2i017_mv",{pop_scene:this.pageCustomData.pop_scene}),this.setData({popData:this.data.pop_window.pop_detail_info,showNopassSignPopup:!0,popupAlreadyPop:!0})},riskVerifyListener:function(){var e=this;t.default.on("risk-verify",(function(a){t.default.emit("close-verify-modal"),e.setData({riskVerifyData:a,showRiskPopup:1===a.navigateType})})),t.default.on("risk-popup-hide",(function(){e.setData({showRiskPopup:!1})}))}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/index.js'});require("finance-pay/pages/cashier/index.js");