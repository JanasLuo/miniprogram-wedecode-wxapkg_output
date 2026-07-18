$gwx0_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_38 || [];
function gz$gwx0_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_38=true;
var x=['./subPackages/privacy-popup/index.wxml','../../base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_38_1()
var tKJ=e_[x[0]].i
_ai(tKJ,x[1],e_,x[0],1,1)
var eLJ=_v()
_(r,eLJ)
var bMJ=_oz(z,1,e,s,gg)
var oNJ=_gd(x[0],bMJ,e_,d_)
if(oNJ){
var xOJ=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
eLJ.wxXCkey=3
oNJ(xOJ,xOJ,eLJ,gg)
gg.f=cur_globalf
}
else _w(bMJ,x[0],2,14)
tKJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['subPackages/privacy-popup/index.wxml'] = [$gwx0_XC_38, './subPackages/privacy-popup/index.wxml'];else __wxAppCode__['subPackages/privacy-popup/index.wxml'] = $gwx0_XC_38( './subPackages/privacy-popup/index.wxml' );
	;__wxRoute = "subPackages/privacy-popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="subPackages/privacy-popup/index.js";define("subPackages/privacy-popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/slicedToArray");(wx.webpackJsonp=wx.webpackJsonp||[]).push([[4049],{7088:function(n,a,r){var t=r(6073),o=r(4595),i=r(758),c=r(118),s=r(6540),u=r(513),p=r.n(u),l=r(9966),d=r(4848),f="/pages/home/index",g={},v=function(){var n=(0,s.useState)(!1),a=e(n,2),r=a[0],u=a[1];(0,i.useLoad)((function(){var e;u(!0),f="/pages/home/index",g={};var n=(null===(e=(0,t.getCurrentInstance)().router)||void 0===e?void 0:e.params)||{},a=n.redirectPath,r=n.redirectQuery;if(a){var o="",i={};try{o=decodeURIComponent(a),i=JSON.parse(decodeURIComponent(r)),f=o,g=i}catch(e){}}}));return(0,d.jsx)(c.Ss,{className:"privacy-popup-container bui-default-light",children:(0,d.jsx)(l.A,{open:r,onConfirm:function(){u(!1);var e=f;e&&(e.startsWith("/")||(e="/"+e),p().navTo(f,(0,o.A)({},g),{redirect:!0}))},onCancel:function(){(0,i.showToast)({title:"须同意后才能继续使用大麦",icon:"none"})}})})};v.enableShareAppMessage=!0,Page((0,t.createPageConfig)(v,"subPackages/privacy-popup/index",{root:{cn:[]}},{enablePullDownRefresh:!1,enableShareAppMessage:!0,navigationBarTitleText:"",navigationBarTextStyle:"black",backgroundTextStyle:"light",navigationBarBackgroundColor:"#ffffff"}||{}))},513:function(e){e.exports=require("../../lib/router/index")}},function(e){e.O(0,[6907,8096,2076],(function(){return n=7088,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'subPackages/privacy-popup/index.js'});require("subPackages/privacy-popup/index.js");