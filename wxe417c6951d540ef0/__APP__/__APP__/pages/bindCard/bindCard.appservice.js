$gwx_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_18 || [];
function gz$gwx_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_18=true;
var x=['./pages/bindCard/bindCard.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_18_1()
var cMD=_n('top-left-home-button')
_(r,cMD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/bindCard/bindCard.wxml'] = [$gwx_XC_18, './pages/bindCard/bindCard.wxml'];else __wxAppCode__['pages/bindCard/bindCard.wxml'] = $gwx_XC_18( './pages/bindCard/bindCard.wxml' );
	;__wxRoute = "pages/bindCard/bindCard";__wxRouteBegin = true;__wxAppCurrentFile__="pages/bindCard/bindCard.js";define("pages/bindCard/bindCard.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../utils/bindCards"),i=require("../../utils/configHttp"),e=require("../../utils/textUtils");Page({data:{mainTitle:"",subTitle:""},onLoad:function(t){var e=this;(0,i.request)(i.api.currMaterielFloor,{floorNameList:["init_bt_ffcard_aibankBindCard"]},{},{success:function(t){var i,l=(null==t?void 0:t.resultData)||{},n=null==l||null===(i=l.result)||void 0===i?void 0:i.code,r=null==l?void 0:l.floorInfoList;if("0000"===n&&r&&r[0]&&r[0][0]){var a=r[0][0],o=a.mainTitle,u=void 0===o?"":o,s=a.subTitle,d=void 0===s?"":s;u=e.styleTitle(u),d=e.styleTitle(d),console.log("--------------- titles --------",u,d),e.setData({mainTitle:u,subTitle:d})}}})},styleTitle:function(t){return(0,e.styleDiffText2Array)(t,/\$\{[^\$\{\}]+\}/).map((function(t){return t.text=t.text.replace(/\$|\{|\}/g,""),t}))},handleBindCardButton:function(){(0,t.aibankBindCardToWx)()}});
},{isPage:true,isComponent:true,currentFile:'pages/bindCard/bindCard.js'});require("pages/bindCard/bindCard.js");