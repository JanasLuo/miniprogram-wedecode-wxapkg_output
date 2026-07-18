$gwx4_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_3 || [];
function gz$gwx4_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onError'])
Z([3,'onSuccess'])
Z([[7],[3,'data']])
Z([[7],[3,'ready']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_3=true;
var x=['./modules/x/facialrecognize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_3_1()
var lY=_mz(z,'tms-facial-recognize',['bind:verify-error',0,'bind:verify-success',1,'data',1,'pageReady',2],[],e,s,gg)
_(r,lY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/x/facialrecognize/index.wxml'] = [$gwx4_XC_3, './modules/x/facialrecognize/index.wxml'];else __wxAppCode__['modules/x/facialrecognize/index.wxml'] = $gwx4_XC_3( './modules/x/facialrecognize/index.wxml' );
	;__wxRoute = "modules/x/facialrecognize/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/x/facialrecognize/index.js";define("modules/x/facialrecognize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),o=["mode"];Page({data:{data:{mode:-1,ready:!1}},onLoad:function(e){var s=this;return n(t.default.mark((function n(){var i,u,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:u=e.mode,c=a(e,o),s.setData({data:r({mode:parseFloat(u,10)},c)}),s.eventChannel=null===(i=s.getOpenerEventChannel)||void 0===i?void 0:i.call(s);case 3:case"end":return t.stop()}}),n)})))()},onReady:function(){this.setData({ready:!0})},onSuccess:function(e){var r=this;return n(t.default.mark((function a(){var n;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:null===(n=r.eventChannel)||void 0===n||n.emit("onMessage",{type:"success",payload:e.detail}),wx.navigateBack();case 2:case"end":return t.stop()}}),a)})))()},onError:function(e){var t;null===(t=this.eventChannel)||void 0===t||t.emit("onMessage",{type:"error",payload:e.detail}),wx.navigateBack()},tmsAutoReport:!0,tmsReportEvents:[{name:"onSuccess",type:"bind:verify-success"},{name:"onError",type:"bind:verify-error"}]});
},{isPage:true,isComponent:true,currentFile:'modules/x/facialrecognize/index.js'});require("modules/x/facialrecognize/index.js");