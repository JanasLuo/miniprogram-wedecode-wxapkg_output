$gwx10_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_11 || [];
function gz$gwx10_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'block'])
Z([[6],[[7],[3,'orderInfo']],[3,'block']])
Z([a,[3,'block-'],[[7],[3,'index']]])
Z([[6],[[7],[3,'block']],[3,'content']])
Z([a,[3,'content-'],z[2][2]])
Z([[6],[[7],[3,'item']],[3,'item_value']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_11=true;
var x=['./finance-pay/pages/cashier/components/pay-order-info/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_11_1()
var x3C=_v()
_(r,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_v()
_(h7C,c9C)
var o0C=function(aBD,lAD,tCD,gg){
var bED=_v()
_(tCD,bED)
if(_oz(z,5,aBD,lAD,gg)){bED.wxVkey=1
}
bED.wxXCkey=1
return tCD
}
c9C.wxXCkey=2
_2z(z,3,o0C,c6C,f5C,gg,c9C,'item','index','content-{{index}}')
return h7C
}
x3C.wxXCkey=2
_2z(z,1,o4C,e,s,gg,x3C,'block','index','block-{{index}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = [$gwx10_XC_11, './finance-pay/pages/cashier/components/pay-order-info/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/pay-order-info/index.wxml'] = $gwx10_XC_11( './finance-pay/pages/cashier/components/pay-order-info/index.wxml' );
	;__wxRoute = "finance-pay/pages/cashier/components/pay-order-info/index";__wxRouteBegin = true;__wxAppCurrentFile__="finance-pay/pages/cashier/components/pay-order-info/index.js";define("finance-pay/pages/cashier/components/pay-order-info/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{orderInfo:{type:Object}}});
},{isPage:true,isComponent:true,currentFile:'finance-pay/pages/cashier/components/pay-order-info/index.js'});require("finance-pay/pages/cashier/components/pay-order-info/index.js");