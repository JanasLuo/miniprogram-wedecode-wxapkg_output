$gwx_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_39 || [];
function gz$gwx_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_39=true;
var x=['./index/pages/qrcode/qrcode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/qrcode/qrcode.wxml'] = [$gwx_XC_39, './index/pages/qrcode/qrcode.wxml'];else __wxAppCode__['index/pages/qrcode/qrcode.wxml'] = $gwx_XC_39( './index/pages/qrcode/qrcode.wxml' );
	;__wxRoute = "index/pages/qrcode/qrcode";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/qrcode/qrcode.js";define("index/pages/qrcode/qrcode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),o=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,t=require("../../../utils/lx.js"),n={1:"/index/pages/mt/mt",2:"/pt-skyline/order/order-list",3:"/index/pages/mine/mine",4:"/index/pages/search/search",5:"/index/pages/h5/h5",6:"/index/pages/poi/poi",7:"/index/pages/poi/poi?showtype=hotel",8:"/index/pages/poi/poi?showtype=cinema",9:"/index/pages/poi/poi?showtype=travel",a:"/index/pages/hotel/index",b:"/index/pages/movie/index",c:"/dache/pages/home/index",d:"/mt/pages/food/poi",e:"/food/pages/mt/deal/deal",f:"/mtMall/pages/commodityList/index",g:"/dynamic-lottery/pages/detail",h:"/maicai/pages/index/index"};o({data:{},onLoad:function(o){var a={},r={},s=decodeURIComponent(o.q||"").replace("http://i.meituan.com/wrapapi/qrcode/","").split("?"),d=e(s,2),p=d[0],c=d[1];if(c&&c.split("&").forEach((function(i){var o=i.split("="),t=e(o,2),n=t[0],r=t[1];a[n]=r})),!a.utm_source&&!a.lch&&a.url){var l="";try{l=decodeURIComponent(a.url)}catch(e){console.log(e)}var m=l.split("?"),u=e(m,2)[1];if(u&&u.indexOf("%")>=0)try{u=decodeURIComponent(u)}catch(e){console.log(e)}if(u)if(u.indexOf("?")>=0){var h=u.split("?"),f=e(h,2)[1];Object.assign(r,this.dealWithUriParams(f))}else Object.assign(r,this.dealWithUriParams(u))}var g=a.utm_source||r.utm_source,x=a.lch||r.lch;if(x&&t.setLch&&t.setLch(x),g&&t.setUTM({utm_source:g}),p&&n[p]){var v=n[p].indexOf("?")>=0?"&":"?";i.redirectTo({url:n[p]+(c?v+c:"")})}else a.url?i.redirectTo({url:decodeURIComponent(a.url)}):i.redirectTo({url:"/index/pages/home/home"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},dealWithUriParams:function(i){var o={};return i&&i.split("&").forEach((function(i){var t=i.split("="),n=e(t,2),a=n[0],r=n[1];o[a]=r})),o}});
},{isPage:true,isComponent:true,currentFile:'index/pages/qrcode/qrcode.js'});require("index/pages/qrcode/qrcode.js");