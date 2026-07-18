$gwx8_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_10 || [];
function gz$gwx8_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCancel'])
Z([3,'onChoosePoi'])
Z([[7],[3,'city']])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_10=true;
var x=['./modules/me/pages/choosepoi/choosepoi.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_10_1()
var tCD=_mz(z,'tms-choose-poi',['bind:cancel',0,'bind:choosepoi',1,'city',1],[],e,s,gg)
_(r,tCD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/choosepoi/choosepoi.wxml'] = [$gwx8_XC_10, './modules/me/pages/choosepoi/choosepoi.wxml'];else __wxAppCode__['modules/me/pages/choosepoi/choosepoi.wxml'] = $gwx8_XC_10( './modules/me/pages/choosepoi/choosepoi.wxml' );
	;__wxRoute = "modules/me/pages/choosepoi/choosepoi";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/choosepoi/choosepoi.js";define("modules/me/pages/choosepoi/choosepoi.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Page({data:{city:""},eventChannel:null,onChoosePoiFunc:"",onCancelChoosePoiFunc:"",onLoad:function(n){var o=n.city,e=void 0===o?"":o;this.setData({city:e||"深圳市"}),this.eventChannel="function"==typeof this.getOpenerEventChannel?this.getOpenerEventChannel():null,this.onChoosePoiFunc=n.onChoosePoiFunc||"onChoosePoi",this.onCancelChoosePoiFunc=n.onCancelChoosePoiFunc||"onCancelChoosePoi"},onChoosePoi:function(n){this.emit("onChoosePoi",n.detail.poi,this.onChoosePoiFunc),wx.navigateBack({})},onCancel:function(){this.emit("onCancel",{},this.onCancelChoosePoiFunc),wx.navigateBack({})},emit:function(n,o,e){var t;if("function"==typeof(null==this||null===(t=this.eventChannel)||void 0===t?void 0:t.emit))this.eventChannel.emit(n,o||{});else if("string"==typeof e&&e){var i=getCurrentPages(),s=i.length>1?i[i.length-2]:null;s&&"function"==typeof s[e]&&s[e](o)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onChoosePoi",type:"bind:choosepoi"},{name:"onCancel",type:"bind:cancel"}]});
},{isPage:true,isComponent:true,currentFile:'modules/me/pages/choosepoi/choosepoi.js'});require("modules/me/pages/choosepoi/choosepoi.js");