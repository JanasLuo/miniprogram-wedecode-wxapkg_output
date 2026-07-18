$gwx72_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_60 || [];
function gz$gwx72_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCancelOrder']])
Z([[2,'&&'],[[7],[3,'cancelModalData']],[[6],[[7],[3,'cancelModalData']],[3,'isShow']]])
Z([3,'closeCancelModal'])
Z([3,'cancelOrder'])
Z([3,'handlerCancelModal'])
Z([[7],[3,'cancelModalData']])
Z([[2,'&&'],[[7],[3,'msgModalData']],[[6],[[7],[3,'msgModalData']],[3,'isShow']]])
Z([3,'handleMsgModal'])
Z(z[7])
Z([[7],[3,'msgModalData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_60=true;
var x=['./bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_60_1()
var o8X=_v()
_(r,o8X)
if(_oz(z,0,e,s,gg)){o8X.wxVkey=1
}
var c9X=_v()
_(r,c9X)
if(_oz(z,1,e,s,gg)){c9X.wxVkey=1
var lAY=_mz(z,'half-modal',['bind:hideModalHandler',2,'bind:leftbtnhandler',1,'bind:rightbtnhandler',2,'modalData',3],[],e,s,gg)
_(c9X,lAY)
}
var o0X=_v()
_(r,o0X)
if(_oz(z,6,e,s,gg)){o0X.wxVkey=1
var aBY=_mz(z,'half-modal',['bind:hideModalHandler',7,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
_(o0X,aBY)
}
o8X.wxXCkey=1
c9X.wxXCkey=1
c9X.wxXCkey=3
o0X.wxXCkey=1
o0X.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'] = [$gwx72_XC_60, './bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'] = $gwx72_XC_60( './bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/cancel-order/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/cancel-order/index.js";define("bus-miniprogram/pages/order-detail/components/cancel-order/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=e(require("../../../../common/lx")),t=e(require("../../detail-api")),r=require("../../../../config/business"),n=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{orderInfo:{type:Object,value:{},observer:function(){this.initStatus()}}},options:{},data:{showCancelOrder:!1,cancelModalData:{leftBtnText:"确定",rightBtnText:"我再想想",modalTitle:"美团汽车票温馨提示",isShow:!1,isCatchClose:!0},msgModalData:{rightBtnText:"我知道了",modalTitle:"美团汽车票温馨提示",isShow:!1,isCatchClose:!0},cancelModalcontext:"当前班次购买人数较多，未来很可能会没票，确定取消订单吗？",msgModalcontext:""},methods:{initStatus:function(){var e=this.data.orderInfo.cancelOrderType;this.setData({showCancelOrder:Boolean(e)})},handlerCancelModal:function(){a.default.trafficModuleClick("b_CFfc9"),this.closeCancelModal()},closeCancelModal:function(){this.setData({cancelModalData:Object.assign(this.data.cancelModalData,{isShow:!this.data.cancelModalData.isShow})})},handleMsgModal:function(){this.setData({msgModalData:Object.assign(this.data.msgModalData,{isShow:!this.data.msgModalData.isShow})})},requestCancel:function(e,a){switch(a){case r.CANCEL_ORDER_TYPE.CANCEL_TO_PAY:return t.default.cancelOrder(e);case r.CANCEL_ORDER_TYPE.CANCEL_COLLECT:return t.default.cancelOrderCollect(e);case r.CANCEL_ORDER_TYPE.CANCEL_RETRY:return t.default.cancelOrderRetry(e);default:return t.default.cancelOrder(e)}},cancelOrder:function(){var e=this,a=this.data.orderInfo,t=a.orderId,r=a.cancelOrderType;this.requestCancel(t,r).then((function(a){e.handlerCancelModal(),a&&a.msg&&"success"!==a.msg&&(e.setData({msgModalcontext:a.msg}),e.handleMsgModal()),e.triggerEvent("refreshorder",{},{})})).catch((function(){e.handlerCancelModal(),n.showModal({title:"提示",content:"网络异常，请稍后再试",showCancel:!1,confirmText:"知道了"}),e.triggerEvent("refreshorder",{},{})}))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/cancel-order/index.js'});require("bus-miniprogram/pages/order-detail/components/cancel-order/index.js");