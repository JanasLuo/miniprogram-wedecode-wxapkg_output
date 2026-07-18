$gwx96_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_59 || [];
function gz$gwx96_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeNormalCancelDialog'])
Z([3,'confirmNormalCancelDialog'])
Z([3,'取消'])
Z([3,'确认'])
Z([[6],[[7],[3,'orderCancelDialogConfig']],[3,'message']])
Z([1,true])
Z([[6],[[7],[3,'orderCancelDialogConfig']],[3,'show']])
Z([[6],[[7],[3,'orderCancelDialogConfig']],[3,'title']])
Z([3,'confirm'])
Z([3,'clickReasonSpecialButton'])
Z([3,'clickTextbox'])
Z([3,'closeCancelOrderReasonPopup'])
Z([3,'selectReason'])
Z([3,'confirmCancelOrderReasonPopup'])
Z([[6],[[7],[3,'orderCancelReasonConfig']],[3,'cancelReasonInfo']])
Z([[6],[[7],[3,'orderCancelReasonConfig']],[3,'show']])
Z([[6],[[7],[3,'orderCancelReasonConfig']],[3,'showTabBar']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_59=true;
var x=['./mtMall/components/orderCancel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_59_1()
var eN3=_mz(z,'thh-dialog',['bind:cancle',0,'bind:confirm',1,'cancelText',1,'confirmText',2,'content',3,'disableOverlayClick',4,'display',5,'title',6,'type',7],[],e,s,gg)
_(r,eN3)
var bO3=_mz(z,'cancel-reason-popup',['bindclickReasonSpecialButton',9,'bindclickTextbox',1,'bindclosePopup',2,'bindselectReason',3,'bindsubmitPopup',4,'cancelReasonInfo',5,'display',6,'showTabBar',7],[],e,s,gg)
_(r,bO3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/orderCancel/index.wxml'] = [$gwx96_XC_59, './mtMall/components/orderCancel/index.wxml'];else __wxAppCode__['mtMall/components/orderCancel/index.wxml'] = $gwx96_XC_59( './mtMall/components/orderCancel/index.wxml' );
	;__wxRoute = "mtMall/components/orderCancel/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/orderCancel/index.js";define("mtMall/components/orderCancel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../@babel/runtime/helpers/objectSpread2"),e=require("../../sub-pkg-common/trade-common/order.js"),t=require("../../utils/util.js");Component({data:{orderCancelDialogConfig:{show:!1,title:"提示",message:"确认取消订单吗?"},orderCancelReasonConfig:{show:!1,cancelReasonInfo:{},showTabBar:!1},orderViewId:"",poiId:"",statOrderId:""},properties:{currentAction:{type:Object,default:{name:"",info:{}},observer:"processAction"},cid:{type:String,default:""}},methods:{processAction:function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=o.name,t=void 0===e?"":e,i=o.info,n=void 0===i?{}:i;"clickCancelOrder"===t&&this.showCancelConfirmAlertWithType(n),"modifyRecipientComplete"===t&&this.closeCancelOrderReasonPopup()},dispatchAction:function(o,e){var t={name:o,info:e};this.triggerEvent("dispatchAction",{action:t})},showCancelConfirmAlertWithType:function(o){var e=o.type,t=o.cancelOrderTips,i=void 0===t?"":t,n=o.orderViewId,a=o.poiId,s=o.statOrderId,r=o.showTabBar,c=o.cancelReasonInfo,l=void 0===c?{}:c;this.setData({orderViewId:n,poiId:a,statOrderId:s}),l&&l.hasOwnProperty("cancelReasonOptionList")||!1?this.showCancelOrderReasonPopup(l,r):1===e?this.showNormalCancelDialog("确认取消订单吗？",i||"取消后将不可享受跨店优惠"):this.showNormalCancelDialog()},showNormalCancelDialog:function(o,e){this.setData({orderCancelDialogConfig:{show:!0,title:o||"提示",message:e||"确认取消订单吗?"}})},closeNormalCancelDialog:function(){this.setData({orderCancelDialogConfig:{show:!1}}),this.dispatchAction("closeCancelOrderDialog",{})},confirmNormalCancelDialog:function(){var o=this;this.confirmCancelOrderWithCancelReasonInfo({},(function(){o.setData({orderCancelDialogConfig:{show:!1}})}))},showCancelOrderReasonPopup:function(o,e){this.stat("view","b_shangou_ol_sp_group_8v13toff_mv"),this.setData({orderCancelReasonConfig:{show:!0,cancelReasonInfo:o,showTabBar:e}})},closeCancelOrderReasonPopup:function(){this.stat("click","b_shangou_ol_sp_group_2vpspl8x_mc"),this.setData({orderCancelReasonConfig:{show:!1}}),this.dispatchAction("closeCancelOrderDialog",{})},confirmCancelOrderReasonPopup:function(o){var e=this,t=o.detail,i=void 0===t?{}:t;this.stat("click","b_shangou_ol_sp_group_fmekcclx_mc");var n=i.reasonCode,a=i.customReasonContent;"number"==typeof n&&this.confirmCancelOrderWithCancelReasonInfo({reasonCode:n,customReasonContent:a},(function(){e.setData({orderCancelReasonConfig:{show:!1}})}))},selectReason:function(o){var e=o.detail,t=void 0===e?{}:e,i=t.specialButtonTitle,n=t.lastSpecialButtonTitle;"去修改"===i&&"去修改"!==n&&this.stat("view","b_shangou_ol_sp_group_q4m2vjag_mv");var a=t.needUserInput,s=void 0!==a&&a,r=t.lastNeedUserInput;s&&!r&&this.stat("view","b_shangou_ol_sp_group_dsim80ot_mv")},clickReasonSpecialButton:function(o){var e=o.detail,t=void 0===e?{}:e,i=t.specialButtonTitle,n=t.specialButtonType;"去修改"===i&&1===n&&this.dispatchAction("toModifyAddress",{})},clickTextbox:function(){this.stat("click","b_shangou_ol_sp_group_dsim80ot_mc")},stat:function(o,e){var i=this.properties.cid,n=this.data,a=n.statOrderId,s=n.poiId;"click"===o?t.lxCore.lx.moduleClick(e,{order_id:a,poi_id:s},{cid:i}):t.lxCore.lx.moduleView(e,{order_id:a,poi_id:s},{cid:i})},confirmCancelOrderWithCancelReasonInfo:function(t,i){var n=this;t=t||{};var a=this.data.orderViewId;(0,e.cancelOrder)(a,(function(){i(),n.dispatchAction("cancelOrderSuccess",{})}),o({},t))}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/orderCancel/index.js'});require("mtMall/components/orderCancel/index.js");