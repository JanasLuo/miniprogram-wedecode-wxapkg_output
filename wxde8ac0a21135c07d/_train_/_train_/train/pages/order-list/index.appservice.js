$gwx97_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_76 || [];
function gz$gwx97_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'hideOrderHandler'])
Z([3,'orderClickHandler'])
Z([[7],[3,'orders']])
Z([[7],[3,'ORDERS_STATE']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoaded']]],[[2,'||'],[[2,'!'],[[7],[3,'orders']]],[[2,'==='],[[6],[[7],[3,'orders']],[3,'length']],[1,0]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_76=true;
var x=['./train/pages/order-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_76_1()
var e8P=_n('view')
_rz(z,e8P,'class',0,e,s,gg)
var o0P=_mz(z,'order-list',['bindhideOrder',1,'bindorderClick',1,'orders',2,'ordersState',3],[],e,s,gg)
_(e8P,o0P)
var b9P=_v()
_(e8P,b9P)
if(_oz(z,5,e,s,gg)){b9P.wxVkey=1
}
b9P.wxXCkey=1
_(r,e8P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-list/index.wxml'] = [$gwx97_XC_76, './train/pages/order-list/index.wxml'];else __wxAppCode__['train/pages/order-list/index.wxml'] = $gwx97_XC_76( './train/pages/order-list/index.wxml' );
	;__wxRoute = "train/pages/order-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/order-list/index.js";define("train/pages/order-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../common/types"),a=e(require("../../common/pay")),i=require("../../common/request"),o=(e(require("../../common/lx")),require("../../common/navigate")),n=e(require("../../utils/owlPage")),d=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),s=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,n.default)({data:{orders:[],ORDERS_STATE:t.ORDERS_STATE,isHasPay:!1,orderId:"",isLoaded:!0},onLoad:function(){},onShow:function(){d.hideShareMenu({menus:["shareAppMessage","shareTimeline"]}),this.data.isHasPay?this.setData({isHasPay:!1}):this.getOrderList()},getOrderList:function(){var e=this;i.trainNetWork.get("/trade/trainorder/getTrainUnionOrderList",{thisYear:!0}).then((function(r){if(r){var t=e.formatOrderList(r);e.setData({orders:t,isLoaded:!1})}})).catch((function(){}))},formatOrderList:function(e){return e&&Array.isArray(e)?e.map((function(e){var t=e.train&&e.train[0]||{},a=(t.departDate||"")+(" ".concat(t.departTime)||""),i=t.trainNo||"";if(t.grabTicket){var o=t.optionalDates?[t.departDate].concat(t.optionalDates):[t.departDate];a=o.length>2?o.slice(0,2).join("/")+"...":o.join("/");var n=i.split("/");i=n.length>2?n.slice(0,2).join("/")+"...":i}return r(r({},e),{},{orderStatusCode:String(e.orderStatusCode),fromStationName:t.departStation||"",toStationName:t.arriveStation||"",trainNo:i,departDateTime:a,grabTicket:t.grabTicket,orderCanHide:t.orderCanHide})})):e},orderClickHandler:function(e){var r=e.detail;r.orderStatusCode===t.ORDERS_STATE.TO_PAY?this.toPayHandler(r):this.goDetailHandler(r)},goDetailHandler:function(e){e.grabTicket&&e.qorderId&&e.needGoGrabInfo?(0,o.goToPageGrabOrderStatus)({qorderId:e.qorderId}):(0,o.goToPageOrderView)({orderId:e.orderId})},toPayHandler:function(e){var r=this;if(e.orderId){var t=e.orderId;(0,a.default)(t).then((function(){r.setData({isHasPay:!0,orderId:t})}))}},hideOrderHandler:function(e){var r=this;if(e.detail){var t=e.detail.order;d.showModal({title:"提示",content:"是否删除此订单?",success:function(e){e.confirm&&i.trainNetWork.get("/trainorder/hideOrders",{order_id:t.orderId},{extractData:!1}).then((function(e){0===e.status&&r.getOrderList()})).catch((function(){}))}})}},onPullDownRefresh:function(){d.stopPullDownRefresh(),this.getOrderList()}},s);
},{isPage:true,isComponent:true,currentFile:'train/pages/order-list/index.js'});require("train/pages/order-list/index.js");