$gwx59_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_2 || [];
function gz$gwx59_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAuth']])
Z([[7],[3,'showWebView']])
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_2=true;
var x=['./uap/mp_ecard_sdk/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_2_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(r,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['uap/mp_ecard_sdk/index/index.wxml'] = [$gwx59_XC_2, './uap/mp_ecard_sdk/index/index.wxml'];else __wxAppCode__['uap/mp_ecard_sdk/index/index.wxml'] = $gwx59_XC_2( './uap/mp_ecard_sdk/index/index.wxml' );
	;__wxRoute = "uap/mp_ecard_sdk/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="uap/mp_ecard_sdk/index/index.js";define("uap/mp_ecard_sdk/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=e(require("../utils/getParameterByName")),a=e(require("../constants/log"));Component({options:{styleIsolation:"page-apply-shared"},data:{token:"",appName:"",isAgree:!!wx.getStorageSync("isAgree"),showAuth:!1,showWebView:!1,redirectUri:"",isNavigating:!1},methods:{onLoad:function(e){var t=this,a=e.token;this.setData({token:a,isAgree:!!wx.getStorageSync("isAgree"),redirectUri:wx.eidBaseUrl+"/api/v1/Redirect?token="+a},function(){t.setData({showWebView:!0}),t.getConfig(a)})},getConfig:function(e){var t=this;wx.request({url:wx.eidBaseUrl+"/api/v1/GetConfig?token="+e,method:"GET",success:function(o){if(wx.reportLogToEid({token:e,event:a.default.getConfig,errCode:o.data?o.data.ErrorCode:"",errMsg:o.data?o.data.ErrorMsg:""}),o.data&&0===o.data.ErrorCode){var i=o.data.Data.AppName;t.setData({appName:i})}else{var r=o.data.ErrorMsg;wx.showModal({title:"提示",content:r,showCancel:!1,success:function(){wx.navigateBack()}})}},fail:function(t){console.log("网络失败，请点击重新尝试",t),wx.reportLogToEid({token:e,event:a.default.getConfigFail,errCode:"",errMsg:t.errMsg}),wx.showModal({title:"提示",content:"网络失败，请点击重新尝试",showCancel:!1,success:function(){wx.navigateBack()}})}})},handleWebViewLoad:function(e){console.log("webview load",e.detail.src);var o=this.data.token,i=(0,t.default)("success",e.detail.src);i&&this.setData({showWebView:!1,showAuth:!0}),wx.reportLogToEid({token:o,event:a.default.webViewResult,errMsg:"success参数为"+i})},handleWebViewError:function(e){console.log("webview error",e),this.setData({showWebView:!1,showAuth:!0});var t=this.data.token;wx.reportLogToEid({token:t,event:a.default.webViewError,errMsg:e.detail.src})},changeAgree:function(){var e=!this.data.isAgree;this.setData({isAgree:e},function(){wx.setStorageSync("isAgree",e)})},navigateToEid:function(){var e=this.data.token;this.setData({isNavigating:!0});var t=this;wx.navigateToMiniProgram({appId:"wx0e2cb0b052a91c92",path:"pages/huiyan/index",extraData:{useHuiyan:!0,huiyanToken:e},success:function(){wx.eidTokenToCallback=e},complete:function(o){t.setData({isNavigating:!1}),wx.reportLogToEid({token:e,event:a.default.navigateToEid,errMsg:o.errMsg})}})}}});
},{isPage:true,isComponent:true,currentFile:'uap/mp_ecard_sdk/index/index.js'});require("uap/mp_ecard_sdk/index/index.js");