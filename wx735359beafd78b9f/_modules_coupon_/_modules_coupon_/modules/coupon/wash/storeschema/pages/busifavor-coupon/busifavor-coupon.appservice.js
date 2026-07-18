$gwx2_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_3 || [];
function gz$gwx2_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'readyReceive']])
Z([1,true])
Z([3,'onProgressChange'])
Z([3,'true'])
Z([[7],[3,'couponsToReceive']])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_3=true;
var x=['./modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_3_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
var cT=_mz(z,'receive-coupon',['autoReceive',1,'bind:progress-change',1,'customUserInteraction',2,'merchantCoupons',3],[],e,s,gg)
_(fS,cT)
}
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.wxml'] = [$gwx2_XC_3, './modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.wxml'];else __wxAppCode__['modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.wxml'] = $gwx2_XC_3( './modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.wxml' );
	;__wxRoute = "modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon";__wxRouteBegin = true;__wxAppCurrentFile__="modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.js";define("modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},a=require("../../../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../../../@babel/runtime/helpers/asyncToGenerator");Page({data:{couponsToReceive:[{stockId:"MC1248700000000316",bussRequestId:"123",customizeSendTime:0}],readyReceive:!1,receiveResult:null,canReceive:!0},onLoad:function(e){var s=this;return o(t.default.mark((function o(){var n,r;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.shopId,t.next=3,getApp().globalData.wash.C.detailPageOnLoad(n);case 3:r=t.sent,s.setData(a(a({},r),{},{shopId:n}));case 5:case"end":return t.stop()}}),o)})))()},confirm:function(){var e=this;return o(t.default.mark((function a(){var o,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.hasCoupon){t.next=3;break}return wx.showToast({icon:"none",title:"当前门店没有可领取的优惠券～"}),t.abrupt("return");case 3:if(e.data.canReceive){t.next=5;break}return t.abrupt("return");case 5:return wx.showLoading({title:"领取中，请稍等～"}),e.setData({canReceive:!1}),o=getApp().globalData.wash.Vendor,t.next=10,o.getUserId();case 10:s=t.sent,e.setData({readyReceive:!0,couponsToReceive:[{stockId:e.data.stockId,bussRequestId:s,customizeSendTime:0}]});case 12:case"end":return t.stop()}}),a)})))()},onShareAppMessage:function(){return{title:"领取你的店铺专享券",path:"/modules/wash/storeschema/pages/busifavor-coupon/busifavor-coupon?shopId=".concat(this.data.shopId)}},onProgressChange:function(e){var t,a=this,o=e.detail,s=o.status,n=o.result;"RECEIVE_SUCCESS"===s?(this.setData({receiveResult:n}),wx.hideLoading({}),"SUCCESS"===(null==n||null===(t=n.coupons[0])||void 0===t?void 0:t.code)?wx.showToast({icon:"none",title:"领取成功，正在前往您的专属门店～"}):wx.showToast({icon:"none",title:"优惠券已发放，请勿重复领取～"}),setTimeout((function(){wx.redirectTo({url:"/modules/wash/storeschema/pages/homepage/homepage?shopId=".concat(a.data.shopId)})}),2e3)):"PREPARE_FAIL"===s&&(this.setData({readyReceive:!1}),wx.hideLoading({}),wx.showToast({icon:"none",title:"领取失败，当前门店没有可领取的优惠券～"}))},tmsAutoReport:!0,tmsReportEvents:[{name:"confirm",type:"bind:tap"},{name:"onProgressChange",type:"bind:progress-change"}]});
},{isPage:true,isComponent:true,currentFile:'modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.js'});require("modules/coupon/wash/storeschema/pages/busifavor-coupon/busifavor-coupon.js");