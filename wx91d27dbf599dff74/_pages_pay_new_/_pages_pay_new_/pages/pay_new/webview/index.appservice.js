$gwx14_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_9 || [];
function gz$gwx14_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_9=true;
var x=['./pages/pay_new/webview/index.wxml','../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_9_1()
var h1B=e_[x[0]].i
_ai(h1B,x[1],e_,x[0],1,1)
var o2B=_v()
_(r,o2B)
var c3B=_oz(z,1,e,s,gg)
var o4B=_gd(x[0],c3B,e_,d_)
if(o4B){
var l5B=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
o2B.wxXCkey=3
o4B(l5B,l5B,o2B,gg)
gg.f=cur_globalf
}
else _w(c3B,x[0],2,14)
h1B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pay_new/webview/index.wxml'] = [$gwx14_XC_9, './pages/pay_new/webview/index.wxml'];else __wxAppCode__['pages/pay_new/webview/index.wxml'] = $gwx14_XC_9( './pages/pay_new/webview/index.wxml' );
	;__wxRoute = "pages/pay_new/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pay_new/webview/index.js";define("pages/pay_new/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../app"),(wx.jsonpCheckout=wx.jsonpCheckout||[]).push([[295],{3929:function(t,e,n){var r=n(5934),o=n(455),i=n(742),u=n.n(i),a=n(8350),c=n(4913),l=n(333),s=n(5715),f=n(5237),v=(0,l.Z)((0,s.Z)(function(t){var e,n=t.navigation,r=(0,o.useRef)();(0,o.useEffect)(function(){var t,e=u().getCurrentPages(),n=e[e.length-1];return r.current=null===(t=n.getOpenerEventChannel)||void 0===t?void 0:t.call(n),function(){var t;"function"==typeof(null===(t=r.current)||void 0===t?void 0:t.emit)&&r.current.emit("destory")}},[]),(0,o.useEffect)(function(){var t,e=null===(t=u().getCurrentInstance().router)||void 0===t?void 0:t.params,r=(null===e||void 0===e?void 0:e.title)&&decodeURIComponent(e.title);r&&n.setTitle(r),r&&u().setNavigationBarTitle({title:r})},[n]),(0,o.useEffect)(function(){c.Z.state()},[]);var i=(0,o.useCallback)(function(t){var e;"function"==typeof(null===(e=r.current)||void 0===e?void 0:e.emit)&&r.current.emit("message",t)},[]),l=(0,o.useCallback)(function(t){var e;"function"==typeof(null===(e=r.current)||void 0===e?void 0:e.emit)&&r.current.emit("load",t)},[]),s=(0,o.useCallback)(function(t){var e;"function"==typeof(null===(e=r.current)||void 0===e?void 0:e.emit)&&r.current.emit("error",t)},[]),v=null===(e=u().getCurrentInstance().router)||void 0===e?void 0:e.params;return null!==v&&void 0!==v&&v.url?(0,f.jsx)(a.WebView,{className:"",onMessage:i,onLoad:l,onError:s,src:decodeURIComponent(v.url)}):null})),d={navigationBarTitleText:"预览",navigationStyle:"custom"};Page((0,r.createPageConfig)(v,"webview/index",{root:{cn:[]}},d||{}))},8350:function(t){t.exports=require("@plato/tarojs/components")},455:function(t){t.exports=require("@plato/tarojs/react")},5237:function(t){t.exports=require("@plato/tarojs/react-jsx-runtime")},5934:function(t){t.exports=require("@plato/tarojs/runtime")},7528:function(t){t.exports=require("@plato/tarojs/taro")}},function(t){var e=function(e){return t(t.s=e)};t.O(0,[216,592],function(){return e(3929)}),t.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/pay_new/webview/index.js'});require("pages/pay_new/webview/index.js");