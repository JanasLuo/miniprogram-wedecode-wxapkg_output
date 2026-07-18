$gwx_XC_150=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_150 || [];
function gz$gwx_XC_150_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_150_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_150_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_150_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAgreeChange'])
Z([3,'#51a938'])
Z([3,'login-protocol__checkbox'])
Z([3,'32rpx'])
Z([3,'login-protocol__checkbox-label'])
Z([3,'square'])
Z([[7],[3,'isAgreed']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_150_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_150_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_150=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_150=true;
var x=['./pages/login/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_150_1()
var oVOB=_mz(z,'van-checkbox',['bind:change',0,'checkedColor',1,'customClass',1,'iconSize',2,'labelClass',3,'shape',4,'value',5],[],e,s,gg)
_(r,oVOB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_150";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_150();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/login.wxml'] = [$gwx_XC_150, './pages/login/login.wxml'];else __wxAppCode__['pages/login/login.wxml'] = $gwx_XC_150( './pages/login/login.wxml' );
	;__wxRoute = "pages/login/login";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/login.js";define("pages/login/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("@/config/env"),o=require("@/common/index"),n=require("@/common/is"),i=a(require("@/storage/StorageVar")),t=require("@/enums/index"),r=a(require("@/utils/eventBus"));function a(e){return e&&e.__esModule?e:{default:e}}var s=new(a(require("@/libs/Auth")).default);Page({data:{ossBaseURL:e.OSS_URL,isAgreed:!1,loginBtnDisabled:!0},onLoad:function(){},onAgreeChange:function(e){this.setData({isAgreed:e.detail})},onLoginBtnTab:function(){wx.showLoading({title:"正在加载"})},onGetPhoneNumber:function(e){wx.hideLoading();var o=e.detail,n=o.code,i=o.errMsg;1400001!==o.errno?"getPhoneNumber:fail user deny"!==i?n&&this.login(n):wx.showToast({title:"您已拒绝登录",icon:"none"}):wx.showModal({title:"资源包额度不足",content:"微信手机号快速验证组件资源包额度不足",showCancel:!1})},login:function(e){wx.showLoading({title:"登录中...",mask:!0});s.login(e).then((function(e){var a=e.userinfo;wx.hideLoading(),wx.showToast({title:"登录成功",icon:"none",duration:2e3}),r.default.trigger("loginSuccess");var s=a.userIdentity||t.RoleEnum.MEMBER;wx.setStorageSync(i.default.SELECTED_ROLE,s),r.default.trigger("changeUserRole",s),(0,n.isProfileComplete)(a)?(0,o.goBack)():wx.redirectTo({url:"/pages/profileComplete/profileComplete"})})).catch((function(e){wx.hideLoading(),wx.showToast({title:e.msg||"登录失败",icon:"none"})}))},onShow:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/login/login.js'});require("pages/login/login.js");