$gwx102_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_45 || [];
function gz$gwx102_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-buy'])
Z([[7],[3,'orderBuyStyle']])
Z([[2,'!'],[[7],[3,'isLogin']]])
Z([[2,'||'],[[2,'+'],[[2,'||'],[[6],[[6],[[7],[3,'addressSection']],[3,'recipient']],[3,'address']],[1,'']],[[2,'||'],[[6],[[6],[[7],[3,'addressSection']],[3,'recipient']],[3,'houseNumber']],[1,'']]],[1,'请选择收货地址']])
Z([3,'toReceiveAddress'])
Z([3,'getNavigationBarHeight'])
Z([3,'goBack'])
Z([[7],[3,'headerOpacity']])
Z([3,'address-area'])
Z([3,'section address-section'])
Z([3,'clickMedicineCancel'])
Z([1,true])
Z([1,false])
Z([[6],[[7],[3,'medicine']],[3,'show']])
Z([[6],[[7],[3,'medicine']],[3,'slideStatus']])
Z([3,'z-index: 2300'])
Z([3,'slideContent'])
Z(z[16])
Z([[6],[[7],[3,'submitResponceMedicine']],[3,'buttonMsg']])
Z([[6],[[7],[3,'submitResponceMedicine']],[3,'logoUrl']])
Z([[6],[[7],[3,'submitResponceMedicine']],[3,'tipMsg']])
Z([3,'continueOrder'])
Z([1,2])
Z([3,'questionnaire-modal'])
Z([3,'normalBuyPreview'])
Z([3,'subscribe-mask'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_45=true;
var x=['./paotui/order/pages/orderBuy/orderBuy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_45_1()
var tMO=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var eNO=_v()
_(tMO,eNO)
if(_oz(z,2,e,s,gg)){eNO.wxVkey=1
}
var bOO=_mz(z,'customer-header',['address',3,'bind:action',1,'bind:get-navigation-bar-height',2,'bind:go-back',3,'opacity',4],[],e,s,gg)
_(tMO,bOO)
var oPO=_n('address-area')
_rz(z,oPO,'id',8,e,s,gg)
_(tMO,oPO)
var xQO=_n('good-discription')
_(tMO,xQO)
var oRO=_n('view')
_rz(z,oRO,'class',9,e,s,gg)
var fSO=_n('address-buy')
_(oRO,fSO)
var cTO=_n('predict-price')
_(oRO,cTO)
_(tMO,oRO)
var hUO=_n('cost')
_(tMO,hUO)
var oVO=_n('receipt')
_(tMO,oVO)
var cWO=_n('submit')
_(tMO,cWO)
var oXO=_mz(z,'foot-slide',['bind:click-cancel',10,'disableRight',1,'hasSubmit',2,'show',3,'slideStatus',4,'style',5],[],e,s,gg)
var lYO=_mz(z,'view',['class',16,'slot',1],[],e,s,gg)
var aZO=_mz(z,'medicine-content',['buttonMsg',18,'logoUrl',1,'tipMsg',2],[],e,s,gg)
_(lYO,aZO)
_(oXO,lYO)
_(tMO,oXO)
var t1O=_mz(z,'questionnaire-modal',['bind:continue-order',21,'businessType',1,'id',2,'pageKey',3],[],e,s,gg)
_(tMO,t1O)
var e2O=_n('subscribe-mask')
_rz(z,e2O,'id',25,e,s,gg)
_(tMO,e2O)
eNO.wxXCkey=1
_(r,tMO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/order/pages/orderBuy/orderBuy.wxml'] = [$gwx102_XC_45, './paotui/order/pages/orderBuy/orderBuy.wxml'];else __wxAppCode__['paotui/order/pages/orderBuy/orderBuy.wxml'] = $gwx102_XC_45( './paotui/order/pages/orderBuy/orderBuy.wxml' );
	;__wxRoute = "paotui/order/pages/orderBuy/orderBuy";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/order/pages/orderBuy/orderBuy.js";define("paotui/order/pages/orderBuy/orderBuy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../constants.js"),i=require("../../../modules/api/monitor/cat.js"),n=require("../../../modules/api/login.js"),o=e(require("../../../modules/api/lx.js")),s=require("../../../modules/api/metrics.js"),r=require("../../../modules/api/route.js"),a=e(require("../../../modules/global.js")),d=e(require("../../../modules/page.js")),c=require("../../../modules/utils/abtest.js"),u=require("../../../modules/utils/storage.js"),l=e(require("../../../modules/utils/util.js")),p=require("../../utils/submitStatusControl.js"),h=require("../../../modules/utils/featureRaptorMonitor.js"),g=require("./store/index.js"),f=require("../../../modules/utils/clientUtil.js"),v={allState:{},allNoFreshState:{},resetState:function(){this.allState=(0,g.getState)(),l.default.deepExtend(this.allNoFreshState,(0,g.getNoFreshState)()),(0,g.resetState)(),(0,g.dispatchNoFreshState)((0,g.createInitNoFreshState)())},restoreState:function(){(0,g.dispatch)(this.allState),(0,g.dispatchNoFreshState)(this.allNoFreshState)}};(0,d.default)({data:{orderBuyStyle:a.default.isIpx?"padding-bottom: 276rpx;":"",headerOpacity:0,businessType:t.BUSINESS_TYPE_BUY},isFirstShow:!0,notifyOnBack:!0,options:null,onPageScroll:function(e){this.setData({headerOpacity:Math.min(e.scrollTop/40,1)})},getNavigationBarHeight:function(e){var t;(0,g.dispatch)({navigationBarHeight:(null===(t=null==e?void 0:e.detail)||void 0===t?void 0:t.navigationBarHeight)||91})},authLogin:function(){(0,g.dispatch)((function(e){return e.authLogin}))},toReceiveAddress:function(){(0,g.dispatch)((function(e){return e.toReceiveAddress}))},agreementDialogCancel:function(){o.default.click("b_3yxu2saf"),(0,g.dispatch)({showAgreementDialog:!1})},agreementDialogConfirm:function(){o.default.click("b_wmk7v4m5"),(0,g.dispatch)({showAgreementDialog:!1}),(0,g.dispatch)((function(e){return e.submit}),t.SUBMIT_ENTRANCE_PRIVACY)},clickMedicineCancel:function(){(0,g.dispatch)({"medicine.show":!1,"medicine.slideStatus":"hidden"});var e=(0,g.getState)((function(e){return e.contentSection.description}));o.default.view("b_banma_1xy9vjr1_mc",{businessType:t.BUSINESS_TYPE_BUY,pt_goods_content:e})},initParams:function(e){e=l.default.decodeOptions(e),this.options=e;var t=(0,g.getState)((function(e){return e.addressSection}));e.isEncryption&&e.receivePhone&&(e.encryptionPhone=e.receivePhone.replace(/^(\d{3})\d{4}(\d+)/,"$1****$2"));var i={};e.description&&(i["contentSection.description"]=e.description),e.purchaseGoodType&&(i["contentSection.purchaseGoodType"]=e.purchaseGoodType),e.purchaseGoodCategoryId&&"undefined"!==e.purchaseGoodCategoryId&&"null"!==e.purchaseGoodCategoryId&&"NaN"!==e.purchaseGoodCategoryId?i["contentSection.purchaseGoodCategoryId"]=e.purchaseGoodCategoryId:i["contentSection.purchaseGoodCategoryId"]="0",e.previewEntrance&&(i["contentSection.previewEntrance"]=e.previewEntrance),i=function(e,t,i){return t.sendAddress&&(e["addressSection.buy"]=Object.assign({},i.buy,{latitude:t.sendLat||0,longitude:t.sendLng||0,address:t.sendAddress||"",id:t.sendId||0})),e}(i=function(e,t,i){return t.receiveAddress&&(e["addressSection.recipient"]=Object.assign({},i.recipient,{name:t.receiveName||"",phone:t.receivePhone||"",address:t.receiveAddress||"",longitude:t.receiveLng||0,latitude:t.receiveLat||0,houseNumber:t.receiveHouseNumber||"",gender:t.receiveGender||"",id:t.receiveId||0,encryptionPhone:t.encryptionPhone||""})),e}(i,e,t),e,t),function(e){e.receiveAddress&&(0,g.dispatch)((function(e){return e.setOriginalAddress}),{type:"fetchAddress",address:{name:e.receiveAddress||"",houseNum:e.receiveHouseNumber||"",lat:e.receiveLat||0,lng:e.receiveLng||0}}),e.sendAddress&&(0,g.dispatch)((function(e){return e.setOriginalAddress}),{type:"recipientAddress",address:{name:e.sendAddress||"",houseNum:e.sendHouseNumber||"",lat:e.sendLat||0,lng:e.sendLng||0}})}(e),(0,g.dispatchNoFreshState)({scene_id:JSON.parse(e.subSceneData||"{}").scene_id||"",isEncryption:!!e.isEncryption,recommendAddr:void 0===e.recommendAddr||e.recommendAddr}),(0,g.dispatch)(i)},paySuccess:function(e){var t;e===(0,g.getState)((function(e){return e.payOrderId}))&&(null===(t=this.modal)||void 0===t||t.call(this,{content:"订单已支付",showCancel:!1,confirm:function(){(0,r.navigateBack)()}}))},initAddressRecommend:function(){var e=c.globalConfig.testIdMapping.address_recommend||202;(0,g.dispatch)({strategy:e})},initQueueBargin:function(){(0,g.dispatch)({queueBarginSwitchStrategy:c.globalConfig.testIdMapping.consult_price||"A"})},initClosedAoiTipTestV1:function(){var e;(0,g.dispatch)({closedAoiTipTestV1:"B"===(null===(e=null==c.globalConfig?void 0:c.globalConfig.testIdMapping)||void 0===e?void 0:e.closed_aoi_tip_v1)})},initClosedAoiTipTestV2:function(){var e;(0,g.dispatch)({closedAoiTipTestV2:"B"===(null===(e=null==c.globalConfig?void 0:c.globalConfig.testIdMapping)||void 0===e?void 0:e.closed_AOI_recommend)})},initAutoSaveAddressForCloseAoiSwitch:function(){var e,t;(0,g.dispatch)({autoSaveAddressForCloseAoiSwitch:(null===(t=null===(e=null==c.globalConfig?void 0:c.globalConfig.funcConfigResult)||void 0===e?void 0:e.autoSaveAddressForCloseAoiDegrade)||void 0===t?void 0:t.support)||!1})},initGoodsCodeStrategy:function(){var e=c.globalConfig.testIdMapping.goods_code_switch||"A";(0,g.dispatch)({goodsCodeSwitchStrategy:e})},initPageMetricsHandler:function(){var e=(0,s.startMetricsPagePoint)(this,"order_buy_load_full",{num:2});(0,g.dispatchNoFreshState)({pageMetricsHandler:e})},initOrderSource:function(e){var t,i,n="帮我买";if(e.oneMoreOrderId){var o=getCurrentPages();if(o.length>=2){var s=o[o.length-2],r=(null===(i=(0,f.webViewToNativeRoute)(null==s?void 0:s.route,null===(t=null==s?void 0:s.options)||void 0===t?void 0:t.url))||void 0===i?void 0:i.route)||"";r.indexOf("/orderList/orderList")>-1?n="订单列表页-再来一单":r.indexOf("/orderDetail/orderDetail")>-1&&(n="订单详情页-再来一单")}}(0,g.dispatchNoFreshState)({order_source:n})},initOneMoreOrder:function(e){(0,g.dispatch)({fromOneMoreOrder:!0,oneMoreOrderId:e.oneMoreOrderId})},initEvent:function(){var e,t,i,n,o=this;null===(e=this.on)||void 0===e||e.call(this,"addrList.delete",(function(e){var t=e.data.deletedAddr;(0,g.getState)((function(e){return e.addressSection})).recipient.id===t.id&&((0,g.dispatch)({hasEdited:!0,"addressSection.recipient":{}}),(0,g.dispatch)((function(e){return e.setOriginalAddress}),{type:"recipientAddress",address:{}}))})),null===(t=this.on)||void 0===t||t.call(this,"addrEdit.save",(function(e){var t=e.data,i=(0,g.getState)((function(e){return e.addressSection})),n=(0,g.getNoFreshState)((function(e){return e.isEncryption})),o=Object.assign({},i.recipient,{newAddress:!0,latitude:t.lat,longitude:t.lng},t);n&&(o.encryptionPhone=o.phone.replace(/^(\d{3})\d{4}(\d+)/,"$1****$2")),(0,g.dispatch)({hasEdited:!0,"addressSection.recipient":o}),(0,g.dispatch)((function(e){return e.setOriginalAddress}),{type:"recipientAddress",address:{name:o.address,houseNum:o.houseNumber,lat:o.latitude,lng:o.longitude}}),(0,g.dispatch)((function(e){return e.calculateDistance}))})),null===(i=this.on)||void 0===i||i.call(this,f.SubscribeEvents.couponClear,(function(){(0,g.dispatchNoFreshState)({userChooseNoUseCoupon:!0}),(0,g.dispatch)((function(e){return e.clearSelectedCoupon}))})),null===(n=this.on)||void 0===n||n.call(this,f.SubscribeEvents.paySuccess,(function(e){o.paySuccess(e),o.notifyOnBack=!1}))},onLoad:function(e){(0,g.useStore)(this,["isLogin","addressSection.recipient","medicine","submitResponceMedicine.logoUrl","submitResponceMedicine.tipMsg","submitResponceMedicine.buttonMsg"]),this.initClosedAoiTipTestV1(),this.initClosedAoiTipTestV2(),this.initAutoSaveAddressForCloseAoiSwitch(),this.initGoodsCodeStrategy(),this.initQueueBargin(),this.initAddressRecommend(),this.initPageMetricsHandler(),this.initOrderSource(e),e.oneMoreOrderId?this.initOneMoreOrder(e):((0,g.dispatchNoFreshState)({lxTagId:e.tagId||"",lxTagName:e.tagName?decodeURIComponent(e.tagName):"",lxBuyTags:(0,u.getItem)("lxTappedBuyTags")||[]}),(0,u.removeItem)("lxTappedBuyTags")),this.initParams(e),this.initEvent(),e.useOrderBuyCache&&v.restoreState(),(0,g.dispatch)({startTime:Date.now()})},onShow:function(){var e=this,t=this.isFirstShow;this.isFirstShow=!1,(0,g.dispatch)((function(e){return e.calculateDistance}));var s=(0,g.getNoFreshState)((function(e){return e.submitStatusControl})),r=(0,g.getNoFreshState)((function(e){return e.pageMetricsHandler}));if(o.default.pv("c_lfg4g8kp",{cat_id:(0,g.getState)((function(e){return e.contentSection})).purchaseGoodCategoryId}),o.default.view("b_p0dep334"),o.default.view("b_a4alkzi0"),(0,i.reportMetric)("order_buy_pv"),(0,h.reportBusinessMetric)(h.BuyOrderMetrics.buyOrderPV),(null==s?void 0:s.status)===p.BEFORE_SUBMIT){(0,n.checkIsLogin)()?(0,g.dispatch)({isLogin:!0}):(0,n.silentLogin)().then((function(e){(0,g.dispatch)({isLogin:!!e})}));var a=(0,g.getState)((function(e){return e.isLogin})),d=(0,g.getState)((function(e){return e.addressSection}));a?setTimeout((function(){var i,n=e.options.__preload__&&t;(0,g.dispatch)((function(e){return e.preview}),n?null===(i=e.onPreLoad)||void 0===i?void 0:i.call(e):void 0).then((function(){var t=d.recipient.address?1:0;o.default.view("b_z90iius0",{show_hasdefaultvalue:t,click_hasvalue:t});var i=(0,g.getState)((function(e){return e.contentSection})),n=(0,g.getState)((function(e){return e.buyInfoIsReported}));i&&!i.description&&(0,g.dispatch)({noOptionsDescription:!0}),!n&&i&&i.description&&((0,g.dispatch)({buyInfoIsReported:!0}),o.default.view("b_banma_etxomx5o_mv",{businessType:e.data.businessType}));var s=(0,g.getState)(),r=s.RecipientIsReported,a=s.BuyIsReported,c=(0,g.getState)((function(e){return e.addressSection}));c&&!c.recipient.address&&(0,g.dispatch)({noOptionsRecipient:!0}),!r&&c&&c.recipient.address&&((0,g.dispatch)({RecipientIsReported:!0}),o.default.view("b_banma_d1npkp0p_mv",{businessType:e.data.businessType})),c&&1===c.buy.addressType&&!c.buy.address&&(0,g.dispatch)({noOptionsBuy:!0}),!a&&c&&(2===c.buy.addressType||1===c.buy.addressType&&c.buy.address)&&((0,g.dispatch)({BuyIsReported:!0}),o.default.view("b_banma_t2icl13b_mv",{businessType:e.data.businessType}))})).catch((function(){null==r||r.end()}))}),0):null==r||r.end()}},onUnload:function(){var e=this,t=getCurrentPages().length,i=(0,g.getState)((function(e){return e.hasEdited})),n=(0,g.getState)((function(e){return e.contentSection})),s=(0,g.getNoFreshState)((function(e){return e.lxTagId})),a=(0,g.getNoFreshState)((function(e){return e.lxTagName})),d=(0,g.getNoFreshState)((function(e){return e.isShowStayOrQuestionnaireModal})),c=getCurrentPages().slice(-1)[0].options||{},u="/order/pages/orderBuy/orderBuy?useOrderBuyCache=1&tagId="+(s||0)+"&tagName="+a;Object.keys(c).forEach((function(e){u+="&"+e+"="+c[e]})),v.resetState(),d||(i||n.description)&&setTimeout((function(){var i;getCurrentPages().length<t&&e.notifyOnBack&&(null===(i=e.modal)||void 0===i||i.call(e,{content:"放弃下单?",confirmText:"继续填写",cancelText:"放弃"}).then((function(e){e?((0,r.navigateTo)({url:u}),o.default.click("b_ln4oqfl8")):o.default.click("b_v0gxqgt1")})),o.default.view("b_ia0n7dxh"))}),300)},continueOrder:function(){(0,g.dispatchNoFreshState)({isShowStayOrQuestionnaireModal:!1})},goBack:function(){var e=this,t=function(){var t;null===(t=e.modal)||void 0===t||t.call(e,{content:"放弃下单?",confirmText:"继续填写",cancelText:"放弃"}).then((function(e){e?((0,g.dispatchNoFreshState)({isShowStayOrQuestionnaireModal:!1}),o.default.click("b_ln4oqfl8")):((0,r.navigateBack)(),o.default.click("b_v0gxqgt1"))})),o.default.view("b_ia0n7dxh")};(0,g.dispatchNoFreshState)({isShowStayOrQuestionnaireModal:!0});var i=this.selectComponent("#questionnaire-modal");i&&i.showQuestionnaireModal()||t()}});
},{isPage:true,isComponent:true,currentFile:'paotui/order/pages/orderBuy/orderBuy.js'});require("paotui/order/pages/orderBuy/orderBuy.js");