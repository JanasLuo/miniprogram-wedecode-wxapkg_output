$gwx8_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_37 || [];
function gz$gwx8_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onBack'])
Z([1,true])
Z([3,'onCardTouch'])
Z([3,'onNoticeHeightChange'])
Z([3,'onReportPageTouch'])
Z([3,'page-body'])
Z([3,'onAddressChange'])
Z([3,'onDistanceInfoChange'])
Z([[7],[3,'cardTouching']])
Z([3,'map'])
Z([[7],[3,'distanceInfo']])
Z([[7],[3,'endAddress']])
Z([[7],[3,'fastOrderId']])
Z([[7],[3,'headerHeight']])
Z(z[9])
Z([[7],[3,'idleDriverTime']])
Z([[2,'?:'],[[7],[3,'orderInfo']],[[6],[[7],[3,'orderInfo']],[3,'createTime']],[1,0]])
Z([[7],[3,'orderId']])
Z([[7],[3,'orderState']])
Z([[7],[3,'polyline']])
Z([[7],[3,'startAddress']])
Z(z[2])
Z([3,'onCurrLocTap'])
Z([3,'card-container'])
Z(z[18])
Z(z[12])
Z([3,'onCreatedOrder'])
Z([3,'onCardHeightChange'])
Z(z[12])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'estimating_1']]])
Z([[2,'>'],[[6],[[7],[3,'qqMapSpIds']],[3,'length']],[1,0]])
Z([[7],[3,'qqMapSpIds']])
Z([3,'onAutoOrderFail'])
Z(z[26])
Z(z[27])
Z(z[10])
Z(z[11])
Z([[7],[3,'orderSourceType']])
Z([[7],[3,'qqMapUserId']])
Z([[7],[3,'saasCode']])
Z([[7],[3,'spId']])
Z(z[20])
Z([[2,'==='],[[7],[3,'orderState']],[[6],[[6],[[7],[3,'util']],[3,'OrderState']],[3,'pending_201']]])
Z(z[27])
Z(z[11])
Z([[7],[3,'orderInfo']])
Z(z[20])
Z([[12],[[6],[[7],[3,'util']],[3,'showJustCancelCard']],[[5],[[5],[[7],[3,'prevState']]],[[7],[3,'orderState']]]])
Z([3,'onReorder'])
Z(z[11])
Z(z[45])
Z(z[20])
Z([3,'onDriverScoreDone'])
Z(z[27])
Z([3,'onPay'])
Z(z[48])
Z(z[45])
Z([3,'aggredrivingIndex'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_37=true;
var x=['./modules/me/pages/orderdetail/aggredriving/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_37_1()
var oVI=_mz(z,'cmp-navbar',['bind:backTap',0,'float',1],[],e,s,gg)
_(r,oVI)
var xWI=_mz(z,'cmp-follow-notice',['bind:cardTouch',2,'bind:heightChange',1],[],e,s,gg)
_(r,xWI)
var oXI=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var fYI=_mz(z,'cmp-driving-map',['bind:addressChange',6,'bind:distanceInfoChange',1,'cardTouching',2,'class',3,'distanceInfo',4,'endAddress',5,'fastOrderId',6,'headerHeight',7,'id',8,'idleDriverTime',9,'orderCreateTime',10,'orderId',11,'orderState',12,'polyline',13,'startAddress',14],[],e,s,gg)
_(oXI,fYI)
var cZI=_mz(z,'cmp-card-container',['bind:cardTouch',21,'bind:currLocTap',1,'class',2,'orderState',3],[],e,s,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,25,e,s,gg)){h1I.wxVkey=1
var o2I=_mz(z,'cmp-fastorder-card',['bind:createdOrder',26,'bind:heightChange',1,'fastOrderId',2],[],e,s,gg)
_(h1I,o2I)
}
else if(_oz(z,29,e,s,gg)){h1I.wxVkey=2
var c3I=_mz(z,'cmp-estimate-card',['autoCreateOrder',30,'autoSelectSpIds',1,'bind:autoCreateOrderFail',2,'bind:createdOrder',3,'bind:heightChange',4,'distanceInfo',5,'endAddress',6,'orderSourceType',7,'qqMapUserId',8,'saasCode',9,'spId',10,'startAddress',11],[],e,s,gg)
_(h1I,c3I)
}
else if(_oz(z,42,e,s,gg)){h1I.wxVkey=3
var o4I=_mz(z,'cmp-pending-card',['bind:heightChange',43,'endAddress',1,'orderInfo',2,'startAddress',3],[],e,s,gg)
_(h1I,o4I)
}
else if(_oz(z,47,e,s,gg)){h1I.wxVkey=4
var l5I=_mz(z,'cmp-just-cancel-card',['bind:reorder',48,'endAddress',1,'orderInfo',2,'startAddress',3],[],e,s,gg)
_(h1I,l5I)
}
else{h1I.wxVkey=5
var a6I=_mz(z,'cmp-trip-card',['bind:driverScoreDone',52,'bind:heightChange',1,'bind:pay',2,'bind:reorder',3,'orderInfo',4],[],e,s,gg)
_(h1I,a6I)
}
h1I.wxXCkey=1
h1I.wxXCkey=3
h1I.wxXCkey=3
h1I.wxXCkey=3
h1I.wxXCkey=3
h1I.wxXCkey=3
_(oXI,cZI)
_(r,oXI)
var t7I=_n('tms-service-pop')
_rz(z,t7I,'page',57,e,s,gg)
_(r,t7I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxml'] = [$gwx8_XC_37, './modules/me/pages/orderdetail/aggredriving/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/index.wxml'] = $gwx8_XC_37( './modules/me/pages/orderdetail/aggredriving/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/index.js";define("modules/me/pages/orderdetail/aggredriving/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/slicedToArray"),r=(e=require("../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("./common/config/const"),d=require("./common/order/const"),o=require("./common/order/api"),s=require("./common/order/fast"),i=require("./common/navbar"),u=require("./common/location/api"),c=require("./logic/const"),p=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=f();if(t&&t.has(e))return t.get(e);var r={},a=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){var d=a?Object.getOwnPropertyDescriptor(e,n):null;d&&(d.get||d.set)?Object.defineProperty(r,n,d):r[n]=e[n]}r.default=e,t&&t.set(e,r);return r}(require("./logic/util"));function f(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return f=function(){return e},e}Page({data:{orderId:"",fastOrderId:"",spId:n.ProviderId.unknown_0,saasCode:"",orderSourceType:d.OrderSourceType.unknown_0,orderState:d.OrderState.unknown_0,prevState:d.OrderState.unknown_0,startAddress:null,endAddress:null,distanceInfo:null,qqMapUserId:"",qqMapSpIds:[],orderInfo:null,cardTouching:!1,headerHeight:(0,i.getNavbarOffsetHeight)()},onLoad:function(e){var t=this;return a(r.default.mark((function a(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:n=p.getPageInitData(e),t.setData({orderId:n.orderId,fastOrderId:n.fastOrderId,orderState:n.orderState,startAddress:n.startAddress,endAddress:n.endAddress,spId:n.spId,saasCode:n.saasCode,orderSourceType:n.orderSourceType,qqMapUserId:n.qqMapUserId,qqMapSpIds:n.qqMapSpIds,distanceInfo:n.distanceInfo},(function(){n.startAddress&&t.updateMap(c.MapUpdateType.init)})),n.orderId?t.startOrderTimer():n.fastOrderId&&t.fetchFastEstimate();case 3:case"end":return r.stop()}}),a)})))()},onShow:function(){this.startOrderTimer()},onHide:function(){this.stopOrderTimer()},onUnload:function(){this.stopOrderTimer()},fetchFastEstimate:function(){var e=this;return a(r.default.mark((function a(){var n,o,i,p,f;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,(0,s.getFastEstimate)(e.data.fastOrderId);case 2:return n=r.sent,r.next=5,Promise.all([(0,u.completePoi)(n.rawData.origin),(0,u.completePoi)(n.rawData.destination)]);case 5:o=r.sent,i=t(o,2),p=i[0],f=i[1],e.setData({startAddress:p,endAddress:f,orderState:d.OrderState.estimating_1},(function(){e.updateMap(c.MapUpdateType.init)}));case 10:case"end":return r.stop()}}),a)})))()},startOrderTimer:function(){var e=this;!this.orderTimer&&this.data.orderId&&(this.getOrderDetail(),this.orderTimer=setInterval((function(){e.getOrderDetail()}),5e3))},stopOrderTimer:function(){clearInterval(this.orderTimer),this.orderTimer=null},getOrderDetail:function(){var e=this;return a(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.orderRequesting){t.next=5;break}return e.orderRequesting=!0,t.next=4,e.fetchOrderDetail();case 4:e.orderRequesting=!1;case 5:case"end":return t.stop()}}),t)})))()},fetchOrderDetail:function(){var e=this;return a(r.default.mark((function t(){var a,n,d,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.orderId,t.next=3,(0,o.getOrderState)(a);case 3:if(null!==(n=t.sent)){t.next=6;break}return t.abrupt("return");case 6:if(d=e.data.orderState,n===d&&e.data.orderInfo){t.next=12;break}return t.next=10,(0,o.getOrderDetail)(a);case 10:(s=t.sent)&&(e.setData({orderState:n,prevState:d,orderInfo:s,startAddress:s.origin,endAddress:s.destination},(function(){e.updateMap(c.MapUpdateType.orderState)})),p.isReorder(d,n)&&e.onReorder());case 12:p.isOnTrip(n)||e.stopOrderTimer();case 13:case"end":return t.stop()}}),t)})))()},onDistanceInfoChange:function(e){var t=e.detail.distanceInfo;this.data.distanceInfo||this.setData({distanceInfo:t})},onNoticeHeightChange:function(e){var t=this,r=e.detail.height,a=(0,i.getNavbarOffsetHeight)();this.setData({headerHeight:a+r},(function(){t.updateMap(c.MapUpdateType.size)}))},onCardTouch:function(e){var t=e.detail.isStart;this.setData({cardTouching:t})},onCurrLocTap:function(){this.selectComponent("#map").publicCurrLoc()},onAddressChange:function(e){var t=this,r=e.detail,a=r.startAddress,n=r.endAddress;this.setData({startAddress:a,endAddress:n,orderId:"",orderInfo:null,orderState:d.OrderState.estimating_1,prevState:d.OrderState.unknown_0,distanceInfo:null,qqMapSpIds:[]},(function(){t.updateMap(c.MapUpdateType.init)}))},onAutoOrderFail:function(){this.setData({qqMapSpIds:[]})},onReorder:function(){var e=this.data,t=e.startAddress,r=e.endAddress;this.onAddressChange({detail:{startAddress:t,endAddress:r}})},onCreatedOrder:function(e){var t=e.detail.orderId;this.data.fastOrderId&&this.setData({orderState:d.OrderState.unknown_0}),this.setData({orderId:t,fastOrderId:""}),this.startOrderTimer()},onCardHeightChange:function(){this.updateMap(c.MapUpdateType.size)},updateMap:function(e){this.selectComponent("#map").publicUpdate(e)},onBack:function(e){var t=this;return a(r.default.mark((function a(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.detail.event,!p.checkPayState(t.data.orderState)){r.next=5;break}return n.preventDefault(),p.showPayModal(t.data.orderInfo),r.abrupt("return");case 5:if(!t.data.fastOrderId){r.next=10;break}return n.preventDefault(),r.next=9,(0,s.cancelFastOrder)(t.data.fastOrderId);case 9:n.back();case 10:case"end":return r.stop()}}),a)})))()},onPay:function(){p.wxPayment(this.data.orderId)},onDriverScoreDone:function(e){var t=this,r=e.detail.orderDriverScore,a=this.data.orderInfo;a.orderDriverScore=r,this.setData({orderInfo:a},(function(){return t.updateMap(c.MapUpdateType.size)}))},tmsAutoReport:!0,tmsReportEvents:[{name:"onBack",type:"bind:backTap"},{name:"onNoticeHeightChange",type:"bind:heightChange"},{name:"onAddressChange",type:"bind:addressChange"},{name:"onDistanceInfoChange",type:"bind:distanceInfoChange"},{name:"onCurrLocTap",type:"bind:currLocTap"},{name:"onCreatedOrder",type:"bind:createdOrder"},{name:"onCardHeightChange",type:"bind:heightChange"},{name:"onAutoOrderFail",type:"bind:autoCreateOrderFail"},{name:"onReorder",type:"bind:reorder"},{name:"onPay",type:"bind:pay"},{name:"onDriverScoreDone",type:"bind:driverScoreDone"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/index.js'});require("modules/me/pages/orderdetail/aggredriving/index.js");