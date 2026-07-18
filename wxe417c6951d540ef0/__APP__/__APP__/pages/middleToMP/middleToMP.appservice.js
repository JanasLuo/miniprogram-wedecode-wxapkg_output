$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./pages/middleToMP/middleToMP.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/middleToMP/middleToMP.wxml'] = [$gwx_XC_42, './pages/middleToMP/middleToMP.wxml'];else __wxAppCode__['pages/middleToMP/middleToMP.wxml'] = $gwx_XC_42( './pages/middleToMP/middleToMP.wxml' );
	;__wxRoute = "pages/middleToMP/middleToMP";__wxRouteBegin = true;__wxAppCurrentFile__="pages/middleToMP/middleToMP.js";define("pages/middleToMP/middleToMP.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../utils/logger");Page({data:{},onLoad:function(e){var n=this,r=e.appId,t=void 0===r?"":r,a=e.path,i=decodeURIComponent(void 0===a?"":a);"wxe417c6951d540ef0"!==t&&t?wx.showModal({content:"前往查看活动页面",showCancel:!1,confirmText:"确定",success:function(o){o.confirm&&n.navToOtherMP(t,i)}}):wx.reLaunch({url:i.startsWith("/")?i:"/"+i,success:function(e){console.log(e),(0,o.logger)("NORMAL",{url:i,result:e,desc:"跳转小程序页面中转页-wx.reLaunch 跳转成功"},"MIDDLE_JUMP_SUCCESS")},fail:function(e){console.error(e),wx.showToast({title:"跳转失败",icon:"none"}),(0,o.logger)("ERROR",{url:i,err:e,desc:"跳转小程序页面中转页-wx.reLaunch 跳转失败"},"MIDDLE_JUMP_ERROR")}})},navToOtherMP:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";wx.navigateToMiniProgram({appId:e,path:n.startsWith("/")?n.substring(1):n,success:function(r){console.log(r),(0,o.logger)("NORMAL",{appId:e,path:n,result:r,desc:"跳转小程序页面中转页-wx.navigateToMiniProgram 跳转成功"},"MIDDLE_JUMP_SUCCESS")},fail:function(r){console.error(r),(null==r?void 0:r.errMsg.indexOf("cancel"))>-1?(0,o.logger)("INFO",{appId:e,path:n,err:r,desc:"跳转小程序页面中转页-wx.navigateToMiniProgram 跳转取消"},"MIDDLE_JUMP_CANCEL"):(wx.showToast({title:"跳转失败",icon:"none"}),(0,o.logger)("ERROR",{appId:e,path:n,err:r,desc:"跳转小程序页面中转页-wx.navigateToMiniProgram 跳转失败"},"MIDDLE_JUMP_ERROR"))}})}});
},{isPage:true,isComponent:true,currentFile:'pages/middleToMP/middleToMP.js'});require("pages/middleToMP/middleToMP.js");