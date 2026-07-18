$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[6],[[7],[3,'orderData']],[3,'showTotalFee']])
Z([[7],[3,'showOrderInfoSuspend']])
Z([3,'订单详情'])
Z([[7],[3,'orderInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,1,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
var cF=_n('suspend-menu')
_rz(z,cF,'title',3,e,s,gg)
var hG=_n('pay-order-info')
_rz(z,hG,'orderInfo',4,e,s,gg)
_(cF,hG)
_(fE,cF)
}
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = [$gwx10_XC_1, './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = $gwx10_XC_1( './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/cashier-order-fee/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/cashier-order-fee/index.js";define("finance-pay/pages/cashier/components/cashier-order-fee/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,o=t(require("../../../../common/mitt.js")),r=t(require("../../../../common/util.js")),s=t(require("../countdown-class/index.js")),a=require("../../../../business/common-callback.js"),i=require("../../../../common/monitor.js"),n=t(require("../../../../common/constants.js")),u=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("finance-pay",{privacyMode:!1}),d=n.default.STORAGE_RESULT,c=n.default.ON_HIDE_EVENT,l=n.default.PAY_TYPE_FOR_BUSINESS;Component({properties:{orderData:{type:Object,observer:"getOrderData"}},data:{timeout:!1,clock:"00:00:00",orderTitleArrow:!1,orderInfo:{},showOrderInfoSuspend:!1,shouldShowModal:!0,finalFee:"",total_fee:""},pageLifetimes:{show:function(){this.setData({shouldShowModal:!0})},hide:function(){this.setData({shouldShowModal:!1})}},attached:function(){this.onHideListener(),this.onOrderSuccessListener()},detached:function(){o.default.off(c),o.default.off("on-order-success"),e&&(e.clearTimer(),e=null)},methods:{getOrderData:function(){var t=this.properties.orderData.order_info;this.setData({finalFee:Number.parseFloat(this.properties.orderData.final_fee||0).toFixed(2),totalFee:Number.parseFloat(this.properties.orderData.total_fee).toFixed(2)}),r.default.isValidObject(t)&&this.setData({orderInfo:t,orderTitleArrow:!0});var o=this.properties.orderData,a=o.current_time,i=void 0===a?0:a,n=o.expire_time,u=void 0===n?0:n;u&&!e&&(e=new s.default(i,u,this.countDownTimeout.bind(this),this.onCountDown.bind(this)))},showOrderInfoModal:function(){this.data.orderTitleArrow&&this.setData({showOrderInfoSuspend:!0})},countDownTimeout:function(){var e=this;this.setData({timeout:!0}),this.data.shouldShowModal&&(u.showModal({title:"支付超时",content:"订单已取消，请重新下单",showCancel:!1,confirmText:"知道了",confirmColor:"#222222",success:function(t){t.confirm&&(e.resetResultStorageSync(),(0,a.backMiniprogram)())}}),this.triggerEvent("updateresult",{payResultStatus:d.fail,resultSouceType:l.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}}),(0,i.reportDetailJsError)("收银台支付超时",{data:"支付超时"}))},onCountDown:function(e){this.setData({clock:e})},onOrderSuccessListener:function(){var e=this;o.default.on("on-order-success",(function(){e.setData({shouldShowModal:!1})}))},onHideListener:function(){var e=this;o.default.on(c,(function(){e.setData({showOrderInfoSuspend:!1})}))},resetResultStorageSync:function(){this.data.alreadySucceed?this.triggerEvent("updateresult",{payResultStatus:d.success,resultSouceType:l.wx}):this.triggerEvent("updateresult",{payResultStatus:d.fail,resultSouceType:l.mt,errorMessage:{message:"支付超时, 订单已取消，请重新下单（前端）"}})}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/cashier-order-fee/index.js'});require("finance-pay/pages/cashier/components/cashier-order-fee/index.js");