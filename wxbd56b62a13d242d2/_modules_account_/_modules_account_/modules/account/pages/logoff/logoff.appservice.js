$gwx0_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_12 || [];
function gz$gwx0_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'modal'])
Z([[7],[3,'showModal']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_12=true;
var x=['./modules/account/pages/logoff/logoff.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_12_1()
var tYC=_mz(z,'tms-overlay',['hideOnTap',0,'id',1,'show',1],[],e,s,gg)
_(r,tYC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/logoff/logoff.wxml'] = [$gwx0_XC_12, './modules/account/pages/logoff/logoff.wxml'];else __wxAppCode__['modules/account/pages/logoff/logoff.wxml'] = $gwx0_XC_12( './modules/account/pages/logoff/logoff.wxml' );
	;__wxRoute = "modules/account/pages/logoff/logoff";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/logoff/logoff.js";define("modules/account/pages/logoff/logoff.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},r=require("../../../../@babel/runtime/helpers/asyncToGenerator");getApp({allowDefault:!0});var a=getApp({allowDefault:!0}).tms;Page({data:{showModal:!1},onLoadOptions:{},onLoad:function(e){var a=this;return r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:a.onLoadOptions=e;case 1:case"end":return t.stop()}}),r)})))()},onShow:function(){return r(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},clickBtn:function(){var e=this;return r(t.default.mark((function r(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.setData({showModal:!0});case 1:case"end":return t.stop()}}),r)})))()},agree:function(){var e=this;return r(t.default.mark((function r(){var n,o,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,a.createRequest().doRequest("acct/deleteUser",{},"post");case 3:n=t.sent,o=n.errCode,s=n.errMsg,0===o?(wx.clearStorageSync(),wx.reLaunch({url:"/modules/account/pages/logoffstatus/logoffstatus"}),e.setData({showModal:!1})):e.retry(s),t.next=12;break;case 9:t.prev=9,t.t0=t.catch(0),e.retry(t.t0);case 12:case"end":return t.stop()}}),r,null,[[0,9]])})))()},retry:function(e){wx.showToast({title:"操作失败，失败原因：".concat(e,"，请稍后重试"),icon:"error",duration:2e3})},onCancel:function(){this.setData({showModal:!1})},tmsAutoReport:!0,tmsReportEvents:[{name:"clickBtn",type:"catch:tap"},{name:"onCancel",type:"bind:tap"},{name:"agree",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/logoff/logoff.js'});require("modules/account/pages/logoff/logoff.js");