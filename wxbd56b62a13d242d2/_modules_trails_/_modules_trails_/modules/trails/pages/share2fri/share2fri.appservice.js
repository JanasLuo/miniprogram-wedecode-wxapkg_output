$gwx17_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_45 || [];
function gz$gwx17_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'page'])
Z([3,'transparent'])
Z([1,true])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_45=true;
var x=['./modules/trails/pages/share2fri/share2fri.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_45_1()
var tEP=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var eFP=_mz(z,'tms-navbar',['backgroundColor',2,'customTitle',1],[],e,s,gg)
_(tEP,eFP)
_(r,tEP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/share2fri/share2fri.wxml'] = [$gwx17_XC_45, './modules/trails/pages/share2fri/share2fri.wxml'];else __wxAppCode__['modules/trails/pages/share2fri/share2fri.wxml'] = $gwx17_XC_45( './modules/trails/pages/share2fri/share2fri.wxml' );
	;__wxRoute = "modules/trails/pages/share2fri/share2fri";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/share2fri/share2fri.js";define("modules/trails/pages/share2fri/share2fri.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{},onLoad:function(a){console.log("~~share2fri onLoad",a);var e=a.wecarId,t=a.additionalInfo;this.wecarId=e,this.shareId=t},onShareAppMessage:function(){return{title:"我出发了，点击查看我的实时位置",path:"/modules/trails/pages/shareloc/shareloc?shareId=".concat(this.shareId,"&wecarId=").concat(this.wecarId),imageUrl:"./images/ic_location_share.png"}},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/share2fri/share2fri.js'});require("modules/trails/pages/share2fri/share2fri.js");