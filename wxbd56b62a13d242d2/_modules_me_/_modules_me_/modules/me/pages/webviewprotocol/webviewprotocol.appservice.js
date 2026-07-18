$gwx8_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_50 || [];
function gz$gwx8_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_50=true;
var x=['./modules/me/pages/webviewprotocol/webviewprotocol.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_50_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/webviewprotocol/webviewprotocol.wxml'] = [$gwx8_XC_50, './modules/me/pages/webviewprotocol/webviewprotocol.wxml'];else __wxAppCode__['modules/me/pages/webviewprotocol/webviewprotocol.wxml'] = $gwx8_XC_50( './modules/me/pages/webviewprotocol/webviewprotocol.wxml' );
	;__wxRoute = "modules/me/pages/webviewprotocol/webviewprotocol";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/webviewprotocol/webviewprotocol.js";define("modules/me/pages/webviewprotocol/webviewprotocol.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e,n=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");var o=["none","offline","unknown"];Page({data:{url:""},onLoad:function(e){console.log("webviewprotocol onload",e);var n=e.url;this.setData({url:n}),this.checkNetwork()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onShareAppMessage:function(){return{title:""}},checkNetwork:function(){return t(n.default.mark((function e(){var t,r,u;return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(e){return wx.getNetworkType({complete:function(n){return e(n)}})}));case 2:t=e.sent,r=t.networkType,u=void 0===r?"":r,console.log("networkType",u),o.includes(u)&&wx.showToast({icon:"none",title:"网络异常，请联网后重试",duration:3e3});case 7:case"end":return e.stop()}}),e)})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/webviewprotocol/webviewprotocol.js'});require("modules/me/pages/webviewprotocol/webviewprotocol.js");