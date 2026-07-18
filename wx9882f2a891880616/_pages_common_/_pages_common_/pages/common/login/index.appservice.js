$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./pages/common/login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/login/index.wxml'] = [$gwx5_XC_0, './pages/common/login/index.wxml'];else __wxAppCode__['pages/common/login/index.wxml'] = $gwx5_XC_0( './pages/common/login/index.wxml' );
	;__wxRoute = "pages/common/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common/login/index.js";define("pages/common/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[2942],{x9xD:function(n,o,e){var i=e("3+UJ");(0,i.Zb)("H5-login").printInfo,Page({data:{},handleJump:function(n,o){void 0===o&&(o=!0),setTimeout((function(){(0,i.s)(n)?wx.reLaunch({url:"/pages/tongcheng-webview/index"}):(0,i.WO)(n,{redirect:o})}),1e3)},onLoad:function(n){var o=this,e=i.EA.$getUserInfo();if(null==e?void 0:e.munb){var t=function(){i.EA.$off("logout",t),o.handleLogin(n)};i.EA.$on("logout",t),i.EA.unbind((function(){}),(function(){return o.handleLogin(n)}))}else this.handleLogin(n)},handleLogin:function(n){var o=this,e=n.webviewUrl,t=void 0===e?"":e,u=n.redirect,r=void 0===u?"true":u,d=decodeURIComponent(t),c=function(){i.EA.$off("login",c),o.handleJump(d,(0,i.oA)(r))};i.EA.$on("login",c),i.EA.$goLogin({redirect:!0})}})}},function(n){n.O(0,[9986,2993],(function(){return"x9xD",n(n.s="x9xD")})),n.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/common/login/index.js'});require("pages/common/login/index.js");