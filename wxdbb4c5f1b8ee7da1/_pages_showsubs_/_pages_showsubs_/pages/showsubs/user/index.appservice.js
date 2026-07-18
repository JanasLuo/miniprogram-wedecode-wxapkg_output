$gwx14_XC_158=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_158 || [];
function gz$gwx14_XC_158_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_158_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_158_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_158_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'fetch'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'page user'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'orders']],[3,'length']]]])
Z([3,'order'])
Z([[7],[3,'orders']])
Z([[6],[[7],[3,'order']],[3,'id']])
Z([[10],[[7],[3,'order']]])
Z(z[6])
Z([[2,'&&'],[[2,'!'],[[7],[3,'ordersLoading']]],[[2,'!'],[[6],[[7],[3,'orders']],[3,'length']]]])
Z([[7],[3,'errorTips']])
Z([3,'goSearch'])
Z([3,'search-order'])
Z([3,'search-button'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_158_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_158_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_158=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_158=true;
var x=['./pages/showsubs/user/index.wxml','/pages/showsubs/order/_order.wxml','/pages/showsubs/order/search-button.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_158_1()
var oV0B=e_[x[0]].i
var xW0B=e_[x[0]].j
_ai(oV0B,x[1],e_,x[0],1,1)
_ai(oV0B,x[2],e_,x[0],1,50)
var oX0B=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,oX0B)
var fY0B=_n('view')
_rz(z,fY0B,'class',4,e,s,gg)
var cZ0B=_v()
_(fY0B,cZ0B)
if(_oz(z,5,e,s,gg)){cZ0B.wxVkey=1
var o20B=_v()
_(cZ0B,o20B)
var c30B=function(l50B,o40B,a60B,gg){
var e80B=_v()
_(a60B,e80B)
var b90B=_oz(z,10,l50B,o40B,gg)
var o00B=_gd(x[0],b90B,e_,d_)
if(o00B){
var xAAC=_1z(z,9,l50B,o40B,gg) || {}
var cur_globalf=gg.f
e80B.wxXCkey=3
o00B(xAAC,xAAC,e80B,gg)
gg.f=cur_globalf
}
else _w(b90B,x[0],1,447)
return a60B
}
o20B.wxXCkey=2
_2z(z,7,c30B,e,s,gg,o20B,'order','index','{{ order.id }}')
}
else if(_oz(z,11,e,s,gg)){cZ0B.wxVkey=2
}
var h10B=_v()
_(fY0B,h10B)
if(_oz(z,12,e,s,gg)){h10B.wxVkey=1
}
cZ0B.wxXCkey=1
h10B.wxXCkey=1
_(r,fY0B)
var oBAC=_mz(z,'view',['catchtap',13,'class',1],[],e,s,gg)
var fCAC=_v()
_(oBAC,fCAC)
var cDAC=_oz(z,15,e,s,gg)
var hEAC=_gd(x[0],cDAC,e_,d_)
if(hEAC){
var oFAC={}
var cur_globalf=gg.f
fCAC.wxXCkey=3
hEAC(oFAC,oFAC,fCAC,gg)
gg.f=cur_globalf
}
else _w(cDAC,x[0],1,835)
_(r,oBAC)
_ic(x[3],e_,x[0],e,s,r,gg);
oV0B.pop()
oV0B.pop()
xW0B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_158";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_158();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/user/index.wxml'] = [$gwx14_XC_158, './pages/showsubs/user/index.wxml'];else __wxAppCode__['pages/showsubs/user/index.wxml'] = $gwx14_XC_158( './pages/showsubs/user/index.wxml' );
	;__wxRoute = "pages/showsubs/user/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/user/index.js";define("pages/showsubs/user/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function r(e){if(Array.isArray(e)){for(var r=0,t=Array(e.length);r<e.length;r++)t[r]=e[r];return t}return Array.from(e)}function t(e){return function(){var r=e.apply(this,arguments);return new Promise((function(e,t){return function n(o,a){try{var s=r[o](a),i=s.value}catch(e){return void t(e)}if(!s.done)return Promise.resolve(i).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(i)}("next")}))}}function n(e){var r=e-Date.now();return!(r<=0)&&Math.floor(r/1e3/60)+"分钟"+Math.floor(r/1e3)%60+"秒"}var o=function(e,r){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,r){var t=[],n=!0,o=!1,a=void 0;try{for(var s,i=e[Symbol.iterator]();!(n=(s=i.next()).done)&&(t.push(s.value),!r||t.length!==r);n=!0);}catch(e){o=!0,a=e}finally{try{!n&&i.return&&i.return()}finally{if(o)throw a}}return t}(e,r);throw new TypeError("Invalid attempt to destructure non-iterable instance")},a=e(require("../../../scripts/show/user")),s=require("../../../config/wallet"),i=require("./utils"),u=e(require("../order/groupOrderInfo")),c=require("../../../scripts/show/utils"),d=getApp(),l={1:["待支付","orange","waiting"],2:["支付成功","orange","waiting"],3:["支付成功","orange","waiting"],4:["购买成功","","success"],41:["预订成功","","success"],42:["预售中，待出票","orange","waiting"],43:["待发货","orange","waiting"],5:["订单已消费","","success"],6:["购买失败","red","clear"],61:["预订失败","red","clear"],62:["出票中","orange","waiting"],63:["已出票","","success"],64:["已发货","","success"],65:["已收货","","success"],66:["已取票","","success"],7:["退款中","orange","waiting"],8:["已退款","","success"],9:["退款失败","red","clear"],10:["支付超时","red","warn"],11:["交易关闭","grey","clear"],12:["支付成功","","success"],13:["待使用","","success"]},p={1:"",2:"等待配送",3:"快递配送中",4:"已收货"};d.MoviePage({val_cid:"c_movie_gu13o20k",data:{orders:[],countdown:"",fetchKey:"orders",ordersLoading:!1,paging:{pageNo:0,hasMore:!0},orderListType:null,isGroupOrders:!1,exception:{type:0}},onLoad:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.countdowns={};var r=e.orderType||null,t=parseInt(r,10);this.setData({user:(0,a.default)(d.$user)||{},orderListType:Number.isNaN(t)?null:t}),3===this.data.orderListType&&d.title("拼团订单"),this.bounce=0,this.onPullDownRefresh()},onUnload:function(){this.clearAllCountdowns()},clearCountdownsById:function(e){clearInterval(this.countdowns[e])},clearAllCountdowns:function(){for(var e=Object.keys(this.countdowns),r=0;r<e.length;r++){var t=e[r];this.clearCountdownsById(t)}},onPullDownRefresh:function(){this.fetch(1)},onReachBottom:function(){this.fetch()},fetch:function(e){var r=this,t=this.data.paging,a=t.hasMore,s=t.pageNo;if(e||!this.data.ordersLoading&&a){e&&(s=0),this.setData({exception:{type:0},ordersLoading:!0});var i={pageNo:s+1,pageSize:10,wxOpenId:this.data.user.openId};return this.data.orderListType&&(i.skuPool=this.data.orderListType),d.request().config({loading:1}).get("/myshow/ajax/tx/order-list").host("showApi").query(i).end().then((function(t){var a=t.body,s=a.data,i=a.paging;if(r.setData({ordersLoading:!1}),s&&s.length){var c=s.map((function(e){if(1==e.statusForList&&(e.countdown=n(e.payExpireTime),r.countdowns[e.myOrderId]&&r.clearCountdownsById(e.myOrderId),r.countdowns[e.myOrderId]=setInterval((function(){var t=r.data.orders,o=n(e.payExpireTime);o?t.filter((function(r){return r.myOrderId==e.myOrderId}))[0].countdown=o:(r.clearCountdownsById(e.myOrderId),Object.assign(t.filter((function(r){return r.myOrderId==e.myOrderId}))[0],{countdown:!1,statusDesc:l[11][0],colorType:l[11][1],iconType:l[11][2]})),r.setData({orders:t})}),1e3)),e.statusForList&&l[e.statusForList]){var t=o(l[e.statusForList],3);e.colorType=t[1],e.iconType=t[2],2!==e.orderDetailPageType&&(e.statusDesc=l[e.statusForList][0])}var a=2===(e.deliveryVO||{}).fetchType;2!==e.orderDetailPageType&&a&&(4==e.statusForList||41==e.statusForList)&&p[e.deliverStatus]&&(e.statusDesc+=","+p[e.deliverStatus]),2===e.orderDetailPageType?e.detailUrl="/pages/showsubs/order/v2/detail?id="+e.orderId:e.detailUrl="/pages/showsubs/order/detail?id="+e.orderId+"&orderDetailPageType="+(e.orderDetailPageType?e.orderDetailPageType:"");var s=e.skuPool,i=e.assembleInfoVO,c=e.payStatus,d=e.refundStatus,h=e.ticketStatus,f=e.onSaleStatus;return s&&3===s&&(e.groupBase=i,e.groupInfo=(0,u.default)(i,c,d,h,f,e),e.assembleInfoVO=null),e}));r.data.fetchMore=i&&!!i.hasMore,r.setData({paging:i,orders:e?c:r.data.orders.concat(c)})}return s})).catch((function(e){e&&"networkError"===e.errType?r.setData({exception:{type:2}}):(e.message="核心业务-演出确认订单页请求微信支付错误-"+e.errMsg,r.reportError(e))}))}},phonecall:function(){wx.showModal({title:"联系客服",content:"立即拨打客服 1010-5335",success:function(e){e.confirm&&wx.makePhoneCall({phoneNumber:"10105335"})}})},showTip:function(e){var r=this;this.setData({errorTips:e}),setTimeout((function(){return r.setData({errorTips:!1})}),3e3)},pay:function(e){var r=this;return t(regeneratorRuntime.mark((function t(){var n,o,u,l,p;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.currentTarget.dataset,o=n.id,u=n.orderDetailPageType,l="",p="",!["1184","1195","1216","1175","1176","1177","1184","1195","1208"].includes(String(d.scene))){t.next=8;break}return t.next=6,(0,c.checkBeforeAddOrder)();case 6:(l=t.sent)&&(p=d.scene);case 8:d.uuid().then((function(e){r.user=(0,a.default)(d.$user)||{},r.setData({user:d.$user}),d.request().post("/myshow/ajax/tx/prePay/"+o).host("showApi").query({wxOpenId:r.user.openId,userType:r.user.type,uuid:e,wxAppId:s.appid,version:"1.0.0",clientVersion:"1.0.0",deviceInfoByQQ:JSON.stringify({identityInfo:{appid:s.appid,openid:r.data.user.openId},user_type:"wx"}),scene:p,traceId:l}).end().then((function(e){return e.body})).then((function(e){var r=e.data,t=e.code,n=e.msg;if(200!==t)throw new Error("预支付接口失败：orderId"+o+","+n);var a=JSON.parse(r.payUrl);return l?(0,i.wx2promise)(wx.requestOrderPayment,a):(0,i.wx2promise)(wx.requestPayment,a)})).then((function(e){var t;t=2===u?"/pages/showsubs/order/v2/detail?id="+o+"&isPaid=true":"/pages/showsubs/order/detail?id="+o+"&isPaid=true&orderDetailPageType="+(u||""),wx.redirectTo({url:t}),r.stats("pay","b_movie_epv3assx_mc",{order_id:r.data.orderId||o})})).catch((function(e){e.errMsg=e.errMsg||"",r.showTip(/cancel$/.test(e.errMsg)?"支付取消":"支付失败")}))}));case 9:case"end":return t.stop()}}),t,r)})))()},cancel:function(e){var r=e.currentTarget.dataset.id,t=this;wx.showModal({title:"取消订单",content:"订单取消后将自动关闭,确认取消?",confirmText:"确认",success:function(e){e.confirm&&t.setOrderToCancel(r)}})},setOrderToCancel:function(e){var n=this;return t(regeneratorRuntime.mark((function t(){var o,a,s,i;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.cancelOrder(e);case 2:t.sent&&(o=n.data.orders,a=o.findIndex((function(r){return r.orderId===e})),(s=o[a]).statusDesc=l[11][0],s.colorType=l[11][1],s.iconType=l[11][2],s.statusForList=11,i=[].concat(r(o)),n.setData({orders:i},(function(){n.clearCountdownsById(e)})));case 4:case"end":return t.stop()}}),t,n)})))()},cancelOrder:function(e){var r=this,t=this.data.user;return wx.showToast({icon:"loading",title:"正在取消原订单..."}),d.request().post("/myshow/ajax/tx/order/cancel/"+e).host("showApi").query({token:t.token,userType:t.type,sellChannel:7,cancelReasonCode:2}).end().then((function(e){return 200===e.body.code?(wx.hideToast(),r.showTip("取消成功"),!0):(200!==e.body.code&&r.showTip("订单取消失败"),!1)})).catch((function(e){return!1}))},onTapAvatar:function(e){var r=this;++this.bounce>5&&d.goto("/pages/user/about"),setTimeout((function(){return r.bounce=0}),1e3)},goSearch:function(){d.goto("/pages/showsubs/user/search-order"),this.goSearchClickStats()},statsHandler:function(e,r){var t=this,n={orderItemTapStats:function(e){t.stats("b_movie_gtmar15y_mc",e)},goSearchClickStats:function(){t.stats("b_movie_w7quz2r8_mc")}}[e];if(n)try{n(r)}catch(e){}},orderItemTapStats:function(e){var r=e.currentTarget.dataset.orderId;this.statsHandler("orderItemTapStats",{orderId:r})},goSearchClickStats:function(){this.statsHandler("goSearchClickStats")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/user/index.js'});require("pages/showsubs/user/index.js");