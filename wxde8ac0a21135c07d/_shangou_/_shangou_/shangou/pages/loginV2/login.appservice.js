$gwx56_XC_112=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_112 || [];
function gz$gwx56_XC_112_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_112_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_112_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_112_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'login-container'])
Z([3,'head-logo'])
Z([3,'https://p1.meituan.net/waimaiwxapp/bb0a37d7a19197c48191fcd0755219e76022.png'])
Z([3,'loading-logo'])
Z([3,'https://p1.meituan.net/waimaiwxapp/41ebb5cdb734f7c51ee9be06539dfa3414207.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_112_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_112_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_112=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_112=true;
var x=['./shangou/pages/loginV2/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_112_1()
var cEKB=_n('view')
_rz(z,cEKB,'class',0,e,s,gg)
var oFKB=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(cEKB,oFKB)
var lGKB=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(cEKB,lGKB)
_(r,cEKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_112";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_112();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/pages/loginV2/login.wxml'] = [$gwx56_XC_112, './shangou/pages/loginV2/login.wxml'];else __wxAppCode__['shangou/pages/loginV2/login.wxml'] = $gwx56_XC_112( './shangou/pages/loginV2/login.wxml' );
	;__wxRoute = "shangou/pages/loginV2/login";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/pages/loginV2/login.js";define("shangou/pages/loginV2/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../app.js"));var e=require("../../adapter/index.js"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),a=require("../../utils/mix.js"),t=require("../base.js"),n={pageName:"login",data:{},login_page:0,getReportData:function(){return{cid:"c_inwfwgvo",val:{custom:{login_page:this.login_page}}}},onLoad:function(a){var t=a.login_page,n=a.afterLoginAction,r=0===t?3:0;(0,e.Login)({type:2,afterLoginAction:n,login_entry:r,waitBack:!0}).finally((function(){i.navigateBack()}))}};(0,e.InitPage)(a(n,t));
},{isPage:true,isComponent:true,currentFile:'shangou/pages/loginV2/login.js'});require("shangou/pages/loginV2/login.js");