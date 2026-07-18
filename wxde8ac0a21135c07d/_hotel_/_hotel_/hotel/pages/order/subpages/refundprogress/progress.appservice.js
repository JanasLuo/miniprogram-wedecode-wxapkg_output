$gwx35_XC_176=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_176 || [];
function gz$gwx35_XC_176_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_176_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_176_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_176_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([[2,'&&'],[[7],[3,'steps']],[[6],[[7],[3,'steps']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_176_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_176_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_176=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_176=true;
var x=['./hotel/pages/order/subpages/refundprogress/progress.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_176_1()
var oT5B=_v()
_(r,oT5B)
if(_oz(z,0,e,s,gg)){oT5B.wxVkey=1
}
var xU5B=_v()
_(r,xU5B)
if(_oz(z,1,e,s,gg)){xU5B.wxVkey=1
}
oT5B.wxXCkey=1
xU5B.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_176";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_176();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/order/subpages/refundprogress/progress.wxml'] = [$gwx35_XC_176, './hotel/pages/order/subpages/refundprogress/progress.wxml'];else __wxAppCode__['hotel/pages/order/subpages/refundprogress/progress.wxml'] = $gwx35_XC_176( './hotel/pages/order/subpages/refundprogress/progress.wxml' );
	;__wxRoute = "hotel/pages/order/subpages/refundprogress/progress";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/order/subpages/refundprogress/progress.js";define("hotel/pages/order/subpages/refundprogress/progress.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),a=require("../../../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),o=i.Nifty.Config.getConfig().api.order;(0,a.monitorPage)({data:{orderId:"",steps:[],show:!0},onLoad:function(t){var a=this,r=t.orderId,n=t.poiId;a.setData({orderId:r,poiId:n}),e.showToast({title:"加载中",icon:"loading"}),i.Nifty.Core.httpClient.post({url:o+"/hotelorder/hotelorderqueryrefunddetail.json",data:{ci:1,client:"iphone",orderId:r,bizType:1,platformid:"dp"===i.Nifty.Config.core.env.getEnv().hostEnv?2:1},header:{"content-type":"application/x-www-form-urlencoded"},success:function(t){if(!t.data.data)return e.showToast({icon:"loading",title:t.data.error&&t.data.error.message||"查询退款进度失败"}),void a.setData({show:!1});var i=t.data.data.refundDetailList,o=void 0===i?[]:i;o=o.reduce((function(e,t){var i=JSON.parse(JSON.parse(t&&t.refundDetail||"{}").content||"{}"),a=i&&i.data&&i.data.detail&&i.data.detail[0]||[];return a.forEach((function(e){1===e.status?(e.cls="colored",e.isDonw="已完成"):(e.cls="",e.isDonw="完成"),e.text=e.text&&e.text[0]&&e.text[0].replace(/<.*?>/g," ")||"",e.time=e.time||""})),e.concat(a)}),[]),a.setData({steps:o})},fail:function(e){return e},complete:function(){e.hideToast()}})},goback:function(){e.navigateBack()},onShareAppMessage:function(){return{title:"美团酒店预订 - 订单",desc:"查看退款进度详情",path:"/pages/poi/pages/index/index?poiId="+this.data.poiId}}},t);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/order/subpages/refundprogress/progress.js'});require("hotel/pages/order/subpages/refundprogress/progress.js");