$gwx27_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_29 || [];
function gz$gwx27_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[7],[3,'incompleteOrderList']])
Z([3,'primaryNo'])
Z([[2,'&&'],[[7],[3,'incompleteOrderList']],[[6],[[7],[3,'incompleteOrderList']],[3,'length']]])
Z([3,'order-item'])
Z([3,'clickOrder'])
Z([3,'summary'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([3,'status'])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'INCOMPLETE_ORDER_STATUS']],[3,'ACTIVE_CANCEL']]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'INCOMPLETE_ORDER_STATUS']],[3,'AUTO_CANCEL']]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'createTm']],[[6],[[7],[3,'item']],[3,'serviceTime']]])
Z([3,'overtime'])
Z([[6],[[7],[3,'item']],[3,'endTime']])
Z([[6],[[7],[3,'item']],[3,'serviceTime']])
Z([3,'incomplete-order'])
Z([[6],[[7],[3,'item']],[3,'primaryNo']])
Z([[2,'!=='],[[7],[3,'tabActiveIndex']],[[6],[[7],[3,'TAB_INDEX_TYPE']],[3,'INVITE_SEND']]])
Z([3,'btn-group'])
Z([[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'INCOMPLETE_ORDER_STATUS']],[3,'ACTIVE_CANCEL']]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'INCOMPLETE_ORDER_STATUS']],[3,'AUTO_CANCEL']]]],[[2,'!'],[[6],[[7],[3,'item']],[3,'consigneeName']]]])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'INCOMPLETE_ORDER_STATUS']],[3,'ACTIVE_CANCEL']]],[[2,'!=='],[[6],[[7],[3,'item']],[3,'status']],[[6],[[7],[3,'INCOMPLETE_ORDER_STATUS']],[3,'AUTO_CANCEL']]]])
Z(z[10])
Z([[2,'!'],[[6],[[7],[3,'incompleteOrderList']],[3,'length']]])
Z([3,'dialog'])
Z([3,'toast'])
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_29=true;
var x=['./pages/query/order-detail/incomplete-order-list/incomplete-order-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_29_1()
var c5N=_n('view')
_rz(z,c5N,'class',0,e,s,gg)
var l7N=_v()
_(c5N,l7N)
var a8N=function(e0N,t9N,bAO,gg){
var xCO=_v()
_(bAO,xCO)
if(_oz(z,3,e0N,t9N,gg)){xCO.wxVkey=1
var oDO=_n('view')
_rz(z,oDO,'class',4,e0N,t9N,gg)
var cFO=_mz(z,'view',['bindtap',5,'class',1,'data-order',2],[],e0N,t9N,gg)
var hGO=_v()
_(cFO,hGO)
if(_oz(z,8,e0N,t9N,gg)){hGO.wxVkey=1
var oHO=_n('view')
_rz(z,oHO,'class',9,e0N,t9N,gg)
var cIO=_v()
_(oHO,cIO)
if(_oz(z,10,e0N,t9N,gg)){cIO.wxVkey=1
}
else{cIO.wxVkey=2
var oJO=_v()
_(cIO,oJO)
if(_oz(z,11,e0N,t9N,gg)){oJO.wxVkey=1
var lKO=_mz(z,'count-down',['bind:overtime',12,'endTime',1,'serviceTime',2,'theme',3,'timerSign',4],[],e0N,t9N,gg)
_(oJO,lKO)
}
oJO.wxXCkey=1
oJO.wxXCkey=3
}
cIO.wxXCkey=1
cIO.wxXCkey=3
_(hGO,oHO)
}
hGO.wxXCkey=1
hGO.wxXCkey=3
_(oDO,cFO)
var fEO=_v()
_(oDO,fEO)
if(_oz(z,17,e0N,t9N,gg)){fEO.wxVkey=1
var aLO=_n('view')
_rz(z,aLO,'class',18,e0N,t9N,gg)
var tMO=_v()
_(aLO,tMO)
if(_oz(z,19,e0N,t9N,gg)){tMO.wxVkey=1
}
var eNO=_v()
_(aLO,eNO)
if(_oz(z,20,e0N,t9N,gg)){eNO.wxVkey=1
}
var bOO=_v()
_(aLO,bOO)
if(_oz(z,21,e0N,t9N,gg)){bOO.wxVkey=1
}
tMO.wxXCkey=1
eNO.wxXCkey=1
bOO.wxXCkey=1
_(fEO,aLO)
}
fEO.wxXCkey=1
_(xCO,oDO)
}
xCO.wxXCkey=1
xCO.wxXCkey=3
return bAO
}
l7N.wxXCkey=4
_2z(z,1,a8N,e,s,gg,l7N,'item','index','primaryNo')
var o6N=_v()
_(c5N,o6N)
if(_oz(z,22,e,s,gg)){o6N.wxVkey=1
}
o6N.wxXCkey=1
_(r,c5N)
var oPO=_n('dialog')
_rz(z,oPO,'id',23,e,s,gg)
_(r,oPO)
var xQO=_n('toast')
_rz(z,xQO,'id',24,e,s,gg)
_(r,xQO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/query/order-detail/incomplete-order-list/incomplete-order-list.wxml'] = [$gwx27_XC_29, './pages/query/order-detail/incomplete-order-list/incomplete-order-list.wxml'];else __wxAppCode__['pages/query/order-detail/incomplete-order-list/incomplete-order-list.wxml'] = $gwx27_XC_29( './pages/query/order-detail/incomplete-order-list/incomplete-order-list.wxml' );
	;__wxRoute = "pages/query/order-detail/incomplete-order-list/incomplete-order-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/query/order-detail/incomplete-order-list/incomplete-order-list.js";define("pages/query/order-detail/incomplete-order-list/incomplete-order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../static/libs/wx-app-redux/index.js"),n=(e=require("../../../../reducers/order-reducer/action-types.js"))&&e.__esModule?e:{default:e},i=require("../../../../utils/util.js"),o=require("../../../../config/hosts.js"),s=require("../../../../service/api/common/index.js"),c=require("../../../../utils/format.js"),E=require("../../../../constants/common/index.js"),u=require("../../../../constants/event-tracking/sensors-event/event-name-map.js"),d=require("../../../../business/common/sensors.js"),T=require("../../../../service/api/order/order-query.js"),p=require("../../../../service/api/order/order-handler.js");var l={INVITE_SEND:"INVITE_SEND",INVITE_RECV:"INVITE_RECV"},_={data:{TAB_INDEX_TYPE:l,INCOMPLETE_ORDER_STATUS:E.INCOMPLETE_ORDER_STATUS,imageCDNPath:o.imageCDNPath,incompleteOrderList:[],tabActiveIndex:l.INVITE_SEND},pageNo:1,pageSize:10,totalCount:0,onLoad:function(){wx.hideShareMenu(),this.initIncompleteOrder(),(0,d.sensorsTrack)(u.SENSORS_EVENT_NAME.SENDER_LIST,{})},onPullDownRefresh:function(){wx.stopPullDownRefresh(),this.initIncompleteOrder()},onReachBottom:function(){var e=this.data.incompleteOrderList.length;this.totalCount===e||e%this.pageSize||(this.pageNo++,this.queryIncompleteOrder())},initIncompleteOrder:function(){this.pageNo=1,this.queryIncompleteOrder(!0)},queryIncompleteOrder:function(e){var a=this;return r(t().mark((function r(){var i,o,u,d,p,_,N,S,m,I,O;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading(),i=a.data.tabActiveIndex===l.INVITE_SEND?"1":"0",t.next=4,(0,T.incompleteOrderListReq)({pageNo:a.pageNo,inviteType:i});case 4:if(o=t.sent,u=o.date,d=void 0===u?"":u,p=o.obj,_=void 0===p?[]:p,N=o.success,m=!(S=void 0!==N&&N)&&e?a.data.incompleteOrderList:_,!m.some((function(e){return e.status!==E.INCOMPLETE_ORDER_STATUS.ACTIVE_CANCEL&&e.status!==E.INCOMPLETE_ORDER_STATUS.AUTO_CANCEL}))){t.next=25;break}if(!d){t.next=18;break}t.t0=new Date(c.dateFormat.formatDateTime(d.slice(0,19),"yyyy/MM/dd hh:mm:ss")).getTime(),t.next=23;break;case 18:return t.t1=Date,t.next=21,(0,s.getCurrentTimeReq)();case 21:t.t2=t.sent.replace(/-/g,"/"),t.t0=new t.t1(t.t2).getTime();case 23:I=t.t0,m.forEach((function(e){e.serviceTime=I;var t=e&&e.createTm?e.createTm.toString().indexOf("-")>-1?e.createTm.replace(/-/g,"/"):e.createTm:"";e.createTm=new Date(t).getTime()||0}));case 25:O=m,a.dispatch({type:n.default.UPDATE_INCOMPLETE_ORDER_LIST,payload:a.pageNo>1?a.data.incompleteOrderList.concat(O):O}),0===m.length&&a.pageNo>1&&a.pageNo--,S&&0===m.length&&(a.totalCount=a.data.incompleteOrderList.length),wx.hideLoading();case 30:case"end":return t.stop()}}),r)})))()},overtime:function(e){var t=(e&&e.detail||{}).timerSign,r=void 0===t?"":t;this.dispatch({type:n.default.UPDATE_INCOMPLETE_ORDER_STATUS,payload:{primaryNo:r,status:E.INCOMPLETE_ORDER_STATUS.AUTO_CANCEL}})},cancelOrder:function(e){var a,o=this,s=(0,i.getObjAttr)(e,"currentTarget.dataset",{}),c=s.primaryNo,T=void 0===c?"":c,l=s.consigneeName,_=void 0===l?"":l;T&&this.selectComponent("#dialog").show({content:"确定要取消订单吗？",button:["取消","确定"],confirm:(a=r(t().mark((function e(){var r,a,i;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading(),e.next=3,(0,p.cancelIncompleteOrderReq)(T);case 3:if(r=e.sent,a="取消订单".concat(r?"成功":"失败"),i=r?"success":"error",wx.hideLoading(),wx.showToast({title:a,icon:i}),r){e.next=10;break}return e.abrupt("return");case 10:o.dispatch({type:n.default.UPDATE_INCOMPLETE_ORDER_STATUS,payload:{primaryNo:T,status:E.INCOMPLETE_ORDER_STATUS.ACTIVE_CANCEL}}),(0,d.sensorsTrack)(u.SENSORS_EVENT_NAME.UNFINISHED_LIST_CANCEL_ORDER,{cnsne_addr_state:_?1:0});case 12:case"end":return e.stop()}}),e)}))),function(){return a.apply(this,arguments)})})},deleteOrder:function(e){var a,o=this,s=(0,i.getObjAttr)(e,"currentTarget.dataset.primaryNo");s&&this.selectComponent("#dialog").show({content:"确定要删除订单吗？",button:["取消","确定"],confirm:(a=r(t().mark((function e(){var r,a,i;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading(),e.next=3,(0,p.deleteIncompleteOrderReq)(s);case 3:if(r=e.sent,a="删除订单".concat(r?"成功":"失败"),i=r?"success":"error",wx.hideLoading(),wx.showToast({title:a,icon:i}),r){e.next=10;break}return e.abrupt("return");case 10:return o.dispatch({type:n.default.DELETE_INCOMPLETE_ORDER,payload:s}),o.pageNo=1,e.next=14,o.queryIncompleteOrder();case 14:0===o.store.getState().order.incompleteOrderList.length&&wx.navigateBack();case 16:case"end":return e.stop()}}),e)}))),function(){return a.apply(this,arguments)})})},clickOrder:function(e){var t=(0,i.getObjAttr)(e,"currentTarget.dataset.order",{}),r=t.primaryNo,a=t.status,o=t.waybillNo,s=t.pickupType,c=t.newWaybillFlag,u=E.INCOMPLETE_ORDER_STATUS.ACTIVE_CANCEL,d=E.INCOMPLETE_ORDER_STATUS.AUTO_CANCEL;if(this.data.tabActiveIndex===l.INVITE_SEND&&![u,d].includes(a))return wx.showToast({title:"快递还没寄出，赶快催好友下单吧",icon:"none"});if(r&&a!==u&&a!==d){this.dispatch({type:n.default.UPDATE_INCOMPLETE_ORDER_INVITE_STATUS,payload:{status:Boolean(r)}});var T={incompleteOrderNo:r,type:new Map([[E.PICK_UP_TYPE.VISIT_PICK_UP,E.EXPRESS_TYPE_MAP.NORMAL],[E.PICK_UP_TYPE.SCAN_CODE,E.EXPRESS_TYPE_MAP.SCAN],[E.PICK_UP_TYPE.GIFTS,E.EXPRESS_TYPE_MAP.GIFTS]]).get(s)||E.EXPRESS_TYPE_MAP.NORMAL};s===E.PICK_UP_TYPE.SCAN_CODE&&(T.waybillNo=o,T.isFromNewScan=new Map([["1",!0],["0",!1]]).get(c||"0")),wx.redirectTo({url:"/pages/order/sending/order-home/order-home?".concat((0,i.objToUrlParam)(T))})}},inviteTab:function(e){var t,r=(null==e||null===(t=e.currentTarget)||void 0===t?void 0:t.dataset).tab;this.setData({tabActiveIndex:r},this.initIncompleteOrder),(0,d.sensorsTrack)(r===l.INVITE_SEND?u.SENSORS_EVENT_NAME.SENDER_LIST:u.SENSORS_EVENT_NAME.LIST_OF_RECIPIENTS,{})},onShareAppMessage:function(e){var a=this;return r(t().mark((function r(){var n,o,s,c,u,d,p;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("button"===e.from){t.next=2;break}return t.abrupt("return");case 2:return n=e.target.dataset,o=n.primaryNo,s=n.waybillNo,c=n.pickupType,u=n.newWaybillFlag,t.next=5,(0,T.getIncompleteInviteWord)(o);case 5:return d=t.sent,p={incompleteOrderNo:o,source:E.ADDRESS_SOURCE_TYPE.RECEIVE,shareType:E.ADDRESS_SHARE_TYPE.FRIEND_FILL,incompleteInviteWord:d},c===E.PICK_UP_TYPE.VISIT_PICK_UP&&(p.type=E.EXPRESS_TYPE_MAP.NORMAL),c===E.PICK_UP_TYPE.SCAN_CODE&&(p.type=E.EXPRESS_TYPE_MAP.SCAN,p.waybillNo=s,p.isFromNewScan=new Map([["1",!0],["0",!1]]).get(u||"0")),t.abrupt("return",{title:"给您寄个包裹，快去填写收件地址吧~",path:"/pages/address-info/add/add?".concat((0,i.objToUrlParam)(p)),imageUrl:"".concat(a.data.imageCDNPath,"/fill-friend-share.png")});case 10:case"end":return t.stop()}}),r)})))()}};(0,i.compose)(Page,(0,a.connectPage)((function(e){return{incompleteOrderList:e.order.incompleteOrderList}})))(_);
},{isPage:true,isComponent:true,currentFile:'pages/query/order-detail/incomplete-order-list/incomplete-order-list.js'});require("pages/query/order-detail/incomplete-order-list/incomplete-order-list.js");