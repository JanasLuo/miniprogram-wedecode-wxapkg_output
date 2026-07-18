$gwx72_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_71 || [];
function gz$gwx72_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeRunTimeTips'])
Z([3,'order-detail-page'])
Z([[2,'?:'],[[7],[3,'isMMP']],[1,''],[1,'background-color: #F6F6F6;']])
Z([3,'backToPage'])
Z([[7],[3,'headerData']])
Z([[7],[3,'orderInfo']])
Z([[2,'?:'],[[7],[3,'canScroll']],[1,'bus-order-detail-container'],[1,'bus-order-detail-container scroll-hidden']])
Z([a,[3,'margin-top: '],[[7],[3,'navigationHeight']],[3,'px']])
Z([[7],[3,'countdownStr']])
Z(z[5])
Z(z[5])
Z([3,'showEdidemicPolicyModal'])
Z([3,'fetchOrder'])
Z(z[5])
Z(z[5])
Z([3,'changeRunTimeTips'])
Z(z[12])
Z([[6],[[7],[3,'orderInfo']],[3,'isChangeOrder']])
Z([[7],[3,'isShowRunTimeTips']])
Z(z[5])
Z([3,'getPageFrom'])
Z(z[5])
Z([[6],[[7],[3,'bannerList']],[3,'length']])
Z([[7],[3,'bannerList']])
Z([[6],[[7],[3,'orderInfo']],[3,'helpSuccess']])
Z([[6],[[7],[3,'orderInfo']],[3,'intelligentCustomerList']])
Z([[6],[[7],[3,'orderInfo']],[3,'helpUrl']])
Z(z[12])
Z(z[5])
Z(z[5])
Z(z[12])
Z(z[5])
Z([[7],[3,'isShowCouponDialog']])
Z([3,'closeDialog'])
Z(z[32])
Z([3,'share-envelope'])
Z([3,'https://p1.meituan.net/travelcube/8a94d4e0ede92c4c294f62571bf32f0c392938.png'])
Z([[2,'&&'],[[7],[3,'isNoData']],[[2,'!'],[[7],[3,'orderInfo']]]])
Z([3,'no-data'])
Z([[7],[3,'isShowTicketMachineModal']])
Z([3,'closeTicketMachineModal'])
Z(z[39])
Z([[7],[3,'ticketMachineVoucherList']])
Z([[2,'&&'],[[7],[3,'epidemicPolicyModalData']],[[6],[[7],[3,'epidemicPolicyModalData']],[3,'isShow']]])
Z([3,'closePolicyModal'])
Z([[7],[3,'epidemicPolicyInfo']])
Z([[7],[3,'epidemicPolicyModalData']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'epidemicPolicyTabIndex']]])
Z([[7],[3,'epidemicPolicyTabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_71=true;
var x=['./bus-miniprogram/pages/order-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_71_1()
var oF5=_mz(z,'view',['bindtouchstart',0,'class',1,'style',1],[],e,s,gg)
var bM5=_mz(z,'custom-navigation',['bind:navigateBack',3,'headerData',1],[],e,s,gg)
_(oF5,bM5)
var cG5=_v()
_(oF5,cG5)
if(_oz(z,5,e,s,gg)){cG5.wxVkey=1
var oN5=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var fQ5=_mz(z,'status-tips',['countdownStr',8,'orderInfo',1],[],e,s,gg)
_(oN5,fQ5)
var cR5=_n('announcement')
_rz(z,cR5,'orderInfo',10,e,s,gg)
_(oN5,cR5)
var hS5=_mz(z,'trip-helper',['bind:handleEpidemicPolicyModal',11,'bind:refreshorder',1,'orderInfo',2],[],e,s,gg)
_(oN5,hS5)
var oT5=_n('collect-ticket')
_rz(z,oT5,'orderInfo',14,e,s,gg)
_(oN5,oT5)
var cU5=_mz(z,'train-info',['bind:changeRunTimeTips',15,'bind:refreshorder',1,'isChangeOrder',2,'isShowRunTimeTips',3,'orderInfo',4],[],e,s,gg)
_(oN5,cU5)
var oV5=_mz(z,'rebook-ticket',['bind:getPageFrom',20,'orderInfo',1],[],e,s,gg)
_(oN5,oV5)
var xO5=_v()
_(oN5,xO5)
if(_oz(z,22,e,s,gg)){xO5.wxVkey=1
var lW5=_n('banner')
_rz(z,lW5,'bannerList',23,e,s,gg)
_(xO5,lW5)
}
var oP5=_v()
_(oN5,oP5)
if(_oz(z,24,e,s,gg)){oP5.wxVkey=1
var aX5=_mz(z,'custom-service',['faqList',25,'helpUrl',1],[],e,s,gg)
_(oP5,aX5)
}
var tY5=_mz(z,'cancel-order',['bind:refreshorder',27,'orderInfo',1],[],e,s,gg)
_(oN5,tY5)
var eZ5=_n('meituan-logo')
_(oN5,eZ5)
xO5.wxXCkey=1
xO5.wxXCkey=3
oP5.wxXCkey=1
oP5.wxXCkey=3
_(cG5,oN5)
}
var oH5=_v()
_(oF5,oH5)
if(_oz(z,29,e,s,gg)){oH5.wxVkey=1
var b15=_mz(z,'bottom-btn',['bind:refreshorder',30,'orderInfo',1],[],e,s,gg)
_(oH5,b15)
}
var lI5=_v()
_(oF5,lI5)
if(_oz(z,32,e,s,gg)){lI5.wxVkey=1
var o25=_mz(z,'voucher-dialog',['bind:closeDialog',33,'isShow',1],[],e,s,gg)
var x35=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(o25,x35)
_(lI5,o25)
}
var aJ5=_v()
_(oF5,aJ5)
if(_oz(z,37,e,s,gg)){aJ5.wxVkey=1
var o45=_n('no-data')
_rz(z,o45,'id',38,e,s,gg)
_(aJ5,o45)
}
var tK5=_v()
_(oF5,tK5)
if(_oz(z,39,e,s,gg)){tK5.wxVkey=1
var f55=_mz(z,'ticket-machine-voucher',['bind:closeTicketMachineModal',40,'isShow',1,'list',2],[],e,s,gg)
_(tK5,f55)
}
var eL5=_v()
_(oF5,eL5)
if(_oz(z,43,e,s,gg)){eL5.wxVkey=1
var c65=_mz(z,'epidemic-policy-notice',['bind:closePolicyModal',44,'epidemicPolicyInfo',1,'epidemicPolicyModalData',2,'scrollView',3,'tabIndex',4],[],e,s,gg)
_(eL5,c65)
}
cG5.wxXCkey=1
cG5.wxXCkey=3
oH5.wxXCkey=1
oH5.wxXCkey=3
lI5.wxXCkey=1
lI5.wxXCkey=3
aJ5.wxXCkey=1
aJ5.wxXCkey=3
tK5.wxXCkey=1
tK5.wxXCkey=3
eL5.wxXCkey=1
eL5.wxXCkey=3
_(r,oF5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/index.wxml'] = [$gwx72_XC_71, './bus-miniprogram/pages/order-detail/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/index.wxml'] = $gwx72_XC_71( './bus-miniprogram/pages/order-detail/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/index.js";define("bus-miniprogram/pages/order-detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/defineProperty"),o=e(require("./detail-api")),n=e(require("../../common/lx")),c=require("../../common/account"),s=e(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),d=e(require("../../utils/page")),u=require("../../utils/tools"),f=e(require("./js/compatible-wx-mmp")),l=e(require("./order-status")),h=require("../../config/business"),m=e(require("../../utils/util")),p=e(require("../../config/env")),_=require("../../config/project"),g=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),b=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,I=null,T=0,w=null;(0,d.default)(Object.assign({data:{headerData:{showTitle:!0,title:"",isShowLeftArrow:!0,theme:"rgba(247, 247, 247, 0)",customBack:!0},navigationHeight:(0,u.getNavigationHeight)().navigationHeight,orderInfo:null,isNoData:!1,query:{},statusTips:{},countdownStr:"",isInit:!0,freeOrderInfo:null,currentCity:null,bannerList:[],freeTicketModal:{isShow:!1,showCloseBtn:!1},isShowCouponDialog:!1,fromSource:"",pageFrom:"",isOrderProcess:"",isShowTicketMachineModal:!1,ticketMachineVoucherList:[],canScroll:!0,isMMP:p.default.context.isMMP,epidemicPolicyModalData:{isShow:!1,isNeedReqLx:!0,showCloseBtn:!0,hideBottomBtn:!0,slotStyle:"margin-bottom: 0; overflow-y: hidden; max-height: 70vh; padding-bottom: ".concat(m.default.isIphoneX()?"92rpx":"24rpx")},epidemicPolicyTabIndex:0,epidemicPolicyInfo:null,isShowRunTimeTips:!1},onLoad:function(e){this.setData({query:e,fromSource:e.fromSource||"",isOrderProcess:e.isOrderProcess||!1}),p.default.context.isMMP||this.setData(r({},"headerData.theme","rgba(247, 247, 247, 1)"))},onShow:function(){var e=this;return s.default.on("modalShowChange",this.modalShowChange),(0,c.checkAccount)().then((function(){e.data.pageFrom!==_.CITY_URL&&e.data.pageFrom!==_.CALENDAR_URL&&e.fetchOrder(!0),e.setData({pageFrom:""})}))},onHide:function(){this.timer&&clearTimeout(this.timer),s.default.off("modalShowChange",this.modalShowChange)},onUnload:function(){"traffic_order_list"===this.data.fromSource&&s.default.emit("traffic_reopen_order_list"),this.timer&&clearTimeout(this.timer)},onPageScroll:function(e){var t=e.scrollTop;this.setData(r({},"headerData.theme","rgba(247, 247, 247, ".concat(t/100,")")))},modalShowChange:function(e){this.setData({canScroll:!e})},getPageFrom:function(e){this.setData({pageFrom:e.detail})},onPullDownRefresh:function(){g.stopPullDownRefresh(),this.fetchOrder()},onShareAppMessage:function(e){return this.goShare(e)},formatTime:function(e,t){var i=e,a=t;return i<10&&(i="0"+(i<0?0:i)),a<10&&(a="0"+(a<0?0:a)),i+":"+a},updateCountDownStr:function(e){var t=this,i=e.replace(/-/g,"/"),a=new Date(i).getTime(),r=(new Date).getTime(),o=parseInt((a-r)/1e3),n=parseInt(o/60),c=this.formatTime(n,o-60*n);if(this.setData({countdownStr:c}),"00:00"===c&&(clearInterval(I),T<1)){g.showLoading({title:""});var s=setTimeout((function(){t.fetchOrder(),g.hideLoading(),clearTimeout(s)}),3e3);T++}},showEdidemicPolicyModal:function(){w=Date.now();var e=this.data.orderInfo||{},t=e.departureCityName,i=e.arrivalCityName,a=e.departureTime;n.default.trafficModuleView("b_traffic_csxbzhl7_mv",{arrive_name:i,depart_time:m.default.formatTime(a,"yyyy-MM-dd"),depart_name:t}),this.setData({epidemicPolicyModalData:Object.assign(this.data.epidemicPolicyModalData,{isShow:!0})})},closePolicyModal:function(){var e=this,t=this.data.orderInfo||{},i=t.departureCityName,a=t.arrivalCityName,r=t.departureTime;n.default.trafficModuleView("b_traffic_lbe0k6rq_mv",{exposure_duration:w?Date.now()-w:"",arrive_name:a,depart_time:m.default.formatTime(r,"yyyy-MM-dd"),depart_name:i}),g.nextTick((function(){e.setData({epidemicPolicyModalData:Object.assign(e.data.epidemicPolicyModalData,{isShow:!1})})}))},initEpidemicPolicyModal:function(){var e=this.data.orderInfo||{},t=e.orderId,i=e.resourceNiche;(this.setData({epidemicPolicyInfo:i.preventionInfo||{}}),t&&!this.data.isOrderProcess)&&((0,u.initEpidemicPolicyModalPopUp)(h.EPIDEMIC_POLICY_POP_HISTORY.ORDER_DETAIL_PAGE,i,t)&&this.showEdidemicPolicyModal())},fetchOrder:function(e){var t=this;return a(i().mark((function a(){var r,c,s,d,u,p,_;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(r=f.default.getSystemParams(),c=t.data,s=c.query,d=c.isInit,u=s&&s.isNeedFetchVoucher,p=t.data.currentCity||{},t.data.currentCity){i.next=16;break}return _="",i.prev=6,i.next=9,m.default.getSelectedCityInfo(h.TokenScene.ORDER_DETAIL_GET_CITY_INFO);case 9:_=i.sent,i.next=14;break;case 12:i.prev=12,i.t0=i.catch(6);case 14:p=_,t.setData({currentCity:_});case 16:return i.abrupt("return",o.default.getOrder(s.orderId,e,String(p.id),r).then((function(e){if(e){d&&n.default.trafficPageView("oderdetail_bus",{custom:{order_st:e.orderStatusName}}),e.orderStatus===l.default.TO_PAY&&e.payTimeoutTime&&(t.updateCountDownStr(e.payTimeoutTime),clearInterval(I),I=setInterval((function(){t.updateCountDownStr(e.payTimeoutTime)}),1e3));var i=[l.default.TICKETING,l.default.TICKET_REFUNDING,l.default.TICKET_REFUNDING,l.default.TICKET_REFUND_SUCCESS,l.default.MONEY_REFUNDING];return t.timer&&clearTimeout(t.timer),i.indexOf(e.orderStatus)>-1&&(t.timer=setTimeout((function(){t.fetchOrder()}),1e4)),t.setData({isNoData:!1,orderInfo:e,isInit:!1,bannerList:(e.resourceNiche||{}).bannerList||[]},(function(){u&&t.getTicketMachineVoucher(),t.initEpidemicPolicyModal()}))}return Promise.reject(new Error)})).catch((function(){t.setData({isNoData:!0})})));case 17:case"end":return i.stop()}}),a,null,[[6,12]])})))()},getTicketMachineVoucher:function(){var e=this,t=this.data.query;return(0,u.getFingerprint)().then((function(i){return o.default.getTicketMachineVoucher({coachSource:_.APP_SOURCE,entrance:5,fingerprint:i,orderId:t.orderId}).then((function(t){var i=t.activityInfos,a=void 0===i?[]:i;a&&a.length?e.setData({isShowTicketMachineModal:!0,ticketMachineVoucherList:a}):e.isShowFreeOrderModal()}))})).catch((function(){e.isShowFreeOrderModal()}))},closeTicketMachineModal:function(){var e=this;this.setData({isShowTicketMachineModal:!1},(function(){e.isShowFreeOrderModal()}))},isShowFreeOrderModal:function(){var e=this.data.orderInfo||{},t=e.freeOrderAssistInfo&&e.freeOrderAssistInfo.showAssist||!1,i=e.freeOrderAssistInfo&&e.freeOrderAssistInfo.showShare||!1,a=g.getStorageSync("has_open_assist")||!1,r=g.getStorageSync("has_open_win_self")||!1;this.setData({"freeTicketModal.isShow":t&&!a,isShowCouponDialog:i&&!r},(function(){t&&!a&&(n.default.trafficModuleView("b_traffic_iudmb81j_mv"),g.setStorageSync("has_open_assist",!0)),i&&!r&&(n.default.trafficModuleView("b_traffic_493sz08f_mv"),g.setStorageSync("has_open_win_self",!0))}))},hideModalHandler:function(){n.default.trafficModuleClick("b_traffic_4478urqi_mc",{title:"汽车票去分享"}),this.setData(r({},"freeTicketModal.isShow",!1))},closeDialog:function(){this.setData({isShowCouponDialog:!1})},createActivity:function(){o.default.createTask({orderId:this.data.query.orderId,entrance:7})},goShare:function(e){var i=this,a={title:"我在美团汽车票抽免单，快来帮我助力赢好运～",imageUrl:"https://p0.meituan.net/travelcube/4b7bcf47b3cbfb599716429cb98b35bc293092.jpg"},r={title:"我在美团汽车票抽中了免单票款全免，忍不住秀一下～",imageUrl:"https://p1.meituan.net/travelcube/bb22ddba310a7ce1e0378c8f7dfc972e282089.jpg"},o=this.data.query.orderId;return"button"===e.from?(0,c.getUserId)().then((function(c){if(c&&c.userId){if(p.default.context.isMMP){if("boost"===e.target.id||"boost-pop"===e.target.id)return"boost"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"邀请好友"}):n.default.trafficModuleClick("b_traffic_xbvepbch_mc",{button_name:"邀请好友"}),i.createActivity(),t(t({},a),{},{path:"/bus-miniprogram".concat(_.FREE_TICKET_ACTIVITY,"?type=2&userId=").concat(c.userId,"&orderId=").concat(o),appId:_.APP_ID});if("win"===e.target.id||"win-pop"===e.target.id)return"win"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"去分享"}):n.default.trafficModuleClick("b_traffic_l9f7qw19_mc"),t(t({},r),{},{path:"/bus-miniprogram".concat(_.FREE_TICKET_ACTIVITY,"?type=1&userId=").concat(c.userId,"&orderId=").concat(o,"&isWin=true"),appId:_.APP_ID})}if("boost"===e.target.id||"boost-pop"===e.target.id)return"boost"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"邀请好友"}):n.default.trafficModuleClick("b_traffic_xbvepbch_mc",{button_name:"邀请好友"}),i.createActivity(),t(t({},a),{},{path:"".concat(_.FREE_TICKET_ACTIVITY,"?type=2&userId=").concat(c.userId,"&orderId=").concat(o)});if("win"===e.target.id||"win-pop"===e.target.id)return"win"===e.target.id?n.default.trafficModuleClick("b_traffic_lb5z0w0d_mc",{button_name:"去分享"}):n.default.trafficModuleClick("b_traffic_l9f7qw19_mc"),t(t({},r),{},{path:"".concat(_.FREE_TICKET_ACTIVITY,"?type=1&userId=").concat(c.userId,"&orderId=").concat(o,"&isWin=true")})}return{}})):"menu"===e.from?{title:"我正在用美团预订汽车票",path:_.INDEX_URL}:{}},changeRunTimeTips:function(){var e=this.data.isShowRunTimeTips;this.setData({isShowRunTimeTips:!e})},closeRunTimeTips:function(){this.setData({isShowRunTimeTips:!1})}},f.default),b);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/index.js'});require("bus-miniprogram/pages/order-detail/index.js");