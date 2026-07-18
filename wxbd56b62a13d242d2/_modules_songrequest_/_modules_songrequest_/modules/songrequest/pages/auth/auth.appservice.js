$gwx16_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_7 || [];
function gz$gwx16_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_7=true;
var x=['./modules/songrequest/pages/auth/auth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_7_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/auth/auth.wxml'] = [$gwx16_XC_7, './modules/songrequest/pages/auth/auth.wxml'];else __wxAppCode__['modules/songrequest/pages/auth/auth.wxml'] = $gwx16_XC_7( './modules/songrequest/pages/auth/auth.wxml' );
	;__wxRoute = "modules/songrequest/pages/auth/auth";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/auth/auth.js";define("modules/songrequest/pages/auth/auth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var r=getApp({allowDefault:!0});Page({data:{url:"",display:!1},onLoadOptions:{},onLoad:function(e){this.onLoadOptions=e;var t=this.onLoadOptions.wecarId;a.default.setWecarId(t)},onShow:function(){var n=this;return t(e.default.mark((function t(){var o,s,c,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return o=n.onLoadOptions.wecarId,e.next=3,r.tms.getLoginInfo();case 3:return s=e.sent,c=s.userId,u="https://kg.qq.com/node/openoauth/authorize?appid=100018&redirect_uri=".concat(encodeURIComponent("https://web.tai.qq.com/karaoke-login"),"&response_type=code&scope=snsapi_login&wx_scope=snsapi_userinfo&state=").concat(o,".").concat(c),e.prev=6,e.next=9,a.default.getWecarStatAppverInfo();case 9:return e.next=11,a.default.bindKgTai();case 11:wx.reLaunch({url:"/launch/launch?target=songrequest&wecarId=".concat(o)}),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(6),n.setData({url:u,display:!0});case 17:case"end":return e.stop()}}),t,null,[[6,14]])})))()},tmsAutoReport:!0,tmsReportEvents:[]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/auth/auth.js'});require("modules/songrequest/pages/auth/auth.js");