$gwx8_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_38 || [];
function gz$gwx8_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'normal-content'])
Z([[6],[[6],[[7],[3,'order']],[3,'orderLogisticsInfo']],[3,'logisticsNumber']])
Z([3,'translationOrder'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_38=true;
var x=['./modules/me/pages/orderdetail/certtranslation/order.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_38_1()
var b9I=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var o0I=_v()
_(b9I,o0I)
if(_oz(z,2,e,s,gg)){o0I.wxVkey=1
}
o0I.wxXCkey=1
_(r,b9I)
var xAJ=_n('tms-service-pop')
_rz(z,xAJ,'page',3,e,s,gg)
_(r,xAJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/certtranslation/order.wxml'] = [$gwx8_XC_38, './modules/me/pages/orderdetail/certtranslation/order.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/certtranslation/order.wxml'] = $gwx8_XC_38( './modules/me/pages/orderdetail/certtranslation/order.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/certtranslation/order";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/certtranslation/order.js";define("modules/me/pages/orderdetail/certtranslation/order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../../@babel/runtime/regenerator")),r=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("./logic/Controller")),a=n(require("../../../common/PlatformUtils"));function n(e){return e&&e.__esModule?e:{default:e}}var o=t.default.platform,u="wx65cc950f42e8fff1"===o.getAccountInfoSync().miniProgram.appId?"sinan":"mycar";Page({data:{order:{},oriPrice:59900,discountPrice:59900},onLoad:function(a){var n=this;return r(e.default.mark((function r(){var u,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(u=a.orderId){e.next=5;break}return o.showToast({title:"缺少必传参数orderId",mask:!0}),o.navigateBack(),e.abrupt("return");case 5:return t.default.report({26:"8",27:"8005",39:u,40:"N"}),e.next=8,t.default.getOrderDetail(u);case 8:return i=e.sent,e.next=11,n.asyncSetData({order:i});case 11:case"end":return e.stop()}}),r)})))()},asyncSetData:function(t){var a=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){return a.setData(t,e)})));case 1:case"end":return e.stop()}}),r)})))()},copy:function(e){var r=e.currentTarget.dataset.data;o.setClipboardData({data:String(r)})},goViewQuestion:function(){var e="mycar"===u?"/modules/me/pages/faq/list?cid=wecar07&form=certtranslationOrder":"/modules/me/pages/faq/list?cid=c99";a.default.openEmbeddedSinanMp(e)},tmsAutoReport:!0,tmsReportEvents:[{name:"copy",type:"bind:tap"},{name:"goViewQuestion",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/orderdetail/certtranslation/order.js'});require("modules/me/pages/orderdetail/certtranslation/order.js");