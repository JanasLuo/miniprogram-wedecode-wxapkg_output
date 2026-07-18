$gwx13_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_9 || [];
function gz$gwx13_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_9=true;
var x=['./pages/bus/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bus/webview/index.wxml'] = [$gwx13_XC_9, './pages/bus/webview/index.wxml'];else __wxAppCode__['pages/bus/webview/index.wxml'] = $gwx13_XC_9( './pages/bus/webview/index.wxml' );
	;__wxRoute = "pages/bus/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bus/webview/index.js";define("pages/bus/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../common/index.js"),n=require("../utils/webview").default,t={buildLink:function(n){wx.j("Arp");var t=decodeURIComponent(n.url),s=o.URLUtil.parseURLParam(t);return e(e({},n),{},{needLogin:!0,needSocket:s.needSocket||""})},prePageCallback:function(e){wx.j("F5m"),console.log("options----",e)},onSocketMessage:function(e,n){var t=this;switch(wx.j("pFY"),console.log("message------",e),e.type){case"openOcr":o.cwx.component.ocr({bizType:"BUS",title:"证件识别"},(function(o){wx.j("mnb"),console.log("ocr result",o),o&&o.idCardNo?(t.showToast({icon:"none",message:"识别成功, 请确认信息后保存"}),t.socketClient.send({type:e.type,response:o})):t.showToast({icon:"none",message:"未识别到证件请重试"})}))}},onSocketOpen:function(e,o){wx.j("B2E"),console.log("options------",e)},onSocketClose:function(e,o){wx.j("icT"),console.log("options------",e)},onError:function(e,o){wx.j("Y3w"),console.log("e------",e)}};Object.setPrototypeOf(t,n),t.register();
},{isPage:true,isComponent:true,currentFile:'pages/bus/webview/index.js'});require("pages/bus/webview/index.js");