$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./account/account-ext/pages/secondary-mobile/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/secondary-mobile/index.wxml'] = [$gwx0_XC_8, './account/account-ext/pages/secondary-mobile/index.wxml'];else __wxAppCode__['account/account-ext/pages/secondary-mobile/index.wxml'] = $gwx0_XC_8( './account/account-ext/pages/secondary-mobile/index.wxml' );
	;__wxRoute = "account/account-ext/pages/secondary-mobile/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/secondary-mobile/index.js";define("account/account-ext/pages/secondary-mobile/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,n=require("../../../account-core/index.js"),o=require("../../login/index2.js");require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js"),require("../../../../npm/@mtfe/sdk-monitor/dist/esm/index.js");var r=o.extUtils,s=r.cids,a=r.bids,l=r.lxCommonOptions,c=r.EVENT_KEYS,u=r.SecondaryVerifyEnum,d=r.showModal,m=o.controller.requestTicketLogin,y=t({cid:s.secondaryVerify},l),g=n.modules.monitor.getOwlPage()||i,f=u.register;g({manualBack:!0,userTicket:"",data:{verifyTitle:"账号信息已确认",verifyContent:"",verifyBtnName:"注册新账号"},onLoad:function(e){var t=e||{},i=t.secondaryRegisterMessage,o=t.userTicket;this.userTicket=o,o||(this.manualBack=!1,wx.navigateBack({success:function(){n.modules.event.emit(c.secondMobileVerify,{status:0,error:new n.SDKError("二次放号引导注册页面缺少必要参数：".concat(JSON.stringify(e))),action:f})}})),this.setData({verifyContent:decodeURIComponent(i)})},onShow:function(){n.modules.lx&&(n.modules.lx.clearTag(this),n.modules.lx.pageView(s.secondaryVerify,{custom:{login_type:o.loginExt.loginType}},t({},l)))},registerNewAccount:function(){var i=this;n.modules.lx&&(n.modules.lx.setTagWithCtx(this,"group",e({},s.secondaryVerify,{bid:a.secondaryVerifyMC,login_type:o.loginExt.loginType})),n.modules.lx.moduleClick(a.secondaryVerifyMC,{login_type:o.loginExt.loginType},y)),m({userTicket:this.userTicket}).then((function(e){var o=e.token,r=e.userId,s=e.error;o&&r?(i.manualBack=!1,n.modules.event.emit(c.secondMobileVerify,{status:1,data:t({action:f},e)})):s&&d({title:"错误",content:s.message})})).catch((function(e){d({title:"错误",content:e.msg||e.message}),n.modules.event.emit(c.secondMobileVerify,{status:0,error:e,action:f})}))},onUnload:function(){n.modules.lx&&n.modules.lx.pageDisappear(),this.manualBack&&n.modules.event.emit(c.secondMobileVerify,{status:0,error:new n.CanceledError("用户主动二次放号引导注册页"),action:f})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/secondary-mobile/index.js'});require("account/account-ext/pages/secondary-mobile/index.js");