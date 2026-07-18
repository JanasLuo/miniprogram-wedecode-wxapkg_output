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
Z([3,'onAllowPhone'])
Z([3,'onCardLogin'])
Z([3,'onClick'])
Z([3,'onGotoSMSPageClick'])
Z([3,'onRefusePhone'])
Z([[7],[3,'poiid']])
Z([1,false])
Z([1,true])
Z([[7],[3,'specialRiskCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./account/account-ext/pages/entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
var hMB=_mz(z,'card',['bind:allowPhone',0,'bind:cardlogin',1,'bind:click',1,'bind:gotoSMSPageClick',2,'bind:refusePhone',3,'poiid',4,'popup',5,'showCard',6,'specialRiskCode',7],[],e,s,gg)
_(r,hMB)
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/entry/index.wxml'] = [$gwx0_XC_6, './account/account-ext/pages/entry/index.wxml'];else __wxAppCode__['account/account-ext/pages/entry/index.wxml'] = $gwx0_XC_6( './account/account-ext/pages/entry/index.wxml' );
	;__wxRoute = "account/account-ext/pages/entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/entry/index.js";define("account/account-ext/pages/entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../../account-core/index.js"),n=require("../../login/index2.js");require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js"),require("../../../../npm/@mtfe/sdk-monitor/dist/esm/index.js");var l=i.utils.CanceledError,s=n.extUtils,t=s.EVENT_KEYS,r=s.lxCommonOptions,a=s.cids,u=s.bids,d=s.ResultTypeEnum,m=s.navigateBack,c=n.extConfig.entryPageOption,x=e({cid:a.entry},r);(i.modules.monitor.getOwlPage()||o)({onLoad:function(e){this.setData({poiid:e.poiid,specialRiskCode:e.specialRiskCode})},onCardLogin:function(e){i.modules.event.emit(t.login,e.detail),m(1)},onReady:function(){var e=c.titleBarBkgColor,o=c.titleBarTextColor,i=c.title;wx.setNavigationBarColor({frontColor:o,backgroundColor:e}),wx.setNavigationBarTitle({title:i})},onShow:function(){i.modules.lx&&(i.modules.lx.clearTag(this),i.modules.lx.pageView(a.entry,{},e({},r)));var o=n.loginExt.session&&n.loginExt.session.entryPageOnShow;o&&o()},onHide:function(){i.modules.lx&&i.modules.lx.pageDisappear()},onUnload:function(){i.modules.lx&&i.modules.lx.pageDisappear(),i.modules.event.emit(t.login,{status:0,error:new l("用户从登录入口页面退出")})},onClick:function(){i.modules.lx&&i.modules.lx.moduleClick(u.clickMC,{},x);var e=n.loginExt.session&&n.loginExt.session.click;e&&e()},onGotoSMSPageClick:function(){i.modules.lx&&i.modules.lx.moduleClick(u.gotoSMSPageClickMC,{},x);var e=n.loginExt.session&&n.loginExt.session.gotoSMSPageClick;e&&e()},onAllowPhone:function(){i.modules.lx&&i.modules.lx.moduleView(u.authorizePhoneMV,{result_type:d.success},x);var e=n.loginExt.session&&n.loginExt.session.allowPhone;e&&e()},onRefusePhone:function(){i.modules.lx&&i.modules.lx.moduleView(u.authorizePhoneMV,{result_type:d.fail},x);var e=n.loginExt.session&&n.loginExt.session.refusePhone;e&&e()}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/entry/index.js'});require("account/account-ext/pages/entry/index.js");