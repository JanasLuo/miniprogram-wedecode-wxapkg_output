$gwx69_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_24 || [];
function gz$gwx69_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'onBack'])
Z([3,'showPricacyModal'])
Z([3,'navBar'])
Z([[7],[3,'riderInfo']])
Z([3,'scrollToUpper'])
Z([3,'handleScrollTouchStart'])
Z([3,'handleScroll'])
Z([3,'closePicModal'])
Z([1,true])
Z([[7],[3,'anchorId']])
Z([[7],[3,'scrollTop']])
Z([3,'true'])
Z([[7],[3,'enableScrollY']])
Z([a,[3,'top:'],[[7],[3,'navBarHeight']],[3,'px; position:absolute; height:'],[[6],[[7],[3,'heightInfo']],[3,'scrollHeight']],[3,'px; overflow-anchor: auto; padding-bottom: 18rpx; box-sizing: border-box; background-color: #EFEFEF;']])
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
Z([[2,'==='],[[6],[[7],[3,'enterMessageInfo']],[3,'status']],[[6],[[7],[3,'IEnter_Message_Status']],[3,'Enter']]])
Z([3,'handleKeyBoardHeightChange'])
Z([3,'handleSendMsg'])
Z([[7],[3,'focused']])
Z([[7],[3,'heightInfo']])
Z([[7],[3,'togglePicModal']])
Z([[2,'==='],[[6],[[7],[3,'enterMessageInfo']],[3,'status']],[[6],[[7],[3,'IEnter_Message_Status']],[3,'No_Enter']]])
Z([[7],[3,'sendAgainInfo']])
Z([3,'handleSendMsgAgain'])
Z([[7],[3,'modalData']])
Z([[7],[3,'showReassignRiderDialog']])
Z([3,'handleShowReassignRiderDialog'])
Z([[7],[3,'reassignRiderDialogData']])
Z([[7],[3,'showPrivacy']])
Z([3,'handleMakePhoneCall'])
Z([3,'hidePrivacyModal'])
Z([[7],[3,'orderViewId']])
Z([3,'RUNNER'])
Z([[6],[[7],[3,'riderInfo']],[3,'target_phone']])
Z([[6],[[7],[3,'riderInfo']],[3,'user_phone']])
Z([[6],[[7],[3,'riderInfo']],[3,'use_privacy']])
Z([[10],[[7],[3,'error']]])
Z([3,'error'])
Z([[10],[[7],[3,'loadingGif']]])
Z([3,'loading-gif'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_24=true;
var x=['./waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml','../components/loading-gif/loading-gif.wxml','../components/error/error.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_24_1()
var c3I=e_[x[0]].i
_ai(c3I,x[1],e_,x[0],1,1)
_ai(c3I,x[2],e_,x[0],2,2)
var t7I=_n('view')
_rz(z,t7I,'class',0,e,s,gg)
var e8I=_mz(z,'navBar',['bind:back',1,'bind:phoneClick',1,'id',2,'riderInfo',3],[],e,s,gg)
_(t7I,e8I)
var b9I=_mz(z,'scroll-view',['bind:scrolltoupper',5,'bind:touchstart',1,'bindscroll',2,'bindtap',3,'scrollAnchoring',4,'scrollIntoView',5,'scrollTop',6,'scrollWithAnimation',7,'scrollY',8,'style',9],[],e,s,gg)
var o0I=_mz(z,'bubbleList',['bind:handlePlayAudio',15,'bind:normalInfoHandle',1,'cardMap',2,'category',3,'commonParams',4,'imDynamicCards',5,'msgReadMap',6,'msgs',7],[],e,s,gg)
_(b9I,o0I)
_(t7I,b9I)
var xAJ=_mz(z,'view',['bindtap',23,'class',1],[],e,s,gg)
var oBJ=_v()
_(xAJ,oBJ)
if(_oz(z,25,e,s,gg)){oBJ.wxVkey=1
var cDJ=_mz(z,'messageEnterBox',['bind:keyBoardHeightChange',26,'bind:sendMsg',1,'focused',2,'heightInfo',3,'togglePicModal',4],[],e,s,gg)
_(oBJ,cDJ)
}
var fCJ=_v()
_(xAJ,fCJ)
if(_oz(z,31,e,s,gg)){fCJ.wxVkey=1
}
oBJ.wxXCkey=1
oBJ.wxXCkey=3
fCJ.wxXCkey=1
_(t7I,xAJ)
_(r,t7I)
var o4I=_v()
_(r,o4I)
if(_oz(z,32,e,s,gg)){o4I.wxVkey=1
var hEJ=_mz(z,'sendAgainModal',['bind:btntap',33,'modalData',1],[],e,s,gg)
_(o4I,hEJ)
}
var l5I=_v()
_(r,l5I)
if(_oz(z,35,e,s,gg)){l5I.wxVkey=1
var oFJ=_mz(z,'sendAgainModal',['bind:btntap',36,'modalData',1],[],e,s,gg)
_(l5I,oFJ)
}
var a6I=_v()
_(r,a6I)
if(_oz(z,38,e,s,gg)){a6I.wxVkey=1
var cGJ=_mz(z,'privacyCall',['bind:makePhoneCall',39,'bind:showModal',1,'orderViewId',2,'scene',3,'targetPhones',4,'userPhone',5,'usingPrivacy',6],[],e,s,gg)
_(a6I,cGJ)
}
var oHJ=_v()
_(r,oHJ)
var lIJ=_oz(z,47,e,s,gg)
var aJJ=_gd(x[0],lIJ,e_,d_)
if(aJJ){
var tKJ=_1z(z,46,e,s,gg) || {}
var cur_globalf=gg.f
oHJ.wxXCkey=3
aJJ(tKJ,tKJ,oHJ,gg)
gg.f=cur_globalf
}
else _w(lIJ,x[0],8,14)
var eLJ=_v()
_(r,eLJ)
var bMJ=_oz(z,49,e,s,gg)
var oNJ=_gd(x[0],bMJ,e_,d_)
if(oNJ){
var xOJ=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
eLJ.wxXCkey=3
oNJ(xOJ,xOJ,eLJ,gg)
gg.f=cur_globalf
}
else _w(bMJ,x[0],9,14)
var oPJ=_n('weapp-comp-privacy')
_(r,oPJ)
o4I.wxXCkey=1
o4I.wxXCkey=3
l5I.wxXCkey=1
l5I.wxXCkey=3
a6I.wxXCkey=1
a6I.wxXCkey=3
c3I.pop()
c3I.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml'] = [$gwx69_XC_24, './waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml'] = $gwx69_XC_24( './waimai-mt-sub-4/packages/im/pages/im-rider/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/im/pages/im-rider/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/im/pages/im-rider/index.js";define("waimai-mt-sub-4/packages/im/pages/im-rider/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=["isLocal"];function n(e,t){if(null==e)return{};var n,i,a=function(e,t){if(null==e)return{};var n,i,a={},o=Object.keys(e);for(i=0;i<o.length;i++)n=o[i],t.indexOf(n)>=0||(a[n]=e[n]);return a}(e,t);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);for(i=0;i<o.length;i++)n=o[i],t.indexOf(n)>=0||Object.prototype.propertyIsEnumerable.call(e,n)&&(a[n]=e[n])}return a}function i(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(e);t&&(i=i.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,i)}return n}function a(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?i(Object(n),!0).forEach((function(t){o(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function o(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function r(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){if("undefined"==typeof Symbol||!(Symbol.iterator in Object(e)))return;var n=[],i=!0,a=!1,o=void 0;try{for(var r,s=e[Symbol.iterator]();!(i=(r=s.next()).done)&&(n.push(r.value),!t||n.length!==t);i=!0);}catch(e){a=!0,o=e}finally{try{i||null==s.return||s.return()}finally{if(a)throw o}}return n}(e,t)||function(e,t){if(!e)return;if("string"==typeof e)return s(e,t);var n=Object.prototype.toString.call(e).slice(8,-1);"Object"===n&&e.constructor&&(n=e.constructor.name);if("Map"===n||"Set"===n)return Array.from(e);if("Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n))return s(e,t)}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function s(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,i=new Array(t);n<t;n++)i[n]=e[n];return i}function l(e,t,n,i,a,o,r){try{var s=e[o](r),l=s.value}catch(e){return void n(e)}s.done?t(l):Promise.resolve(l).then(i,a)}function c(e){return function(){var t=this,n=arguments;return new Promise((function(i,a){var o=e.apply(t,n);function r(e){l(o,i,a,r,s,"next",e)}function s(e){l(o,i,a,r,s,"throw",e)}r(void 0)}))}}require("../../../../../npm/regenerator-runtime/runtime.js");var u=require("../../../../../waimai-mt/mt-app-adaptor.js"),d=u.Page,h=u.wx,g=u.getApp;require("../../runtime.js"),require("../utils/types.js"),require("../../utils/event-bus.js"),require("../../utils/find-index.js"),require("../utils/eventbus.js"),require("../utils/funcKit.js"),require("../../utils/loginService.js"),require("../service/storage.js"),require("../../constants.js"),require("../utils/event/RouterEventProcesser.js"),require("../utils/SchemeConfig.js"),require("../utils/event/EventDispatch.js"),require("../utils/event/CommonEventProcess.js"),require("../utils/request.js"),require("../utils/event/EventProcesser.js"),require("../utils/event/IMEventProcesser.js"),require("../utils/messageUtil.js"),require("../utils/venus.js"),require("../utils/picture.js"),function(){var i={id:14,ids:[14]};i.modules={3580:function(){},2031:function(){},2858:function(i,o,s){var l,u,f,m,p=s(6538),v=s(8878),_=s(1799),I=s(69),M=s(5505),b=(m=c(e().mark((function t(n,i){var a,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a={},e.prev=1,e.next=4,function(e){return global.mmb.wmApi("/weapp/v6/im/getinfo",e)}({order_view_id:n,rider_dx_id:i});case 4:a=e.sent,e.next=12;break;case 7:if(e.prev=7,e.t0=e.catch(1),!e.t0){e.next=12;break}return o={type:v.zR.DEFAULT_ERROR,desc:"网络异常，请稍后再试～",buttonText:"重试"},e.abrupt("return",(2===(e.t0&&e.t0.code)&&(o=Object.assign(o,{type:v.zR.ORDER_ERROR,desc:e.t0.message,buttonText:"返回"})),console.log("[IM imbaseinfo error]:",e.t0),Promise.reject(o)));case 12:return console.log("骑手im返回结果：》》》》》》"+JSON.stringify(a)),e.abrupt("return",{enterMessageInfo:3==a.input_field_status&&a.input_field_msg?{status:v.Xx.No_Enter,text:a.input_field_msg}:{status:v.Xx.Enter},session_status:a.session_status,riderInfo:{name:"骑手 "+a.rider_name,phone:a.rider_phone,recipient_phone:a.recipient_phone,booking_phone:a.booking_phone,use_privacy:!!a.use_privacy,user_phone:a.recipient_phone||a.booking_phone,target_phone:[a.rider_phone],session_status:a.session_status,tip_msg:a.tip_msg,rider_dx_id:a.rider_dx_id},poiInfo:{poiId:a.poi_id,poiIdStr:a.poi_id_str},imInfo:{toUid:a.rider_dx_id,toAppId:a.app_id,remindMs:1e3*(a.remind_seconds||180),remindMsg:a.remind_msg,wmCommonData:a.wm_common_data,takePhotoTip:a.no_poi_address_notice_card},introTipInfo:{sessionStatus:a.session_status,introTitle:a.intro_title,introContent:a.intro_content},package_id:a.package_id});case 15:case"end":return e.stop()}}),t,null,[[1,7]])}))),function(e,t){return m.apply(this,arguments)}),y=s(7914),T=s(8856),D=s(4043),S=s(174),P=s(8737),w=h.getSystemInfoSync(),x=w.windowHeight,E=750/w.windowWidth,R=null!=w&&null!==(l=w.safeArea)&&void 0!==l&&l.bottom?x-w.safeArea.bottom:0,k=global.IM_DX,O=global.IM_Message,j=global.IM_Session;d({tempData:{isFirstIn:!0},data:{pageStatus:v.ii.Pending,loadingGif:{show:!0},error:{show:!1,type:"error",message:"网络异常，请稍后再试...",textOk:"重试"},pageErrorData:null,enterMessageInfo:null,wxSubscribeBannerInfo:null,riderInfo:null,messages:[],poiInfo:null,imInfo:null,anchorId:"",enableScrollY:!0,heightInfo:{},hasNext:!1,orderViewId:"",cardMap:{},msgReadMap:{},sendAgainInfo:null,modalData:{},showPrivacy:!1,IEnter_Message_Status:v.Xx,chatType:null===(u=global)||void 0===u||null===(f=u.IM_DX_Constant)||void 0===f?void 0:f.SESSION_TYPE.CHAT,category:v.sr.RIDER,navBarHeight:(0,y.OC)()+g().globalData.system.navHeight,imDynamicCards:[],showToolBar:!1,pageCommonParams:null,introTipInfo:null,showReassignRiderDialog:!1,reassignRiderDialogData:null,togglePicModal:!0,autoHeight:"60rpx",isScrollUpper:!1,takePhotoTip:null,packageId:""},hasSendPhotoMsg:!1,userId:-1,loadAsync:function(e){return require.async(e)},reload:function(t){var n=this;return c(e().mark((function i(){var a,o,r,s,l,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.options=t,console.log("[IM options]:",t),a=h.createInnerAudioContext(),n.eventDispatch=new T.Z,n.attachGlobal&&n.attachGlobal(),n.imPrivateData={msgScrollPromise:Promise.resolve("init"),fetchHistoryTimeoutTimer:null,sendLocalConcatRiderTimer:null,isScrollBottom:!0,hasUserTouched:!1,audioCtx:a,playingUrl:""},o=g().globalData.system,r=o.statusBarHeight,s=o.navHeight,l=r||20,c=s||44,n.setData({"heightInfo.navBarHeight":c,"heightInfo.statusBarHeight":l,"heightInfo.safeAreaBottomHeight":R,orderViewId:t.orderViewId}),_.Z.on(_.i.IM_SEND_MESSAGE_AGAIN,n.handleShowSendMsgAgain),e.next=8,n.loadPageData();case 8:a.onError&&a.onError((function(e){h.showToast({icon:"none",title:"播放失败"})}));case 9:case"end":return e.stop()}}),i)})))()},onLoad:function(e){var t=this;try{var n,i,a;(null===(n=global)||void 0===n?void 0:n.IM_Session)&&(null===(i=global)||void 0===i?void 0:i.IM_DX)&&(null===(a=global)||void 0===a?void 0:a.IM_Message)||this.loadAsync("../../../../packages/dx/dx/index.js").then((function(e){var n,i;k=global.IM_DX,O=global.IM_Message,j=global.IM_Session,t.setData({chatType:(null===(n=global)||void 0===n||null===(i=n.IM_DX_Constant)||void 0===i?void 0:i.SESSION_TYPE.CHAT)||t.data.chatType})}))}catch(e){}this.reload(e),global.mmb.lx.pv("c_waimai_wgiu7lrd",{receive_user_type:0,i_source:0})},normalInfoHandle:function(e){var t=e.detail&&JSON.stringify(e.detail);this.imMachNativeEventHandler("","router_event",t)},attachGlobal:function(){global.imMachNativeEventHandler=this.imMachNativeEventHandler,global.imDetailMachClickHandler=this.imDetailMachClickHandler},imMachNativeEventHandler:function(e,t,n){var i=this.eventDispatch.getEventProcesser(t);(0,y.pM)(n)||(n=""),i.handleEvent(e,t,n?JSON.parse(n):{},this)},imDetailMachClickHandler:function(e,t){var n="router_event";this.eventDispatch.getEventProcesser(n).handleEvent(e,n,{url:t},this)},reloadHistoryMessages:function(){var e=this;this.setData({enableScrollY:!0},(function(){e.loadMessageManager().then((function(t){t.fetchHistoryMsgs(e.data.chatType).then((function(t){var n=!!t.length;e.setData({hasNext:n,loadingGif:{show:!1}}),e.imPrivateData.fetchHistoryTimeoutTimer=setTimeout((function(){e.data.enableScrollY||e.setData({enableScrollY:!0})}),1e3)})).catch((function(t){e.setData({enableScrollY:!0}),console.log("[IM fetchHistoryMessagesByOrder error]:",t)}))}))}))},scrollToUpper:function(){var e=this;if(this.data.hasNext){var t=this.imPrivateData.fetchHistoryTimeoutTimer;t&&clearTimeout(t),this.setData({enableScrollY:!1,scrollTop:1,isScrollUpper:!0}),h.showLoading({title:"加载中...",mask:!0}),this.loadMessageManager().then((function(t){t.fetchHistoryMsgs(e.data.chatType).then((function(t){var n=!!t.length;e.setData({hasNext:n}),e.imPrivateData.fetchHistoryTimeoutTimer=setTimeout((function(){e.data.enableScrollY||e.setData({enableScrollY:!0})}),1e3)})).catch((function(t){e.setData({enableScrollY:!0}),h.showToast({icon:"none",title:"拉取历史消息失败～"}),console.log("[IM fetchHistoryMessagesByOrder error]:",t)}))}))}},onShow:function(){this.attachGlobal&&this.attachGlobal(),_.Z.fire(_.i.PAGE_TAP)},onReady:function(){},onHide:function(){},onUnload:function(){this.messageManager&&this.messageManager.destroy();var e=this.imPrivateData.audioCtx;e&&e.destroy(),this.cancelTimerTask(),k.logout()},cancelTimerTask:function(){this.imPrivateData.msgScrollPromise=null,this.imPrivateData.fetchHistoryTimeoutTimer&&(clearTimeout(this.imPrivateData.fetchHistoryTimeoutTimer),this.imPrivateData.fetchHistoryTimeoutTimer=null),this.imPrivateData.sendLocalConcatRiderTimer&&(clearTimeout(this.imPrivateData.sendLocalConcatRiderTimer),this.imPrivateData.sendLocalConcatRiderTimer=null)},loadPageData:function(){var t=this;return c(e().mark((function n(){return e().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,c(e().mark((function t(){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,I.Z.isLogin();case 2:if(!e.sent){e.next=6;break}return e.next=5,I.Z.getLoginInfo();case 5:return e.abrupt("return",e.sent);case 6:return e.next=8,I.Z.login({waitBack:!0});case 8:return e.next=10,I.Z.getLoginInfo();case 10:if(e.t0=e.sent,e.t0){e.next=13;break}e.t0=Promise.reject({type:v.zR.LOGIN_ERROR,desc:"您还没有登录，请登录后查看",buttonText:"登录"});case 13:return e.abrupt("return",e.t0);case 14:case"end":return e.stop()}}),t)})))().then((function(n){console.log("[IM loginInfo]:",n),t.userId=null==n?void 0:n.userId;var i=t.options,o=i.orderViewId,s=i.riderDxId,l=c(e().mark((function t(){var n,i,a,o,s,l;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=global.IM_DX,e.next=3,n.isLogin();case 3:if(!(i=e.sent)){e.next=6;break}return e.abrupt("return",n.getLogInfo());case 6:return console.log("[IM is DX Login]: isDXLogin = ",i),e.next=9,n.login();case 9:return a=e.sent,o=r(a,2),s=o[0],l=o[1],e.abrupt("return",s?(console.log("[IM DXlogin error]:",s),Promise.reject({type:v.zR.DX_LOGIN_ERROR,desc:"您还没有登录，请登录后查看～",buttonText:"登录"})):l);case 14:case"end":return e.stop()}}),t)})))(),u=b(o,s);return Promise.all([l,u]).then((function(e){var n=r(e,2),i=n[0],o=n[1],s=o.enterMessageInfo,l=o.poiInfo,c=o.riderInfo,u=o.imInfo,d=o.introTipInfo,h=o.package_id,g=void 0===h?"":h;t.options.riderDxId=c.rider_dx_id;var f=null;(null==l?void 0:l.poiId)&&(null==u?void 0:u.toUid)&&(f={poi_id:l.poiId,poi_id_str:l.poiIdStr,chat_id:u.toUid});var m=JSON.parse(u.wmCommonData),p=m.im_dynamic_cards&&JSON.parse(m.im_dynamic_cards),_=t.data.heightInfo,I=_.statusBarHeight,M=_.navBarHeight,b=s.status===v.Xx.Enter?92:140,y=x-(I*E+M*E+b+R*E)/E,T=u.takePhotoTip;t.setData({introTipInfo:d,pageCommonParams:f,imDynamicCards:p,pageStatus:v.ii.Success,enterMessageInfo:s,poiInfo:l,riderInfo:c,packageId:g,imInfo:a({},u,{fromUid:i.uid}),takePhotoTip:T,"heightInfo.scrollHeight":y,"heightInfo.msgEnterBoxHeight":b},(function(){}))}))})).then((function(){return t.loadMessageManager().then((function(e){return new Promise((function(n){var i=t.data.imInfo,a=[i.fromUid,i.toUid];e.fetchVcardMap(a).then((function(e){console.log("[IM cardMap]:",e),t.setData({cardMap:e})})),e.fetchHistoryMsgs(t.data.chatType).then((function(e){var i=!!e.length;i||t.hasSendPhotoMsg||setTimeout((function(){t.sendTakePhotoTip()}),500),t.setData({hasNext:i,loadingGif:{show:!1}},(function(){n()}))}))}))}))})).catch((function(e){console.log("[IM load data error]:",e),t.setData({pageStatus:v.ii.Fail,pageErrorData:e,loadingGif:{show:!1},error:{show:!0,type:"error",message:e.desc,textOK:e.buttonText,img:"no-net"}},(function(){}))}));case 2:case"end":return n.stop()}}),n)})))()},loadSession:function(e){var t=this;return this.session?Promise.resolve(this.session):j.getSession(this.options.sessionId,e).then((function(e){return e?(console.log("[IM this session]:",e),t.session||(t.session=e),t.session):Promise.reject({type:v.zR.DEFAULT_ERROR,desc:"网络异常，请稍后再试...",buttonText:"重试"})}))},loadMessageManager:function(){var e=this;return this.messageManager?Promise.resolve(this.messageManager):this.loadSession(this.data.chatType).then((function(t){if(e.messageManager)return e.messageManager;var n,i=e.data.imInfo,a=e.data.chatType,o=null===(n=e.data.imInfo)||void 0===n?void 0:n.toUid,r=new O(i.toAppId,i.fromUid,i.toUid,t,a,o);return r.addMessageListener(e.handleReceiveMsg),r.addReadStatusListener((function(t){e.setData({msgReadMap:t})})),e.messageManager=r,e.messageManager}))},getOptimizeMessageData:function(e,t){if(!e.length||!t.length)return{};if(e.length===t.length)return{messages:e};var n={},i={};t.forEach((function(e){i[e.msgkey]=!0}));for(var a=this.data.messages,o=!0,r=0;r<e.length;r++){var s=e[r];if(o){var l=s.msgkey,c=a[r]&&a[r].msgkey;c&&l===c&&!i[l]||(o=!1)}o||(n["messages[".concat(r,"]")]=s)}return n},sendMsgLxEvent:function(e){if(this.tempData.isFirstIn)this.tempData.isFirstIn=!1;else if(e&&e.length>0){var t=e[e.length-1];t.isSelf&&4===t.type&&global.mmb.lx.click("b_waimai_c8uexmt6_mc",{cid:"c_waimai_wgiu7lrd",custom:{receive_user_type:0,msg_send_result:3===t.status?1:0}})}},handleReceiveMsg:function(e,t,n){var i=this;if(!n){this.sendMsgLxEvent(t);var o=this.data.isScrollUpper,r=Date.now(),s=this.imPrivateData;if(console.log("[IM handleReceiveMsg:",e,t),s&&s.msgScrollPromise){for(var l=this.data.enterMessageInfo,c=!1,u=t.length-1;u>=0;u--){var d=t[u],g=d.isSelf,f=d.status;if(!g)switch(f){case 950:c=!0;break;case 949:l.text="订单已取消，不能继续发消息",l.status=v.Xx.No_Enter;break;case 948:l.text="订单已完成，不能继续发消息",l.status=v.Xx.No_Enter}}s.msgScrollPromise=s.msgScrollPromise.then((function(t){return new Promise((function(n){var s={enableScrollY:!0,isScrollUpper:!1,loadingGif:{show:!1},error:{show:!1}};s=Object.assign(s,{messages:e}),i.setData(a({},s,{showReassignRiderDialog:c,reassignRiderDialogData:{title:"骑手已发生变更",cancelText:"我知道了"},enterMessageInfo:l}),(function(){var e=i.imPrivateData;e.hasUserTouched,e.isScrollBottom;o||setTimeout((function(){i.scrollBubbleListIntoView()}),1e3),h.hideLoading(),console.log("[IM scroll]:",r,t),n("scroll: ".concat(r," <-- ").concat(t))})),i.sendLocalConcatRider(),i.sendLocalTip(),i.sendTipMsg(),i.sendTakePhotoTip()}))}))}}},bottomClick:function(){this.setData({isScrollUpper:!1})},sendTipMsg:function(){var e=this,t=this.data.riderInfo;if(t&&t.tip_msg&&0==t.session_status&&!this.hasSendTipMsg){var n=this.data.messages;if(n&&0!=n.length){var i=n[n.length-1],a=JSON.parse(i.extension);try{if(a.chatfid!==this.data.orderViewId){var o=(0,D.Qy)(t.tip_msg,!0);this.handleSendMsg(o).then((function(){e.hasSendTipMsg=!0}))}}catch(t){}}else{var r=(0,D.Qy)(t.tip_msg,!0);this.handleSendMsg(r).then((function(){e.hasSendTipMsg=!0}))}}},handleSendMsg:function(i){var a=this;return c(e().mark((function o(){var s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.loadMessageManager();case 2:return s=e.sent,e.abrupt("return",Promise.all([(0,S.uW)(),(0,S.bG)()]).then((function(e){var o,l,c,u,d,h=r(e,2),g=h[0],f=h[1],m=a.data,v=m.orderViewId,_=m.chatType,I=m.packageId,M=null===(o=a.data.poiInfo)||void 0===o?void 0:o.poiId,b=a.data.riderInfo,y=b.recipient_phone,T=b.booking_phone,D={app_version:null===(l=S.wg)||void 0===l?void 0:l.version,user_avatar:null==f?void 0:f.avatarUrl,user_actual_longitude:S.Mk,user_actual_latitude:S.so,chatfid:v,source:null===(c=S.wg)||void 0===c?void 0:c.platform,version:p.VERSION,uuid:S.kh,finger_info:g,platform:13,customerPhone:y||"",ref:0,is_new_user:!1,nickname:null==f?void 0:f.nickName,poiID:M,binded_phone:T||"",package_id:I,is_copy:!1},P=i.detail,w=P.isLocal,x=n(P,t);console.log("[IM send msg]:",x,w),s.sendMessageWithExtension(x,D,_,w),x.type===(null===(u=global)||void 0===u||null===(d=u.IM_DX_Constant)||void 0===d?void 0:d.IMessageType.MSG_TYPE_IMAGE)&&a.reloadHistoryMessages()})));case 4:case"end":return e.stop()}}),o)})))()},sendLocalConcatRider:function(){var e=this,t=this.data.riderInfo;if(!this.hasSendedLocalConcatRider&&t&&t.phone&&0!==t.phone.length){for(var n=this.data.messages,i=null,a=null,o=n.length-1;o>=0;o--){var r=n[o],s=r.svrTime,l=r.isSelf,c=r.isLocal;if(r.mid&&!c){if(l&&null===i){i=s;break}l||(a=s)}}if(a){console.log("[IM concat Rider]: lastReceiveTime=",a);var u=this.imPrivateData.sendLocalConcatRiderTimer;u&&clearTimeout(u)}else{var d=this.data.imInfo,h=d.remindMs,g=d.remindMsg,f=Date.now()-i,m=f>=h;if(console.log("[IM concat Rider]:",i,h,m),m){var p={type:v.U6.MSG_TYPE_GENERAL_CONNECT,data:{content:g}},_=g,I=(0,D.UM)(p,_,!0);this.hasSendedLocalConcatRider=!0,this.handleSendMsg(I).then((function(){}))}else this.imPrivateData.sendLocalConcatRiderTimer=setTimeout((function(){e.sendLocalConcatRider()}),h-f)}}},sendLocalTip:function(){var e=this;(0,M.mk)(M.Bt.Rider_Intro_Tip).catch((function(e){return console.log("[IM sendLocalTip error]:",e),Promise.resolve({data:!1})})).then((function(t){var n=t.data;if(console.log("[IM sendLocalTip data]:",n),!0!==n){var i=e.data.introTipInfo;if(!i)return;if(0===i.sessionStatus){var a={type:v.U6.MSG_TYPE_GENERAL_TIPS,data:{title:i.introTitle,content:i.introContent}},o="["+i.introTitle+"]"+i.introContent,r=(0,D.UM)(a,o,!0);e.handleSendMsg(r).then((function(){(0,M.tG)(M.Bt.Rider_Intro_Tip,!0)}))}}}))},handlePageTap:function(e){_.Z.fire(_.i.PAGE_TAP,e)},handleScroll:function(e){},handleScrollTouchStart:function(){this.imPrivateData.hasUserTouched=!0},closePicModal:function(){var e=this.data.showToolBar;this.setData({togglePicModal:!this.data.togglePicModal,autoHeight:e?"120rpx":"60rpx"})},handleKeyBoardHeightChange:function(e){var t=e&&e.detail&&e.detail.height,n=e&&e.detail&&e.detail.type,i=this.data.showToolBar,a=this.data.heightInfo.safeAreaBottomHeight;"MORE"===n?this.setData({autoHeight:i?"560rpx":"490rpx"}):"TEXTAREA"===n?this.setData({autoHeight:i?t-a+64+"px":t-a+4+"px"}):this.setData({autoHeight:i?"120rpx":"60rpx"}),this.imPrivateData.hasUserTouched=!1,this.scrollBubbleListIntoView(!0)},scrollBubbleListIntoView:function(){var e=this,t=this.imPrivateData;t&&t.msgScrollPromise&&(t.msgScrollPromise=t.msgScrollPromise.then((function(t){var n=Date.now();return console.log("[IM timeStamp scroll into view start]:",n,t),new Promise((function(i){e.setData({anchorId:"bubbleListAnchor"},(function(){h.pageScrollTo({selector:"#anchor",complete:function(){i("intoview: ".concat(n," <-- ").concat(t))}})})),setTimeout((function(){i("intoview[timeout]: ".concat(n," <-- ").concat(t))}),500)}))})))},onBack:function(){h.navigateBack()},handleShowSendMsgAgain:function(e){this.setData({sendAgainInfo:e,modalData:{title:"重新发送消息",cancelText:"取消",confirmText:"确认"}})},handleSendMsgAgain:function(e){var t=this.data.sendAgainInfo;t&&("ok"===e.detail.type&&this.handleSendMsg({detail:t}),this.setData({sendAgainInfo:null}))},handleShowReassignRiderDialog:function(e){if(this.data.sendAgainInfo){e.detail.type;this.options.riderDxId=0,this.reload(this.options)}},onClickBaseComponent:function(){var e=this.data.pageErrorData;e&&e.type===v.zR.ORDER_ERROR?this.onBack():(this.setData({loadingGif:{show:!0}}),this.loadPageData())},handlePlayAudio:function(e){var t=this,n=e.detail.url,i=this.imPrivateData,a=i.audioCtx,o=i.playingUrl;if(n)try{n===o?(a.pause(),this.imPrivateData.playingUrl=""):(this.imPrivateData.playingUrl=n,n=-1===n.indexOf("?")?"".concat(n,"?format=mp3"):"".concat(n,"&format=mp3"),a.src=n,a.play(),a.onEnded((function(){t.imPrivateData.playingUrl=""})))}catch(e){h.showToast({icon:"none",title:"播放失败"}),console.log("[IM play audio url error]:",e)}},showPricacyModal:function(){this.setData({showPrivacy:!0})},sendTakePhotoTip:function(){var e=this.data.takePhotoTip;if(e&&1===e.showCard&&!this.hasSendPhotoMsg){this.hasSendPhotoMsg=!0;var t={type:v.U6.MSG_TYPE_TAKE_PHOTO,data:{title:e.cardTitle?e.cardTitle:"",desc:e.cardContent?e.cardContent:"",buttons:[{type:1,disable:1===e.buttonDisable?1:0,title:"去拍照"}]}},n=t.data,i="["+n.title+"]"+n.desc+"，点击"+n.buttons[0].title,a=(0,D.UM)(t,i,!0);this.handleSendMsg(a)}},takePhoto:function(){var e=this;(0,P.K)(["camera"],1).then((function(t){var n=r(t,2),i=n[0],a=n[1];if(i){if(-1!==i.errMsg.indexOf("cancel"))return;h.showToast({icon:"none",title:"图片发送失败，请稍后再试～"})}else a.forEach((function(t){var n,i;e.handleSendMsg({detail:{type:null===(n=global)||void 0===n||null===(i=n.IM_DX_Constant)||void 0===i?void 0:i.IMessageType.MSG_TYPE_IMAGE,body:{imgType:"image/png",original:t,normal:t,thumbnail:t,uploadImageType:2}}})}))}))},hidePrivacyModal:function(){this.setData({showPrivacy:!1})},handleMakePhoneCall:function(){global.mmb.lx.click("b_waimai_m3wl69qu_mc",{cid:"c_waimai_wgiu7lrd",custom:{receive_user_type:0}})}})},908:function(e){e.exports={}}};var o=require("../../runtime.js");o.C(i);var s=function(e){return o(o.s=e)};o.X(0,[807,587,247,844,434,160,780,764,986,648,732,753,687,163,916,586,433,75],(function(){return s(2858),s(3580),s(908),s(2031)}))}();
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-4/packages/im/pages/im-rider/index.js'});require("waimai-mt-sub-4/packages/im/pages/im-rider/index.js");