$gwx19_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_9 || [];
function gz$gwx19_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_9=true;
var x=['./pages/order/webview/index.wxml','../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_9_1()
var bUB=e_[x[0]].i
_ai(bUB,x[1],e_,x[0],1,1)
var oVB=_v()
_(r,oVB)
var xWB=_oz(z,1,e,s,gg)
var oXB=_gd(x[0],xWB,e_,d_)
if(oXB){
var fYB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
oVB.wxXCkey=3
oXB(fYB,fYB,oVB,gg)
gg.f=cur_globalf
}
else _w(xWB,x[0],2,14)
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/webview/index.wxml'] = [$gwx19_XC_9, './pages/order/webview/index.wxml'];else __wxAppCode__['pages/order/webview/index.wxml'] = $gwx19_XC_9( './pages/order/webview/index.wxml' );
	;__wxRoute = "pages/order/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/webview/index.js";define("pages/order/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../app"),(wx.webpackJsonpOrder=wx.webpackJsonpOrder||[]).push([[295],{9548:function(e,r,o){var n=o(5934),t=o(2650),i=o(8350),a=o(2101),u=o.n(a),c=o(5237),l={navigationBarTitleText:""};Page((0,n.createPageConfig)(function(){var e,r=null===(e=u().getCurrentInstance().router)||void 0===e?void 0:e.params;if(null!==r&&void 0!==r&&r.title&&u().setNavigationBarTitle({title:decodeURIComponent(r.title)}),null!==r&&void 0!==r&&r.wbUrl){var o=decodeURIComponent(r.wbUrl);return(0,c.jsx)(i.WebView,(0,t.Z)((0,t.Z)({},r),{},{src:o,onLoad:function(e){console.log("loaded",e)},onError:function(e){console.log("error",e)}}))}return null},"webview/index",{root:{cn:[]}},l||{}))},8350:function(e){e.exports=require("@plato/tarojs/components")},5237:function(e){e.exports=require("@plato/tarojs/react-jsx-runtime")},5934:function(e){e.exports=require("@plato/tarojs/runtime")},7528:function(e){e.exports=require("@plato/tarojs/taro")}},function(e){var r=function(r){return e(e.s=r)};e.O(0,[216,592],function(){return r(9548)}),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/order/webview/index.js'});require("pages/order/webview/index.js");