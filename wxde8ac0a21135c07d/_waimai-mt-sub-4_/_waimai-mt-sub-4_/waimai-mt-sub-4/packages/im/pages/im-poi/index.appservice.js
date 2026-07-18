$gwx69_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_22 || [];
function gz$gwx69_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'onBack'])
Z([3,'handlePhoneClick'])
Z([3,'handleShopClick'])
Z([3,'navBar'])
Z([[7],[3,'poiInfo']])
Z([3,'scrollToUpper'])
Z([3,'handleScrollTouchStart'])
Z([3,'handleScroll'])
Z([3,'closePicModal'])
Z([1,true])
Z([[7],[3,'anchorId']])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([[7],[3,'enableScrollY']])
Z([a,[3,'top:'],[[2,'?:'],[[2,'&&'],[[7],[3,'poiInfo']],[[6],[[7],[3,'poiInfo']],[3,'isShowBanner']]],[[2,'+'],[[7],[3,'navBarHeight']],[1,70]],[[7],[3,'navBarHeight']]],[3,'px; position:absolute; height:'],[[2,'?:'],[[2,'&&'],[[7],[3,'poiInfo']],[[6],[[7],[3,'poiInfo']],[3,'isShowBanner']]],[[2,'-'],[[6],[[7],[3,'heightInfo']],[3,'scrollHeight']],[1,60]],[[6],[[7],[3,'heightInfo']],[3,'scrollHeight']]],[3,'px; overflow-anchor: auto; padding-bottom: 18rpx; box-sizing: border-box;']])
Z(z[3])
Z([3,'handlePlayAudio'])
Z([3,'normalInfoHandle'])
Z([[7],[3,'cardMap']])
Z([[7],[3,'category']])
Z([[7],[3,'pageCommonParams']])
Z([[7],[3,'imDynamicCards']])
Z([[7],[3,'msgReadMap']])
Z([[7],[3,'messages']])
Z([3,'bottomClick'])
Z([3,'sticky-area-bottom'])
Z([a,[3,'position: '],[[2,'?:'],[[7],[3,'isMT']],[1,'fixed'],[1,'absolute']]])
Z([3,'scroll-view'])
Z([[2,'!'],[[7],[3,'showToolBar']]])
Z(z[10])
Z(z[10])
Z([3,'background-color: #F6F6F6;'])
Z([[2,'==='],[[6],[[7],[3,'enterMessageInfo']],[3,'status']],[[6],[[7],[3,'IEnter_Message_Status']],[3,'Enter']]])
Z([3,'handleKeyBoardHeightChange'])
Z([3,'handleSendMsg'])
Z([[7],[3,'focused']])
Z([[7],[3,'heightInfo']])
Z([[7],[3,'togglePicModal']])
Z([[2,'==='],[[6],[[7],[3,'enterMessageInfo']],[3,'status']],[[6],[[7],[3,'IEnter_Message_Status']],[3,'No_Enter']]])
Z([3,'child-float-container'])
Z([[7],[3,'sendAgainInfo']])
Z([3,'handleSendMsgAgain'])
Z([[7],[3,'modalData']])
Z([[7],[3,'showPrivacy']])
Z([3,'handleMakePhoneCall'])
Z([3,'hidePrivacyModal'])
Z([[7],[3,'orderViewId']])
Z([3,'SHOPPER'])
Z([[6],[[7],[3,'poiInfo']],[3,'phones']])
Z([[6],[[7],[3,'poiInfo']],[3,'recipientPhone']])
Z([[2,'=='],[[6],[[7],[3,'poiInfo']],[3,'usePrivacy']],[1,1]])
Z([[10],[[7],[3,'error']]])
Z([3,'error'])
Z([[10],[[7],[3,'loadingGif']]])
Z([3,'loading-gif'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_22=true;
var x=['./waimai-mt-sub-4/packages/im/pages/im-poi/index.wxml','../components/loading-gif/loading-gif.wxml','../components/error/error.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_22_1()
var o6H=e_[x[0]].i
_ai(o6H,x[1],e_,x[0],1,1)
_ai(o6H,x[2],e_,x[0],2,2)
var h9H=_n('view')
_rz(z,h9H,'class',0,e,s,gg)
var o0H=_mz(z,'navBar',['bind:back',1,'bind:phoneClick',1,'bind:shopClick',2,'id',3,'poiInfo',4],[],e,s,gg)
_(h9H,o0H)
var cAI=_mz(z,'scroll-view',['bind:scrolltoupper',6,'bind:touchstart',1,'bindscroll',2,'bindtap',3,'scrollAnchoring',4,'scrollIntoView',5,'scrollTop',6,'scrollWithAnimation',7,'scrollY',8,'style',9],[],e,s,gg)
var oBI=_mz(z,'bubbleList',['bind:clickAvatar',16,'bind:handlePlayAudio',1,'bind:normalInfoHandle',2,'cardMap',3,'category',4,'commonParams',5,'imDynamicCards',6,'msgReadMap',7,'msgs',8],[],e,s,gg)
_(cAI,oBI)
_(h9H,cAI)
var lCI=_mz(z,'view',['bindtap',25,'class',1,'style',2],[],e,s,gg)
var eFI=_mz(z,'scroll-view',['class',28,'hidden',1,'scrollAnchoring',2,'scrollX',3,'style',4],[],e,s,gg)
_(lCI,eFI)
var aDI=_v()
_(lCI,aDI)
if(_oz(z,33,e,s,gg)){aDI.wxVkey=1
var bGI=_mz(z,'messageEnterBox',['bind:keyBoardHeightChange',34,'bind:sendMsg',1,'focused',2,'heightInfo',3,'togglePicModal',4],[],e,s,gg)
_(aDI,bGI)
}
var tEI=_v()
_(lCI,tEI)
if(_oz(z,39,e,s,gg)){tEI.wxVkey=1
}
aDI.wxXCkey=1
aDI.wxXCkey=3
tEI.wxXCkey=1
_(h9H,lCI)
var oHI=_n('custom-float-container')
_rz(z,oHI,'class',40,e,s,gg)
_(h9H,oHI)
_(r,h9H)
var f7H=_v()
_(r,f7H)
if(_oz(z,41,e,s,gg)){f7H.wxVkey=1
var xII=_mz(z,'sendAgainModal',['bind:btntap',42,'modalData',1],[],e,s,gg)
_(f7H,xII)
}
var c8H=_v()
_(r,c8H)
if(_oz(z,44,e,s,gg)){c8H.wxVkey=1
var oJI=_mz(z,'privacyCall',['bind:makePhoneCall',45,'bind:showModal',1,'orderViewId',2,'scene',3,'targetPhones',4,'userPhone',5,'usingPrivacy',6],[],e,s,gg)
_(c8H,oJI)
}
var fKI=_v()
_(r,fKI)
var cLI=_oz(z,53,e,s,gg)
var hMI=_gd(x[0],cLI,e_,d_)
if(hMI){
var oNI=_1z(z,52,e,s,gg) || {}
var cur_globalf=gg.f
fKI.wxXCkey=3
hMI(oNI,oNI,fKI,gg)
gg.f=cur_globalf
}
else _w(cLI,x[0],7,14)
var cOI=_v()
_(r,cOI)
var oPI=_oz(z,55,e,s,gg)
var lQI=_gd(x[0],oPI,e_,d_)
if(lQI){
var aRI=_1z(z,54,e,s,gg) || {}
var cur_globalf=gg.f
cOI.wxXCkey=3
lQI(aRI,aRI,cOI,gg)
gg.f=cur_globalf
}
else _w(oPI,x[0],8,14)
var tSI=_n('weapp-comp-privacy')
_(r,tSI)
f7H.wxXCkey=1
f7H.wxXCkey=3
c8H.wxXCkey=1
c8H.wxXCkey=3
o6H.pop()
o6H.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-poi/index.wxml'] = [$gwx69_XC_22, './waimai-mt-sub-4/packages/im/pages/im-poi/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-poi/index.wxml'] = $gwx69_XC_22( './waimai-mt-sub-4/packages/im/pages/im-poi/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/im/pages/im-poi/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/im/pages/im-poi/index.js";define("waimai-mt-sub-4/packages/im/pages/im-poi/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=["isLocal"];function n(e,t){if(null==e)return{};var n,i,a=function(e,t){if(null==e)return{};var n,i,a={},o=Object.keys(e);for(i=0;i<o.length;i++)n=o[i],t.indexOf(n)>=0||(a[n]=e[n]);return a}(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(i=0;i<o.length;i++)n=o[i],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(a[n]=e[n])}return a}function i(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){if("undefined"==typeof Symbol||!(Symbol.iterator in Object(e)))return;var n=[],i=!0,a=!1,o=void 0;try{for(var r,s=e[Symbol.iterator]();!(i=(r=s.next()).done)&&(n.push(r.value),!t||n.length!==t);i=!0);}catch(e){a=!0,o=e}finally{try{i||null==s.return||s.return()}finally{if(a)throw o}}return n}(e,t)||function(e,t){if(!e)return;if("string"==typeof e)return a(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);"Object"===n&&e.constructor&&(n=e.constructor.name);if("Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return a(e,t)}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function a(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,i=new Array(t);n<t;n++)i[n]=e[n];return i}function o(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,i)}return n}function r(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?o(Object(n),!0).forEach((function(t){s(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):o(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function s(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function l(e,t,n,i,a,o,r){try{var s=e[o](r),l=s.value}catch(e){return void n(e)}s.done?t(l):Promise.resolve(l).then(i,a)}function c(e){return function(){var t=this,n=arguments;return new Promise((function(i,a){var o=e.apply(t,n);function r(e){l(o,i,a,r,s,"next",e)}function s(e){l(o,i,a,r,s,"throw",e)}r(void 0)}))}}require("../../../../../npm/regenerator-runtime/runtime.js");var u=require("../../../../../waimai-mt/mt-app-adaptor.js"),d=u.Page,h=u.wx,g=u.getApp;require("../../runtime.js"),require("../utils/types.js"),require("../../utils/event-bus.js"),require("../../utils/find-index.js"),require("../utils/eventbus.js"),require("../utils/funcKit.js"),require("../../utils/loginService.js"),require("../../constants.js"),require("../utils/event/RouterEventProcesser.js"),require("../utils/SchemeConfig.js"),require("../utils/event/EventDispatch.js"),require("../utils/event/CommonEventProcess.js"),require("../utils/request.js"),require("../utils/event/EventProcesser.js"),require("../utils/event/IMEventProcesser.js"),require("../utils/messageUtil.js"),require("../../utils/customReport.js"),require("../../utils/format-time.js"),function(){var a={id:671,ids:[671]};a.modules={3677:function(){},9042:function(){},9010:function(a,o,s){var l,u,p,m,f=s(6538),v=s(8878),_=s(1799),y=s(69),M=(m=c(e().mark((function t(n){var i,a,o,r,s,l,c,u,d,h,g,p,m;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o={},r=n.order_view_id,s=n.source,l=n.poi_id,c=n.poi_id_str,u=n.spu_id,d=n.scene_set,h=n.ref,g=n.located_scity,p=n.located_tcity,e.prev=1,e.next=4,function(e){return global.mmb.wmApi("/weapp/v6/im/getpoiiminfo",e)}({source:s,order_view_id:r,poi_id:l,poi_id_str:c,spu_id:u,scene_set:d,ref:h,located_scity:g,located_tcity:p});case 4:o=e.sent,e.next=12;break;case 7:if(e.prev=7,e.t0=e.catch(1),!e.t0){e.next=12;break}return m={type:v.zR.DEFAULT_ERROR,desc:"网络异常，请稍后再试～",buttonText:"重试"},e.abrupt("return",(2===(e.t0&&e.t0.code)&&(m=Object.assign(m,{desc:e.t0.message,buttonText:""})),console.log("[IM imbaseinfo error]:",e.t0),Promise.reject(m)));case 12:return e.abrupt("return",{enterMessageInfo:3==o.input_field_status&&o.input_field_msg?{status:v.Xx.No_Enter,text:o.input_field_msg}:{status:v.Xx.Enter},orderStatusContent:o.order_status_content,afterSalesRemindConfig:o.afterSalesRemindConfig,poiInfo:{poiImStatus:o.poi_im_status,isNewFans:o.is_new_fans,poiIdStr:o.poi_id_str,poiId:"",poiName:o.poi_name,poiPicUrl:o.poi_picture_url,poiPhone:o.poi_phone,spuInfo:o.spu_info,recipientPhone:o.recipient_phone,scheme:o.scheme,bizType:o.biz_type,buttonList:o.button_list,bookPhone:o.booking_phone,tipMsg:o.tip_msg,usePrivacy:o.use_privacy,poiDxId:o.poi_dx_id,bannerData:o.banner,isShowBanner:null===(i=o)||void 0===i||null===(a=i.banner)||void 0===a?void 0:a.announce},imInfo:{toUid:o.poi_dx_id,toAppId:o.b_app_id,remindMs:1e3*(o.remind_seconds||180),remindMsg:o.remind_msg,remindConfig:o.remind_conf,buttonList:o.button_list,inputFieldStatus:o.input_field_status,inputFieldMsg:o.input_field_msg,wmCommonData:o.wm_common_data}});case 14:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e){return m.apply(this,arguments)}),b=s(7914),S=s(8856),I=s(9611),P=s.n(I),D=s(4043),w=s(174),T=s(2727),x=h.getSystemInfoSync(),E=x.windowHeight,O=750/x.windowWidth,C=null!=x&&null!==(l=x.safeArea)&&void 0!==l&&l.bottom?E-x.safeArea.bottom:0,L=global.IM_DX,j=global.IM_Message,A=global.IM_Session,k="poi_im_tip_insert_time_stamp";d({tempData:{isFirstIn:!0},data:{pageStatus:v.ii.Pending,loadingGif:{show:!0},error:{show:!1,type:"error",message:"网络异常，请稍后再试...",textOk:"重试"},pageErrorData:null,enterMessageInfo:null,wxSubscribeBannerInfo:null,messages:[],poiInfo:null,imInfo:null,anchorId:"",enableScrollY:!0,heightInfo:{},hasNext:!1,orderViewId:"",cardMap:{},msgReadMap:{},sendAgainInfo:null,modalData:{},showPrivacy:!1,IEnter_Message_Status:v.Xx,chatType:(null===(u=global)||void 0===u||null===(p=u.IM_DX_Constant)||void 0===p?void 0:p.SESSION_TYPE.PUB_CHAT)||"",category:v.sr.POI,navBarHeight:(0,b.OC)()+g().globalData.system.navHeight,showToolBar:!1,imDynamicCards:[],pageCommonParams:null,introTipInfo:null,orderStatusMsgContent:"",afterSalesRemindConfigMsg:"",poiId:"",poiIdStr:"",togglePicModal:!0,autoHeight:"60rpx",isScrollUpper:!1,isMT:!1,lxParams:null},loadAsync:function(e){return require.async(e)},onLoad:function(t){var n=this;return c(e().mark((function i(){var a,o,r,s,l,c,u,d,p,m,f,v,y,M,b;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:try{console.log("global.IM_DX=",global.IM_DX),(0,T.reportCustomLogan)("加载大象 SDK 成功",{},"info",["IM"]),(null===(r=global)||void 0===r?void 0:r.IM_Session)&&(null===(s=global)||void 0===s?void 0:s.IM_DX)&&(null===(l=global)||void 0===l?void 0:l.IM_Message)||n.loadAsync("../../../../packages/dx/dx/index.js").then((function(e){L=global.IM_DX,j=global.IM_Message,A=global.IM_Session}))}catch(e){console.log("========装载大象SDK出错========"),(0,T.reportCustomLogan)("加载大象 SDK 失败",{},"error",["IM"])}return n.options=t,console.log("[IM options]:",t),c=h.createInnerAudioContext(),n.eventDispatch=new S.Z,n.attachGlobal&&n.attachGlobal(),n.imPrivateData={msgScrollPromise:Promise.resolve("init"),fetchHistoryTimeoutTimer:null,sendLocalConcatPoiTimer:null,isScrollBottom:!0,hasUserTouched:!1,audioCtx:c,playingUrl:""},u=g().globalData.system,d=u.statusBarHeight,p=u.navHeight,m=d||20,f=p||44,n.setData({"heightInfo.navBarHeight":f,"heightInfo.statusBarHeight":m,"heightInfo.safeAreaBottomHeight":C,orderViewId:t.orderViewId,poiId:t.poiId,poiIdStr:t.poiIdStr,chatType:(null===(a=global)||void 0===a||null===(o=a.IM_DX_Constant)||void 0===o?void 0:o.SESSION_TYPE.PUB_CHAT)||n.data.chatType,isMT:!(!g()||!g().__isMtGroup__)}),_.Z.on(_.i.IM_SEND_MESSAGE_AGAIN,n.handleShowSendMsgAgain),e.next=9,n.loadPageData();case 9:c.onError&&c.onError((function(e){h.showToast({icon:"none",title:"播放失败"})})),v=n.options,y=v.source,M=v.poiId,b=v.poiIdStr,global.mmb.lx.pv("c_waimai_wgiu7lrd",{receive_user_type:1,poi_id:b||M,i_source:y});case 12:case"end":return e.stop()}}),i)})))()},normalInfoHandle:function(e){this.data.lxParams&&global.mmb.lx.click("b_waimai_etjuwjnd_mc",r({cid:"c_waimai_wgiu7lrd"},this.data.lxParams));var t=e.detail&&JSON.stringify(e.detail);this.imMachNativeEventHandler("","router_event",t)},insertEventHandle:function(e){var t=e.message,n={chat_type:null!==e.chat_type&&void 0!==e.chat_type?e.chat_type:"",coupon_id:e.coupon_id||"",coupon_type:null!==e.coupon_type&&void 0!==e.coupon_type?e.coupon_type:"",poi_id:e.poi_id||"",source:void 0!==e.source&&null!==e.source?e.source:"",escene_type:null!==e.send_type&&void 0!==e.send_type?e.send_type:""};if(this.setData({lxParams:n}),t){var i=(0,D.Qy)(t,!0);this.handleSendMsg(i)}},sendDXMessage:function(e){var t=e.content;if(t){var n=(0,D.VP)(t,!1);this.handleSendMsg(n)}},attachGlobal:function(){global.imMachNativeEventHandler=this.imMachNativeEventHandler,global.imDetailMachClickHandler=this.imDetailMachClickHandler},imMachNativeEventHandler:function(e,t,n){var i=this.eventDispatch.getEventProcesser(t);(0,b.pM)(n)||(n=""),i.handleEvent(e,t,n?JSON.parse(n):{},this)},imDetailMachClickHandler:function(e,t){var n="router_event";this.eventDispatch.getEventProcesser(n).handleEvent(e,n,{url:t},this)},reloadHistoryMessages:function(){var e=this;this.setData({enableScrollY:!0},(function(){e.loadMessageManager().then((function(t){t.fetchHistoryMsgs(e.data.chatType).then((function(t){var n=!!t.length;e.setData({hasNext:n,loadingGif:{show:!1}}),e.imPrivateData.fetchHistoryTimeoutTimer=setTimeout((function(){e.data.enableScrollY||e.setData({enableScrollY:!0})}),1e3)})).catch((function(t){e.setData({enableScrollY:!0}),console.log("[IM fetchHistoryMessagesByOrder error]:",t)}))}))}))},scrollToUpper:function(){var e=this;if(this.data.hasNext){var t=this.imPrivateData.fetchHistoryTimeoutTimer;t&&clearTimeout(t),h.showLoading({title:"加载中...",mask:!0}),this.setData({enableScrollY:!1,scrollTop:1,isScrollUpper:!0},(function(){e.loadMessageManager().then((function(t){t.fetchHistoryMsgs(e.data.chatType).then((function(t){var n=!!t.length;e.setData({hasNext:n}),e.imPrivateData.fetchHistoryTimeoutTimer=setTimeout((function(){e.data.enableScrollY||e.setData({enableScrollY:!0})}),1e3)})).catch((function(t){e.setData({enableScrollY:!0}),h.showToast({icon:"none",title:"拉取历史消息失败～"}),console.log("[IM fetchHistoryMessagesByOrder error]:",t)}))}))}))}},onShow:function(){this.attachGlobal&&this.attachGlobal(),_.Z.fire(_.i.PAGE_TAP)},onReady:function(){},onHide:function(){},onUnload:function(){this.messageManager&&this.messageManager.destroy();var e=this.imPrivateData.audioCtx;e&&e.destroy(),this.cancelTimerTask(),L.logout()},cancelTimerTask:function(){this.imPrivateData.msgScrollPromise=null,this.imPrivateData.fetchHistoryTimeoutTimer&&(clearTimeout(this.imPrivateData.fetchHistoryTimeoutTimer),this.imPrivateData.fetchHistoryTimeoutTimer=null),this.imPrivateData.sendLocalConcatPoiTimer&&(clearTimeout(this.imPrivateData.sendLocalConcatPoiTimer),this.imPrivateData.sendLocalConcatPoiTimer=null)},loadPageData:function(){var t=this;return c(e().mark((function n(){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,c(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,y.Z.isLogin();case 2:if(!e.sent){e.next=6;break}return e.next=5,y.Z.getLoginInfo();case 5:return e.abrupt("return",e.sent);case 6:return e.next=8,y.Z.login({waitBack:!0});case 8:return e.next=10,y.Z.getLoginInfo();case 10:if(e.t0=e.sent,e.t0){e.next=13;break}e.t0=Promise.reject({type:v.zR.LOGIN_ERROR,desc:"您还没有登录，请登录后查看",buttonText:"登录"});case 13:return e.abrupt("return",e.t0);case 14:case"end":return e.stop()}}),t)})))().then((function(n){console.log("[IM loginInfo]:",n);var a=t.options,o={source:a.source,order_view_id:a.orderViewId,poi_id:a.poiId,poi_id_str:a.poiIdStr,spu_id:a.spu_id,scene_set:a.scene_set,ref:a.ref,located_scity:"",located_tcity:""},s=c(e().mark((function t(){var n,a,o,r,s,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=global.IM_DX,e.next=3,n.isLogin();case 3:if(!(a=e.sent)){e.next=6;break}return e.abrupt("return",n.getLogInfo());case 6:return console.log("[IM is DX Login]: isDXLogin = ",a),e.next=9,n.login();case 9:return o=e.sent,r=i(o,2),s=r[0],l=r[1],e.abrupt("return",s?(console.log("[IM DXlogin error]:",s),Promise.reject({type:v.zR.DX_LOGIN_ERROR,desc:"您还没有登录，请登录后查看～",buttonText:"登录"})):l);case 14:case"end":return e.stop()}}),t)})))(),l=M(o);return Promise.all([s,l]).then((function(e){var n,a,o,s=i(e,2),l=s[0],c=s[1],u=c.enterMessageInfo,d=c.poiInfo,h=c.imInfo,g=c.orderStatusContent,p=c.afterSalesRemindConfig,m={poi_id:null===(n=t.options)||void 0===n?void 0:n.poiId,poi_id_str:null===(a=t.options)||void 0===a?void 0:a.poiIdStr,chat_id:null==h?void 0:h.toUid};t.options.sessionId=d.poiDxId;var f="";(null==g?void 0:g.length)>0&&(f=g);var _="";(null==p?void 0:p.length)>0&&(_=p);var y=JSON.parse(h.wmCommonData),M=y.im_dynamic_cards&&JSON.parse(y.im_dynamic_cards),b=t.data.heightInfo,S=b.statusBarHeight,I=b.navBarHeight,P=u.status===v.Xx.Enter?92:140,D=E-(S*O+I*O+P+C*O)/O;if(h&&h.buttonList&&h.buttonList.length>0)for(var w=0;w<h.buttonList.length;w++)15==h.buttonList[w].code&&h.buttonList.splice(w,1);var T=h&&h.buttonList&&h.buttonList.length>0;u.status==v.Xx.No_Enter&&(T=!1);var x=d.poiPhone.split("/");d.phones=x,d.poiId=null===(o=t.options)||void 0===o?void 0:o.poiId,t.setData({orderStatusMsgContent:f,afterSalesRemindConfigMsg:_,pageCommonParams:m,imDynamicCards:M,pageStatus:v.ii.Success,enterMessageInfo:u,poiInfo:d,imInfo:r({},h,{fromUid:l.uid}),"heightInfo.scrollHeight":D,"heightInfo.msgEnterBoxHeight":P,showToolBar:T,autoHeight:T?"120rpx":"60rpx"},(function(){}))}))})).then((function(){return t.loadMessageManager().then((function(e){return new Promise((function(n){var i=t.data.imInfo,a=[i.fromUid,i.toUid];e.fetchVcardMap(a).then((function(e){console.log("[IM cardMap]:",e),t.setData({cardMap:e})})),e.fetchHistoryMsgs(t.data.chatType).then((function(e){var i=!!e.length;t.setData({hasNext:i,loadingGif:{show:!1}},(function(){n()}))}))}))}))})).catch((function(e){console.log("[IM load data error]:",e),t.setData({pageStatus:v.ii.Fail,loadingGif:{show:!1},error:{show:!0,type:"error",message:e.desc,textOK:e.buttonText,img:"no-net"},pageErrorData:e},(function(){}))}));case 2:case"end":return n.stop()}}),n)})))()},loadSession:function(e){var t=this;return this.session?Promise.resolve(this.session):A.getSession(this.options.sessionId,e).then((function(e){return e?(t.session||(t.session=e),t.session):Promise.reject({type:v.zR.DEFAULT_ERROR,desc:"网络异常，请稍后再试...",buttonText:"重试"})}))},loadMessageManager:function(){var e=this;return this.messageManager?Promise.resolve(this.messageManager):this.loadSession(this.data.chatType).then((function(t){if(e.messageManager)return e.messageManager;var n,i=e.data.imInfo,a=e.data.chatType,o=null===(n=e.data.imInfo)||void 0===n?void 0:n.toUid,r=new j(i.toAppId,i.fromUid,i.toUid,t,a,o);return r.addMessageListener(e.handleReceiveMsg),r.addReadStatusListener((function(t){e.setData({msgReadMap:t})})),e.messageManager=r,e.messageManager}))},getOptimizeMessageData:function(e,t,n){if(!e.length||!t.length)return{};if(e.length===t.length)return{messages:e};var i={},a={};t.forEach((function(e){a[e.msgkey]=!0}));for(var o=this.data.messages,r=!0,s=0;s<e.length;s++){var l=e[s];if(r){var c=l.msgkey,u=o[s]&&o[s].msgkey;u&&c===u&&!a[c]||(r=!1)}r||(i["messages[".concat(s,"]")]=l)}return i},sendMsgLxEvent:function(e){if(this.tempData.isFirstIn)this.tempData.isFirstIn=!1;else if(e&&e.length>0){var t=e[e.length-1];t.isSelf&&4===t.type&&global.mmb.lx.click("b_waimai_c8uexmt6_mc",{cid:"c_waimai_wgiu7lrd",custom:{receive_user_type:1,msg_send_result:3===t.status?1:0}})}},handleReceiveMsg:function(e,t,n){var i=this;if(!n){this.sendMsgLxEvent(t);var a=this.data.isScrollUpper,o=Date.now(),r=this.imPrivateData;r&&r.msgScrollPromise?r.msgScrollPromise=r.msgScrollPromise.then((function(t){return new Promise((function(n){var r={enableScrollY:!0,isScrollUpper:!1,loadingGif:{show:!1},error:{show:!1}};r=Object.assign(r,{messages:e}),i.setData(r,(function(){var e=i.imPrivateData;e.hasUserTouched,e.isScrollBottom;console.log("[IM handle receive msg]:",i.data.anchorId,a),a||setTimeout((function(){i.scrollBubbleListIntoView()}),500),h.hideLoading(),console.log("[IM scroll]:",o,t),n("scroll: ".concat(o," <-- ").concat(t))})),i.sendLocalConcatPoi(),i.sendTipMsg(),i.sendOrderStatusMsg()}))})):console.log("[IM handleReceiveMsg]: return ",e.length,t)}},bottomClick:function(){this.setData({isScrollUpper:!1})},sendLocalConcatPoi:function(){var e=this,t=this.data.poiInfo;if(!this.hasSendedLocalConcatPoi&&t&&t.poiPhone&&0!==t.poiPhone.length){for(var n=this.data.messages,i=null,a=null,o=n.length-1;o>=0;o--){var r=n[o],s=r.svrTime,l=r.isSelf,c=r.isLocal;if(r.mid&&!c){if(l&&null===i){i=s;break}l||(a=s)}}if(a){var u=this.imPrivateData.sendLocalConcatPoiTimer;u&&clearTimeout(u)}else{var d=this.data.imInfo.remindConfig;if(d&&0!=d.length){var h=1e3*d[0].remind_seconds,g=d[0].remind_msg,p=Date.now()-i;if(p>=h){this.options.orderViewId;var m={type:v.U6.MSG_TYPE_GENERAL_CONNECT,data:{content:g}},f=g,_=(0,D.UM)(m,f,!0);this.hasSendedLocalConcatPoi=!0,this.handleSendMsg(_).then((function(){}))}else this.imPrivateData.sendLocalConcatPoiTimer=setTimeout((function(){e.sendLocalConcatPoi()}),h-p)}}}},sendTipMsg:function(){if(!this.hasSendLocalTipMsg){this.hasSendLocalTipMsg=!0;var e=this.data.poiInfo;if(e&&0==e.poiImStatus&&e.tipMsg){var t;t=h.getStorageSync(k)||0,P()(Date.now(),"yyyy-MM-dd"),P()(t,"yyyy-MM-dd");!1;var n=(0,D.Qy)(e.tipMsg,!0);this.handleSendMsg(n).then((function(){var e=Date.now();h.setStorageSync(k,e)}))}}},sendOrderStatusMsg:function(){var e=this.data.afterSalesRemindConfigMsg,t=this.data.orderStatusMsgContent;this.hasOrderStatusMsg||(e?this.composeGeneralMessage(e,v.U6.MSG_TYPE_GENERAL_REMIND_ORDER_STATUS):t&&this.composeGeneralMessage(t,v.U6.MSG_TYPE_GENERAL_ORDER_STATUS))},composeGeneralMessage:function(e,t){this.hasOrderStatusMsg=!0;var n={type:t,data:{content:e}},i=(0,D.UM)(n,"",!0);this.handleSendMsg(i).then((function(){}))},sendProblemTagMessage:function(e){if((0,b.pM)(e)){var t=JSON.parse(e),n={type:v.U6.MSG_TYPE_GENERAL_PROBLEM_TAG,data:{title:t.title,content:t.content}},i="["+t.title+"]"+t.content,a=(0,D.UM)(n,i,!0);this.handleSendMsg(a)}},handlePageTap:function(e){_.Z.fire(_.i.PAGE_TAP,e)},handleScroll:function(e){},handleScrollTouchStart:function(){this.imPrivateData.hasUserTouched=!0},closePicModal:function(){var e=this.data.showToolBar;this.setData({togglePicModal:!this.data.togglePicModal,autoHeight:e?"120rpx":"60rpx"})},handleKeyBoardHeightChange:function(e){var t=e&&e.detail&&e.detail.type,n=e&&e.detail&&e.detail.height,i=this.data.showToolBar,a=this.data.heightInfo.safeAreaBottomHeight;"MORE"===t?this.setData({autoHeight:i?"560rpx":"490rpx"}):"TEXTAREA"===t?this.setData({autoHeight:i?n-a+64+"px":n-a+4+"px"}):this.setData({autoHeight:i?"120rpx":"60rpx"}),this.imPrivateData.hasUserTouched=!1,this.scrollBubbleListIntoView(!0)},scrollBubbleListIntoView:function(){var e=this,t=this.imPrivateData;t&&t.msgScrollPromise&&(t.msgScrollPromise=t.msgScrollPromise.then((function(t){var n=Date.now();return new Promise((function(i){e.setData({anchorId:"bubbleListAnchor"},(function(){})),setTimeout((function(){i("intoview[timeout]: ".concat(n," <-- ").concat(t))}),500)}))})))},handleSendMsg:function(a){var o=this;return c(e().mark((function r(){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("[IM send Msg]:",a),e.next=3,o.loadMessageManager();case 3:return s=e.sent,e.abrupt("return",Promise.all([(0,w.uW)(),(0,w.bG)()]).then((function(e){var r,l,c,u,d=i(e,2),h=d[0],g=d[1],p=o.data,m=p.orderViewId,v=p.poiId,_=p.poiIdStr,y=p.chatType,M=p.poiInfo,b={order_id:m,c_name:null==g?void 0:g.nickName,c_avatar_url:null==g?void 0:g.avatarUrl,poi_id:v,poi_id_str:_,poi_name:M.poiName,poi_logo_url:M.poiPicUrl,poiType:0,version:f.VERSION,source:null===(r=w.wg)||void 0===r?void 0:r.platform,platform:13,app_version:null===(l=w.wg)||void 0===l?void 0:l.version,uuid:w.kh,user_actual_longitude:w.Mk,user_actual_latitude:w.so,finger_info:h,nickname:null==g?void 0:g.nickName,user_avatar:null==g?void 0:g.avatarUrl,binded_phone:M.bookPhone||M.recipientPhone||"",is_new_user:!1,is_copy:!1},S=a.detail,I=S.isLocal,P=n(S,t);console.log("[IM send msg]:",P,b,I),s.sendMessageWithExtension(P,b,y,I),P.type===(null===(c=global)||void 0===c||null===(u=c.IM_DX_Constant)||void 0===u?void 0:u.IMessageType.MSG_TYPE_IMAGE)&&o.reloadHistoryMessages()})));case 5:case"end":return e.stop()}}),r)})))()},onBack:function(){h.navigateBack()},handlePhoneClick:function(e){this.data.poiInfo&&this.showPricacyModal()},handleShopClick:function(e){var t="/packages/restaurant/restaurant/restaurant?poi_id=".concat(this.data.poiId,"&poi_id_str=").concat(this.data.poiIdStr);h.navigateTo({url:t})},handleToolBarClick:function(e){var t,n=e.target.dataset;n&&(this.sendProblemTagMessage(null==n||null===(t=n.item)||void 0===t?void 0:t.content),global.mmb.lx.click("b_waimai_1j1fm9e1_mc",{cid:"c_waimai_wgiu7lrd"}))},showPricacyModal:function(){this.setData({showPrivacy:!0})},hidePrivacyModal:function(){this.setData({showPrivacy:!1})},handleMakePhoneCall:function(){global.mmb.lx.click("b_waimai_m3wl69qu_mc",{cid:"c_waimai_wgiu7lrd",custom:{receive_user_type:1}})},handleShowSendMsgAgain:function(e){this.setData({sendAgainInfo:e,modalData:{title:"重新发送消息",cancelText:"取消",confirmText:"确认"}})},handleSendMsgAgain:function(e){var t=this.data.sendAgainInfo;t&&("ok"===e.detail.type&&this.handleSendMsg({detail:t}),this.setData({sendAgainInfo:null}))},onClickBaseComponent:function(){this.setData({loadingGif:{show:!0}}),this.loadPageData()},handlePlayAudio:function(e){var t=this,n=e.detail.url,i=this.imPrivateData,a=i.audioCtx,o=i.playingUrl;if(n)try{n===o?(a.pause(),this.imPrivateData.playingUrl=""):(this.imPrivateData.playingUrl=n,n=-1===n.indexOf("?")?"".concat(n,"?format=mp3"):"".concat(n,"&format=mp3"),a.src=n,a.play(),a.onEnded((function(){t.imPrivateData.playingUrl=""})))}catch(e){h.showToast({icon:"none",title:"播放失败"}),console.log("[IM play audio url error]:",e)}},playListener:function(e){this.imPrivateData.playingUrl="",console.log(e)},handleDynamicAlert:function(e,t,n){var i=g().store.getState().dev.env;i="qa"===i?"test":"st"===i?"stage":"prod";var a=this.selectComponent(".child-float-container"),o=r({},n.data,{isFromIm:!0}),s={modules:{template_id:n.template_id,string_data:o,data_id:e,render_mode:"mach",customEnvs:n.customEnvs,isOutClose:n.isOutClose,module_id:"customAlert"},alertType:0};a.updateFloatData(s)},closeAlert:function(){var e=this.selectComponent(".child-float-container");e&&e.closeLayer()},loading:function(e){var t=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];this.setData({miniLoading:{show:e,mask:t}})}})},1390:function(e){e.exports={}}};var o=require("../../runtime.js");o.C(a);var s=function(e){return o(o.s=e)};o.X(0,[807,587,247,844,434,160,764,986,648,732,753,687,163,916,586,579,800],(function(){return s(9010),s(3677),s(1390),s(9042)}))}();
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-4/packages/im/pages/im-poi/index.js'});require("waimai-mt-sub-4/packages/im/pages/im-poi/index.js");