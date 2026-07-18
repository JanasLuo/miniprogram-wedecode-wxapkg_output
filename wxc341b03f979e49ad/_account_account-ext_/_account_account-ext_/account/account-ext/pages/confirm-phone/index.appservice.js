$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./account/account-ext/pages/confirm-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = [$gwx0_XC_6, './account/account-ext/pages/confirm-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = $gwx0_XC_6( './account/account-ext/pages/confirm-phone/index.wxml' );
	;__wxRoute = "account/account-ext/pages/confirm-phone/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/confirm-phone/index.js";define("account/account-ext/pages/confirm-phone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),r=["mobile","maskMobile","username","avatar","userTicket"],a=require("../../../account-core/index.js"),s=require("../../login/index.js");require("../../../npm/vendor.js");var l=s.extUtils,u=l.EVENT_KEYS,c=l.ResultTypeEnum,d=l.RiskSceneTypeEnum,m=l.LoginTypeEnum,f=l.PhoneConfirmActionEnum,p=l.showModal,g=l.cids,h=l.lxCommonOptions,y=l.bids,x=s.controller,C=x.requestTicketLogin,T=x.requestWxMobileLogin,M=x.requestMobileBindLogin,v=x.requestSecondVerifyLogin,b=x.ErrorCodeEnum,k=x.ActivateScenceType,R=encodeURIComponent("https://p0.meituan.net/travelcube/92179d61ccef0509fe9df8d71b8db183251897.png"),q=i({cid:g.confirmPhone},h);(a.modules.monitor.getOwlPage()||Page)({lxInstance:null,manualBack:!0,reqParams:{},userTicket:"",activeOK:!1,data:{maskMobile:"",username:"",avatar:""},onLoad:function(e){var t=e||{},n=t.mobile,l=t.maskMobile,c=t.username,d=t.avatar,p=t.userTicket,g=o(t,r);this.activeOK=!1,this.reqParams=g,s.default.loginType===m.SMSLogin&&(this.reqParams=i(i({},g),{},{mobile:n})),this.userTicket=p,(l||n)&&c&&p?this.setData({maskMobile:l||n,username:decodeURIComponent(c),avatar:decodeURIComponent(d||R)}):(this.manualBack=!1,wx.navigateBack({success:function(){a.modules.event.emit(u.phoneConfirm,{status:0,error:new a.SDKError("二次放号页面缺少必要参数：".concat(JSON.stringify(e))),action:f.unLoadPage})}}))},onShow:function(){a.modules.lx&&(a.modules.lx.clearTag(this),a.modules.lx.pageView(g.confirmPhone,{custom:{login_type:s.default.loginType}},i({},h))),this.activeOK&&(wx.showToast({title:s.extConfig.customTips.activeOK,icon:"none",mask:!0,duration:1200}),this.activeOK=!1)},secondLoginRequest:function(e,t){var n=this;t(i(i({},this.reqParams),{},{userTicket:this.userTicket,loginAfterSecondaryMobile:!0})).then((function(t){var o=t.data,r=t.error;if(o)n.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:e},o)});else if(r){var l=(r||{}).code;if(l===b.SecondVerify){var m=r.data,f=m.userTicket,x=m.requestCode,C={login_type:s.default.loginType,scene_type:d.second},T=s.default.launchPageYoda(x);return T.catch((function(){a.modules.lx&&a.modules.lx.moduleView(y.riskVerifyResultMV,i(i({},C),{},{result_type:c.fail}),i({cid:g.entry},h))})),T.then((function(t){a.modules.lx&&a.modules.lx.moduleView(y.riskVerifyResultMV,i(i({},C),{},{result_type:c.success}),i({cid:g.entry},h));var o=t.requestCode,r=t.responseCode;return v({requestCode:o,responseCode:r,userTicket:f}).then((function(t){n.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:e},t)})}))}))}if(l===b.Locked)return s.default.activate({login_type:s.default.loginType,scene_type:k.Secondary}).then((function(){n.activeOK=!0}));p({title:"错误",content:r.message||"登录失败，请稍后重试"})}})).catch((function(t){p({title:"错误",content:t.msg||t.message}),t instanceof a.CanceledError||a.modules.event.emit(u.phoneConfirm,{status:0,error:t,action:e})}))},tapCfrm:function(){this.lxMCReport("confirmPhone","isMineMC"),s.default.loginType===m.wxMobileLogin?this.secondLoginRequest(f.isMine,T):s.default.loginType===m.SMSLogin&&this.secondLoginRequest(f.isMine,M)},tapReg:function(){var e=this;this.lxMCReport("confirmPhone","notMineMC");var o="如果确认不是你的账号，我们将通过手机号（".concat(this.data.maskMobile,"）为你注册新的美团账号，原账号将解绑。");a.modules.lx&&a.modules.lx.moduleView(y.secondaryRegisterMV,{login_type:s.default.loginType},q),p({title:"要注册新账号吗？",content:o,showCancel:!0,confirmText:"确定注册",cancelText:"取消"}).then(function(){var o=n(t().mark((function n(o){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o){t.next=2;break}return t.abrupt("return",e.lxMCReport("confirmPhone","secondaryRegisterCancelMC"));case 2:e.lxMCReport("confirmPhone","secondaryRegisterConfirmMC"),C({userTicket:e.userTicket}).then((function(t){var n=t||{},o=n.token,r=n.userId,l=n.error;if(o&&r)e.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:f.registerNewAccount},t)});else if(l){var c=l.data||{},d=c.propertyReason,g=c.propertyMessage;d?(a.modules.lx&&a.modules.lx.moduleView(y.secondaryAssetMV,{login_type:s.default.loginType},q),p({title:"请联系客服协助",content:d,confirmText:"我知道了"})):g?(a.modules.lx&&a.modules.lx.moduleView(y.secondaryLoginMV,{login_type:s.default.loginType},q),p({title:"请登录账号",content:g,showCancel:!0,confirmText:"去登录",cancelText:"取消"}).then((function(t){if(!t)return e.lxMCReport("confirmPhone","secondaryLoginCancelMC");e.lxMCReport("confirmPhone","secondaryLoginConfirmMC"),s.default.loginType===m.wxMobileLogin?e.secondLoginRequest(f.loginCurrentAccount,T):s.default.loginType===m.SMSLogin&&e.secondLoginRequest(f.loginCurrentAccount,M)}))):p({title:"错误",content:l.message})}})).catch((function(e){p({title:"错误",content:e.msg})}));case 4:case"end":return t.stop()}}),n)})));return function(e){return o.apply(this,arguments)}}())},lxMCReport:function(t,n){a.modules.lx&&(a.modules.lx.setTagWithCtx(this,"group",e({},g[t],{bid:y[n],login_type:s.default.loginType})),a.modules.lx.moduleClick(y[n],{login_type:s.default.loginType},q))},onUnload:function(){a.modules.lx&&a.modules.lx.pageDisappear(),this.manualBack&&a.modules.event.emit(u.phoneConfirm,{status:0,error:new a.CanceledError("用户主动退出二次放号检测页面"),action:f.unLoadPage})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/confirm-phone/index.js'});require("account/account-ext/pages/confirm-phone/index.js");