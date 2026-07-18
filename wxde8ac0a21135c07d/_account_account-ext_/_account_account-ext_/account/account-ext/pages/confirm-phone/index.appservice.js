$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'avatar'])
Z([[7],[3,'avatar']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./account/account-ext/pages/confirm-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var fKB=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,fKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = [$gwx0_XC_5, './account/account-ext/pages/confirm-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = $gwx0_XC_5( './account/account-ext/pages/confirm-phone/index.wxml' );
	;__wxRoute = "account/account-ext/pages/confirm-phone/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/confirm-phone/index.js";define("account/account-ext/pages/confirm-phone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),r=["mobile","maskMobile","username","avatar","userTicket"],s=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,a=require("../../../account-core/index.js"),l=require("../../login/index2.js");require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js"),require("../../../../npm/@mtfe/sdk-monitor/dist/esm/index.js");var c=l.extUtils,u=c.EVENT_KEYS,m=c.ResultTypeEnum,d=c.RiskSceneTypeEnum,g=c.LoginTypeEnum,p=c.PhoneConfirmActionEnum,f=c.showModal,h=c.cids,x=c.lxCommonOptions,y=c.bids,C=l.controller,T=C.requestTicketLogin,M=C.requestWxMobileLogin,v=C.requestMobileBindLogin,b=C.requestSecondVerifyLogin,k=C.ErrorCodeEnum,E=C.ActivateScenceType,q=encodeURIComponent("https://p0.meituan.net/travelcube/92179d61ccef0509fe9df8d71b8db183251897.png"),R=i({cid:h.confirmPhone},x);(a.modules.monitor.getOwlPage()||s)({lxInstance:null,manualBack:!0,reqParams:{},userTicket:"",activeOK:!1,data:{maskMobile:"",username:"",avatar:""},onLoad:function(e){var n=e||{},t=n.mobile,s=n.maskMobile,c=n.username,m=n.avatar,d=n.userTicket,f=o(n,r);this.activeOK=!1,this.reqParams=f,l.loginExt.loginType===g.SMSLogin&&(this.reqParams=i(i({},f),{},{mobile:t})),this.userTicket=d,(s||t)&&c&&d?this.setData({maskMobile:s||t,username:decodeURIComponent(c),avatar:decodeURIComponent(m||q)}):(this.manualBack=!1,wx.navigateBack({success:function(){a.modules.event.emit(u.phoneConfirm,{status:0,error:new a.SDKError("二次放号页面缺少必要参数：".concat(JSON.stringify(e))),action:p.unLoadPage})}}))},onShow:function(){a.modules.lx&&(a.modules.lx.clearTag(this),a.modules.lx.pageView(h.confirmPhone,{custom:{login_type:l.loginExt.loginType}},i({},x))),this.activeOK&&(wx.showToast({title:l.extConfig.customTips.activeOK,icon:"none",mask:!0,duration:1200}),this.activeOK=!1)},secondLoginRequest:function(e,n){var t=this;n(i(i({},this.reqParams),{},{userTicket:this.userTicket,loginAfterSecondaryMobile:!0})).then((function(n){var o=n.data,r=n.error;if(o)t.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:e},o)});else if(r){var s=(r||{}).code;if(s===k.SecondVerify){var c=r.data,g=c.userTicket,p=c.requestCode,C={login_type:l.loginExt.loginType,scene_type:d.second},T=l.loginExt.launchPageYoda(p);return T.catch((function(){a.modules.lx&&a.modules.lx.moduleView(y.riskVerifyResultMV,i(i({},C),{},{result_type:m.fail}),i({cid:h.entry},x))})),T.then((function(n){a.modules.lx&&a.modules.lx.moduleView(y.riskVerifyResultMV,i(i({},C),{},{result_type:m.success}),i({cid:h.entry},x));var o=n.requestCode,r=n.responseCode;return b({requestCode:o,responseCode:r,userTicket:g}).then((function(n){t.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:e},n)})}))}))}if(s===k.Locked)return l.loginExt.activate({login_type:l.loginExt.loginType,scene_type:E.Secondary}).then((function(){t.activeOK=!0}));f({title:"错误",content:r.message||"登录失败，请稍后重试"})}})).catch((function(n){f({title:"错误",content:n.msg||n.message}),n instanceof a.CanceledError||a.modules.event.emit(u.phoneConfirm,{status:0,error:n,action:e})}))},tapCfrm:function(){this.lxMCReport("confirmPhone","isMineMC"),l.loginExt.loginType===g.wxMobileLogin?this.secondLoginRequest(p.isMine,M):l.loginExt.loginType===g.SMSLogin&&this.secondLoginRequest(p.isMine,v)},tapReg:function(){var e=this;this.lxMCReport("confirmPhone","notMineMC");var o="如果确认不是你的账号，我们将通过手机号（".concat(this.data.maskMobile,"）为你注册新的美团账号，原账号将解绑。");a.modules.lx&&a.modules.lx.moduleView(y.secondaryRegisterMV,{login_type:l.loginExt.loginType},R),f({title:"要注册新账号吗？",content:o,showCancel:!0,confirmText:"确定注册",cancelText:"取消"}).then(function(){var o=t(n().mark((function t(o){return n().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(o){n.next=2;break}return n.abrupt("return",e.lxMCReport("confirmPhone","secondaryRegisterCancelMC"));case 2:e.lxMCReport("confirmPhone","secondaryRegisterConfirmMC"),T({userTicket:e.userTicket}).then((function(n){var t=n||{},o=t.token,r=t.userId,s=t.error;if(o&&r)e.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:p.registerNewAccount},n)});else if(s){var c=s.data||{},m=c.propertyReason,d=c.propertyMessage;m?(a.modules.lx&&a.modules.lx.moduleView(y.secondaryAssetMV,{login_type:l.loginExt.loginType},R),f({title:"请联系客服协助",content:m,confirmText:"我知道了"})):d?(a.modules.lx&&a.modules.lx.moduleView(y.secondaryLoginMV,{login_type:l.loginExt.loginType},R),f({title:"请登录账号",content:d,showCancel:!0,confirmText:"去登录",cancelText:"取消"}).then((function(n){if(!n)return e.lxMCReport("confirmPhone","secondaryLoginCancelMC");e.lxMCReport("confirmPhone","secondaryLoginConfirmMC"),l.loginExt.loginType===g.wxMobileLogin?e.secondLoginRequest(p.loginCurrentAccount,M):l.loginExt.loginType===g.SMSLogin&&e.secondLoginRequest(p.loginCurrentAccount,v)}))):f({title:"错误",content:s.message})}})).catch((function(e){f({title:"错误",content:e.msg})}));case 4:case"end":return n.stop()}}),t)})));return function(e){return o.apply(this,arguments)}}())},lxMCReport:function(n,t){a.modules.lx&&(a.modules.lx.setTagWithCtx(this,"group",e({},h[n],{bid:y[t],login_type:l.loginExt.loginType})),a.modules.lx.moduleClick(y[t],{login_type:l.loginExt.loginType},R))},onUnload:function(){a.modules.lx&&a.modules.lx.pageDisappear(),this.manualBack&&a.modules.event.emit(u.phoneConfirm,{status:0,error:new a.CanceledError("用户主动退出二次放号检测页面"),action:p.unLoadPage})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/confirm-phone/index.js'});require("account/account-ext/pages/confirm-phone/index.js");