$gwx10_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_82 || [];
function gz$gwx10_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'优惠券'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'空空如也，去看看别的吧'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_82=true;
var x=['./tool-package/pages/oilsecure/ticket-manage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_82_1()
var hEX=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,hEX)
var oFX=_mz(z,'app-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oFX)
var cGX=_mz(z,'view',['class',6,'hidden',1],[],e,s,gg)
var oHX=_n('oil-ticket')
_(cGX,oHX)
var lIX=_n('list-nodata')
_rz(z,lIX,'text',8,e,s,gg)
_(cGX,lIX)
_(r,cGX)
var aJX=_n('app-privacy-setting')
_rz(z,aJX,'id',9,e,s,gg)
_(r,aJX)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/oilsecure/ticket-manage/index.wxml'] = [$gwx10_XC_82, './tool-package/pages/oilsecure/ticket-manage/index.wxml'];else __wxAppCode__['tool-package/pages/oilsecure/ticket-manage/index.wxml'] = $gwx10_XC_82( './tool-package/pages/oilsecure/ticket-manage/index.wxml' );
	;__wxRoute = "tool-package/pages/oilsecure/ticket-manage/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/oilsecure/ticket-manage/index.js";define("tool-package/pages/oilsecure/ticket-manage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var n=getApp().globalData.navigationBarHeight;Page({data:{navigationBarHeight:n,networkAwait:!1,networkFailed:!1},onLoad:function(n){},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/oilsecure/ticket-manage/index.js'});require("tool-package/pages/oilsecure/ticket-manage/index.js");