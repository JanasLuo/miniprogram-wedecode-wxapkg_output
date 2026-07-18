$gwx19_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_4 || [];
function gz$gwx19_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_4=true;
var x=['./pages/order/follow/follow.wxml','../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_4_1()
var t1=e_[x[0]].i
_ai(t1,x[1],e_,x[0],1,1)
var e2=_v()
_(r,e2)
var b3=_oz(z,1,e,s,gg)
var o4=_gd(x[0],b3,e_,d_)
if(o4){
var x5=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
e2.wxXCkey=3
o4(x5,x5,e2,gg)
gg.f=cur_globalf
}
else _w(b3,x[0],2,14)
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/follow/follow.wxml'] = [$gwx19_XC_4, './pages/order/follow/follow.wxml'];else __wxAppCode__['pages/order/follow/follow.wxml'] = $gwx19_XC_4( './pages/order/follow/follow.wxml' );
	;__wxRoute = "pages/order/follow/follow";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/follow/follow.js";define("pages/order/follow/follow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../app"),(wx.webpackJsonpOrder=wx.webpackJsonpOrder||[]).push([[437],{5140:function(r,n,t){var e=t(5934),o=t(2101),a=t.n(o),u=t(455),c={navigationBarTitleText:"订单跟踪"};Page((0,e.createPageConfig)(function(){return(0,u.useMemo)(function(){var r,n=null===(r=a().getCurrentInstance().router)||void 0===r?void 0:r.params,t=n&&Object.keys(n).map(function(r){return"".concat(r,"=").concat(n[r]||"")}).join("&");a().redirectTo({url:"./index?".concat(t||"")})},[]),null},"follow/follow",{root:{cn:[]}},c||{}))},455:function(r){r.exports=require("@plato/tarojs/react")},5934:function(r){r.exports=require("@plato/tarojs/runtime")},7528:function(r){r.exports=require("@plato/tarojs/taro")}},function(r){var n=function(n){return r(r.s=n)};r.O(0,[216,592],function(){return n(5140)}),r.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/order/follow/follow.js'});require("pages/order/follow/follow.js");