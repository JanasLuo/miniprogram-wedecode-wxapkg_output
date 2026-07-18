$gwx27_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_0 || [];
function gz$gwx27_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'reasonList']])
Z([3,'aspectCode'])
Z([3,'aspect-wrapper'])
Z([3,'selectedAspect'])
Z([a,[3,'aspect-item '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'isShowDetail']],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'extendInput']],[[6],[[7],[3,'item']],[3,'isShowDetail']]],[1,'other'],[1,'']]])
Z([[7],[3,'item']])
Z([3,'#0A0F16'])
Z([[2,'?:'],[[6],[[7],[3,'item']],[3,'isShowDetail']],[1,'chevron-down'],[1,'chevron-right']])
Z([3,'36'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'content']],[[6],[[7],[3,'item']],[3,'isShowDetail']]])
Z([3,'radioItem'])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([3,'reasonCode'])
Z([3,'selectedReason'])
Z([3,'reason-item aspect'])
Z([[6],[[7],[3,'radioItem']],[3,'reasonText']])
Z(z[5])
Z([[7],[3,'radioItem']])
Z([3,'cancel-radio'])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'radioItem']],[3,'reasonCode']],[[6],[[7],[3,'selectedReasonObj']],[3,'reasonCode']]],[1,'#FFFFFF'],[1,'rgba(10, 15, 22, 0.2)']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'radioItem']],[3,'reasonCode']],[[6],[[7],[3,'selectedReasonObj']],[3,'reasonCode']]],[1,'#D2001C'],[1,'']])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'radioItem']],[3,'reasonCode']],[[6],[[7],[3,'selectedReasonObj']],[3,'reasonCode']]],[1,'check-filled'],[1,'circle']])
Z(z[8])
Z([[2,'!'],[[12],[[6],[[7],[3,'bookingDetailWxs']],[3,'isHideCancelBanner']],[[5],[[5],[[5],[[5],[[7],[3,'radioItem']]],[[7],[3,'selectedReasonObj']]],[[7],[3,'accessCode']]],[[7],[3,'SOURCE_TYPE_MAP']]]]])
Z([[6],[[7],[3,'radioItem']],[3,'adverInfo']])
Z([3,'clickCancelReasonAdBanner'])
Z([3,'banner-ad'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'radioItem']],[3,'reasonCode']],[[6],[[7],[3,'selectedReasonObj']],[3,'reasonCode']]],[[6],[[7],[3,'radioItem']],[3,'extendInput']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'extendInput']],[[6],[[7],[3,'item']],[3,'isShowDetail']]])
Z([3,'dialog'])
Z([3,'toast'])
Z([3,'cancelCancelRetain'])
Z([3,'receiveCancelRetain'])
Z([3,'sendCancelRetain'])
Z([[6],[[7],[3,'cancelRetain']],[3,'backgroundImage']])
Z([[6],[[7],[3,'cancelRetain']],[3,'channel']])
Z([[6],[[7],[3,'cancelRetain']],[3,'isShow']])
Z([3,'cancel'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_0=true;
var x=['./pages/query/cancel-order-option/cancel-order-option.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_0_1()
var xC=_v()
_(r,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('view')
_rz(z,cI,'class',2,cF,fE,gg)
var aL=_mz(z,'view',['bindtap',3,'class',1,'data-cur-aspect',2],[],cF,fE,gg)
var tM=_mz(z,'svg',['color',6,'icon',1,'size',2],[],cF,fE,gg)
_(aL,tM)
_(cI,aL)
var oJ=_v()
_(cI,oJ)
if(_oz(z,9,cF,fE,gg)){oJ.wxVkey=1
var eN=_v()
_(oJ,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'view',['bindtap',13,'class',1,'data-content',2,'data-cur-aspect',3,'data-cur-reason',4],[],xQ,oP,gg)
var cW=_mz(z,'svg',['class',18,'color',1,'fill',2,'icon',3,'size',4],[],xQ,oP,gg)
_(cT,cW)
var hU=_v()
_(cT,hU)
if(_oz(z,23,xQ,oP,gg)){hU.wxVkey=1
var oX=_mz(z,'banner-ad',['adObj',24,'bind:clickAdBanner',1,'id',2],[],xQ,oP,gg)
_(hU,oX)
}
var oV=_v()
_(cT,oV)
if(_oz(z,27,xQ,oP,gg)){oV.wxVkey=1
}
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
_(oR,cT)
return oR
}
eN.wxXCkey=4
_2z(z,11,bO,cF,fE,gg,eN,'radioItem','index','reasonCode')
}
var lK=_v()
_(cI,lK)
if(_oz(z,28,cF,fE,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,0,oD,e,s,gg,xC,'item','index','aspectCode')
var lY=_n('dialog')
_rz(z,lY,'id',29,e,s,gg)
_(r,lY)
var aZ=_n('toast')
_rz(z,aZ,'id',30,e,s,gg)
_(r,aZ)
var t1=_mz(z,'retain-popup',['bind:cancel',31,'bind:receive',1,'bind:sendCouponResult',2,'retainBackgroundImage',3,'retainChannel',4,'retainShow',5,'retainType',6],[],e,s,gg)
_(r,t1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/cancel-order-option/cancel-order-option.wxml'] = [$gwx27_XC_0, './pages/query/cancel-order-option/cancel-order-option.wxml'];else __wxAppCode__['pages/query/cancel-order-option/cancel-order-option.wxml'] = $gwx27_XC_0( './pages/query/cancel-order-option/cancel-order-option.wxml' );
	;__wxRoute = "pages/query/cancel-order-option/cancel-order-option";__wxRouteBegin = true;__wxAppCurrentFile__="pages/query/cancel-order-option/cancel-order-option.js";define("pages/query/cancel-order-option/cancel-order-option.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../utils/validator.js"),o=require("../../../constants/common/index.js"),s=require("../business/config.js"),i=require("../../../business/order/add-service/config.js"),c=require("../../../utils/util.js"),d=require("./config.js"),E=require("../../../static/libs/wx-app-redux/index.js"),_=I(require("../../../reducers/common-reducer/action-types.js")),u=require("../../../constants/event-tracking/sensors-event/event-name-map.js"),p=require("../../../business/query/query.js"),S=require("../../../config/hosts.js"),l=I(require("../../../constants/ad-position-key/index.js")),R=I(require("../../../reducers/order-reducer/action-types.js")),N=require("../../../business/query/order-stash.js"),T=require("../../../business/order/order.js"),A=require("../../../business/common/advertise.js"),O=require("../../../business/common/sensors.js"),f=require("../../../service/api/order/order-handler.js"),C=require("../../../service/api/order/order-query.js");function I(e){return e&&e.__esModule?e:{default:e}}var h={data:{imageCDNPath:S.imageCDNPath,EXPRESS_TYPE_MAP:o.EXPRESS_TYPE_MAP,PICK_UP_TYPE:o.PICK_UP_TYPE,SOURCE_TYPE_MAP:o.SOURCE_TYPE_MAP,appointmentNo:"",pickupType:"",expressType:"",accessCode:"",origin:"",reasonList:[],showOtherReasonInput:!1,selectedReasonObj:{},selectedAspectObj:{},inputReasonText:"",isModify:!1,cancelTitle:"取消是件好忧伤的事，不要啊～",cancelDesc:"骑士接单前，可免费取消",sendAddress:{longitude:"",latitude:""},cancelRetain:{isShow:!1,channel:"",backgroundImage:""},isTemplateOrderOriginal:!1,containerMiniHeight:0},totalPrice:0,woodPackagePsdsServiceInfo:{},woodTearDownServiceInfo:{},lastModifyAppointTimeService:{},passwordAuthInfo:{},cancelRuleUrl:"",cleanTimeArr:[],preventClick:!1,signedBackElectronicInfo:{},signedBackInfo:{},microSignObj:{},appointFlow:"",supportModifyOrder:!1,onLoad:function(e){var t=this;return a(n().mark((function a(){var r,o,s,i,c,d,E,_,p,S,l,R,N;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return t.options=e,o=e.appointmentNo,s=void 0===o?"":o,i=e.waybillNo,c=void 0===i?"":i,d=e.pickupType,E=void 0===d?"":d,_=e.origin,p=void 0===_?"":_,S=e.expressType,l=void 0===S?"":S,R=e.appointmentState,N=void 0===R?"":R,t.waybillNo=c,t.appointmentState=N,t.setData({appointmentNo:s,pickupType:E,origin:p,expressType:l,containerMiniHeight:(null===(r=wx.getWindowInfo())||void 0===r?void 0:r.screenHeight)+170}),n.next=7,t.queryOrder();case 7:return n.next=9,t.getNormalReasonList();case 9:(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_REASON_PAGE_VIEW,{order_no:s});case 10:case"end":return n.stop()}}),a)})))()},queryOrder:function(){var e=this;return a(n().mark((function t(){var a,r,s,E,_,u,S,l,R,N,A,O,f,I,h,P,v,m,y,D,g,L,b,k,M,w,x,j,F,Y,U,V,q,B,H,K,G,X,W,Q,J,z,Z,$,ee;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,C.queryOrderReq)(e.data.appointmentNo).catch((function(){e.setData({isModify:!1})}));case 2:if(a=t.sent,"true"!==(r=(0,p.patchSpecialHandlersFlag)(a&&a.data)||{}).success){t.next=35;break}if(s=r.obj||{},E=s.appointmentSerials&&s.appointmentSerials[0]||{},_=E.appointmentSerialno,u=void 0===_?"":_,S=E.productCode,l=void 0===S?"":S,R=E.additionList,N=void 0===R?[]:R,A=E.destAddress,O=void 0===A?{}:A,f=E.inSurance,I=void 0===f?"":f,h=E.metaPrice,P=void 0===h?"":h,v=Array.isArray(E.serviceInfo)?E.serviceInfo:[],e.orderInfoObj=(0,c.deepCopy)(s),m=s.appointmentAddress,y=m.longitude,D=void 0===y?"":y,g=m.latitude,L={longitude:D,latitude:void 0===g?"":g},e.setData({sendAddress:L}),b=s.state,k=s.accessCode,e.appointmentSerialno=u||"",M="OK"===s.memberStatus,w=s.pickupType||"",e.appointFlow=(0,p.getAppointFlow)({appointFlow:s.appointFlow,appointmentSerials:s.appointmentSerials,destCity:s.destCity,memberStatus:M,pickupType:w}),e.isTemplateOrderOriginal=s.sceneFlag===o.SCENE_FLAG_MAP[o.UN_MAIN_EXPRESS_TYPE_MAP.TEMPLATE],e.receiveAddress=O,e.additionList=N,x=(0,T.getModifyOrderType)({channelCode:s.channelCode,sceneFlag:s.sceneFlag,productCode:M&&l?l:"",pickupType:w,serviceInfo:v,appointFlow:e.appointFlow}),j=(0,T.checkOrderSupportModify)({appointFlow:e.appointFlow,productCode:M&&l?l:"",pickupType:w,shieldModify:"true"===s.shieldingSign,serviceInfo:v,orderType:x,receiveAddress:O}),e.supportModifyOrder=j&&s.sceneFlag!==o.SCENE_FLAG_MAP[o.EXPRESS_TYPE_MAP.LARGE],F=e.options,Y=F.origin,U=void 0===Y?"":Y,V=F.expressType,q=void 0===V?"":V,U!==d.REASON_ORIHIN.UNUSUAL&&(U===d.REASON_ORIHIN.QUERY||[o.EXPRESS_TYPE_MAP.NORMAL,o.EXPRESS_TYPE_MAP.FRESH,o.EXPRESS_TYPE_MAP.FC_BOX_NEW,o.EXPRESS_TYPE_MAP.UNMANNED,o.EXPRESS_TYPE_MAP.SERVICE,o.EXPRESS_TYPE_MAP.SERVICE_NEW,o.EXPRESS_TYPE_MAP.SHOP].includes(q)&&j)){t.next=28;break}return t.abrupt("return");case 28:M?(O.cityCode&&O.county&&O.countyCode||(O.cityCode=O.cityCode||O.city,O.county=O.city,O.countyCode=O.cityCode),B=parseInt(I)||0,H=parseInt(P)||0,(K=E.cargo||"文件").length>30&&(K=K.slice(0,30),E.cargo=E.cargo.slice(0,30)),G=E.serviceInfo||[],X=e.formatCustomerRights(G)||{},Object.keys(X).length&&(E.customerRights=X),W=H,(Q=E.freshAmt&&parseInt(E.freshAmt))&&0!==Q||(Q=""),E.selectKeepFreshService=E.serviceInfo&&E.serviceInfo.find((function(e){return e.code===i.ADD_SERVICE_LIST.KEEP_FRESH.fcode}))||Boolean(Q)||!1,J=e.formatAdddServiceInfo(E.serviceInfo||[])||{},E.serviceInfo=J,H&&(z=i.ADD_SERVICE_LIST.SIGN_BACK,Z=i.ADD_SERVICE_LIST.ON_TIME_INSURANCE,$=i.ADD_SERVICE_LIST.PASSWORD_AUTH,"CN_CN"===e.appointFlow&&(W+=B),E.signedBackName&&(W+=Number(z.amt)),Q&&(W+=Q),J[Z.fcode]&&(W+=parseInt(J[Z.fcode])),E.serviceInfo&&E.serviceInfo[$.fcode]&&(W+=parseInt(E.serviceInfo[$.fcode]))),e.totalPrice=W):wx.navigateBack(),"7"===b||"40042"===b||"12"===b?wx.navigateBack():E&&j?e.setData({isModify:!0}):e.setData({isModify:!1}),(ee={expressType:x,pickupType:w,accessCode:k}).reasonList=e.addIsShowNavToReasonList(e.data.reasonList),e.setData(ee),t.next=36;break;case 35:e.setData({isModify:!1});case 36:case"end":return t.stop()}}),t)})))()},addIsShowNavToReasonList:function(e){for(var t=(0,c.deepCopy)(e),n=0;n<t.length;n++){var a=t[n];if(a.content)for(var r=0;r<a.content.length;r++){var o=a.content[r];o.isShowNavBind&&(o.isShowNav=this.data[o.isShowNavBind]&&this.data.isModify)}}return t},formatCustomerRights:function(e){var t=e.filter((function(e){return e.rightsCode&&e.code===i.ADD_SERVICE_LIST.ON_TIME_INSURANCE.fcode}));if(!t||!t.length)return{};var n={};return t.forEach((function(e){n[e.code]={equityCode:e.rightsCode,equityAmount:0,selected:!0}})),n},formatAdddServiceInfo:function(e){var t=this,n={};return Array.isArray(e)?(e.forEach((function(e){if(e.code){n[e.code]=e.amt;var a=i.ADD_SERVICE_LIST.DELIVERY_APPOINT_TIME,r=i.ADD_SERVICE_LIST.PASSWORD_AUTH,s=i.ADD_SERVICE_LIST.ELECTRONIC_RECEIPT,c=i.ADD_SERVICE_LIST.SIGN_BACK,d=i.ADD_SERVICE_LIST.MICRO_SIGN,E=i.ADD_SERVICE_LIST.WOOD_PACKAGE,_=i.ADD_SERVICE_LIST.WOOD_TEAR_DOWN;switch(e.code){case E.fcode:t.woodPackagePsdsServiceInfo={code:e.code,isSelect:!0,selectedPackageService:{name:{1:"木架",2:"木箱",3:"标准托盘",4:"非标准托盘"}[e.attr1]}};break;case _.fcode:t.woodTearDownServiceInfo={code:e.code,isSelect:!0,price:Number(e.amt),woodCount:Number(e.attr1)};break;case a.fcode:t.lastModifyAppointTimeService=e;break;case r.fcode:t.passwordAuthInfo={realValue:e.attr1||o.PASSWORD_AUTH_OPTIONS.SIGNCODE,idCode:e.extend&&e.extend.credentialNo||""};break;case s.fcode:var u=(e.extend||{}).remark,p=void 0===u?"":u;t.signedBackElectronicInfo={code:e.code,price:Number(e.amt),isSelect:!0,electronicValue:e.attr3,electronicRemark:p,electronicCount:Number(e.attr2)};break;case c.fcode:t.signedBackInfo={isSelect:!0,signBackCount:Number(e.attr4)};break;case d.fcode:t.microSignObj={code:e.code,price:Number(e.amt),isSelect:!0}}}})),n):n},getDefaultPackageWeight:function(){var e=1;return this.data.expressType===o.EXPRESS_TYPE_MAP.LARGE&&(e=20),e},setRightsMinPrice:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};return Number(t)?Number(t):this.getEquityCode(e,n)?1:0},getEquityCode:function(e,t,n){if(!e)return"";var a=!t&&n?this.formatCustomerRights(n):t||{};return(a=a[e]||{}).equityCode||""},getUpgradeCode:function(e){var n,a="",r=i.ADD_SERVICE_LIST.UPGRADE_INTRA_DAY,o=i.ADD_SERVICE_LIST.UPGRADE_NEXT_MORNING,s=(t(n={},r.fcode,r.code),t(n,o.fcode,o.code),n);return Object.keys(e).forEach((function(e){a=s[e]||""})),a},gotoServiceList:function(e){var t=this.data,n=t.sendAddress,a=t.appointmentNo,r=t.expressType,s=o.EXPRESS_TYPE_MAP.FRESH,i={longitude:n.longitude,latitude:n.latitude,source:o.STORE_MAP_SOURCE.SELF_BOOKING_DETAIL,siteSwitchVisible:!1,initialOrderNo:a,curSelectSiteCode:"",siteType:e,isSenderLoc:"2"};r===s&&(i.source=o.STORE_MAP_SOURCE.FRESH_BOOKING_ORDER,i.storeType=e),wx.navigateTo({url:"".concat("/pages/common/service-site-list/service-site-list","?").concat((0,c.objToUrlParam)(i))})},modifySelfSendSensors:function(e){var t=this.data,n=t.appointmentNo,a=void 0===n?"":n,r=t.selectedReasonObj,s=void 0===r?{}:r,i=s.cancelReasonMark,c=void 0===i?"":i,d=s.adverInfo,E=void 0===d?{}:d,_=s.reasonText,u=void 0===_?"":_;c===o.CANCEL_REASON_LINKLIST.MODIFY_SELF_SEND&&Object.keys(E).length&&(0,O.sensorsTrack)(e,{order:a,type:u})},modifyOrder:function(e){var t=this.data,n=t.appointmentNo,a=void 0===n?"":n,r=t.selectedReasonObj,i=void 0===r?{}:r;(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_ORDER_CLICK_TO_EDIT,{order_no:a}),this.modifySelfSendSensors(u.SENSORS_EVENT_NAME.CANCEL_BRANCH_CLICK);var c=(this.additionList||[]).find((function(e){return"hiddenAddressFlag"===e.key}))||{};Number(null==c?void 0:c.value)===o.HIDDEN_ADDRESS_FLAG.HIDDEN&&(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.INFORMATION_ENCRYPTION_CHANGE_ORDER,{order:a,type:this.receiveAddress.sfAddrCode?s.HIDDEN_ADDRESS_SENSOR.SF_ID:s.HIDDEN_ADDRESS_SENSOR.PRIVACY_PROTECTION,entry:i.cancelReasonMark===o.CANCEL_REASON_LINKLIST.MODIFY_ORDER?s.MODIFY_ORDER_ENTRY_SENSOR.CANCEL_PAGE_MODIFY_INFORMATION:i.cancelReasonMark===o.CANCEL_REASON_LINKLIST.CHANGE_TIME?s.MODIFY_ORDER_ENTRY_SENSOR.CANCEL_PAGE_MODIFY_TIME:""}),(0,N.toModifyOrder)(this.orderInfoObj,{modifyType:e}).catch((function(){wx.showToast({title:"系统繁忙，请稍后再试！",icon:"none",duration:2e3})}))},getNormalReasonList:function(){var e=this;return a(n().mark((function t(){var a,r,s,i,E;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中",mask:!0}),a=d.REASON_SCENE.NORMAL,r=e.data.expressType,[o.EXPRESS_TYPE_MAP.FC_BOX_NEW,o.EXPRESS_TYPE_MAP.UNMANNED].includes(r)?e.appointmentState===o.APPOINTMENT_STATUE.ACCEPTING?a=d.REASON_SCENE.FC_NOT_IN_BOX:e.appointmentState===o.APPOINTMENT_STATUE.ACCEPTED&&(a=d.REASON_SCENE.FC_IN_BOX):e.data.pickupType===o.PICK_UP_TYPE.SELF_SEND_TO_ORDER||[o.EXPRESS_TYPE_MAP.SERVICE,o.EXPRESS_TYPE_MAP.SERVICE_NEW].includes(r)?a=d.REASON_SCENE.NET:e.data.pickupType===o.PICK_UP_TYPE.STORE_SEND_TO_ORDER&&(a=d.REASON_SCENE.STORE),s={channel:"wxapp",scene:a,expressType:r},t.next=7,(0,C.queryCancelReasonInfoReq)(s,e.supportModifyOrder);case 7:i=t.sent,E=i.length?i:(0,c.deepCopy)(d.aspectNormalReason),e.setData({reasonList:E}),wx.hideLoading();case 11:case"end":return t.stop()}}),t)})))()},checkCancelDetainment:function(){var e=this;return a(n().mark((function t(){var a,r,o,s;return n().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,A.getMaterialsInfo)(l.default.CANCEL_MEMBERS_COUPON_POPOVER.id);case 2:if(a=t.sent,!(r=a.find((function(t){return t.cancelReasonId===e.data.selectedReasonObj.cancelReasonId})))){t.next=8;break}return o=r.adverDetailList,s=void 0===o?[]:o,e.setData({"cancelRetain.backgroundImage":s[0].adverInfo}),t.abrupt("return",!0);case 8:return t.abrupt("return",!1);case 9:case"end":return t.stop()}}),t)})))()},selectedAspect:function(e){var t=e.currentTarget.dataset.curAspect;t.isShowDetail=!t.isShowDetail;for(var n=(0,c.deepCopy)(this.data.reasonList),a=0;a<n.length;a++)t.aspectCode===n[a].aspectCode&&(n[a].isShowDetail=t.isShowDetail);this.setData({reasonList:n})},clickCancelReasonAdBanner:function(){var e=this.data.selectedReasonObj,t=e.adverInfo,n=e.cancelReasonMark,a={order_no:this.data.appointmentNo,cancel_reason:t.cancelReasonTxt};(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_REASON_PAGE_CLICK,a),n===o.CANCEL_REASON_LINKLIST.NOTHING?(0,A.handleAdLink)(t):this.handleNav(n)},selectedReason:function(e){var t=e.currentTarget,n=t.dataset.curReason;this.setData({selectedReasonObj:n,showOtherReasonInput:!1});var a=t.dataset.curAspect;this.setData({inputReasonText:"",selectedAspectObj:a}),this.modifySelfSendSensors(u.SENSORS_EVENT_NAME.CANCEL_BRANCH_EXPOSURE)},inputReason:function(e){var t=Object.assign({},this.data.selectedReasonObj),n=e.currentTarget.dataset.curReason,a=Boolean(n),o=e.detail.value;if(o=o.trim(),o=(o=(0,r.trimEmojiText)(o)).substr(0,20),a)t.extendInputReasonText=o,this.setData({selectedReasonObj:t});else{this.setData({inputReasonText:o});var s=e.currentTarget.dataset.curAspect;this.setData({selectedReasonObj:{},selectedAspectObj:s})}},confirm:function(){var e=this;return a(n().mark((function a(){var r,s,i,c,d,E,_,p,S,l,T,A,f;return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e.preventClick){n.next=2;break}return n.abrupt("return");case 2:if(r=e.data,s=r.selectedReasonObj,i=r.selectedAspectObj,c=r.showOtherReasonInput,d=r.inputReasonText,E=r.expressType,!(!i.extendInput&&!s.reasonText||c&&!d||i.extendInput&&!d)){n.next=6;break}return wx.showToast({title:"请选择取消原因",icon:"none",duration:2e3}),n.abrupt("return");case 6:if(![o.EXPRESS_TYPE_MAP.FC_BOX_NEW,o.EXPRESS_TYPE_MAP.UNMANNED].includes(E)){n.next=8;break}return n.abrupt("return",e.confirmCancelFcOrder());case 8:return n.next=10,e.checkCancelDetainment();case 10:if(!n.sent){n.next=20;break}return(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_RETENTION_COUPON,{order_no:e.data.appointmentNo||"",cancel_reason:e.data.selectedReasonObj.reasonText||""}),p=(0,N.packPackageStorageInfo)(e.orderInfoObj),S=p.packageInfo,l=(0,N.packProductStorageInfo)(e.orderInfoObj,!0),T=(0,N.packPaywayStorageInfo)(e.orderInfoObj),A=T.payway,e.dispatch({type:R.default.UPDATE_ORDER_RETAIN_PROPS,payload:{isNeedInit:!0,cachePackageInfo:S,expressType:E,packageType:S,product:l,payWay:A}}),t(_={},"运费太贵了","YFTGL_STAY_PACKAGE"),t(_,"快递员未及时取件","WJSQJ_STAY_PACKAGE"),t(_,"送达时间达不到我的要求","SXDBD_STAY_PACKAGE"),f=_,e.setData({"cancelRetain.isShow":!0,"cancelRetain.channel":f[e.data.selectedReasonObj.reasonText]}),n.abrupt("return");case 20:e.confirmCancelOrder();case 21:case"end":return n.stop()}}),a)})))()},cancelCancelRetain:function(){this.setData({"cancelRetain.isShow":!1}),(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_RETENTION_POPUP_REFUSE,{order_no:this.data.appointmentNo||"",cancel_reason:this.data.selectedReasonObj.reasonText||""}),this.confirmCancelOrder()},sendCancelRetain:function(e){this.setData({"cancelRetain.isShow":!1});var t=e.detail;!Array.isArray(t)||t.length<1?this.confirmCancelOrder():(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_RETENTION_POPUP_EXPOSURE,{order_no:this.data.appointmentNo||"",cancel_reason:this.data.selectedReasonObj.reasonText||""})},receiveCancelRetain:function(){this.setData({"cancelRetain.isShow":!1}),(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_RETENTION_POPUP_RECEIVE,{order_no:this.data.appointmentNo||"",cancel_reason:this.data.selectedReasonObj.reasonText||""}),wx.navigateBack()},confirmCancelOrder:function(){var t=this,n=this.data.appointmentNo,a=(this.orderInfoObj||{}).appointmentSerials,r=(e(a||[],1)[0]||{}).couponCode;wx.showLoading({title:"处理中..."});var s=this.getCusReason();this.preventClick=!0,(0,f.cancelOrderReq)({appointmentNo:n,couponCode:r||"",cusReason:s}).then((function(e){if(wx.hideLoading(),e.isSuccess){t.sensorsCancelOrder(),t.dispatch({type:_.default.UPDATE_QUERY_REFRESH,payload:!0}),wx.showToast({title:"取消成功",mask:!0,icon:"none",duration:1500});var n=setTimeout((function(){t.data.origin===d.REASON_ORIHIN.UNUSUAL&&t.dispatch({type:_.default.UPDATE_REDIRECT_WEBVIEW_LINK,payload:{link:"abnormalHomeBackUp",type:o.BRIDGE_CONSTANTS_TYPE.TO_ABNORMAL_HOME}}),wx.navigateBack()}),2e3);t.cleanTimeArr.push(n)}else t.preventClick=!1,wx.showToast({title:"取消失败",mask:!0,icon:"none",duration:2e3})}))},getCusReason:function(){var e=this.data,t=e.showOtherReasonInput,n=e.inputReasonText,a=e.selectedReasonObj,r=e.selectedAspectObj,o="";return t||r.extendInput&&r.isShowDetail?o="其他_".concat(n):(o="".concat(r.aspect,"_").concat(a.reasonText),a.extendInputReasonText&&(o+="_".concat(a.extendInputReasonText))),o},cancelOrModify:function(){var e=this.data,t=e.selectedReasonObj,n=e.isModify;t.needModify&&n?this.modifyOrder():wx.navigateBack()},handleNav:function(e){switch(e){case o.CANCEL_REASON_LINKLIST.MODIFY_ORDER:this.modifyOrder();break;case o.CANCEL_REASON_LINKLIST.CHANGE_TIME:case o.CANCEL_REASON_LINKLIST.MODIFY_SELF_SEND:this.modifyOrder(e);break;case o.CANCEL_REASON_LINKLIST.VIEW_NEARBY_FC:this.gotoServiceList("FC");break;case o.CANCEL_REASON_LINKLIST.VIEW_SERVICE_PORT:this.gotoServiceList("AUTARKY");break;case o.CANCEL_REASON_LINKLIST.VIEW_COOPERATE_PORT:this.gotoServiceList("SHOP")}},confirmCancelFcOrder:function(){var e,t=this,n=this.data,a=n.appointmentNo,r=n.pickupType,o=n.origin,s=n.selectedAspectObj,i=this.getCusReason(),c={form_type:r,page_name:"取消预约",order_no:a,cancel_entrn:"query"===o?"1":"2",cancel_reason:i,cancel_type:s.aspect||"",system_channel_code:""};(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_ORDER_REASON,c),wx.showLoading({title:"处理中..."});var d={cancelEmp:(null===(e=this.orderInfoObj.appointmentAddress)||void 0===e?void 0:e.contactName)||"",cancelReason:i,sendId:this.appointmentSerialno,appointmentNo:a};this.preventClick=!0,(0,f.cancelFcOrderReq)(d).then((function(e){if(wx.hideLoading(),e){t.dispatch({type:_.default.UPDATE_QUERY_REFRESH,payload:!0}),wx.showToast({title:"取消成功",mask:!0,icon:"none",duration:1500});var n=setTimeout((function(){wx.navigateBack()}),2e3);t.cleanTimeArr.push(n)}else t.preventClick=!1,wx.showToast({title:"取消失败",mask:!0,icon:"none",duration:2e3})}))},sensorsCancelOrder:function(){var e=this.data,t=e.appointmentNo,n=e.origin,a=e.selectedAspectObj,r=e.pickupType,s=this.getCusReason();(0,O.sensorsTrack)(u.SENSORS_EVENT_NAME.CANCEL_ORDER_REASON,{page_name:"取消预约",order_no:t,cancel_entrn:String(d.REPORT_SOURCE[n]),cancel_reason:s,cancel_type:a.aspect||"",form_type:r,system_channel_code:r===o.PICK_UP_TYPE.STORE_SEND_TO_ORDER?"WXMP_0014":""})},onHide:function(){this.cleanTimeArr.forEach((function(e){clearTimeout(e)}))}};(0,c.compose)(Page,(0,E.connectPage)())(h);
},{isPage:true,isComponent:true,currentFile:'pages/query/cancel-order-option/cancel-order-option.js'});require("pages/query/cancel-order-option/cancel-order-option.js");