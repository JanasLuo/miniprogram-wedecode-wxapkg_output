$gwx29_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_53 || [];
function gz$gwx29_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'pending']])
Z([[8],'isPage',[1,true]])
Z([3,'loading'])
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'fail']])
Z([3,'https://p0.meituan.net/travelcube/bfe6ab9cac766f2944212f344e9a780844605.png'])
Z([[7],[3,'rnApiProps']])
Z(z[5])
Z([[2,'==='],[[7],[3,'loadStatus']],[1,'done']])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'booking-page fst-root'])
Z([[7],[3,'rnApiInited']])
Z([[2,'&&'],[[7],[3,'phxOrderProps']],[[2,'!'],[[7],[3,'isDist']]]])
Z([3,'laputa_fmp'])
Z([[7],[3,'phxOrderProps']])
Z([[2,'&&'],[[7],[3,'distOrderProps']],[[7],[3,'isDist']]])
Z([[7],[3,'distOrderProps']])
Z([[7],[3,'guestModalProps']])
Z(z[16])
Z(z[10])
Z([3,'onHideCertTypePopup'])
Z([3,'40%'])
Z([[7],[3,'isShowCertTypePopup']])
Z([3,'9998'])
Z([3,'onHideDisCountPopup'])
Z([3,'738rpx'])
Z([[7],[3,'isShowDisCountPopup']])
Z(z[22])
Z([3,'callBackDisCount'])
Z(z[23])
Z([[7],[3,'disCountParams']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_53=true;
var x=['./zhenguo/pages/laputa-booking/booking.wxml','/zhenguo/components/loading'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_53_1()
var oPI=e_[x[0]].i
_ai(oPI,x[1],e_,x[0],1,1)
var lQI=_v()
_(r,lQI)
if(_oz(z,0,e,s,gg)){lQI.wxVkey=1
var bUI=_v()
_(lQI,bUI)
var oVI=_oz(z,2,e,s,gg)
var xWI=_gd(x[0],oVI,e_,d_)
if(xWI){
var oXI=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
bUI.wxXCkey=3
xWI(oXI,oXI,bUI,gg)
gg.f=cur_globalf
}
else _w(oVI,x[0],1,94)
}
var aRI=_v()
_(r,aRI)
if(_oz(z,3,e,s,gg)){aRI.wxVkey=1
var fYI=_n('image')
_rz(z,fYI,'src',4,e,s,gg)
_(aRI,fYI)
}
var tSI=_v()
_(r,tSI)
if(_oz(z,5,e,s,gg)){tSI.wxVkey=1
var cZI=_n('LaputaSubmitOrderApi')
_rz(z,cZI,'props',6,e,s,gg)
_(tSI,cZI)
}
var eTI=_v()
_(r,eTI)
if(_oz(z,7,e,s,gg)){eTI.wxVkey=1
var h1I=_mz(z,'view',['capture-bind:touchstart',8,'class',1],[],e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,10,e,s,gg)){o2I.wxVkey=1
var o4I=_v()
_(o2I,o4I)
if(_oz(z,11,e,s,gg)){o4I.wxVkey=1
var a6I=_mz(z,'LaputaPhxOrderComponent',['id',12,'props',1],[],e,s,gg)
_(o4I,a6I)
}
else if(_oz(z,14,e,s,gg)){o4I.wxVkey=2
var t7I=_n('LaputaDistOrderComponent')
_rz(z,t7I,'props',15,e,s,gg)
_(o4I,t7I)
}
var l5I=_v()
_(o2I,l5I)
if(_oz(z,16,e,s,gg)){l5I.wxVkey=1
var e8I=_n('LaputaGuestModalComponent')
_rz(z,e8I,'props',17,e,s,gg)
_(l5I,e8I)
}
var b9I=_n('MpCommonDialogComponent')
_(o2I,b9I)
o4I.wxXCkey=1
o4I.wxXCkey=3
o4I.wxXCkey=3
l5I.wxXCkey=1
l5I.wxXCkey=3
}
var c3I=_v()
_(h1I,c3I)
if(_oz(z,18,e,s,gg)){c3I.wxVkey=1
var o0I=_n('LaputaBottomBarComponent')
_(c3I,o0I)
}
o2I.wxXCkey=1
o2I.wxXCkey=3
c3I.wxXCkey=1
c3I.wxXCkey=3
_(eTI,h1I)
}
var xAJ=_mz(z,'phx-popup',['bindhide',19,'height',1,'value',2,'zIndex',3],[],e,s,gg)
_(r,xAJ)
var oBJ=_mz(z,'phx-popup',['bindhide',23,'maxHeight',1,'value',2,'zIndex',3],[],e,s,gg)
var fCJ=_mz(z,'promotion',['bind:callBackDisCountInfo',27,'bind:conFirmDisCount',1,'value',2],[],e,s,gg)
_(oBJ,fCJ)
_(r,oBJ)
var cDJ=_n('weapp-comp-privacy')
_(r,cDJ)
lQI.wxXCkey=1
aRI.wxXCkey=1
aRI.wxXCkey=3
tSI.wxXCkey=1
tSI.wxXCkey=3
eTI.wxXCkey=1
eTI.wxXCkey=3
oPI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/laputa-booking/booking.wxml'] = [$gwx29_XC_53, './zhenguo/pages/laputa-booking/booking.wxml'];else __wxAppCode__['zhenguo/pages/laputa-booking/booking.wxml'] = $gwx29_XC_53( './zhenguo/pages/laputa-booking/booking.wxml' );
	;__wxRoute = "zhenguo/pages/laputa-booking/booking";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/laputa-booking/booking.js";define("zhenguo/pages/laputa-booking/booking.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,r=require("../../../npm/@fdfe/mp-cashier/dist/index.js"),o=require("../../npm/consts/app.js"),a=require("../../npm/consts/orders.js"),n=require("../../npm/consts/run-env.js"),i=require("../../npm/core/app-utils.js"),s=require("../../npm/core/config.js"),d=S(require("../../npm/core/wxthen.js")),u=P(require("../../npm/helpers/get-app/index.js")),p=require("../../npm/sdk.js"),c=require("../../apis/apis"),l=P(require("../../core/auth")),h=require("../../core/common-page"),f=S(require("../../core/hds-manager")),I=P(require("../../core/laputa-performance")),g=require("../../helpers/booking"),m=require("../../helpers/dist-product"),y=require("../../helpers/product");function P(e){return e&&e.__esModule?e:{default:e}}function v(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return v=function(){return e},e}function S(t){if(t&&t.__esModule)return t;if(null===t||"object"!==e(t)&&"function"!=typeof t)return{default:t};var r=v();if(r&&r.has(t))return r.get(t);var o={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)){var i=a?Object.getOwnPropertyDescriptor(t,n):null;i&&(i.get||i.set)?Object.defineProperty(o,n,i):o[n]=t[n]}return o.default=t,r&&r.set(t,o),o}function D(){return(D=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e}).apply(this,arguments)}var T=(0,u.default)(),O={1:a.OrderMarketTypes.HOST_PROMO,2:a.OrderMarketTypes.PLATFORM_COUPON,5:a.OrderMarketTypes.STUDENT_SALES},C=Object.keys(O).reduce((function(e,t){var r;return D({},e,((r={})[O[t]]=Number(t),r))}),{});function b(e){return(e||[]).reduce((function(e,t){return e[t.orderMarketType]=t,e}),{})}(0,p.metricsPage)((0,h.getCommonPage)("booking").extension(l.default.authExt).extension(I.default).finalPageObject({data:{error:null,loadStatus:"pending",rnApiInited:!1,phxOrderProps:null,distOrderProps:null,guestModalProps:null,isShowCertTypePopup:!1,certTypeSelectedIndex:[0],certTypeArray:[],moduleName:null,disCountParams:{}},store:null,rnSumbOrderApi:null,onLoad:function(e){this.options=e,l.default.onUserIdChanged(this.reloadPage),this.paf=T.paf.use(e);var t=D({},this.paf.getParams()||{},e),r=t.goodsId,o=t.roomName,a=t.partnerId,n=t.productId,s=t.startDate,d=void 0===s?"":s,u=t.endDate,p=void 0===u?"":u,c=t.isDist,h=t.isPoi,I=t.product,g=t.phxPoiId,y=t.tagIds,P=t.hostId,v=t.bizType,S=t.flashSaleRightId,O=t.snapshotId||(0,i.getPageValueFromScene)(e.scene),C=I&&I.hostId||P,b=f.isThisHds({productId:n,phxPoiId:g,hostId:C})||!!O,k=f.isThisHostDiscount();this.addLaputaPerformanceStatics({id:"laputa_fmp",paths:["/corder/api/v1/search/preview"]}),this.setData({productId:n,hostId:C,startDate:d,endDate:p,isDist:Boolean(c),isPoi:Boolean(h),partnerId:a,isAgoda:(0,m.getIsAgoda)(a),distRoom:r&&o?{goodsId:r,roomName:o,productId:n,partnerId:a}:null,snapshotId:O,directSale:b,hostDiscount:k,tagIds:y,goodsId:r,flashSaleRightId:S,isShowDisCountPopup:!1,disCountParams:{},bizType:v}),T.bookingDate.set(this.data.startDate,this.data.endDate),this._params=t,this.initPage()},onShow:function(){if(this.hasOldValue("previewParam")&&this.rnSumbOrderApi){var e=this.old("previewParam")||{},t={checkStatus:e.selectMboxBundle?0:1};this.rnSumbOrderApi.updateSaveMoneyCardStateInfo(t),this.rnSumbOrderApi.fetchPricePreview(e),this.rnSumbOrderApi.updateInsuranceStateInfo({isCreditPaySelected:!1})}if(this.hasOldValue("preGrantCouponInfo")&&this.rnSumbOrderApi){var r=this.old("preGrantCouponInfo")||[];this.rnSumbOrderApi.updatePreGrantCouponInfo(r)}if(this.hasOldValue("promotion")&&this.rnSumbOrderApi){var o=this.old("promotion")||{};this.rnSumbOrderApi.updateDiscountInfos(C[this.data.curNavDiscountType],o)}this._needUpdateUserVerifyInfo&&this.rnSumbOrderApi&&this.rnSumbOrderApi.updateUserVerifyInfo(T.globalData.userInfo),T.stats.pageView("c_0k1kug7i",{goods_id:this.data.productId,order_id:this.data.orderId,custom:{directSale:this.data.directSale,hostDiscount:this.data.hostDiscount,page_type:this.getPageTypeForLx()}})},onUnload:function(){console.log("onunload reloadPage"),l.default.offUserIdChanged(this.reloadPage)},initPage:function(){var e=this;this.setData({loadStatus:"pending"}),this._initPromise=this.data.snapshotId?(0,c.getOrderApis)().getSnapshotInfo(this.data.snapshotId):Promise.resolve(),this._initPromise.catch((function(t){return e.setData({loadStatus:"fail",error:t}),Promise.reject(t)})),this.lauptaInit()},reloadPage:function(e,t){var r=this;if(void 0===e&&(e={}),void 0===t&&(t=!1),!t){var o=getApp().$alitaGlobalStorage&&getApp().$alitaGlobalStorage.traveler_list_prefetch_cache_key_v2_0||{};T.reportError&&T.reportError("[P2]-用户登录信息变化触发提单页页面重新刷新",{level:"warn",msg:JSON.stringify(o)})}this.setData({rnApiProps:null,rnApiInited:!1,phxOrderProps:null,distOrderProps:null},(function(){r.initPage()}))},lauptaInit:function(){var e=this,t=this;this.setData({rnApiProps:{onReduxStoreInit:function(e){t.store=e},onRnApiInit:this.onRnApiInit,mpApis:{onMpJumpToCalendar:this.onSelectDate,onMpFailedLoad:this.onFailedLoad,onMpPay:this.pay,onMpJumpToInvoice:this.onJumpToInvoice,onMpJumpToMtCredit:this.onJumpToMtCredit,onMpJumpToDiscount:this.onJumpToDiscount,onMpJumpToFilter:this.onJumpToFilter,getMPEnv:this.getMPEnv,onJumpToInsure:this.onJumpToInsure,onMpReloadPage:function(){e.reloadPage({},!0)}}},phxOrderProps:{hasProductCache:!0,onToggleShowProductDetail:this.onShowProductDetailPopup,onPressCertType:this.showCertTypePicker},distOrderProps:{onToggleShowGoodsDetail:this.onShowProductDetailPopup,onPressCertType:this.showCertTypePicker},guestModalProps:{onMpShowCertTypePicker:this.showCertTypePicker}})},onFailedLoad:function(e){this.setData({loadStatus:"fail",error:e})},getInfoFromStore:function(){var e={},t={},r={};try{var o=this.store.getState();e=(t=o.order.previewInfo).productAllInfo||t.distProductAllInfo,r=o.order.saveMoneyCardStateInfo||{}}catch(e){T.reportError(e)}return{product:e,previewInfo:t,saveMoneyCardStateInfo:r}},getMPEnv:function(){return o.DEFAULT_ENV},getPageTypeForLx:function(){var e=this._params||{};return(0,y.getIsTrialScene)(e.trialOptions)?e.badReviewId?4:e.trialType||1:1},onRnApiInit:function(e){var t=this,o=this._params||{},a=o.product&&o.product.productId&&!this.data.isDist&&!this.data.isPoi,n=r.mtpay.requestFinancePaySDKInfo();this.rnSumbOrderApi=e,this._initPromise.then((function(r){var i;if(r&&r.orderIdStr)T.phxNavigator.redirect("order",{orderId:r.orderIdStr});else{var s=T.stats&&T.stats.getUnreliableEffectVals()&&T.stats.getUnreliableEffectVals().effect_trace_id,d=o.guestNumberInfo||{},u=D({productId:o.productId,goodsId:o.goodsId,partnerId:o.partnerId,startDate:String(o.startDate||""),endDate:String(o.endDate||""),preOrderId:o.preOrderId},d||{},{childrenAges:(d.childrenAges||[]).join(","),adult:o.adult,children:o.children,checkinNum:o.checkinNum,snapshotId:t.data.snapshotId,directSale:t.data.directSale,hostDiscount:t.data.hostDiscount,productType:(0,y.getProductType)(o.partnerId),discountTip:o.couponMsg,discountErrorTip:o.couponMsg,sceneKey:o.sceneKey,effectTraceId:s,wechatPaySdkInfo:n&&n.sdkInfo,priceOptAB:T.globalData.abTestTags&&T.globalData.abTestTags.onesToAB75978750||null,srCreateType:o.srCreateType,srJoinType:o.srJoinType,srProductOrderId:o.srProductOrderId,srSubProductId:o.srSubProductId,flashSaleRightId:o.flashSaleRightId,blindBox:o.blindBox,couponIdStr:o.couponIdStr,bizType:+(null===(i=t.data)||void 0===i?void 0:i.bizType)||0});(0,g.getIsDianpingToken)()&&(u.wechatSourceType=8),(0,y.getIsTrialScene)(o.trialOptions)&&(u.trialType=o.trialType,u.badReviewId=o.badReviewId,u.referralCode=o.trialOptions.referralCode,u.realCheckId=o.realCheckId,u.helpCode=o.trialOptions.helpCode,u.sequence=o.trialOptions.sequence,u.freeStayType=o.freeStayType),r&&(f.setHds({productId:r.productId}),Object.assign(u,{startDate:String(r.checkinDate),endDate:String(r.checkoutDate),productId:r.productId}),e.updateSnapshotInfo(r)),e.initPageWithParams(u,a?o.product:{}),t.metricsFMP({pageParams:u,rnApiInited:!0,productId:t.data.productId||r&&r.productId,hostId:t.data.hostId||r&&r.hostId,loadStatus:"done"})}}))},changeMeituanCredit:function(e){(void 0===e?{}:e).isDepositFree&&this.data.snapshotId&&this.reloadPage({},!0)},onShowProductDetailPopup:function(){var e=this.getInfoFromStore().previewInfo,t=this.data,r=t.startDate,o=t.endDate,a=t.tagIds,n=t.isDist,i=t.pageParams;e&&0!==Object.keys(e).length&&T.paf.open({url:T.phxNavigator.getUrl("booking-product-detail")},{previewInfo:e,startDate:r,endDate:o,tagIds:a&&a.join(",")||"",isDist:n?1:0,pageParams:i})},onSelectDate:function(){var e=this,t=this.data,r=t.startDate,o=t.endDate,a=t.productId,n=t.isDist,i=t.isPoi,s=t.bizType,d=(T.$zhenguo.globalData.constsAll&&T.$zhenguo.globalData.constsAll.distPartnerCalendarDayCount||[]).find((function(t){return t.k===e.data.partnerId}));T.selectDate({product:D({},this.getInfoFromStore().product,{isDist:n}),productId:a,isRental:1==+s,startDate:r,endDate:o,disallowInvalid:!0,withSaleInfo:!n&&!i,dateRangeDays:n?d&&d.v:null,page:["page_order"]}).then((function(t){var a=t.cancel,n=t.data;a||(T.stats.moduleClick("b_airbnb_7kl4u8ad_mc",{custom:{is_edit:n.startDate!==r||n.endDate!==o?1:0}}),e.rnSumbOrderApi.updateDateInfo({startDate:String(n.startDate),endDate:String(n.endDate)}),e.setData({startDate:n.startDate,endDate:n.endDate}),T.bookingDate.set(e.data.startDate,e.data.endDate))})),T.stats.moduleClick("b_mq3txj94",{goods_id:a,custom:{is_edit:!!this.data.snapshotId,advantage_info:2}})},onJumpToMtCredit:function(){this.data.snapshotId||(this._needUpdateUserVerifyInfo=!0),T.phxNavigator.jump("meituan-credit")},onJumpToFilter:function(e){var t=e||{},r=t.cityId,o=function(e,t){if(null==e)return{};var r,o,a={},n=Object.keys(e);for(o=0;o<n.length;o++)r=n[o],t.indexOf(r)>=0||(a[r]=e[r]);return a}(t,["cityId"]),a={};r&&(a.cityId=r),T.phxNavigator.redirect("products",a,o)},onJumpToInvoice:function(){var e=this,t=this.getInfoFromStore().previewInfo.invoiceInfo,r=t?JSON.stringify(t):"{}";T.openWebview((0,s.getHostPrefix)()+"/lite/invoice/apply/pre?preInvoiceInfo="+r).then((function(t){var r=t.data.msgData.data;e.rnSumbOrderApi.updateInvoiceInfo({data:r[0]||{}})}))},onJumpToInsure:function(e,t){var r=this;T.openWebview(e).then((function(e){var o=e.data.msgData.data;if(o&&o.length>0)for(var a=0;a<o.length;a++)if(o[a].data&&"userConfirm"===o[a].data.event){r.rnSumbOrderApi.updateInsureInfo(t);break}}))},onJumpToDiscount:function(e){var r=e.discountCategory,o=e.preGrantBatch,n=e.upgradeApplyCode,i=e.saveMoneyCardOrderPageSelected,s=e.claimableMaxGroupUnitedDiscount,d=void 0===s?{}:s,u=e.mboxBundlePreviewInfo,p=void 0===u?{}:u,c=(e.isShowDisCountPopup,O[r]),l=a.OrderMarketTypeNames[c],h=this.data,f=h.productId,I=h.distRoom,g=h.isDist,m=h.startDate,y=h.endDate,P=h.directSale,v=h.hostDiscount;if(m&&y){this.setData({curNavDiscountType:c});var S=(I||{}).goodsId,D=this.getInfoFromStore().previewInfo,C=D.orderIdStr,b=D.checkinDate,k=D.checkoutDate,w=D.checkinGuests,M=D.category,_=this.getCurrentPromotions(a.OrderMarketTypes.PLATFORM_COUPON);_||(_=this.getCurrentPromotions(a.OrderMarketTypes.C2B_COUPON)),this.setData({isShowDisCountPopup:!0,moduleName:l,disCountParams:{orderId:C,checkinDate:b,checkoutDate:k,checkinGuests:w,isDist:g,directSale:P,hostDiscount:v,goodsId:S,category:M,productId:f,goodsNum:1,discountInfos:JSON.stringify(this.getDiscountInfos()),type:c,specialCouponDiscount:this.getCurrentPromotions(a.OrderMarketTypes.SPECIAL_COUPON)||"",platformCouponDiscount:_||"",hostCouponDiscount:this.getCurrentPromotions(a.OrderMarketTypes.HOST_COUPON)||"",hostPromoDiscount:this.getCurrentPromotions(a.OrderMarketTypes.HOST_PROMO)||"",studentSalesDiscount:this.getCurrentPromotions(a.OrderMarketTypes.STUDENT_SALES)||"",claimableMaxGroupUnitedDiscount:JSON.stringify({discount:d.discount,discountId:d.discountId}),preGrantBatch:c===a.OrderMarketTypes.HOST_PROMO?void 0:i?o:void 0,upgradeApplyCode:c===a.OrderMarketTypes.HOST_PROMO||i?void 0:n,mboxBundlePreviewInfo:c===a.OrderMarketTypes.HOST_PROMO?"{}":JSON.stringify(p)}}),T.stats.moduleClick("b_83yc8y85",{goods_id:f,custom:{user_type:"guest",module_name:l}})}else t.showToast({title:"请先选择入离日期",icon:"none"})},getDiscountInfos:function(){var e=b(this.getInfoFromStore().previewInfo.discountInfos)||[];return Object.keys(e||{}).map((function(t){return e[t]})).filter(Boolean)},getCurrentPromotions:function(e){var t=(b(this.getInfoFromStore().previewInfo.discountInfos)||[])[e];if(t)return t.promotionType+"|"+t.discountId},pay:function(e){var r=this;void 0===e&&(e={}),console.log("payInfo",e),T.reportError&&T.reportError("[P2]-payInfo信息",{level:"info",msg:JSON.stringify({payInfo:e})});var o=e,a=function(){return d.requestPayment(e)};try{if(e.degradeContract)return void(0,g.gotoH5Pay)(e);e.wechatPayProductInfo?a=function(){return(0,g.requestFinancePayment)({productInfo:e.wechatPayProductInfo})}:(o=JSON.parse(e.payToken),a=function(){return d.requestPayment(o)})}catch(e){t.showModal({title:"支付失败",content:"请尝试重新支付，错误信息："+(e.message||"解析失败"),showCancel:!1,confirmText:"我知道了"}),T.reportError(e)}var i=this.data.isDist,u=this.getInfoFromStore(),p=u.product,c=u.previewInfo,l=u.saveMoneyCardStateInfo,h=(c||{}).mboxBundlePreviewInfo,f=(l||{}).checkStatus;return a().then((function(o){if(console.log("支付成功",o),t.reportAnalytics("pay_success",{}),i)d.showModal({title:"",content:"房间预订成功",showCancel:!1,confirmText:"查看订单"}).then((function(){T.phxNavigator.jump("orders")}));else{var a=null==c?void 0:c.type,u=null==p?void 0:p.productType;T.reportError&&T.reportError("[P2]-订单信息查询",{level:"info",msg:JSON.stringify({payInfo:e,orderType:a,productType:u})}),e.isCreateShareRoomType?T.phxNavigator.redirect("web",{},{openUrl:(0,s.getHostPrefix)()+"/lite/share-room/setting-requirements?tradeOrderId="+e.orderIdStr,needLogin:"1"}):n.isSubpackageMt?d.showModal({title:"",content:"房间预订成功",showCancel:!1,confirmText:"查看订单"}).then((function(){T.phxNavigator.redirect("booked",{orderId:e.orderIdStr,productId:r.data.productId,selectedSaveMoneyCard:0===f,saveMoneyCardId:h&&h.cardId},D({},r.getImOrderInfo(e),{orderType:a,productType:u,from:"submit-order"}))})):T.phxNavigator.redirect("booked",{orderId:e.orderIdStr,productId:r.data.productId,selectedSaveMoneyCard:0===f,saveMoneyCardId:h&&h.cardId},D({},r.getImOrderInfo(e),{orderType:a,productType:u,from:"submit-order"}))}}),(function(t){console.log("支付失败",t);var o=(t.errMsg||t.message||"").replace(/requestPayment:fail\s*/,""),a=e.wechatPayProductInfo?Boolean(t.isCancelByUser):"cancel"===o;return d.showModal({title:a?"":"支付失败",content:a?"您取消了支付":"失败原因："+o,cancelText:"稍后支付",confirmText:"重新支付"}).then((function(t){t.cancel;t.confirm?(T.reportError&&T.reportError("[P2]-重新支付信息",{level:"info",msg:JSON.stringify({payInfo:e})}),r.pay(e)):T.phxNavigator.redirect("old-orders",{},r.getImOrderInfo(e))})),Promise.reject(t)}))},getImOrderInfo:function(e){void 0===e&&(e={});var t=e,r=t.messagePayload,o=void 0===r?{}:r,a=t.productId,n=t.orderId,i=t.orderIdStr,s=t.price,d=t.checkinDate,u=t.checkoutDate,p=o.hostUserInfo||{},c=p.dxUid,l=p.pubId;if(!c&&!l)return{};var h=T.globalData;return{toUid:l||c,chatType:l?"pubchat":"chat",fromName:h.userInfo&&h.userInfo.nickName,bookingType:0,productId:a,price:s,checkinDate:d,checkoutDate:u,orderId:i,orderIdNum:n}},showCertTypePicker:function(e,t,r){var o=this,a=[].concat(t),n=t.findIndex((function(t){return String(t.value)===String(e)}));this.setData({isShowCertTypePopup:!0,certTypeArray:a},(function(){o.setData({certTypeSelectedIndex:[n>=0?n:0]})})),this._certTypePickerCallback=r},bindCertTypePickerChange:function(e){var t=e.detail.value;this._certTypeSelectedIndexTemp=t[0]},onHideCertTypePopup:function(){this.setData({isShowCertTypePopup:!1})},onHideDisCountPopup:function(){this.setData({isShowDisCountPopup:!1})},callBackDisCount:function(e){this.setData({"disCountParams.discountInfos":e.detail.discountInfo}),this.rnSumbOrderApi.updateDiscountInfos(C[this.data.curNavDiscountType],this.data.disCountParams.discountInfos)},onCertTypePopupComfirm:function(){if(this.setData({isShowCertTypePopup:!1}),"function"==typeof this._certTypePickerCallback){var e=this.data.certTypeArray[this._certTypeSelectedIndexTemp];e&&this._certTypePickerCallback(e.value)}}}));
},{isPage:true,isComponent:true,currentFile:'zhenguo/pages/laputa-booking/booking.js'});require("zhenguo/pages/laputa-booking/booking.js");