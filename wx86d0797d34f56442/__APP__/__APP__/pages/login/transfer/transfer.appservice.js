$gwx_XC_62=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_62 || [];
function gz$gwx_XC_62_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_62_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_62_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_62_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_62_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_62_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_62=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_62=true;
var x=['./pages/login/transfer/transfer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_62_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_62";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_62();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/transfer/transfer.wxml'] = [$gwx_XC_62, './pages/login/transfer/transfer.wxml'];else __wxAppCode__['pages/login/transfer/transfer.wxml'] = $gwx_XC_62( './pages/login/transfer/transfer.wxml' );
	;__wxRoute = "pages/login/transfer/transfer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/transfer/transfer.js";define("pages/login/transfer/transfer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,n=require("../../../@babel/runtime/helpers/objectSpread2"),o=e(require("../util")),t=e(require("./transferAppConfig.js")),a=require("./loginStatusTransfer"),i=a.transferLoginStatus,r=(a.navToMPWithLoginStatus,requirePlugin("loginPlugin"));getApp();Page({data:{options:{}},onLoad:function(e){var n=e.appId,o=e.path;n&&o&&this.showModalFn(e),this.setData({options:e})},onReady:function(){},onShow:function(){this.data.options.appId||(o.default.h5Init(),i((function(e){console.log("enterOptions ======",e);var n=e.referrerInfo.extraData,t=n.redirectTo,a=n.pageType;console.log("h5 ===== pageType",a),"h5"===a?(console.log("h5 ===== redirectTo",t),o.default.redirectToH5({page:t})):wx.switchTab({url:t,fail:function(){wx.redirectTo({url:t})}})})))},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){},showModalFn:function(e){var a=e.appId,i=e.path,c=e.envVersion,u=e.needLogin,l=void 0===u?1:u,s=this;wx.showModal({title:"温馨提示",content:"即将跳转".concat(t.default[a].appName||"其他小程序"),showCancel:!0,cancelText:"取消",cancelColor:"#000000",confirmText:"确定",success:function(e){if(e.cancel)wx.navigateBack();else{if(1!=l)return void wx.navigateToMiniProgram({appId:a,path:decodeURIComponent(i),extraData:s.data.options,envVersion:c});o.default.h5Init(),r.getLoginToken().then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o={appId:a,path:t.default[a].loginTransferUrl,extraData:n({tokenkey:e.token_key,redirectTo:decodeURIComponent(i)},s.data.options),envVersion:c};0===e.err_code&&wx.navigateToMiniProgram(n({success:function(e){wx.navigateBack()},fail:function(e){wx.navigateBack()}},o))}))}},fail:function(e){},complete:function(e){}})}});
},{isPage:true,isComponent:true,currentFile:'pages/login/transfer/transfer.js'});require("pages/login/transfer/transfer.js");