$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./account/account-ext/pages/entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var cAB=_mz(z,'card',['bind:allowPhone',0,'bind:cardlogin',1,'bind:click',1,'bind:gotoSMSPageClick',2,'bind:refusePhone',3,'poiid',4,'popup',5,'showCard',6,'specialRiskCode',7],[],e,s,gg)
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/entry/index.wxml'] = [$gwx0_XC_7, './account/account-ext/pages/entry/index.wxml'];else __wxAppCode__['account/account-ext/pages/entry/index.wxml'] = $gwx0_XC_7( './account/account-ext/pages/entry/index.wxml' );
	;__wxRoute = "account/account-ext/pages/entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/entry/index.js";define("account/account-ext/pages/entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../account-core/index.js"),l=require("../../login/index.js");require("../../../npm/vendor.js");var i=o.utils.CanceledError,s=l.extUtils,n=s.EVENT_KEYS,t=s.lxCommonOptions,a=s.cids,u=s.bids,r=s.ResultTypeEnum,d=s.navigateBack,c=l.extConfig.entryPageOption,m=e({cid:a.entry},t);(o.modules.monitor.getOwlPage()||Page)({onLoad:function(e){this.setData({poiid:e.poiid,specialRiskCode:e.specialRiskCode})},onCardLogin:function(e){o.modules.event.emit(n.login,e.detail),d(1)},onReady:function(){var e=c.titleBarBkgColor,o=c.titleBarTextColor,l=c.title;wx.setNavigationBarColor({frontColor:o,backgroundColor:e}),wx.setNavigationBarTitle({title:l})},onShow:function(){o.modules.lx&&(o.modules.lx.clearTag(this),o.modules.lx.pageView(a.entry,{},e({},t)));var i=l.default.session&&l.default.session.entryPageOnShow;i&&i()},onHide:function(){o.modules.lx&&o.modules.lx.pageDisappear()},onUnload:function(){o.modules.lx&&o.modules.lx.pageDisappear(),o.modules.event.emit(n.login,{status:0,error:new i("用户从登录入口页面退出")})},onClick:function(){o.modules.lx&&o.modules.lx.moduleClick(u.clickMC,{},m);var e=l.default.session&&l.default.session.click;e&&e()},onGotoSMSPageClick:function(){o.modules.lx&&o.modules.lx.moduleClick(u.gotoSMSPageClickMC,{},m);var e=l.default.session&&l.default.session.gotoSMSPageClick;e&&e()},onAllowPhone:function(){o.modules.lx&&o.modules.lx.moduleView(u.authorizePhoneMV,{result_type:r.success},m);var e=l.default.session&&l.default.session.allowPhone;e&&e()},onRefusePhone:function(){o.modules.lx&&o.modules.lx.moduleView(u.authorizePhoneMV,{result_type:r.fail},m);var e=l.default.session&&l.default.session.refusePhone;e&&e()}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/entry/index.js'});require("account/account-ext/pages/entry/index.js");