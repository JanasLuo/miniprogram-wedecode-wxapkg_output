$gwx_XC_158=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_158 || [];
function gz$gwx_XC_158_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_158_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_158_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_158_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_158_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_158_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_158=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_158=true;
var x=['./pages/profileComplete/profileComplete.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_158_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_158";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_158();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/profileComplete/profileComplete.wxml'] = [$gwx_XC_158, './pages/profileComplete/profileComplete.wxml'];else __wxAppCode__['pages/profileComplete/profileComplete.wxml'] = $gwx_XC_158( './pages/profileComplete/profileComplete.wxml' );
	;__wxRoute = "pages/profileComplete/profileComplete";__wxRouteBegin = true;__wxAppCurrentFile__="pages/profileComplete/profileComplete.js";define("pages/profileComplete/profileComplete.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var a=require("@/config/env"),e=require("@/request/common"),t=require("@/utils/common"),n=require("@/utils/validate"),i=require("@/request/user-server"),r=require("@/common/index");a.OSS_URL;Page({data:{loginStatus:!1,avatarUrl:"",nickname:"",personalData:{tempHeadImg:"",realName:""}},onShow:function(){this.init()},init:function(){this.data.loginStatus;(0,t.isLogin)()?this.getPersonalData():wx.showToast({title:"请先登录",icon:"none",success:function(){return setTimeout((function(){return wx.navigateTo({url:"/pages/login/login"})}),1500)}})},onChooseAvatar:function(a){var t=this,n=a.detail.avatarUrl;this.setData({avatarUrl:n}),(0,e.uploadFile)(n).then((function(a){t.setData({"personalData.tempHeadImg":a.data})}))},onNickNameChange:function(a){var e=a.detail.value,t=void 0===e?"":e;this.setData({nickname:t,"personalData.realName":t})},getPersonalData:function(){var a=this;(0,i.reqUserInfo)().then((function(e){var n,i,r=e.data,o=null!==(n=r.realName)&&void 0!==n&&n.includes("运动小白")?"":r.realName;r.headImg?(0,t.ossImageUrl)(r.headImg):null!==(i=r.realName)&&void 0!==i&&i.includes("运动小白");a.setData({nickname:o,avatarUrl:"https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0","personalData.tempHeadImg":r.headImg,"personalData.realName":r.realName})}))},onConfirm:function(){var a=this,e=this.data.personalData;(0,n.validate)("empty",e.realName)?wx.showToast({title:"请输入昵称",icon:"none"}):(0,i.reqUpdateUserHeadImgOrRealName)(e).then((function(){wx.showToast({title:"更新成功",icon:"none",success:function(){return setTimeout((function(){return a.goBack()}),1e3)}})})).catch((function(){}))},goBack:r.goBack,onCancel:function(){this.goBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/profileComplete/profileComplete.js'});require("pages/profileComplete/profileComplete.js");