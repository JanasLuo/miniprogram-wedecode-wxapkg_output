$gwx16_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_9 || [];
function gz$gwx16_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'更多城市'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_9=true;
var x=['./modules/songrequest/pages/morecity/morecity.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_9_1()
var tYC=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,tYC)
var eZC=_n('note')
_(r,eZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/morecity/morecity.wxml'] = [$gwx16_XC_9, './modules/songrequest/pages/morecity/morecity.wxml'];else __wxAppCode__['modules/songrequest/pages/morecity/morecity.wxml'] = $gwx16_XC_9( './modules/songrequest/pages/morecity/morecity.wxml' );
	;__wxRoute = "modules/songrequest/pages/morecity/morecity";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/morecity/morecity.js";define("modules/songrequest/pages/morecity/morecity.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=r(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../../dry/navigator/index"),n=r(require("../../logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}var i=getApp().tms;Page({data:{navFixedHeight:i.rpxToPx(176),cities:[],provinces:[]},onShow:function(){var a=this;return t(e.default.mark((function t(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中..."}),e.next=3,a.getHotCity();case 3:return e.next=5,a.getProvinceList();case 5:wx.hideLoading();case 6:case"end":return e.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,i=n+(void 0===r?0:r);this.setData({navFixedHeight:i})},getHotCity:function(){var a=this;return t(e.default.mark((function t(){var r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.next=3,n.default.gethotcity(r);case 3:i=e.sent,a.setData({cities:i});case 5:case"end":return e.stop()}}),t)})))()},getProvinceList:function(){var a=this;return t(e.default.mark((function t(){var r,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r={},e.next=3,n.default.getprovincelist(r);case 3:i=e.sent,a.setData({provinces:i});case 5:case"end":return e.stop()}}),t)})))()},onCityTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset,n=void 0===a?{}:a,r=n.code,i=void 0===r?0:r,o=n.name,c=void 0===o?"":o;try{wx.setStorageSync("songCity",{code:i,name:c})}catch(e){}this.navBack()},onProvinceTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset,n=(void 0===a?{}:a).name,r=void 0===n?"":n;wx.navigateTo({url:"/modules/songrequest/pages/morecitydetail/morecitydetail?province=".concat(r)})},navBack:function(){(0,a.navigateBack)({},["modules/songrequest/pages/morecity/morecity"])},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"onCityTap",type:"catch:tap"},{name:"onProvinceTap",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/morecity/morecity.js'});require("modules/songrequest/pages/morecity/morecity.js");