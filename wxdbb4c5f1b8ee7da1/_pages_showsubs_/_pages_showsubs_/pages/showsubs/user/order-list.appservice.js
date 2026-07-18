$gwx14_XC_159=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_159 || [];
function gz$gwx14_XC_159_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_159_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_159_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_159_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fetch'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'index'])
Z([[7],[3,'tabArr']])
Z(z[4])
Z([3,'clickTab'])
Z([a,[3,'order-tab-item head-item'],[[7],[3,'index']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'activeTab']],[[6],[[7],[3,'item']],[3,'index']]],[1,'item-active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([a,[3,'tab-'],z[8][2]])
Z(z[10])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'orders']],[3,'length']]]],[[2,'==='],[[7],[3,'activeTab']],[1,1]]])
Z([3,'order-detail'])
Z([3,''])
Z([3,'order'])
Z([[7],[3,'orders']])
Z([3,'myOrderId'])
Z([3,'cancelCallback'])
Z([3,'closeCallback'])
Z([3,'payCallback'])
Z([[7],[3,'order']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'paging']],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]]],[[2,'>'],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]])
Z([3,'goSearch'])
Z([3,'search'])
Z([[2,'&&'],[[2,'!'],[[2,'!'],[[6],[[7],[3,'orders']],[3,'length']]]],[[2,'==='],[[7],[3,'activeTab']],[1,2]]])
Z([3,'saveCountDownTimer'])
Z([3,'onCountDownEnd'])
Z([3,'onDelOrderSuccess'])
Z([[7],[3,'bizOrderTypes']])
Z(z[17])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'ordersLoading']]],[[2,'!'],[[6],[[7],[3,'orders']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]]],[[2,'!=='],[[7],[3,'activeTab']],[1,2]]])
Z(z[24])
Z(z[25])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'ordersLoading']]],[[2,'!'],[[6],[[7],[3,'orders']],[3,'length']]]],[[2,'!'],[[6],[[7],[3,'paging']],[3,'hasMore']]]],[[2,'==='],[[7],[3,'activeTab']],[1,2]]])
Z([[7],[3,'errorTips']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_159_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_159_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_159=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_159=true;
var x=['./pages/showsubs/user/order-list.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_159_1()
var oHAC=e_[x[0]].j
var eLAC=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,eLAC)
var bMAC=_v()
_(r,bMAC)
var oNAC=function(oPAC,xOAC,fQAC,gg){
var hSAC=_mz(z,'view',['bindtap',7,'class',1,'data-index',2,'data-name',3,'id',4],[],oPAC,xOAC,gg)
var oTAC=_v()
_(hSAC,oTAC)
if(_oz(z,12,oPAC,xOAC,gg)){oTAC.wxVkey=1
}
oTAC.wxXCkey=1
_(fQAC,hSAC)
return fQAC
}
bMAC.wxXCkey=2
_2z(z,5,oNAC,e,s,gg,bMAC,'item','index','index')
var lIAC=_v()
_(r,lIAC)
if(_oz(z,13,e,s,gg)){lIAC.wxVkey=1
var cUAC=_n('view')
_rz(z,cUAC,'class',14,e,s,gg)
var oVAC=_n('view')
_rz(z,oVAC,'class',15,e,s,gg)
var aXAC=_v()
_(oVAC,aXAC)
var tYAC=function(b1AC,eZAC,o2AC,gg){
var o4AC=_mz(z,'order-list-item',['bind:cancel',19,'bind:close',1,'bind:success',2,'order',3],[],b1AC,eZAC,gg)
_(o2AC,o4AC)
return o2AC
}
aXAC.wxXCkey=4
_2z(z,17,tYAC,e,s,gg,aXAC,'order','index','myOrderId')
var lWAC=_v()
_(oVAC,lWAC)
if(_oz(z,23,e,s,gg)){lWAC.wxVkey=1
}
lWAC.wxXCkey=1
_(cUAC,oVAC)
var f5AC=_mz(z,'view',['bindtap',24,'class',1],[],e,s,gg)
var c6AC=_n('search')
_(f5AC,c6AC)
_(cUAC,f5AC)
_(lIAC,cUAC)
}
var aJAC=_v()
_(r,aJAC)
if(_oz(z,26,e,s,gg)){aJAC.wxVkey=1
var h7AC=_mz(z,'secretroom-order-list',['bind:countDownBegin',27,'bind:countDownEnd',1,'bind:delOrderSuccess',2,'bizOrderTypes',3,'orders',4],[],e,s,gg)
_(aJAC,h7AC)
}
else if(_oz(z,32,e,s,gg)){aJAC.wxVkey=2
var o8AC=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
var c9AC=_n('search')
_(o8AC,c9AC)
_(aJAC,o8AC)
}
else if(_oz(z,35,e,s,gg)){aJAC.wxVkey=3
}
var tKAC=_v()
_(r,tKAC)
if(_oz(z,36,e,s,gg)){tKAC.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
lIAC.wxXCkey=1
lIAC.wxXCkey=3
aJAC.wxXCkey=1
aJAC.wxXCkey=3
aJAC.wxXCkey=3
tKAC.wxXCkey=1
oHAC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_159";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_159();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/user/order-list.wxml'] = [$gwx14_XC_159, './pages/showsubs/user/order-list.wxml'];else __wxAppCode__['pages/showsubs/user/order-list.wxml'] = $gwx14_XC_159( './pages/showsubs/user/order-list.wxml' );
	;__wxRoute = "pages/showsubs/user/order-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/user/order-list.js";define("pages/showsubs/user/order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function t(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function o(a,n){try{var s=r[a](n),i=s.value}catch(e){return void t(e)}if(!s.done)return Promise.resolve(i).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(i)}("next")}))}}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},a=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o])}return e},n=function(e,r){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,r){var t=[],o=!0,a=!1,n=void 0;try{for(var s,i=e[Symbol.iterator]();!(o=(s=i.next()).done)&&(t.push(s.value),!r||t.length!==r);o=!0);}catch(e){a=!0,n=e}finally{try{!o&&i.return&&i.return()}finally{if(a)throw n}}return t}(e,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")},s=e(require("../../../scripts/show/user")),i=e(require("../../../scripts/store")),c=require("../../../config/wallet"),d=require("./utils"),u=e(require("../order/groupOrderInfo")),l=require("../../../scripts/show/utils"),p=getApp(),h={1:["待支付","orange","waiting"],2:["支付成功","orange","waiting"],3:["支付成功","orange","waiting"],4:["购买成功","","success"],41:["预订成功","","success"],42:["预售中，待出票","orange","waiting"],43:["待发货","orange","waiting"],5:["订单已消费","","success"],6:["购买失败","red","clear"],61:["预订失败","red","clear"],62:["出票中","orange","waiting"],63:["已出票","","success"],64:["已发货","","success"],65:["已收货","","success"],66:["已取票","","success"],7:["退款中","orange","waiting"],8:["已退款","","success"],9:["退款失败","red","clear"],10:["支付超时","red","warn"],11:["交易关闭","grey","clear"],12:["支付成功","","success"],13:["待使用","","success"]},f={1:"",2:"等待配送",3:"快递配送中",4:"已收货"},g={GROUP_BUYING:22,REFUND_REVIEW_FAILED:17,REFUND_REVIEWING:16,REFUND_FAILED:11,REFUND_SUCCESS:10,REFUNDING:9,CANCELED:8,CONSUMED:6,CONSUMED_TWO:5,BOOK_SUCCESS:4,ORDER_PROCESSING:3,ORDER_TO_TAKE:2,WAIT_TO_PAY:1,UNKNOWN:0},y=1,m=2;p.MoviePage({val_cid:"c_movie_gu13o20k",data:{orders:[],countdown:"",fetchKey:"orders",ordersLoading:!1,paging:{pageNo:0,hasMore:!1},orderListType:null,isGroupOrders:!1,exception:{type:0},inited:!1,tabArr:[{name:"演出",index:1},{name:"玩乐",index:2}],activeTab:1,orderTypes:"43,44,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,77",bizOrderTypes:{}},onLoad:function(){var e=this,r=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return t(regeneratorRuntime.mark((function t(){var o,a,n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=1,"secret"===r.tab&&(o=m),e.countdowns={},a=r.orderType||null,n=parseInt(a,10),e.setData({user:(0,s.default)(p.$user)||{},orderListType:Number.isNaN(n)?null:n,options:r,inited:!0,activeTab:o}),3===e.data.orderListType&&p.title("拼团订单"),e.bounce=0,t.next=10,e.fetchOrderType();case 10:e.onPullDownRefresh();case 11:case"end":return t.stop()}}),t,e)})))()},onShow:function(){var e=this.data.activeTab;this.data.inited||e===m||(this.data.hasMore=!0,this.fetch(1),this.setData({inited:!0,hasMore:!0}))},onHide:function(){this.setData({inited:!1})},onUnload:function(){this.clearAllCountdowns()},clearCountdownsById:function(e){clearInterval(this.countdowns[e])},clearAllCountdowns:function(){for(var e=Object.keys(this.countdowns),r=0;r<e.length;r++){var t=e[r];this.clearCountdownsById(t)}},onPullDownRefresh:function(){this.fetch(1,!0)},onReachBottom:function(){this.fetch()},onDelOrderSuccess:function(){this.fetch(1,!0)},fetch:function(e,r){var t=this.data.activeTab;t===y?this.fetchShowOrder(e,r):t===m&&this.fetchSecretRoomOrder(e,r)},fetchShowOrder:function(e,r){var t=this,o=this.data,a=o.paging,s=a.hasMore,c=a.pageNo,d=o.orders;if(e||!this.data.ordersLoading&&s){e&&(c=0),this.setData({exception:{type:0},ordersLoading:!0});var l={pageNo:c+1,pageSize:10,wxOpenId:this.data.user.openId,needCouponPackageOrder:!0,startCreateTime:0!==c&&d&&d.length>0?d[d.length-1].createTime:Date.now()};return this.data.orderListType&&(l.skuPool=this.data.orderListType),p.request().config({loading:1}).get("/myshow/ajax/tx/order/list").host("showApi").query(l).end().then((function(o){var a=o.body,s=a.data,c=a.paging,d=a.attrMaps;if(t.setData({ordersLoading:!1}),s&&s.length){var l=d.serverTime,p=new Date-l,g=s.map((function(e){var r="show-orderid-"+e.orderId,o=i.default.get(r);if(1===e.statusForList&&o&&(e.statusForList=2,e.statusDesc=2!==e.orderDetailPageType?"待出票":"支付成功，订单确认中"),e.mistiming=p,e.statusForList&&h[e.statusForList]){var a=n(h[e.statusForList],3);e.colorType=a[1],e.iconType=a[2],2!==e.orderDetailPageType&&(e.statusDesc=h[e.statusForList][0])}var s=2===(e.deliveryVO||{}).fetchType;2!==e.orderDetailPageType&&s&&(4==e.statusForList||41==e.statusForList)&&f[e.deliverStatus]&&(e.statusDesc+=","+f[e.deliverStatus]);var c=e.skuPool,d=e.assembleInfoVO,l=e.payStatus,g=e.refundStatus,y=e.ticketStatus,m=e.onSaleStatus;return c&&3===c&&(e.groupInfo=(0,u.default)(d,l,g,y,m)),e.couponPackageOrder?(e.performanceName=e.title,e.totalPrice=e.paymentAmount):2===e.orderDetailPageType?e.orderDetailUrl="/pages/showsubs/order/v2/detail?id="+e.orderId:e.orderDetailUrl="/pages/showsubs/order/detail?id="+e.orderId+"&orderDetailPageType="+(e.orderDetailPageType?e.orderDetailPageType:""),t.stats("view","b_movie_9u1irc4e_mv"),e}));t.data.fetchMore=c&&!!c.hasMore,r?t.setData({paging:c,orders:[]},(function(){t.setData({paging:c,orders:e?g:t.data.orders.concat(g)})})):t.setData({paging:c,orders:e?g:t.data.orders.concat(g)})}return s})).catch((function(e){e&&"networkError"===e.errType&&t.setData({exception:{type:2}})}))}},getNeedQrCodeProjectIds:function(e){return new Promise((function(r){p.request().post("/im/need/qrCodeProjectIds").header({"content-type":"application/json"}).send(e).proxyhost("imMini").end().then((function(e){var t=e.body.data;r(Array.isArray(t)?t:[])})).catch((function(){r([])}))}))},fetchOrderType:function(){var e=this,r={channelId:p.channelId,version_name:p.version.split("wallet-v")[1],clientType:p.clientType,uuid:p.$uuidV2};return p.request().config({loading:1}).get("/ordercenter/v2/orderTypes.json").query(r).header({token:p.$user.token}).host("api").ta().end().then(function(){var r=t(regeneratorRuntime.mark((function r(t){var o=t.body.data;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o&&o.reskTypes&&e.setData({orderTypes:o.reskTypes,bizOrderTypes:o.bizTypes}),r.abrupt("return",o);case 2:case"end":return r.stop()}}),r,e)})));return function(e){return r.apply(this,arguments)}}()).catch((function(r){r&&"networkError"===r.errType?e.setData({exception:{type:2}}):e.setData({ordersLoading:!1})}))},fetchSecretRoomOrder:function(e,r){var o=this,n=this.data,s=n.paging,i=s.hasMore,c=s.pageNo,d=n.orderTypes;if(e||!this.data.ordersLoading&&i){e&&(c=0),this.setData({exception:{type:0},ordersLoading:!0});var u={orderTypes:d,pageNo:c+1,pageSize:10,clientType:p.clientType,channelId:p.channelId,version_name:p.version.split("wallet-v")[1]};return p.request().config({loading:1}).get("/ordercenter/v2/allOrders.json").query(u).header({token:p.$user.token}).host("api").ta().end().then(function(){var n=t(regeneratorRuntime.mark((function t(n){var s,i,c,d,l,p=n.body.data;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!p||!p.length){t.next=12;break}return s=Array.isArray(p)?p.map((function(e){return e.orderId})):[],t.next=4,o.getNeedQrCodeProjectIds(s);case 4:i=t.sent,c=p.map((function(e){var r=!(!e.orderStatus||!e.orderStatus.value)&&[g.BOOK_SUCCESS,g.CONSUMED,g.REFUNDING,g.REFUND_FAILED,g.REFUND_REVIEWING,g.REFUND_REVIEW_FAILED,g.GROUP_BUYING,g.CONSUMED_TWO].includes(e.orderStatus.value);return a({},e,{showGroup:!(!i.length||!p.length)&&i.includes(e.orderId)&&r})})),d=10===(c&&c.length),l=void 0,r?(l=1,o.setData({orders:[]},(function(){o.setData({orders:e?c:o.data.orders.concat(c),ordersLoading:!1,paging:{hasMore:d,pageNo:l}})}))):(l=u.pageNo,o.setData({orders:e?c:o.data.orders.concat(c),ordersLoading:!1,paging:{hasMore:d,pageNo:l}})),t.next=13;break;case 12:o.setData({ordersLoading:!1,paging:{hasMore:!1,pageNo:u.pageNo}});case 13:return t.abrupt("return",p);case 14:case"end":return t.stop()}}),t,o)})));return function(e){return n.apply(this,arguments)}}()).catch((function(e){e&&"networkError"===e.errType?o.setData({exception:{type:2}}):o.setData({ordersLoading:!1})}))}},phonecall:function(){wx.showModal({title:"联系客服",content:"立即拨打客服 1010-5335",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"10105335"})}})},showTip:function(e){var r=this;this.setData({errorTips:e}),setTimeout((function(){return r.setData({errorTips:!1})}),3e3)},closeCallback:function(e){this.fetch(1)},payCallback:function(e){var r=e.detail,t="",a=void 0;if("object"===(void 0===r?"undefined":o(r))){if(t=r.orderId,a=r.order?r.order.orderDetailPageType:"",34==(r.order||{}).sellChannel)return void wx.showToast({title:"请前往“美团app-我的-订单”完成付款",icon:"none"})}else t=r;var n={currentTarget:{dataset:{id:t,orderDetailPageType:a}}};this.pay(n)},pay:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var o,a,n,i,u;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o=e.currentTarget.dataset,a=o.id,n=o.orderDetailPageType,i="",u="",!["1184","1195","1216","1175","1176","1177","1184","1195","1208"].includes(String(p.scene))){t.next=8;break}return t.next=6,(0,l.checkBeforeAddOrder)();case 6:(i=t.sent)&&(u=p.scene);case 8:p.uuid().then((function(e){r.user=(0,s.default)(p.$user)||{},r.setData({user:p.$user}),p.request().post("/myshow/ajax/tx/prePay/"+a).host("showApi").query({wxOpenId:r.user.openId,userType:r.user.type,uuid:e,wxAppId:c.appid,version:"1.0.0",clientVersion:"1.0.0",deviceInfoByQQ:JSON.stringify({identityInfo:{appid:c.appid,openid:r.data.user.openId},user_type:"wx"}),scene:u,traceId:i}).end().then((function(e){return e.body})).then((function(e){var r=e.data,t=e.code,o=e.msg;if(200!==t)throw new Error("预支付接口失败：orderId"+a+","+o);var n=JSON.parse(r.payUrl);return i?(0,d.wx2promise)(wx.requestOrderPayment,n):(0,d.wx2promise)(wx.requestPayment,n)})).then((function(e){var t;t=2===n?"/pages/showsubs/order/v2/detail?id="+a+"&isPaid=true":"/pages/showsubs/order/detail?id="+a+"&isPaid=true&orderDetailPageType="+(n||""),wx.redirectTo({url:t}),r.stats("pay","b_movie_epv3assx_mc",{order_id:r.data.orderId||a})})).catch((function(e){e.errMsg=e.errMsg||"",r.showTip(/cancel$/.test(e.errMsg)?"支付取消":"支付失败"),e.errMsg&&"requestPayment:fail cancel"!=e.errMsg&&(e.message="核心业务-演出确认订单页请求微信支付错误-"+e.errMsg,e.data={orderId:a},r.reportError(e))}))}));case 9:case"end":return t.stop()}}),t,r)})))()},cancelCallback:function(e){var r={currentTarget:{dataset:{id:e.detail}}};this.cancel(r)},cancel:function(e){var r=e.currentTarget.dataset.id,t=this;wx.showModal({title:"是否取消订单?",content:"订单取消后将自动关闭",confirmText:"取消订单",cancelText:"保留",success:function(e){e.confirm&&t.setOrderToCancel(r)}})},setOrderToCancel:function(e){var o=this;return t(regeneratorRuntime.mark((function t(){var n,s,i,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.cancelOrder(e);case 2:t.sent&&(n=o.data.orders,s=n.findIndex((function(r){return r.orderId===e})),(i=n[s]).statusForList=11,n[s]=a({},i),c=[].concat(r(n)),o.setData({orders:c}));case 4:case"end":return t.stop()}}),t,o)})))()},cancelOrder:function(e){var r=this,t=this.data.user;return wx.showToast({icon:"loading",title:"正在取消原订单..."}),p.request().post("/myshow/ajax/tx/order/cancel/"+e).host("showApi").query({token:t.token,userType:t.type,sellChannel:7,cancelReasonCode:2}).end().then((function(e){return 200===e.body.code?(wx.hideToast(),r.showTip("取消成功"),!0):(6009===e.body.code?(wx.hideToast(),r.showTip(e.body.msg),setTimeout((function(){r.fetch(1)}),2e3)):r.showTip("订单取消失败"),!1)})).catch((function(e){return!1}))},naviToHomePage:function(){p.goto("/pages/show/index/index")},navToPlayPage:function(e){var r=e.currentTarget.dataset.page_type;p.goto("/pages/mtentry/home"),this.setTag("movie",function(e,r,t){return r in e?Object.defineProperty(e,r,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[r]=t,e}({},this.val_cid,{bid:"b_movie_tfsa27zi_mc"})),this.stats("b_movie_tfsa27zi_mc",{custom:{page_type:r}})},onTapAvatar:function(e){var r=this;++this.bounce>5&&p.goto("/pages/user/about"),setTimeout((function(){return r.bounce=0}),1e3)},goSearch:function(){p.goto("/pages/showsubs/user/search-order"),this.goSearchClickStats()},statsHandler:function(e,r){var t=this,o={orderItemTapStats:function(e){t.stats("b_movie_gtmar15y_mc",e)},goSearchClickStats:function(){t.stats("b_movie_w7quz2r8_mc")}}[e];if(o)try{o(r)}catch(e){}},orderItemTapStats:function(e){var r=e.currentTarget.dataset.orderId;this.statsHandler("orderItemTapStats",{orderId:r})},goSearchClickStats:function(){this.statsHandler("goSearchClickStats")},scrollToTop:function(){wx.pageScrollTo&&wx.pageScrollTo({scrollTop:p.rpx2px(0),duration:0})},clickTab:function(e){var r=this,t=e.currentTarget.dataset.index,o=this.data.activeTab,a=void 0;t!==o&&(2===t&&this.viewReport(),2===o?(this.clearAllSecretRoomTimer(),a="show"):a="secretroom",this.stats("b_movie_3g040jkc_mc",{custom:{type:a},type:a}),this.setData({activeTab:t,paging:{pageNo:0,hasMore:!1},orders:[]},(function(){r.onPullDownRefresh()})),this.scrollToTop())},saveCountDownTimer:function(e){var r=e.detail,t=r.orderId,o=r.timer;this.secretroomOrderTimer||(this.secretroomOrderTimer={}),this.secretroomOrderTimer[t]&&this.clearSecretTimerById(t),this.secretroomOrderTimer[t]=o},clearSecretTimerById:function(e){var r=this.secretroomOrderTimer&&this.secretroomOrderTimer[e];clearInterval(r),delete this.secretroomOrderTimer[e]},clearAllSecretRoomTimer:function(){if(this.secretroomOrderTimer&&Object.keys(this.secretroomOrderTimer).length){for(var e=Object.keys(this.secretroomOrderTimer),r=0;r<e.length;r++)this.clearSecretTimerById([e[r]]);this.secretroomOrderTimer=null}},onCountDownEnd:function(e){var r=this,t=e.detail.orderId;this.clearSecretTimerById(t),setTimeout((function(){r.onPullDownRefresh()}),2e3)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/user/order-list.js'});require("pages/showsubs/user/order-list.js");