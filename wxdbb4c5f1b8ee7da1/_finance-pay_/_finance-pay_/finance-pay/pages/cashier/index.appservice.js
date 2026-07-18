$gwx50_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx50_XC_11 || [];
function gz$gwx50_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'mt-pay-container'])
Z([[7],[3,'alreadySucceed']])
Z([3,'triggerSetPayResultInfo'])
Z([[7],[3,'orderData']])
Z([[7],[3,'wxPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'WX_JSPAY']]])
Z([[7],[3,'showECNYPay']])
Z([[7],[3,'ecnyPayInfo']])
Z([[2,'==='],[[7],[3,'selectedPayType']],[[6],[[7],[3,'constants']],[3,'ECNY_PAY']]])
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
Z(z[20])
Z([[7],[3,'showPassVerify']])
Z([[7],[3,'bankLength']])
Z([3,'triggerClosePassVerify'])
Z([3,'triggerShowECNYWallet'])
Z([3,'triggerVerifySuccess'])
Z([[7],[3,'cashdeskInfo']])
Z([[7],[3,'ecnyOrderInfo']])
Z([[6],[[7],[3,'orderData']],[3,'final_fee']])
Z(z[26])
Z(z[17])
Z([[7],[3,'selectedBank']])
Z(z[28])
Z([[7],[3,'transInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx50_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx50_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx50_XC_11=true;
var x=['./finance-pay/pages/cashier/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx50_XC_11_1()
var cUC=e_[x[0]].j
var oVC=_v()
_(r,oVC)
if(_oz(z,0,e,s,gg)){oVC.wxVkey=1
var lWC=_n('view')
_rz(z,lWC,'class',1,e,s,gg)
var o2C=_mz(z,'cashier-order-fee',['alreadySucceed',2,'bind:updateresult',1,'orderData',2],[],e,s,gg)
_(lWC,o2C)
var x3C=_mz(z,'pay-type',['payInfo',5,'selected',1],[],e,s,gg)
_(lWC,x3C)
var aXC=_v()
_(lWC,aXC)
if(_oz(z,7,e,s,gg)){aXC.wxVkey=1
var o4C=_mz(z,'ecny-pay-type',['payInfo',8,'selected',1],[],e,s,gg)
_(aXC,o4C)
}
var tYC=_v()
_(lWC,tYC)
if(_oz(z,10,e,s,gg)){tYC.wxVkey=1
var f5C=_mz(z,'credit-pay-type',['payInfo',11,'selected',1],[],e,s,gg)
_(tYC,f5C)
}
var eZC=_v()
_(lWC,eZC)
if(_oz(z,13,e,s,gg)){eZC.wxVkey=1
var c6C=_mz(z,'mt-pay-type',['payInfo',14,'selected',1],[],e,s,gg)
_(eZC,c6C)
}
var h7C=_mz(z,'bonus-pay-type',['bonus',16,'selectedPayType',1],[],e,s,gg)
_(lWC,h7C)
var b1C=_v()
_(lWC,b1C)
if(_oz(z,18,e,s,gg)){b1C.wxVkey=1
var o8C=_n('view')
_rz(z,o8C,'class',19,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,20,e,s,gg)){c9C.wxVkey=1
var lAD=_mz(z,'ecny-wallet',['bind:closeECNYWallet',21,'bind:setECNYOrderInfo',1,'bind:setSelectedBank',2,'bind:showPassVerify',3,'ecnyWalletInfo',4,'originalFee',5,'showECNYWallet',6],[],e,s,gg)
_(c9C,lAD)
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,28,e,s,gg)){o0C.wxVkey=1
var aBD=_mz(z,'pass-verify',['bankLength',29,'bind:closePassVerify',1,'bind:showECNYWallet',2,'bind:verifySuccess',3,'cashdeskInfo',4,'ecnyOrderInfo',5,'finalFee',6,'originalFee',7,'payType',8,'selectedBank',9,'showPassVerify',10,'transInfo',11],[],e,s,gg)
_(o0C,aBD)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
o0C.wxXCkey=1
o0C.wxXCkey=3
_(b1C,o8C)
}
aXC.wxXCkey=1
aXC.wxXCkey=3
tYC.wxXCkey=1
tYC.wxXCkey=3
eZC.wxXCkey=1
eZC.wxXCkey=3
b1C.wxXCkey=1
b1C.wxXCkey=3
_(oVC,lWC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oVC.wxXCkey=1
oVC.wxXCkey=3
cUC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx50_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx50_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = [$gwx50_XC_11, './finance-pay/pages/cashier/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/index.wxml'] = $gwx50_XC_11( './finance-pay/pages/cashier/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/index.js";define("finance-pay/pages/cashier/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},a=e(require("../../common/mitt")),r=require("../../common/initialize"),o=e(require("../../common/ajax")),s=e(require("../../common/env")),n=e(require("../../common/util")),i=e(require("./components/mt-pay-class/index")),c=require("../../common/analytics"),u=require("../../business/common-callback"),l=require("../../common/monitor"),d=e(require("../../common/constants")),f=require("../../business/subscribe"),p=getApp(),y="staging"===s.default.envRuntime,h="cashier-start",m="cashier-fetch-success",P="cashier-fetch-success-session",_="cashier-submit-btn",g="cashier-directpay-success",b="cashier-pay-success",T="cashier-pay-fail",S="cashier-before-start",w="pay_order_transfer_result",v="pay_result",C="cashier_onready",D="show_ECNY",k="show_credit_pay",I=d.default.SHOW_MTPAY_EVENT,M=d.default.WX_JSPAY,E=d.default.ECNY_PAY,x=d.default.MT_BACKUP_PAY,R=d.default.DATA_SWITCH_EVENT,N=d.default.DISABLED_BONUS_EVENT,O=d.default.CHANGE_PAY_TYPE,A=d.default.FINANCE_PAY_RESULT,Y=d.default.STORAGE_RESULT,U=d.default.COMMON_TTI_POINT,q=d.default.TTI_POINTS,V=d.default.PAY_TYPE_FOR_BUSINESS,L=d.default.CASHIER_TYPE_FOR_BUSINESS,B=d.default.PAY_TYPE_STATUS,F=d.default.CREDIT_PAY,W=d.default.SHOW_MTPAY_PASSWORD_VERIFY_EVENT,Q=d.default.ON_ORDER_SUCCESS_EVENT;Page({data:{constants:d.default,ttiStartTime:0,originTotalFee:0,orderData:{},bonus:{},bonusUseSwitch:!1,selectedPayType:M,showPage:!1,manualChangePayType:!1,eventSwitchResponse:!1,wxPayInfo:{},wxUsable:!0,degradeMode:!1,showMTPay:!1,cashdeskInfo:{},transInfo:{},mtPayInfo:{name:"美团支付",status:0,pay_type:x,status_info:"",icon:{disable:"https://p0.meituan.net/pay/f541441e59a1a2bf7974214486ce74671164.png",enable:"https://p1.meituan.net/pay/18c284e4fda1d48765e5d4a22f694dab1766.png"}},alreadySucceed:!1,showECNYPay:!1,showECNYWallet:!1,showCreditPay:!1,creditPayInfo:{},ecnyPayInfo:{},ecnyWalletInfo:{},bankLength:0,showPassVerify:!1,selectedBank:{},ecnyOrderInfo:{}},pageCustomData:{payResultStatus:"",resultSouceType:"",errorMessage:{},speedStartTime:0,hasReported:!1,throttlePayBtn:!1,standardParam:"",callICashier:!1},onLoad:function(e){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,a){return function r(o,s){try{var n=t[o](s),i=n.value}catch(e){return void a(e)}if(!n.done)return Promise.resolve(i).then((function(e){r("next",e)}),(function(e){r("throw",e)}));e(i)}("next")}))}}(regeneratorRuntime.mark((function a(){var o,n,i,u,d,f,y,m,P,_;return regeneratorRuntime.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if((0,r.init)(e),(0,l.reportMetric)("miniprogram_cashier_onload_start"),(0,c.systemCheck)("b_pay_77f1ad4y_sc"),t.setData({ttiStartTime:Date.now()},(function(){(0,l.reportMetric)("miniprogram_cashier_onload_end")})),(0,l.reportMetric)(S),(0,l.reportPageLoad)(),t.pageCustomData.speedStartTime=t.data.ttiStartTime||Date.now(),t.removeResultStorageSync(),wx.showLoading({title:"加载中"}),t.getFingerPrint().then((function(e){s.default.setCommonParams({nb_fingerprint:e})})).catch((function(){})),o=e.mtUserId,n=e.token,i=p.$user.openId,u=p.$uuid,d=p.appId,f=p.$systemInfo||{},y=p.models.location.get()||{},0!==Object.keys(y).length){a.next=19;break}return a.next=18,p.models.location.fetch();case 18:y=a.sent;case 19:m=y.locationCity&&y.locationCity.id||1,P=m,_=p.$location||{},(0,l.reportMetric)(h),(0,l.reportMetric)(w,{result:"start"}),s.default.setCommonParams({token:n,userid:o||"",openid:i,app_id:d,nb_uuid:u,nb_ci:m||y&&mt_localCitylocationCity&&mt_localCitylocationCity.id||P||"",nb_location:_?(_.orig_latitude||_.latitude||0)+"_"+(_.orig_longitude||_.longitude||0):"0_0",nb_appversion:f&&f.version,wxSDKVersion:f&&f.SDKVersion,outer_business_data:s.default.queryUrlParams.ext_param||""}),t.initQueryParams(e),t.checkParams(e),s.default.setSubscribeMessage(),s.default.setPayResultInfo(),s.default.setPromotion(),t.fetchPageData();case 31:case"end":return a.stop()}}),a,t)})))()},onShow:function(){(0,c.pageView)("c_PJmoK")},onReady:function(){(0,l.reportMetric)(C),(0,c.systemCheck)("b_pay_9vinmi13_sc")},onHide:function(){(0,l.reportSpeed)()},onUnload:function(){a.default.off(R),a.default.off(I),a.default.off(O),a.default.off(W),(0,l.reportSpeed)();var e=s.default.payResultInfo,r=e.payResultStatus,o=e.resultSouceType,n=void 0===o?"":o,i=e.errorMessage;r||(r=Y.default),(0,u.setResultStorageSync)(r);var c=Object.keys(s.default.promotion||{}).length>0;if(!this.pageCustomData.callICashier&&!c){var d=s.default.subscribeMessage,f=t({},i,{resultSouceType:n,cashierType:L.standardMiniprogramCashier});Object.keys(d).length>0&&(f.subscribeMessage=d),(0,u.callbackSDKPay)(r,f)}},initQueryParams:function(e){var t={};Object.keys(e).forEach((function(a){t[a]=decodeURIComponent(e[a])})),e.callback_app_id===s.default.commonParams.app_id&&s.default.setIsSameMiniprogram(!0),s.default.setSwimlane(t.swimlane),s.default.setTradeNo(t.tradeno),s.default.setPayToken(t.pay_token),s.default.setMerchantQueryParams({callbackAppId:t.callback_app_id,callbackPath:t.callback_path,from:t.from,extParam:t.ext_param||"",h5Scheme:t.h5_scheme||s.default.merchantQueryParams.h5Scheme,callbackType:t.callback_type||s.default.merchantQueryParams.callbackType,rootPath:t.root_path||s.default.merchantQueryParams.rootPath}),s.default.setEnvRuntime(t.runtime||"production"),s.default.setFromSDK(t.fromSDK||"0");var a=t.tmplIds||"";if(a)try{s.default.setTmplIds(JSON.parse(a))}catch(e){(0,l.reportDetailJsError)("tmplIds 入参异常",{queryUrlParams:t})}try{this.pageCustomData.standardParam=t.standardParam;var r=JSON.parse(t.standardParam||"{}");s.default.setPayMemberId(r.payMemberId||"")}catch(e){(0,l.reportDetailJsError)("业务入参 standardParam 通过 JSON.parse 转换失败",{error:n.default.formatError(e)},"error")}},fetchPageData:function(){var e=this,a=n.default.getOrigin()+"/cashier/dispatcher";s.default.payMemberId&&(a=a+"?member_id="+s.default.payMemberId),(0,o.default)(a,t({},s.default.commonParams,s.default.staticData,{tradeno:s.default.tradeno,pay_token:s.default.payToken})).then((function(t){e.addEventListeners();var a=t.cashier_info,r=t.cashier_type,o=a[r]||{},s=o.subject,n=o.total_fee,c=o.expire_time,u=o.current_time,d=o.order_info,f=o.pay_info,p=o.bonus,y=void 0===p?{}:p;e.setData({bonus:y,showPage:!0,originTotalFee:n,bonusUseSwitch:y.bonusUseSwitch,orderData:{subject:s,total_fee:n,final_fee:n,expire_time:c,current_time:u,order_info:d}},(function(){e.reportTTIPoint()})),i.default.setCashierType(r),e.autoDirectpayFun(f,y),e.filterWxjspay(f),e.filterECNYPay(f),e.filterCreditPay(f),e.pageCustomData.hasReported||(e.pageCustomData.hasReported=!0,(0,l.reportMetric)(P)),(0,l.reportMetric)(m)})).catch((function(t){e.callbackSpecialStorage(t.code,t.message),(0,u.handleCommonError)(t)}))},reportTTIPoint:function(){var e=s.default.commonParams.app_id,t=q[e];t?(0,l.reportPoint)(t,Date.now()-this.pageCustomData.speedStartTime):(0,l.reportPoint)(U,Date.now()-this.pageCustomData.speedStartTime)},filterWxjspay:function(e){var t=e.filter((function(e){return e.pay_type===M}));t.length>0?this.setData({wxPayInfo:t[0]}):(a.default.emit(I,{show:!0,selected:!0,wxUsable:!1}),(0,l.reportDetailAjaxError)("收银台首页未下发微信支付,请尽快排查",{payInfo:e}))},filterECNYPay:function(e){var t=e.filter((function(e){return e.pay_type===E}));if(t.length>0){var a,r=t[0]||{},o=r.banklist_page||{},s=o.banklist||[],i=s.find((function(e){return e.selected}))||s[0],c=n.default.getProp(i,["discounts","no_balance","reduce"],0);a=this.data.originTotalFee-c>0?(this.data.originTotalFee-c).toFixed(2):0,this.setData({showECNYPay:!0,ecnyWalletInfo:o,selectedBank:i,bankLength:s.length,ecnyPayInfo:{name:r.name||"",status:r.status||-1,pay_type:r.pay_type||"",status_info:r.status_info||"",exceed_desc:r.exceed_desc||"",icon:r.icon||""},ecnyOrderInfo:{totalFee:a}}),(0,l.reportMetric)(D)}},filterCreditPay:function(e){var t=e.filter((function(e){return e.pay_type===F}));if(t.length>0){var a=t[0]||{};this.setData({showCreditPay:!0,creditPayInfo:a}),(0,l.reportMetric)(k)}},addEventListeners:function(){this.bonusSwitchListener(),this.showMTPayListener(),this.changePayTypeListener(),this.showMTPayPasswordVerifyListener()},showMTPayListener:function(){var e=this;a.default.on(I,(function(t){e.setData({showMTPay:t.show,wxUsable:t.wxUsable}),t.show&&t.selected&&a.default.emit(O,x)}))},changePayTypeListener:function(){var e=this;a.default.on(O,(function(t){e.setData({selectedPayType:t,manualChangePayType:!0}),a.default.emit(N,t===x||t===E)}))},bonusSwitchListener:function(){var e=this;a.default.on(R,(function(t){var a=Math.round(100*(e.data.originTotalFee-e.data.bonus.bonusReduce))/100;a<=.01&&(a=.01);var r=t.switchStatus?a:e.data.originTotalFee,o=e.data.originTotalFee!==r;e.setData({eventSwitchResponse:!0,bonusUseSwitch:t.switchStatus,"orderData.showTotalFee":o,"orderData.final_fee":r})}))},showMTPayPasswordVerifyListener:function(){var e=this;a.default.on(W,(function(a){e.setData({showPassVerify:a.show,cashdeskInfo:a.cashdeskInfo,transInfo:t({},n.default.getProp(a.cashdeskInfo,["trans_info"],{}),{bonusUseSwitch:e.data.bonusUseSwitch})})}))},autoDirectpayFun:function(e,t){var a=e.length,r=this.filterPayInfoArray(e,M),o=1===a&&1===r.length,s=n.default.isValidObject(t),i=!(s&&t.bonusReduce<=0)&&t.bonusUseSwitch,c=!0;0===this.filterPayInfoArray(e,E).length&&(c=!1);var u=!0;0===this.filterPayInfoArray(e,F).length&&(u=!1),!this.data.degradeMode&&(o&&!s||o&&s&&i||a>1&&1===r.length&&!c&&!u)&&this.submitPay()},filterPayInfoArray:function(e,t){return e.filter((function(e){return e.pay_type===t&&(e.status===B.normal||e.status===B.unstable)}))},triggerCloseECNYWallet:function(){this.setData({showECNYWallet:!1})},triggerShowPassVerify:function(){this.setData({showPassVerify:!0,showECNYWallet:!1})},triggerClosePassVerify:function(){this.setData({showPassVerify:!1})},triggerSetSelectedBank:function(e){var t=this;this.setData({selectedBank:e.detail.selectedBank,showECNYWallet:!1}),wx.showLoading({title:"加载中"}),setTimeout((function(){wx.hideLoading(),t.triggerShowPassVerify(),t.requestThirdDirectpay()}),300)},triggerSetECNYOrderInfo:function(e){this.setData({ecnyOrderInfo:e.detail.ecnyOrderInfo})},triggerShowECNYWallet:function(){n.default.getProp(this.data,["ecnyWalletInfo","banklist"],[]).length<2||this.setData({showECNYWallet:!0,showPassVerify:!1})},triggerVerifySuccess:function(){this.requestThirdDirectpay(s.default.verifyToken)},submitPay:function(){(0,c.moduleClick)("b_pay_oy0os0td_mc");var e=this.data.selectedPayType;e===x?this.degradeToICashier():e===F?this.requestMTPay():this.requestThirdDirectpay(),(0,c.moduleClick)("b_5l4Io")},requestMTPay:function(){var e=this,t=this.data.selectedPayType;if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var a={pay_type:t,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam};this.data.bonusUseSwitch&&(a.bonus_reduce_switchs=1,a.payExtendParams=JSON.stringify({bonus_reduce_switchs:1})),i.default.initMTPay(a,(function(t){e.showPassVerify&&e.setData({showPassVerify:!1}),e.paySuccessAction(t)}),(function(){e.resetThrottle()})),(0,l.reportMetric)(_,{payType:this.data.selectedPayType})}},requestThirdDirectpay:function(){var e=this,a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0;var r=t({},s.default.commonParams,s.default.staticData,{tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_type:this.data.selectedPayType});if(this.data.selectedPayType===E){var i=n.default.getProp(this.data,["selectedBank","card_info","token_id"],"");r.token_id=i,a&&(r.verify_token=a,r.cashticket_code=n.default.getProp(this.data.selectedBank,["discounts","no_balance","cashticket_code"],""),r.campaign_id=n.default.getProp(this.data.selectedBank,["discounts","no_balance","campaign_id"],""))}this.data.bonusUseSwitch&&(r.bonus_reduce=this.data.bonus.bonusReduce.toString());var d=n.default.getOrigin()+"/cashier/directpay";s.default.payMemberId&&(d=d+"?member_id="+s.default.payMemberId),(0,o.default)(d,r).then((function(t){e.data.selectedPayType===E?(e.resetThrottle(),a?e.paySuccessAction(t):e.callECNYPay(t)):e.data.selectedPayType===M&&e.callWXPayment(t),(0,c.systemCheck)("b_pay_gh8rhzi0_sc"),(e.data.selectedPayType===M||e.data.selectedPayType===E&&a)&&(0,l.reportMetric)(g,{payType:e.data.selectedPayType})})).catch((function(t){e.resetThrottle(),e.callbackSpecialStorage(t.code,t.message),(0,u.handleCommonError)(t),t.level!==u.CommonErrorLevel.MODAL_EXIT&&t.level!==u.CommonErrorLevel.EXIT&&e.data.selectedPayType===M&&e.failToShowMTPay()})),(0,l.reportMetric)(_,{payType:this.data.selectedPayType})}},callECNYPay:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=n.default.urlParse(e.verify_url).orderNo||"";s.default.setOrderNo(t),this.triggerShowPassVerify()},callWXPayment:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if("alipaywap"===t.pay_type)return(0,l.reportDetailJsError)("非预期流程，收银台下发alipaywap，线下忽略此报错"),void(t.promotion?this.paySuccessAction(t):(0,f.subscribeHandler)(this.paySuccessAction,t));var a={};try{a=JSON.parse(t.url)}catch(e){return void(0,l.reportDetailJsError)("收银台 directpay JSON.parse 转换失败",{error:n.default.formatError(e),url:t.url},"error")}delete a.appId,a.success=function(){t.promotion?e.paySuccessAction(t):(0,f.subscribeHandler)(e.paySuccessAction,t)},a.fail=function(t){(0,l.reportMetric)(T,t),"requestPayment:fail:cancel"===t.errMsg||"requestPayment:fail cancel"===t.errMsg||"requestPayment:fail user close qrcode"===t.errMsg?(s.default.setPayResultInfo(Y.cancel,V.wx,t),(0,l.reportMetric)(v,{result:"cancel"})):(e.failToShowMTPay(),s.default.setPayResultInfo(Y.fail,V.wx,t),(0,l.reportMetric)(v,{result:"fail"}),(0,l.reportDetailJsError)("收银台支付失败",{error:t}))},a.complete=function(t){e.resetThrottle()},wx.requestPayment(a)},paySuccessAction:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};a.default.emit(Q),this.submitCallback(e),(0,c.moduleClick)("b_293fe8or"),(0,l.reportMetric)(b,{payType:this.data.selectedPayType}),(0,l.reportMetric)(v,{result:"success",payType:this.data.selectedPayType}),(0,l.reportMetric)(w,{result:"success",payType:this.data.selectedPayType})},resetThrottle:function(){this.pageCustomData.throttlePayBtn=!1},failToShowMTPay:function(){a.default.emit(I,{show:!0,selected:!1,wxUsable:!0}),this.setData({degradeMode:!0})},submitCallback:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};if(this.setData({alreadySucceed:!0}),s.default.setPayResultInfo(Y.success,V.wx),e.promotion){s.default.setPromotion(e.promotion);var t=(s.default.merchantQueryParams.rootPath||"")+"/finance-pay/pages/promotion/index?tradeno="+s.default.tradeno;(0,u.redirectToCurrMiniprogram)(t)}else"navigateBack"!==s.default.merchantQueryParams.callbackType?s.default.isSameMiniprogram?(0,u.redirectToCurrMiniprogram)(s.default.merchantQueryParams.callbackPath):(0,u.backOtherMiniprogram)(s.default.tradeno,!0):(0,u.backMiniprogram)()},checkParams:function(e){["tradeno","pay_token","callback_app_id","callback_path","from"].forEach((function(t){e[t]||(y&&wx.showModal({content:"接入参数错误 "+t+" 字段未传",success:function(e){e.confirm},confirmText:"知道了",showCancel:!1}),(0,l.reportDetailJsError)("接入参数错误 "+t+" 未传",{params:e}))})),"0"===s.default.fromSDK&&(0,l.reportDetailJsError)("[H5]收银台业务接入参数",{params:e})},degradeToICashier:function(){if(!this.pageCustomData.throttlePayBtn){this.pageCustomData.throttlePayBtn=!0,(0,l.reportMetric)(_,{payType:x});var e={auth:"v2",token:s.default.commonParams.token,tradeno:s.default.tradeno,pay_token:s.default.payToken,pay_success_url:s.default.merchantQueryParams.callbackPath,nb_app:s.default.staticData.nb_app,nb_location:s.default.commonParams.nb_location,nb_ci:s.default.commonParams.nb_ci,openid:s.default.commonParams.openid,app_id:s.default.commonParams.app_id,nb_uuid:s.default.commonParams.nb_uuid,ext_param:s.default.merchantQueryParams.extParam,outer_business_data:s.default.merchantQueryParams.extParam,degrade_ext_param:this.pageCustomData.standardParam,degradeFromMiniprogramSDK:1,callback_type:s.default.merchantQueryParams.callbackType},t={tradeno:s.default.tradeno,from:s.default.merchantQueryParams.from},a=n.default.getOrigin()+"/i/cashier/show/index?"+n.default.stringify(e);this.pageCustomData.callICashier=!0;var r="/finance-pay/pages/h5/index?weburl="+encodeURIComponent(a)+"&"+n.default.stringify(t);s.default.merchantQueryParams.rootPath&&(r=""+s.default.merchantQueryParams.rootPath+r),(0,u.redirectToCurrMiniprogram)(r)}},removeResultStorageSync:function(){wx.removeStorageSync(A)},callbackSpecialStorage:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";"117003"===e?s.default.setPayResultInfo(Y.success,V.mt):s.default.setPayResultInfo(Y.fail,V.mt,{message:t+"("+e+")"})},triggerSetPayResultInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};s.default.setPayResultInfo(e.detail.payResultStatus,e.detail.resultSouceType,e.detail.errorMessage)},getFingerPrint:function(){return new Promise((function(e,t){try{p.finger.then((function(t){t.finger.g((function(t){e(t||"")}))}))}catch(e){t(e)}}))}})}();
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/index.js'});require("finance-pay/pages/cashier/index.js");