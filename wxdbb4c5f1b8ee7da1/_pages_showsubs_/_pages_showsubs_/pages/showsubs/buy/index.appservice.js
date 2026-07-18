$gwx14_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_22 || [];
function gz$gwx14_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-content-wrapper'])
Z([[7],[3,'projectInfo']])
Z([[7],[3,'joinTxt']])
Z(z[1])
Z([[7],[3,'showInfo']])
Z([[7],[3,'ticketInfo']])
Z([3,'handleBuyNumberChange'])
Z([3,'handleJoinTxtChange'])
Z([3,'join-ticket-number'])
Z([[2,'&&'],[[7],[3,'projectInfo']],[[6],[[7],[3,'projectInfo']],[3,'saleType']]])
Z(z[4])
Z(z[5])
Z([[7],[3,'buyAmount']])
Z([[2,'&&'],[[7],[3,'discountList']],[[6],[[7],[3,'discountList']],[3,'length']]])
Z([3,'box-card min-box-padding'])
Z([[7],[3,'discountMoney']])
Z([3,'updatePayAmount'])
Z([3,'price-cell-list'])
Z([3,'price-cell-item-wrapper'])
Z([[7],[3,'priceCellPayload']])
Z([[7],[3,'selectedFetchTicketWay']])
Z([3,'real-name-list'])
Z([[7],[3,'isGameProject']])
Z([[7],[3,'realNameQueryParams']])
Z([[7],[3,'buyTicketNumber']])
Z([[7],[3,'totalOriginalTicketPrice']])
Z([3,'show-yoda-component'])
Z([[2,'&&'],[[7],[3,'showCrowdedModal']],[[7],[3,'limitObject']]])
Z([[6],[[7],[3,'limitObject']],[3,'limitBackGroundImage']])
Z([3,'closeLimit'])
Z([[6],[[7],[3,'limitObject']],[3,'limitText']])
Z([[6],[[7],[3,'imitObject']],[3,'limitInterval']])
Z([[7],[3,'isShowCrowdedToast']])
Z([[6],[[7],[3,'limitObject']],[3,'hasLimitLayout']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_22=true;
var x=['./pages/showsubs/buy/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_22_1()
var bGI=e_[x[0]].j
var xII=_n('view')
_rz(z,xII,'class',0,e,s,gg)
var oJI=_v()
_(xII,oJI)
if(_oz(z,1,e,s,gg)){oJI.wxVkey=1
var cLI=_mz(z,'buy-info',['joinTxt',2,'projectInfo',1,'showInfo',2,'ticketInfo',3],[],e,s,gg)
_(oJI,cLI)
}
var hMI=_mz(z,'join-ticket-number',['bind:input',6,'bind:join-txt-change',1,'id',2,'saleType',3,'showInfo',4,'ticketInfo',5,'value',6],[],e,s,gg)
var oNI=_v()
_(hMI,oNI)
if(_oz(z,13,e,s,gg)){oNI.wxVkey=1
}
oNI.wxXCkey=1
_(xII,hMI)
var cOI=_n('view')
_rz(z,cOI,'class',14,e,s,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,15,e,s,gg)){oPI.wxVkey=1
}
var lQI=_mz(z,'price-cell-list',['bindupdatePayAmount',16,'id',1,'priceCellItemWrapper',2,'priceCellPayload',3],[],e,s,gg)
_(cOI,lQI)
oPI.wxXCkey=1
_(xII,cOI)
var aRI=_mz(z,'real-name-list',['fetchTicketType',20,'id',1,'isGameProject',2,'realNameQueryParams',3,'ticketNumber',4],[],e,s,gg)
_(xII,aRI)
var fKI=_v()
_(xII,fKI)
if(_oz(z,25,e,s,gg)){fKI.wxVkey=1
}
oJI.wxXCkey=1
oJI.wxXCkey=3
fKI.wxXCkey=1
_(r,xII)
var tSI=_n('show-yoda')
_rz(z,tSI,'id',26,e,s,gg)
_(r,tSI)
var oHI=_v()
_(r,oHI)
if(_oz(z,27,e,s,gg)){oHI.wxVkey=1
var eTI=_mz(z,'crowded-toast',['bgUrl',28,'bind:close',1,'content',2,'count',3,'show',4,'type',5],[],e,s,gg)
_(oHI,eTI)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oHI.wxXCkey=1
oHI.wxXCkey=3
bGI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/buy/index.wxml'] = [$gwx14_XC_22, './pages/showsubs/buy/index.wxml'];else __wxAppCode__['pages/showsubs/buy/index.wxml'] = $gwx14_XC_22( './pages/showsubs/buy/index.wxml' );
	;__wxRoute = "pages/showsubs/buy/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/buy/index.js";define("pages/showsubs/buy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(o,a){try{var i=t[o](a),c=i.value}catch(e){return void r(e)}if(!i.done)return Promise.resolve(c).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(c)}("next")}))}}var t,r=require("../../../components/yoda-sdk/modules/utils/rohr-1.0.1"),n=(t=r)&&t.__esModule?t:{default:t},o=require("../order/utils"),a=require("../../../config/wallet"),i=require("../../../scripts/show/utils"),c=require("../../../scripts/store"),s=getApp();n.default.i(102e3),s.MoviePage({val_cid:"c_EIA9h",data:{projectInfo:null,showInfo:null,ticketInfo:null,selectedFetchTicketWay:null,fetchWayList:[],recipientName:"",userPhone:"",ticketTotalPrice:0,buyAmount:0,seatsSignature:[],isOrderSubmiting:!1,showCrowdedModal:!1,payAmount:0,limitObject:null,realNameQueryParams:null,isGameProject:!1,discountList:[],joinTxt:""},onLoad:function(){this.getBuyInfo(),this.getUserPhone()},getBuyInfo:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,o,a,i,u,d,l,p,f,h,m,w,x,y;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=c.get("buyInfo")){e.next=3;break}return e.abrupt("return");case 3:return n=r.projectInfo.performanceId,o=r.showInfo,a=r.ticketInfo,i=r.buyAmount,u=r.ticketTotalPrice,e.next=6,s.request().get("/maoyansh/myshow/ajax/tx/project/base/"+n+";l=c").end().then((function(e){return e.body}));case 6:if(d=e.sent,l=d.code,p=d.data,f=d.msg,200===l){e.next=13;break}return wx.showToast({title:f,icon:"none",duration:3e3}),e.abrupt("return");case 13:h={projectId:p.performanceId,showId:o.showId,tpId:a.tpId},m=a.sellPrice,w=a.ticketPrice,x=[],m<w&&(x=[{labelTxt:"折扣",contentTxt:"原价 "+w+" 元，折扣价 "+m+" 元"}]),y=14===p.categoryId,t.setData({projectInfo:p,showInfo:o,ticketInfo:a,ticketTotalPrice:u,realNameQueryParams:h,discountList:x,isGameProject:y},(function(){t.handleBuyNumberChange({detail:i})})),t.getFetchWayList();case 20:case"end":return e.stop()}}),e,t)})))()},getUserPhone:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.request().get("/maoyansh/myshow/ajax/user/mobileNo").end().then((function(e){return e.body}));case 2:return r=e.sent,n=r.code,o=r.data,200===n&&o&&t.setData({userPhone:o}),e.abrupt("return",{code:n});case 7:case"end":return e.stop()}}),e,t)})))()},updatePayAmount:function(e){var t=(e.detail||{}).calPrice;this.setData({payAmount:t})},handleBuyNumberChange:function(e){var t=e.detail,r=this.data,n=r.projectInfo,o=r.showInfo,a=r.ticketInfo;if(n&&o&&a){var i=a.set?a.setNum*t:t,c=+(a.sellPrice*t).toFixed(2),s=0,u=0;a.sellPrice<a.ticketPrice&&(u=+((s=+(a.ticketPrice*t).toFixed(2))-c).toFixed(2));var d={performanceId:n.performanceId,orderAmount:c,categoryId:n.categoryId,tpId:a.tpId,skuItems:[{skuId:a.salesPlanId,count:t}]};this.setData({priceCellPayload:d,buyTicketNumber:i,totalTicketPrice:c,totalOriginalTicketPrice:s,discountMoney:u,buyAmount:t,payAmount:c})}},getFetchWayList:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,o,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.request().get("/maoyansh/myshow/ajax/tx/performance/show/salesplan/"+t.data.ticketInfo.salesPlanId+"/fetchTicketMethods").end().then((function(e){return e.body}));case 2:return r=e.sent,n=r.code,o=r.data,200===n&&(a=o||[],t.setData({fetchWayList:a,selectedFetchTicketWay:a.find((function(e){return 5===e.fetchType}))})),e.abrupt("return",{code:n});case 7:case"end":return e.stop()}}),e,t)})))()},createOrderPayload:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,n,o,a,i,c,u,d,l,p,f,h,m,w,x,y;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,r=t.data,n=r.userPhone,o=r.selectedFetchTicketWay,a=r.recipientName,i=r.projectInfo,c=r.showInfo,u=r.ticketInfo,d=r.buyAmount,l=r.totalTicketPrice,o||wx.showToast({title:"请选择取票方式",icon:"none",duration:3e3}),a){e.next=6;break}throw wx.showToast({title:"请填写购票人",icon:"none",duration:3e3}),new Error("请填写购票人");case 6:if(n){e.next=9;break}throw wx.showToast({title:"请填写购票人手机号",icon:"none",duration:3e3}),new Error("请填写购票人手机号");case 9:if(p=(s.$location.city||{}).id||1,f={sellChannel:7,dpCityId:p,performanceId:i.performanceId,showId:c.showId,tpId:u.tpId,salesPlanId:u.salesPlanId,salesPlanSupplyPrice:u.supplierPrice,salesPlanSellPrice:u.sellPrice,salesPlanCount:d,totalPrice:l,fetchTicketWayId:o.fetchTicketWayId,userMobileNo:n,recipientMobile:n,recipientName:a,clientPlatform:4,clientVersion:getApp().$systemInfo.version},h=t.selectComponent("#real-name-list"),!i.needRealName||!h){e.next=18;break}return f.needRealName=!0,e.next=16,h.getSelectedList();case 16:m=e.sent,f.realNameUserVOList=JSON.stringify(m);case 18:return(w=t.selectComponent("#price-cell-list"))&&((x=w.getSelectedBalanceCard())&&(f.accountType=x.accountType),(y=w.getSelectedCoupon())&&(f.couponGroupId=y.couponGroupId,f.couponId=y.couponId,f.source=y.source,y&&y.main&&(f.couponId=y.main.couponId,f.source=y.main.source))),e.next=22,s.uuid();case 22:return f.uuid=e.sent,e.abrupt("return",f);case 26:return e.prev=26,e.t0=e.catch(0),e.abrupt("return",null);case 29:case"end":return e.stop()}}),e,t,[[0,26]])})))()},submitOrder:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,o,i,u,d,l,p,f,h,m,w,x,y,g,I;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.createOrderPayload();case 2:if(r=e.sent){e.next=5;break}return e.abrupt("return");case 5:if(o=t.data.projectInfo,i=o.performanceId,!t.isOrderSubmiting){e.next=9;break}return e.abrupt("return");case 9:return t.isOrderSubmiting=!0,"https://wx.maoyan.com/maoyansh/myshow/ajax/tx/order",wx.showToast({icon:"loading",title:"正在支付...",mask:!0}),t.stats("b_kxoPe",{performance_id:r.performanceId,custom:{performance_id:r.performanceId}}),u=s.$location||{},d=u.city,l=u.locationCity,p=u.longitude,f=u.latitude,h=s.$user||{},m={wxOpenId:h.openId||"",wxAppId:a.appid,lng:p,lat:f,_token:encodeURIComponent(n.default.r()),scene:s.scene},e.prev=16,e.next=19,s.request().post("https://wx.maoyan.com/maoyansh/myshow/ajax/tx/order").query(m).send(r).end().then((function(e){return e.body}));case 19:if(w=e.sent,x=w.code,y=w.data,g=w.msg,wx.hideToast(),!t.setLimitObject(x,y)){e.next=26;break}return e.abrupt("return");case 26:200==x?(t.payOrder(y,0===r.totalPrice),t.stats("order","b_2iag0in1",{order_id:y,city_id:(d||{}).id||0,gcity_id:(l||{}).id||0})):301===x?c.get("show-orderid-"+y)?wx.showModal({title:"温馨提示",content:"该演出您已有一笔订单处理中，请稍后重试",cancelText:"好的",confirmText:"查看订单",success:function(e){e.confirm&&s.goto("/pages/showsubs/order/detail?id="+y)}}):wx.showModal({title:"温馨提示",content:"您已有一笔待支付订单，您可现在支付或取消原订单。",cancelColor:"#007AFF",cancelText:"取消支付",confirmColor:"#F03D37",confirmText:"立即支付",success:function(e){e.confirm?s.goto("/pages/showsubs/order/detail?id="+y):t.cancelOrder(y)}}):8307===x?wx.showModal({title:"温馨提示",content:g||"若3次取消订单，将在30分钟内无法购票哦~",cancelColor:"#007AFF",cancelText:"取消支付",confirmColor:"#F03D37",confirmText:"立即支付",success:function(e){e.confirm?t.payOrder(y):t.cancelOrder(y)}}):444===x?(t.stats("movie_2ndtktww"),t.selectComponent("#show-yoda-component").checkYoda(i,(function(){t.submitOrder()}))):4009===x?((I=t.selectComponent("join-ticket-number"))&&I.getShowJointDetail(),wx.showToast({title:g||"喵～出错了",icon:"none",duration:3e3})):wx.showToast({title:g||"喵～出错了",icon:"none",duration:3e3}),e.next=32;break;case 29:e.prev=29,e.t0=e.catch(16),wx.hideToast();case 32:return e.prev=32,t.isOrderSubmiting=!1,e.finish(32);case 35:case"end":return e.stop()}}),e,t,[[16,29,32,35]])})))()},payOrder:function(e){var t=this;if(arguments.length>1&&void 0!==arguments[1]&&arguments[1])return wx.showToast({icon:"loading",title:"正在支付...",mask:!0}),void setTimeout((function(){t.payAjax(e)}),2e3);this.payAjax(e).then((function(){s.goto("/pages/showsubs/order/detail?id="+e+"&fromPay=1")})).catch((function(r){r.errMsg&&"requestPayment:fail cancel"!=r.errMsg&&(r.message="核心业务-演出确认订单页请求微信支付错误-"+r.errMsg,r.data={orderId:e},t.reportError(r))}))},payAjax:function(t){var r=this;return e(regeneratorRuntime.mark((function e(){var n,c,u,d,l,p,f,h,m,w,x;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,s.uuid();case 2:if(n=e.sent,c="",u="",!["1184","1195","1216","1175","1176","1177","1184","1195","1208"].includes(String(s.scene))){e.next=10;break}return e.next=8,(0,i.checkBeforeAddOrder)();case 8:(c=e.sent)&&(u=s.scene);case 10:return d=s.$user||{},e.next=13,s.request().post("/myshow/ajax/tx/prePay/"+t).host("showApi").query({wxOpenId:d.openId,uuid:n,wxAppId:a.appid,version:"1.0.0",clientVersion:"1.0.0",scene:u,traceId:c}).end().then((function(e){return e.body}));case 13:if(l=e.sent,p=l.data,f=l.code,h=l.msg,wx.hideToast(),200===f){e.next=21;break}return wx.showToast({icon:"none",title:h}),e.abrupt("return");case 21:if(m=p.needRedirect,r.updatePriceCellList(),!m){e.next=26;break}return wx.redirectTo({url:"/pages/showsubs/order/detail?id="+t+"&fromPay=1"}),e.abrupt("return");case 26:try{w=(s.$location.city||{}).id||1,r.stats("pay","b_w047f3uw",{order_id:t,city_id:w,gcity_id:w})}catch(e){}if(x=JSON.parse(p.payUrl),!c){e.next=30;break}return e.abrupt("return",(0,o.wx2promise)(wx.requestOrderPayment,x));case 30:return e.abrupt("return",(0,o.wx2promise)(wx.requestPayment,x));case 31:case"end":return e.stop()}}),e,r)})))()},cancelOrder:function(t){var r=this;return e(regeneratorRuntime.mark((function e(){var n,o;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"取消中..."}),e.prev=1,e.next=4,s.request().post("/myshow/ajax/tx/order/cancel/"+t+"?cancelReasonCode=2").host("showApi").end().then((function(e){return e.body}));case 4:n=e.sent,o=n.code,wx.showToast({title:200===o?"原订单取消成功":"原订单取消失败",icon:"none",duration:3e3});case 7:return e.prev=7,wx.hideLoading(),e.finish(7);case 10:case"end":return e.stop()}}),e,r,[[1,,7,10]])})))()},setLimitObject:function(e,t){return!1},closeLimit:function(){this.setData({showCrowdedModal:!1})},onInput:function(e){var t=e.currentTarget.dataset.key;this.data[t]=e.detail.value,this.setData(function(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}({},t,e.detail.value))},updatePriceCellList:function(){try{this.selectComponent("#price-cell-list").fetchPriceCellList()}catch(e){}},handleJoinTxtChange:function(e){this.setData({joinTxt:e.detail||""})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/buy/index.js'});require("pages/showsubs/buy/index.js");