$gwx56_XC_158=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_158 || [];
function gz$gwx56_XC_158_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_158_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_158_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_158_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_158_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_158_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_158=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_158=true;
var x=['./shangou/sub-extra/yoda/yoda-middle/yoda-middle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_158_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_158";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_158();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/sub-extra/yoda/yoda-middle/yoda-middle.wxml'] = [$gwx56_XC_158, './shangou/sub-extra/yoda/yoda-middle/yoda-middle.wxml'];else __wxAppCode__['shangou/sub-extra/yoda/yoda-middle/yoda-middle.wxml'] = $gwx56_XC_158( './shangou/sub-extra/yoda/yoda-middle/yoda-middle.wxml' );
	;__wxRoute = "shangou/sub-extra/yoda/yoda-middle/yoda-middle";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/sub-extra/yoda/yoda-middle/yoda-middle.js";define("shangou/sub-extra/yoda/yoda-middle/yoda-middle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../app.js"));var e=require("../../../adapter/index.js"),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),a=e.wxAPI.reLaunch,t=e.wxAPI.navigateBack,i={pageName:"yoda验证",data:{},redirect:!1,requestCode:0,onLoad:function(e){var i=r.getStorageSync("yodaOptionsData")||{},d=i.redirect,s=i.redirect_url,o=i.delta,n=i.requestCode,u=i.isPositive,p=void 0!==u&&u;this.redirect=d||!1,this.requestCode=n;var c=s;if(d){var l=c.split("?")[0];["/pages/index/index"].indexOf(l)>=0?a({url:"/pages/index/index"}):["/pages/orders/orders","/pages/mine/mine"].indexOf(l)>=0?a({url:c}):p?t({delta:1}):r.redirectTo({url:c})}else{var g=Object.create(null);g.requestCode=e.requestCode,g.responseCode=e.responseCode,g.status=e.status,getApp().yodaVerifyData=g,r.removeStorage({key:"yodaOptionsData",complete:function(){r.navigateBack({delta:o})}})}}};(0,e.InitPage)(i);
},{isPage:true,isComponent:true,currentFile:'shangou/sub-extra/yoda/yoda-middle/yoda-middle.js'});require("shangou/sub-extra/yoda/yoda-middle/yoda-middle.js");