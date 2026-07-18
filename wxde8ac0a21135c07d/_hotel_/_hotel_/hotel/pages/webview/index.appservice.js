$gwx35_XC_244=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_244 || [];
function gz$gwx35_XC_244_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_244_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_244_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_244_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_244_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_244_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_244=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_244=true;
var x=['./hotel/pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_244_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_244";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_244();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/webview/index.wxml'] = [$gwx35_XC_244, './hotel/pages/webview/index.wxml'];else __wxAppCode__['hotel/pages/webview/index.wxml'] = $gwx35_XC_244( './hotel/pages/webview/index.wxml' );
	;__wxRoute = "hotel/pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/webview/index.js";define("hotel/pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),o=require("../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),t=((e={}).hotel="hotel",e.mt="mt",e.dp="dp",e);(0,o.monitorPage)({data:{url:""},onLoad:function(e){var r=i.Nifty.Core.env.getEnv().hostEnv,o=e.url,n=(o=decodeURIComponent(o)).split("?"),a=n[0],s=n[1];s=s?"?"+s+"&":"?",s+="programName="+(t[r]||""),this.setData({url:a+s})},bindloadHandle:function(e){var r,i=(null==e||null===(r=e.detail)||void 0===r?void 0:r.src)||"",t=i.split("?")[0]||"";try{(0,o.monitorWebviewTime)({keyName:"webView_oversea",pageName:t,fullUrl:i}),o.monitor.report({tagOptions:{pageName:t,openStatus:"success",businessType:"oversead"},metricOptions:{key:"webviewOpenH5",val:1}})}catch(e){}},binderrorHandle:function(e){console.log(2222,e);var r=(null==e?void 0:e.detail)||{},i=r.url,t=void 0===i?"":i,n=r.fullUrl,a=void 0===n?"":n;try{(0,o.monitorWebviewTime)({keyName:"webView_oversea",pageName:t,fullUrl:a}),o.monitor.pushError({category:"jsError",sec_category:"WebView_oversea 网页加载失败",level:"error",content:JSON.stringify(e||{})}),o.monitor.report({tagOptions:{pageName:t,openStatus:"fail",businessType:"oversead"},metricOptions:{key:"webviewOpenH5",val:1}})}catch(e){}}},r);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/webview/index.js'});require("hotel/pages/webview/index.js");