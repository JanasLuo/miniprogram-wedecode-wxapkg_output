$gwx_XC_193=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_193 || [];
function gz$gwx_XC_193_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_193_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_193_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_193_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_193_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_193_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_193=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_193=true;
var x=['./pages/webviewPage/webviewPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_193_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_193";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_193();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/webviewPage/webviewPage.wxml'] = [$gwx_XC_193, './pages/webviewPage/webviewPage.wxml'];else __wxAppCode__['pages/webviewPage/webviewPage.wxml'] = $gwx_XC_193( './pages/webviewPage/webviewPage.wxml' );
	;__wxRoute = "pages/webviewPage/webviewPage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/webviewPage/webviewPage.js";define("pages/webviewPage/webviewPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("@/utils/common"),t=require("@/request/trade-server"),r=require("../../config/env").H5_URL;Page({data:{web_src:"",H5_URL:r},onLoad:function(e){wx.showShareMenu({withShareTicket:!0});var t=wx.getStorageSync("authToken");if("/my-worktable/coach"!=decodeURIComponent(e.webUrl))if("/my-worktable/students"!=decodeURIComponent(e.webUrl))if("/personal-info"!=decodeURIComponent(e.webUrl))if("/student/order"!=decodeURIComponent(e.webUrl)){if(e.webUrl){var r=e.webUrl;return r.includes("?")?r+="&miniToken="+t:r+="?miniToken="+t,void this.setData({web_src:decodeURIComponent(r)})}this.setData({web_src:this.data.H5_URL+"/account/coach-apply-form?miniToken="+t}),console.log(this.data.web_src)}else this.setData({web_src:this.data.H5_URL+"/student/order?miniToken="+t});else this.setData({web_src:this.data.H5_URL+"/personal-info?miniToken="+t});else this.setData({web_src:this.data.H5_URL+"/my-worktable/students?miniToken="+t});else this.setData({web_src:this.data.H5_URL+"/my-worktable/coach?miniToken="+t})},increaseShareCount:function(){(0,e.isLogin)()&&(0,t.reqAddUserShareQuantity)()},onShareAppMessage:function(){var e=wx.getStorageSync("userInfo"),t="/pages/webviewPage/webviewPage?webUrl="+encodeURIComponent(r+"/help");return e&&(t+="&shareId="+e.shareId),this.increaseShareCount(),{title:"【爱教练】帮助中心",path:t}}});
},{isPage:true,isComponent:true,currentFile:'pages/webviewPage/webviewPage.js'});require("pages/webviewPage/webviewPage.js");