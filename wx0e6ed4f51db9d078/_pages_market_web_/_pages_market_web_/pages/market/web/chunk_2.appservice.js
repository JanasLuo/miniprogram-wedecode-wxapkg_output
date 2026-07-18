$gwx27_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx27_XC_2 || [];
function gz$gwx27_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx27_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx27_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx27_XC_2=true;
var x=['./pages/market/web/midpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx27_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx27_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx27_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/web/midpage.wxml'] = [$gwx27_XC_2, './pages/market/web/midpage.wxml'];else __wxAppCode__['pages/market/web/midpage.wxml'] = $gwx27_XC_2( './pages/market/web/midpage.wxml' );
	;__wxRoute = "pages/market/web/midpage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/web/midpage.js";define("pages/market/web/midpage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../cwx/cwx.js"),n=(require("./utils"),require("../common/utils.js"));(0,i.CPage)({pageId:"10650001341",data:{},getRandomString:function(e){if(wx.j("FeK"),!Array.isArray(e)||0===e.length)throw new Error("请传入一个非空数组");return e[Math.floor(Math.random()*e.length)]},onLoad:function(e){var t=this;this.determineTargetPage(e).then((function(r){wx.j("sdZ"),console.log("返回哪个可用的webview壳子",r);var i=t.buildParamsString(e);console.log("跳转到第二层的webview参数",e),t.logTrace("marketWebviewRouteDispatch",{targetPage:r,options:JSON.stringify(e)}),r&&["webview","cwebview","mwebview"].includes(r)&&wx.redirectTo({url:"/pages/market/web/".concat(r).concat(i),fail:function(e){wx.j("qcn"),t.logTrace("redirectToWebviewFail",e)}})})).catch((function(e){wx.j("8p8"),t.logTrace("determineTargetPageError",e)}))},determineTargetPage:function(){var e=this;return r(t().mark((function r(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.j("KEi"),t.abrupt("return",new Promise((function(t,r){wx.j("Nax"),n.fetch("18083","getActivityConfig",{activityId:"fat"===i.__global.env?"MKT_zeroConfig_1747131155948":"MKT_zeroConfig_1747130869408"}).then((function(r){var i;wx.j("zhO"),t(e.getRandomString(JSON.parse((null==r||null===(i=r.activityCustomfields)||void 0===i?void 0:i.webviewPages)||"[]")||[]))})).catch((function(e){wx.j("qpx"),t("webview")}))})));case 2:case"end":return t.stop()}}),r)})))()},buildParamsString:function(e){if(wx.j("Hi5"),!e||0===Object.keys(e).length)return"";var t=[];for(var r in e)e.hasOwnProperty(r)&&t.push("".concat(r,"=").concat(encodeURIComponent(e[r])));return t.length>0?"?".concat(t.join("&")):""},logTrace:function(t,r){wx.j("C6j");try{var n={keyname:"mkt_2021Activity",PlatForm:"miniapp",actioncode:t||"",actionMsg:"object"===e(r)?JSON.stringify(r):r||"",pageId:this.pageId||"",openId:i.cwx.cwx_mkt.openid||"",activityName:"web/midpage",activityId:""};this.ubtTrace(201002,n),this.ubtDevTrace(298460,n)}catch(e){console.log("埋点报错",e)}}});
},{isPage:true,isComponent:true,currentFile:'pages/market/web/midpage.js'});require("pages/market/web/midpage.js");