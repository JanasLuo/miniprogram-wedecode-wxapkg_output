$gwx33_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_0 || [];
function gz$gwx33_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_0=true;
var x=['./pages/oauth/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/oauth/index.wxml'] = [$gwx33_XC_0, './pages/oauth/index.wxml'];else __wxAppCode__['pages/oauth/index.wxml'] = $gwx33_XC_0( './pages/oauth/index.wxml' );
	;__wxRoute = "pages/oauth/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/oauth/index.js";define("pages/oauth/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../bases/page.js"),o=function(t){if(t&&t.__esModule)return t;var o={};if(null!=t)for(var a in t)Object.prototype.hasOwnProperty.call(t,a)&&(o[a]=t[a]);return o.default=t,o}(require("../../common/login/login"));new t.JDPage({data:{sure:!1,extraData:{appKey:"",redirectUri:"",wxAppId:"",scope:""},authMessage:{}},onLoad:function(t){console.log("onload options ",t),this.setData({extraData:t})},onShow:function(){this.getAuthMessage()},gotoJDProtocal:function(t){this.$goto(t.target.dataset.link)},check:function(){this.setData({sure:!this.data.sure})},getAuthMessage:function(){var t=this,o=this.data.extraData;this.commonRequest({functionId:"jingdong.jos.wx.getAuthLoginPageMsg",data:o}).then(function(o){console.log("获取authCode成功",o),t.setData({authMessage:o})}).catch(function(t){console.log("授权失败",t),"306"==t.code?wx.showToast({title:"wxAppId与应用信息设置的wxAppId不同",icon:"none"}):wx.showToast({title:"获取用户信息失败，请重试",icon:"none"})})},sureAuth:function(){var t=this;if(this.data.sure){var o=this.data.authMessage;this.commonRequest({functionId:"jingdong.jos.wx.createCode",data:o}).then(function(o){console.log("授权成功",o),t.data.extraData.redirectUri?wx.navigateToMiniProgram({appId:t.data.extraData.wxAppId,path:t.data.extraData.redirectUri,extraData:{code:o}}):t.backMiniprogram(o)}).catch(function(t){console.log("授权失败",t),"20010"==t.code?wx.showToast({title:"服务Token已过期，请返回上一步后重新进入页面授权",icon:"none"}):wx.showToast({title:"授权失败！请重新尝试授权",icon:"none"})})}else wx.showToast({title:"请阅读并勾选协议后进行下一步操作",icon:"none"})},commonRequest:function(t){var a=t.functionId,e=t.data,n=this;return new Promise(function(t,i){wx.$.request.post({url:"https://api.m.jd.com/",eidReport:!0,color:!0,verifyCode:"",data:{appid:"hot_channel",functionId:a,body:JSON.stringify(e)}}).then(function(e){var s=e.body;"0"==s.code?t(s.data):"-2"==s.code?o.doLogin().then(function(){"jingdong.jos.wx.getAuthLoginPageMsg"==a?n.getAuthMessage():n.sureAuth()}).catch(function(t){i(t)}):i(s)},function(t){i(t)})})},rejectAuth:function(){this.backMiniprogram()},backMiniprogram:function(t){wx.navigateBackMiniProgram({extraData:{code:t},success:function(o){console.log("navigateBackMiniProgram success",t+o)},fail:function(o){console.log("navigateBackMiniProgram fail",t+o)}})}});
},{isPage:true,isComponent:true,currentFile:'pages/oauth/index.js'});require("pages/oauth/index.js");