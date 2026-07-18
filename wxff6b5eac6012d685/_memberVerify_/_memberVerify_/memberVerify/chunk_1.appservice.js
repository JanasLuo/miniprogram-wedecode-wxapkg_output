$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isRegister']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./memberVerify/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var fS=_v()
_(r,fS)
if(_oz(z,0,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['memberVerify/pages/index/index.wxml'] = [$gwx10_XC_1, './memberVerify/pages/index/index.wxml'];else __wxAppCode__['memberVerify/pages/index/index.wxml'] = $gwx10_XC_1( './memberVerify/pages/index/index.wxml' );
	;__wxRoute = "memberVerify/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="memberVerify/pages/index/index.js";define("memberVerify/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=getApp(),t=require("../../../utils/request"),o=require("../../../utils/util"),a=function(e,t){return!!e||(wx.showToast({title:t,icon:"none",duration:1500}),!1)},n=function(e){return e?!!/^1[3456789]\d{9}$/.test(e)||(wx.showToast({title:"请填写正确的手机号",icon:"none",duration:1500}),!1):(wx.showToast({title:"请填写手机号",icon:"none",duration:1500}),!1)};Page({data:{isRegister:!1,registerInfo:{},loginParams:{},count:60,code:"",showCodeBtn:!0,hidePwdFlag:!0,eyeImage:"../../images/closed.png"},onLoad:function(e){wx.removeStorageSync("hywToken");var t=e.code,o={code:t,openId:wx.getStorageSync("openId")};this.setData({code:t,loginParams:o}),this.imctaLogin()},imctaLogin:function(){var t=this,o=t.data.loginParams;wx.request({url:e.globalData.url+"tp-base/api/imcta/api/imctaLogin",method:"get",data:o,success:function(e){if(e.data.success)wx.setStorageSync("hywToken",e.data.token),t.queryAccountType();else if(e.data.needregist){var o=t.data.registerInfo;o.phone=e.data.phone,t.setData({registerInfo:o,isRegister:!0})}else wx.showToast({title:e.data.msg,icon:"none",duration:1500})},fail:function(){wx.showModal({title:"提示",content:"网络繁忙，请稍候重试！",showCancel:!1,success:function(e){}})}})},queryAccountType:function(){t.post(e.globalData.ctaUrl+"account/queryAccountType",{},(function(e){var t=e.data.roleType;"0"==e.data.memberBaseInfoStatus?"0"==t||"1"==t?wx.redirectTo({url:"../memberChoose/memberChoose"}):"2"==t&&wx.redirectTo({url:"../checkDetails/checkDetails?memberType=2"}):"1"==t&&wx.redirectTo({url:"../checkDetails/checkDetails?memberType=1"})}))},hideShowPwd:function(){this.data.hidePwdFlag?this.setData({hidePwdFlag:!1,eyeImage:"../../images/open.png"}):this.setData({hidePwdFlag:!0,eyeImage:"../../images/closed.png"})},clickSendCode:function(){var o=this,a=this.data.registerInfo;if(n(a.phone)){var i={phone:a.phone};t.requestGet(e.globalData.ctaUrl+"account/getVerificationCode",i,(function(e){console.log("验证码",e),e.data.success?(o.countdownControl(),o.setData({showCodeBtn:!1})):wx.showToast({title:e.data.msg,icon:"none",duration:1500})}))}},clickSubmit:function(){var t,i=this.data.registerInfo;n(i.phone)&&(a(i.code,"请填写短信验证码")&&((t=i.password)?t.length>=8&&t.length<=20||(wx.showToast({title:"请输入8-20位登录密码",icon:"none",duration:1500}),0):(wx.showToast({title:"请输入登录密码(8-20位)",icon:"none",duration:1500}),0))&&a(i.confirmPwd,"请填写确认密码")&&function(e,t){if(e&&t)return e===t||(wx.showToast({title:"两次输入密码不一致",icon:"none",duration:1500}),!1)}(i.confirmPwd,i.password)&&o.posts(e.globalData.url+"tp-base/api/imcta/account/register",i,(function(e){e.data.success?(wx.setStorageSync("hywToken",e.data.hywToken),wx.redirectTo({url:"../memberChoose/memberChoose"})):wx.showToast({title:e.data.msg,icon:"none",duration:1500})})))},countdownControl:function(){var e=this,t=60,o=setInterval((function(){e.setData({count:t--,showCodeBtn:!1},(function(){0===t&&(clearInterval(o),e.setData({showCodeBtn:!0,count:60}))}))}),1e3)},inputValue:function(e){var t=e.currentTarget.id,o=e.detail.value,a=this.data.registerInfo;"fieldPhone"===t?a.phone=o:"fieldCode"===t?a.code=o:"fieldPassword"===t?a.password=o:"fieldConfirmPwd"===t&&(a.confirmPwd=o),this.setData({registerInfo:a})}});
},{isPage:true,isComponent:true,currentFile:'memberVerify/pages/index/index.js'});require("memberVerify/pages/index/index.js");