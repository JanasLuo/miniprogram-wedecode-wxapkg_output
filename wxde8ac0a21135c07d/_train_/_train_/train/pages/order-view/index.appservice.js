$gwx97_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_83 || [];
function gz$gwx97_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page '],[[2,'?:'],[[6],[[7],[3,'tips']],[3,'hasCancel']],[1,'has-cancel'],[1,'']]])
Z([[7],[3,'isOrderExpired']])
Z([[7],[3,'errorTips']])
Z([3,'page-content'])
Z([3,'tipsClickHandler'])
Z([[7],[3,'countdown']])
Z([[7],[3,'detail']])
Z([[7],[3,'tips']])
Z([3,'changeTicketHandler'])
Z([3,'refundTicketHandler'])
Z([3,'showTimeTable'])
Z(z[6])
Z([3,'detailTipsHandler'])
Z(z[6])
Z([[7],[3,'orderDetailTips']])
Z([[6],[[7],[3,'tips']],[3,'hasCancel']])
Z([[6],[[7],[3,'tips']],[3,'hasDelete']])
Z([[6],[[7],[3,'tips']],[3,'hasPay']])
Z([3,'showPayDetailHandler'])
Z([3,'submitOrderHandler'])
Z([[7],[3,'orderCoupon']])
Z([[6],[[7],[3,'payDetail']],[3,'orderPrice']])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payDetailText']])
Z([3,'timeTableHandler'])
Z([[7],[3,'timeTable']])
Z([3,'confirmRefundHandler'])
Z([3,'refundTipsHandler'])
Z([[7],[3,'refundTicket']])
Z([3,'closeRefundPassHandler'])
Z([3,'saveRefundPassHandler'])
Z([3,'selectRefundPassengerHandler'])
Z(z[28])
Z([3,'cancelRefundTypeHandler'])
Z([3,'confirmRefundTypeHandler'])
Z([[7],[3,'paperReturnInfo']])
Z([[2,'||'],[[7],[3,'showRebook']],[[7],[3,'showBuyReturn']]])
Z([3,'tab'])
Z([[7],[3,'showRebook']])
Z([[7],[3,'showBuyReturn']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_83=true;
var x=['./train/pages/order-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_83_1()
var cMR=_n('view')
_rz(z,cMR,'class',0,e,s,gg)
var oNR=_v()
_(cMR,oNR)
if(_oz(z,1,e,s,gg)){oNR.wxVkey=1
var lOR=_n('error-page')
_rz(z,lOR,'errorTips',2,e,s,gg)
_(oNR,lOR)
}
else{oNR.wxVkey=2
var tQR=_n('view')
_rz(z,tQR,'class',3,e,s,gg)
var xUR=_mz(z,'tips',['bind:tipsClickHandler',4,'countdown',1,'detail',2,'tips',3],[],e,s,gg)
_(tQR,xUR)
var oVR=_mz(z,'tickets',['bind:changeTicketHandler',8,'bind:refundTicketHandler',1,'bind:showTimeTable',2,'detail',3],[],e,s,gg)
_(tQR,oVR)
var fWR=_mz(z,'order-detail-tips',['bind:detailTipsHandler',12,'detail',1,'orderDetailTips',2],[],e,s,gg)
_(tQR,fWR)
var eRR=_v()
_(tQR,eRR)
if(_oz(z,15,e,s,gg)){eRR.wxVkey=1
}
var bSR=_v()
_(tQR,bSR)
if(_oz(z,16,e,s,gg)){bSR.wxVkey=1
}
var oTR=_v()
_(tQR,oTR)
if(_oz(z,17,e,s,gg)){oTR.wxVkey=1
var cXR=_mz(z,'pay-detail',['bindshowPayDetail',18,'bindsubmitOrder',1,'orderCoupon',2,'orderPrice',3,'payDetail',4,'payDetailText',5],[],e,s,gg)
_(oTR,cXR)
}
var hYR=_mz(z,'time-table',['bind:closeTimeTable',24,'timeTable',1],[],e,s,gg)
_(tQR,hYR)
var oZR=_mz(z,'refund-tips',['bind:confirmRefundHandler',26,'bind:refundTipsHandler',1,'refundTicket',2],[],e,s,gg)
_(tQR,oZR)
var c1R=_mz(z,'refund-passenger',['bind:closeRefundPassHandler',29,'bind:saveRefundPassHandler',1,'bind:selectRefundPassengerHandler',2,'refundTicket',3],[],e,s,gg)
_(tQR,c1R)
var o2R=_mz(z,'refund-type',['bind:cancelRefundTypeHandler',33,'bind:confirmRefundTypeHandler',1,'paperReturnInfo',2],[],e,s,gg)
_(tQR,o2R)
eRR.wxXCkey=1
bSR.wxXCkey=1
oTR.wxXCkey=1
oTR.wxXCkey=3
_(oNR,tQR)
var aPR=_v()
_(oNR,aPR)
if(_oz(z,36,e,s,gg)){aPR.wxVkey=1
var l3R=_n('view')
_rz(z,l3R,'class',37,e,s,gg)
var a4R=_v()
_(l3R,a4R)
if(_oz(z,38,e,s,gg)){a4R.wxVkey=1
}
var t5R=_v()
_(l3R,t5R)
if(_oz(z,39,e,s,gg)){t5R.wxVkey=1
}
a4R.wxXCkey=1
t5R.wxXCkey=1
_(aPR,l3R)
}
aPR.wxXCkey=1
}
oNR.wxXCkey=1
oNR.wxXCkey=3
oNR.wxXCkey=3
_(r,cMR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/index.wxml'] = [$gwx97_XC_83, './train/pages/order-view/index.wxml'];else __wxAppCode__['train/pages/order-view/index.wxml'] = $gwx97_XC_83( './train/pages/order-view/index.wxml' );
	;__wxRoute = "train/pages/order-view/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-view/index.js";define("train/pages/order-view/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../common/types"),a=t(require("./view-state-config")),n=t(require("./view-utils")),r=t(require("../../common/utils")),o=t(require("../../common/pay")),s=require("../buy/js/passenger-types"),c=t(require("../../common/lx")),d=t(require("../../common/storage")),u=require("../../common/request"),l=t(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),f=require("../../common/navigate"),_=t(require("../../utils/owlPage")),p=require("./async-utils/index"),h=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),m=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,T=518,k=0,w=null,y=function(t){var e={},i={},a={};return t&&t.length&&t.forEach((function(t){t.ticket_type_code===s.ADULT_TYPE&&(i[t.seat_type_name+t.ticket_price]?i[t.seat_type_name+t.ticket_price].num++:i[t.seat_type_name+t.ticket_price]={price:t.ticket_price,num:1,typeName:t.seat_type_name}),t.ticket_type_code===s.STUDENT_TYPE&&(a[t.seat_type_name+t.ticket_price]?a[t.seat_type_name+t.ticket_price].num++:a[t.seat_type_name+t.ticket_price]={price:t.ticket_price,num:1,typeName:t.seat_type_name}),t.ticket_type_code===s.CHILD_TYPE&&(e[t.seat_type_name+t.ticket_price]?e[t.seat_type_name+t.ticket_price].num++:e[t.seat_type_name+t.ticket_price]={price:t.ticket_price,num:1,typeName:t.seat_type_name})})),{adults:i,students:a,childs:e}},v=function(t){var e=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],i=arguments.length>2?arguments[2]:void 0,a=0,n=0,o=i||0,s=0,c=0,d=[];if(t.forEach((function(t){d.push(t.ticket_id)})),e.forEach((function(t){d.indexOf(String(t.ticketId))>-1&&(s+=t.ticketPrice,n+=t.refundPrice,a+=t.refundCharge,c+=t.insteadReturnTicketPrice,t.refundInsurance&&(n+=t.refundInsurance))})),o>0){n=o>n?0:r.default.formatFloat(n-o);var u=s-a-o;u<0&&(o=s-a)}return{totalPrice:s,chargePrice:a,refundPrice:n,insteadReturnTicketPrice:c,promotionMoney:o}};(0,_.default)(Object.assign({data:{urlOptions:{},detail:{},ticketRefundInfo:[],finalPromotionMoney:0,tips:{},ORDERS_STATE:i.ORDERS_STATE,countdown:{showTime:"",countTime:0},orderDetailTips:{isShow:!1,adults:{},students:{},childs:{}},payDetail:{payBtn:"去支付",totalPrice:0,isShowPayDetal:!1,adults:{},students:{},childs:{},seriveFeeList:[]},orderCoupon:{},timeTable:{isShow:!1,timeTable:[],train_code:""},refundTicket:{isShowRefundTips:!1,isShowRefundPass:!1,allRefundTickets:[],refundTips:{totalPrice:0,promotionMoney:0,chargePrice:0,refundPrice:0},refundTickets:[]},isPageShow:!1,payDetailText:"已优惠",showRebook:!1,showBuyReturn:!1,isOrderExpired:!1,errorTips:"",fromSource:"",paperReturnInfo:{isShowPaperReturnInfo:!1,ticket:{},paperReturnType:void 0,returnInterceptPop:""}},onLoad:function(t){this.setData({urlOptions:t,fromSource:t.fromSource||""}),this.initOrderDetail(t),c.default.pageView("c_bykirwpp"),(0,p.loadMaxBaseAsync)().catch((function(){}))},onShow:function(){h.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),this.data.isPageShow&&this.initOrderDetail(this.data.urlOptions),this.setData({isPageShow:!0})},onPullDownRefresh:function(){h.stopPullDownRefresh(),this.initOrderDetail(this.data.urlOptions)},backOrderList:function(){(0,f.goToPageOrderList)()},refundTipsHandler:function(){var t=(this.data.detail||{}).is_paper;c.default.moduleClick("b_traffic_zdygubjq_mc",{ticket_type:t?1:0});var e=this.data.refundTicket;e.isShowRefundTips=!e.isShowRefundTips,this.setData({refundTicket:e})},rebook:function(){c.default.moduleClick("b_traffic_85sqt5en_mc");var t=this.data.detail,e=t.start_date_time&&t.start_date_time.substr(0,10),i={from_station_name:t.from_station_name,from_station_telecode:t.from_station_telecode,to_station_name:t.to_station_name,to_station_telecode:t.to_station_telecode,start_date:e,train_type:0};d.default.set("/train/current-search",i),this.saveCityTrain(),d.default.set("date.train",{date:new Date(e).getTime(),dateStr:e,price:""}),(0,f.goToPageList)({pagefrom:"search",trainType:0})},saveCityTrain:function(){var t=this.data.detail,e={from:{name:t.from_station_name,code:t.from_station_telecode},to:{name:t.to_station_name,code:t.to_station_telecode}};d.default.set("/train/city",JSON.stringify(e))},detailTipsHandler:function(){var t=this.data.orderDetailTips;t.isShow=!t.isShow,this.setData({orderDetailTips:t})},buyReturn:function(){c.default.moduleClick("b_traffic_naej5i0z_mc");var t=this.data.detail,e=t.start_date_time&&t.start_date_time.substr(0,10),i={from_station_name:t.to_station_name,from_station_telecode:t.to_station_telecode,to_station_name:t.from_station_name,to_station_telecode:t.from_station_telecode,start_date:e,train_type:0};d.default.set("/train/current-search",i),this.saveCityTrain(),d.default.set("date.train",{date:new Date(e).getTime(),dateStr:e,price:""}),(0,f.goToPageList)({pagefrom:"search",trainType:0})},initOrderDetail:function(t){var e=this;return this.getOrderTimer&&clearTimeout(this.getOrderTimer),u.trainNetWork.get("/trade/trainorder/getOrderTotalInfo",{order_id:t.orderId},{showLoading:!1,extractData:!1,showBusinessError:!1}).then((function(i){if(parseInt(i.status)!==k)parseInt(i.status)===T?e.setData({isOrderExpired:!0,errorTips:i.message||"两年前订单不展示"}):(e.setData({isOrderExpired:!1}),h.showModal({title:"提示",content:i.message||"系统异常，请稍后重试",showCancel:!1,confirmText:"知道了"}));else if(i.data&&i.data.orderInfo){var o=i.data,d=n.default.convertOrderByView(o.orderInfo),u=o&&o.preOrderRefund&&o.preOrderRefund.ticketRefundInfo||[],l=o&&o.preOrderRefund&&o.preOrderRefund.finalPromotionMoney||0,f=o&&o.paperReturnInfo||{},_=e.data.countdown;_.endCallBack=e.backOrderList;var p=a.default.getStateInfo(d.order_status_code,{orderId:t.orderId,total_refund_money:d.total_refund_money,failReason:d.fail_reason,can_cancel:d.can_cancel,hasStudentTicket:d.tickets&&d.tickets.length>0&&d.tickets.filter((function(t){return t.ticket_type_code===s.STUDENT_TYPE})).length>0});p.isShowCountdown&&(_.countTime=d.limitTime),d.f_payMoney=r.default.formatFloat(n.default.calcOrderTotalPrice(d));var m=a.default.showRebook(d.order_status_code),w=a.default.showBuyReturn(d.order_status_code);if(d&&d.tickets&&d.tickets.forEach((function(t){var e=(o.orderInfo||{}).is_paper;t.showChange&&c.default.moduleView("b_traffic_u83fpmse_mv",{ticket_type:e?1:0}),"Y"===t.refund_flag&&c.default.moduleView("b_traffic_a990uaru_mv",{ticket_type:e?1:0})})),e.setData({detail:d,tips:p,countdown:_,ticketRefundInfo:u,finalPromotionMoney:l,showRebook:m,showBuyReturn:w,isOrderExpired:!1,paperReturnInfo:Object.assign({},e.data.paperReturnInfo,f)}),e.initDetialTips(),e.initPayDetail(),d.isPolling)return void(e.getOrderTimer=setTimeout((function(){e.initOrderDetail(e.data.urlOptions)}),2e3));p.isShowCountdown&&e.beginCountDown()}})).catch((function(){}))},tipsClickHandler:function(){var t=this.data.tips;t.hasArrow&&(c.default.moduleClick("b_au1xhw7b"),h.navigateTo({url:t.url}))},expireTime:function(t){var e,i,a=t;return a>3600?(e=(e=Math.floor(a/3600))<10?"0"+e:e,a%=3600):e="00",e+=":",a>60?(i=(i=Math.floor(a/60))<10?"0"+i:i,a%=60):i="00",e+(i+=":")+(a=a<10?"0"+a:a)},beginCountDown:function(){var t=this;clearInterval(w);var e=this.data.countdown;this.initShowTime(e),w=setInterval((function(){if(e.countTime<=0)return clearInterval(w),void e.endCallBack();--e.countTime,t.initShowTime(e)}),1e3)},initShowTime:function(t){t.showTime=this.expireTime(t.countTime),this.setData({countdown:t})},cancelOrderHandler:function(){var t=this,e={order_st:this.data.detail.order_status_code};c.default.moduleClick("b_ezvtwjj5",e);var i=this.data.detail;h.showModal({title:"提示",content:"您确定要取消订单吗?",success:function(e){e.confirm&&u.trainNetWork.post("/trainorder/cancelorder",{order_id:i.order_id},{extractData:!1}).then((function(e){0===e.status?h.showToast({title:"取消订单成功",icon:"none",duration:2e3,complete:function(){t.initOrderDetail(t.data.urlOptions)}}):h.showToast({title:e.message||"取消订单失败",icon:"none",duration:2e3,complete:function(){t.initOrderDetail(t.data.urlOptions)}})})).catch((function(){}))}})},hideOrderHandler:function(){c.default.moduleClick("b_uu0ptels");var t=this.data.detail;h.showModal({title:"提示",content:"您确定要删除订单吗?",success:function(e){e.confirm&&u.trainNetWork.get("/trainorder/hideOrders",{order_id:t.order_id},{extractData:!1}).then((function(t){0===t.status&&h.showToast({title:"删除订单成功",icon:"none",duration:2e3,complete:function(){setTimeout((function(){h.navigateBack({delta:1})}),2e3)}})})).catch((function(){}))}})},initPayDetail:function(){c.default.moduleClick("b_h1hosg4u");var t=this.data.detail,i=this.data.payDetail,a=y(t.tickets),n=a.adults,o=a.students,s=a.childs,d={promotion_money:t.promotion_money,is_promotion:t.is_promotion};i.orderPrice=r.default.formatFloat(t.order_total_price-t.promotion_money),i.childs=s,i.adults=n,i.students=o;var u=[];t.purchasing_cost_total&&t.tickets&&t.tickets.length&&u.push({title:"代购费",price:t.purchasing_cost_total/t.tickets.length,count:t.tickets.length}),t.paperElectricCostList&&t.paperElectricCostList.length>0&&t.paperElectricCostList.forEach((function(t){var e=(t||{}).count,i=void 0===e?0:e;i>0&&u.push({title:"".concat(t.seatTypeName,"服务费"),price:t.purchase,count:i})})),this.setData({payDetail:e(e({},i),{},{seriveFeeList:u}),orderCoupon:d})},submitOrderHandler:function(){c.default.moduleClick("b_h1hosg4u"),(0,o.default)(this.data.detail.order_id)},changeTicketHandler:function(t){var e=(this.data.detail||{}).is_paper;c.default.moduleClick("b_traffic_u83fpmse_mc",{ticket_type:e?1:0});var i=t.detail.ticket,a=i.order_id,n=i.ticket_id;u.trainNetWork.post("/trade/ticketChange/preChangeDetail",{orderId:a}).then((function(t){if(t){var e=t.find((function(t){return t.ticketId===Number(n)}))||{},i=e.canNotChangeType,a=void 0===i?0:i,r=e.canNotChangeTip,o=void 0===r?"":r;0===a?h.showModal({title:"温馨提示",content:"抱歉，美团小程序暂不支持车票改签，如需改签请前往车站窗口办理，或尝试联系美团客服协助。",showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"}):h.showModal({title:"温馨提示",content:o,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"})}})).catch((function(){}))},refundTicketHandler:function(t){var e=this.data.detail||{},i=t&&t.detail&&t.detail.ticket||null;if(i){if(c.default.moduleClick("b_traffic_a990uaru_mc",{ticket_type:e.is_paper?1:0}),!e.is_paper)return"800"===e.agent_code?h.showModal({title:"温馨提示",content:"抱歉，美团小程序暂不支持该车票退票，如需退票请前往车站窗口办理，或尝试联系美团客服协助。",showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"}):void this.preRefundDetail(i);this.setData({paperReturnInfo:Object.assign({},this.data.paperReturnInfo,{isShowPaperReturnInfo:!0,ticket:i})})}},preRefundDetail:function(t){var e=this,i=this.data.detail,a=this.data.refundTicket,n=(t||{}).order_id,r=(this.data.paperReturnInfo||{}).paperReturnType;if(n)return u.trainNetWork.post("/trainorder/preRefundDetail",{order_id:n,paperReturnType:r}).then((function(n){var r=n.ticketRefundInfo,o=void 0===r?[]:r,s=n.finalPromotionMoney,c=void 0===s?0:s;e.setData({ticketRefundInfo:o,finalPromotionMoney:c});var d=o.find((function(e){return e.ticketId===Number(t.ticket_id)}))||{},u=d.canNotReturnType,l=void 0===u?0:u,f=d.canNotReturnTip,_=void 0===f?"":f;if(0!==l)return h.showModal({title:"温馨提示",content:_,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"});var p=function(t,e){return t.filter((function(t){return"Y"===t.refund_flag})).map((function(t){var i=e.find((function(e){return e.ticketId===Number(t.ticket_id)}))||{};return Object.assign({},t,{canNotReturnType:i.canNotReturnType,canNotReturnTip:i.canNotReturnTip})}))}(i.tickets,o);return p.length>1?(a.isShowRefundPass=!0,a.allRefundTickets=p):(a.isShowRefundTips=!0,a.refundTickets=[t],a.refundTips=v([t],e.data.ticketRefundInfo,e.data.finalPromotionMoney)),e.setData({refundTicket:a})})).catch((function(){}))},cancelRefundTypeHandler:function(){this.setData({paperReturnInfo:Object.assign({},this.data.paperReturnInfo,{isShowPaperReturnInfo:!1})})},confirmRefundTypeHandler:function(){this.setData({paperReturnInfo:Object.assign({},this.data.paperReturnInfo,{isShowPaperReturnInfo:!1})});var t=(this.data.paperReturnInfo||{}).ticket;this.preRefundDetail(t)},closeRefundPassHandler:function(){var t=this.data.refundTicket;t.isShowRefundPass=!t.isShowRefundPass,this.setData({refundTicket:t})},selectRefundPassengerHandler:function(t){var e=t.detail,i=e.canNotReturnType,a=void 0===i?0:i,n=e.canNotReturnTip,r=void 0===n?"":n;if(0!==a)return h.showModal({title:"温馨提示",content:r,showCancel:!1,confirmText:"我知道了",confirmColor:"#FF7710"});var o=this.data.refundTicket,s=o.allRefundTickets.find((function(t){return t.ticket_id===e.ticket_id}));return s.checked=!s.checked,this.setData({refundTicket:o})},saveRefundPassHandler:function(){var t=this.data.refundTicket,e=t.allRefundTickets.filter((function(t){return t.checked}));0!==e.length?!function(t,e){var i=!1,a=t.map((function(t){return t.ticket_type_code===s.ADULT_TYPE?t.passenger_id_no:null}));return e.forEach((function(t){a.indexOf(t.passenger_id_no)>-1&&t.ticket_type_code===s.CHILD_TYPE&&!t.checked&&(i=!0)})),i}(e,t.allRefundTickets)?(t.refundTips=v(e,this.data.ticketRefundInfo,this.data.finalPromotionMoney),t.isShowRefundPass=!1,t.isShowRefundTips=!0,t.refundTickets=e,this.setData({refundTicket:t})):h.showToast({title:"需要先退同行的儿童票后再退该成人票",icon:"none"}):h.showToast({title:"请选择需要退票的乘车人",icon:"none"})},confirmRefundHandler:function(){var t=this,e=this.data.refundTicket,i=this.data.detail||{};c.default.moduleClick("b_traffic_pgnmpxcq_mc",{ticket_type:i.is_paper?1:0});var a=e.refundTickets.map((function(t){return t.ticket_id}));e.isShowRefundTips=!1,this.setData({refundTicket:e});var n={order_id:i.order_id,ticket_id_list:a,refund_type:"0"};u.trainNetWork.post("/trainorder/returnticketbyorder",n,{extractData:!1}).then((function(e){0===e.status&&h.showModal({title:"提示",content:"退票申请已提交，结果预计5分钟内短信通知，请注意查收。",showCancel:!1,confirmText:"知道了",success:function(e){e.confirm&&t.initOrderDetail(t.data.urlOptions)}})})).catch((function(){}))},initDetialTips:function(){var t=this.data.detail.tickets,e=this.data.orderDetailTips,i=y(t),a=i.adults,n=i.students,r=i.childs;e.childs=r,e.adults=a,e.students=n,this.setData({orderDetailTips:e})},showTimeTable:function(){var t=this;if(this.data.timeTable.timeTable.length>0)this.timeTableHandler();else{var e=this.data.detail,i={train_code:e.train_code,start_date:e.start_date_time&&e.start_date_time.substr(0,10),from_station_telecode:e.from_station_telecode,from_station_name:e.from_station_name,to_station_telecode:e.to_station_telecode,to_station_name:e.to_station_name,full_train_code:""};u.trainNetWork.get("/train/timetable",i).then((function(a){var n=a.stations||[];n.forEach((function(t){t.station_name!==i.from_station_name&&t.station_name!==i.to_station_name||(t.isFromOrTo=!0)})),t.setData({timeTable:{isShow:!0,timeTable:n,train_code:e.train_code}})})).catch((function(){}))}},showPayDetailHandler:function(){var t=this.data.payDetail;t.isShowPayDetal||c.default.moduleClick("b_midyvq3l"),t.isShowPayDetal=!t.isShowPayDetal,this.setData({payDetail:t})},timeTableHandler:function(){var t=this.data.timeTable;t.isShow=!t.isShow,this.setData({timeTable:t})},onUnload:function(){"traffic_order_list"===this.data.fromSource&&l.default.emit("traffic_reopen_order_list")}}),m);
},{isPage:true,isComponent:true,currentFile:'train/pages/order-view/index.js'});require("train/pages/order-view/index.js");