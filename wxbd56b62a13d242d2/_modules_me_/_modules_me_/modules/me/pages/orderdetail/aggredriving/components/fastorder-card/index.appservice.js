$gwx8_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_25 || [];
function gz$gwx8_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'estimateInfo']])
Z([1,false])
Z([[6],[[6],[[7],[3,'estimateInfo']],[3,'rawData']],[3,'origin']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_25=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_25_1()
var oBH=_mz(z,'cmp-provider',['item',0,'showCheckbox',1,'startAddress',1],[],e,s,gg)
_(r,oBH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'] = [$gwx8_XC_25, './modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml'] = $gwx8_XC_25( './modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=(e=require("../../../../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../../../../../@babel/runtime/helpers/asyncToGenerator"),a=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var r=u();if(r&&r.has(e))return r.get(e);var t={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if(Object.prototype.hasOwnProperty.call(e,a)){var o=n?Object.getOwnPropertyDescriptor(e,a):null;o&&(o.get||o.set)?Object.defineProperty(t,a,o):t[a]=e[a]}t.default=e,r&&r.set(e,t);return t}(require("../../common/order/fast")),o=require("../../common/driver/api"),i=require("../../common/config/const"),s=require("../../common/order/const");function u(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return u=function(){return e},e}var d=function(e){return e.createdOrder="createdOrder",e.heightChange="heightChange",e}(d||{});Component({properties:{fastOrderId:String},data:{spId:i.ProviderId.unknown_0,saasCode:"",orderSourceType:s.OrderSourceType.unknown_0,driverInfo:null,estimateInfo:null},lifetimes:{attached:function(){this.init()}},methods:{init:function(){var e=this;return n(r.default.mark((function n(){var i,s,u,c,f,p,l,m,g;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=e.data.fastOrderId,r.next=3,a.getUndoneFastOrder();case 3:return s=r.sent,u=s.spId,c=s.saasCode,f=s.orderSourceType,r.next=9,Promise.all([(0,o.getDriverInfo)(u,c,f),a.getFastEstimate(i)]);case 9:p=r.sent,l=t(p,2),m=l[0],g=l[1],e.setData({spId:u,saasCode:c,orderSourceType:f,driverInfo:m,estimateInfo:g},(function(){e.triggerEvent(d.heightChange)}));case 14:case"end":return r.stop()}}),n)})))()},onCancelTap:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.requesting){r.next=6;break}return e.requesting=!0,r.next=4,a.cancelFastOrder(e.data.fastOrderId);case 4:e.requesting=!1,wx.navigateBack();case 6:case"end":return r.stop()}}),t)})))()},onModifyTap:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.requesting){r.next=6;break}return e.requesting=!0,r.next=4,a.modifyFastOrder(e.data.fastOrderId);case 4:e.requesting=!1,wx.navigateBack();case 6:case"end":return r.stop()}}),t)})))()},onConfirmTap:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e.requesting){r.next=7;break}return e.requesting=!0,r.next=4,a.confirmFastCreate({fastOrderId:e.data.fastOrderId,orderSourceType:e.data.orderSourceType,spId:e.data.spId,saasCode:e.data.saasCode,estimateInfo:e.data.estimateInfo});case 4:n=r.sent,e.requesting=!1,n?e.triggerEvent(d.createdOrder,{orderId:n}):wx.navigateBack();case 7:case"end":return r.stop()}}),t)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onCancelTap",type:"bind:tap"},{name:"onModifyTap",type:"bind:tap"},{name:"onConfirmTap",type:"bind:tap"}],tmsComponentName:"fastorder-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/fastorder-card/index.js");