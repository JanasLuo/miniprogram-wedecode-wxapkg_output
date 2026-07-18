$gwx_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_27 || [];
function gz$gwx_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'verifyEvent'])
Z([3,'yoda'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_27=true;
var x=['./index/pages/antiReq/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_27_1()
var oHK=_mz(z,'yoda',['bind:yodaevent',0,'id',1,'title',1],[],e,s,gg)
_(r,oHK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/antiReq/index.wxml'] = [$gwx_XC_27, './index/pages/antiReq/index.wxml'];else __wxAppCode__['index/pages/antiReq/index.wxml'] = $gwx_XC_27( './index/pages/antiReq/index.wxml' );
	;__wxRoute = "index/pages/antiReq/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/antiReq/index.js";define("index/pages/antiReq/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),r=e(require("../../../store.js")),i=require("../../../utils/debug.js"),n=require("../../../utils/util.js"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0});(0,require("../../../npm/@mtfe/archer/dist/es6/index.js").page)({onReady:function(){var e=this;this.report({key:"反爬验证页面-曝光"});var t=r.default.state.requestCode,n=getApp().finger;this.Yoda=this.selectComponent("#yoda"),n?n.then((function(r){r.finger.g((function(r){e.Yoda.init({requestCode:t,env:(0,i.getEnv)(),appletsfp:r})}))})):this.Yoda.init({requestCode:t,env:(0,i.getEnv)()})},onUnload:function(){r.default.commit("updateAntiReqLock","open")},verifyEvent:function(e){var t=this,i=r.default.state.urlWithReq,n=e.detail&&e.detail.status;n?this.report({key:"反爬验证页面-验证成功"}):this.report({key:"反爬验证页面-验证失败"}),setTimeout((function(){var e=getCurrentPages(),r=e[e.length-1];((r&&r.route)===t.route?o.redirectTo:o.navigateTo)({url:"/"+i.url})}),200),setTimeout((function(){n&&o.showToast({title:"服务更新，建议重新启动小程序",icon:"none",duration:3e3})}),1e3)},report:function(e){var i=r.default.state.urlWithReq;getApp().getOpenId().then((function(r){var o=JSON.stringify(t(t({},i),{},{openId:r}));(0,n.owlErrorReport)({key:e.key,tag:{errorMsg:o}})}))}});
},{isPage:true,isComponent:true,currentFile:'index/pages/antiReq/index.js'});require("index/pages/antiReq/index.js");