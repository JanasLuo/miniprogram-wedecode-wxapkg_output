$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCard']])
Z([3,'onAllowPhone'])
Z([3,'onCardLogin'])
Z([3,'onClick'])
Z([3,'onCloseCard'])
Z([3,'onGotoSMSPageClick'])
Z([3,'onRefusePhone'])
Z([[7],[3,'poiid']])
Z([[7],[3,'specialRiskCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./account/account-ext/components/login-card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var cT=_v()
_(r,cT)
if(_oz(z,0,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'card',['bind:allowPhone',1,'bind:cardlogin',1,'bind:click',2,'bind:closeCard',3,'bind:gotoSMSPageClick',4,'bind:refusePhone',5,'poiid',6,'specialRiskCode',7],[],e,s,gg)
_(cT,hU)
}
cT.wxXCkey=1
cT.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/components/login-card/index.wxml'] = [$gwx0_XC_1, './account/account-ext/components/login-card/index.wxml'];else __wxAppCode__['account/account-ext/components/login-card/index.wxml'] = $gwx0_XC_1( './account/account-ext/components/login-card/index.wxml' );
	;__wxRoute = "account/account-ext/components/login-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/components/login-card/index.js";define("account/account-ext/components/login-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../account-core/index.js"),n=require("../../login/index2.js");require("../../../../npm/@mtfe/mt-weapp-event/lib/index.js"),require("../../../../npm/@mtfe/sdk-monitor/dist/esm/index.js");var i=e.utils.CanceledError,o=n.extUtils.EVENT_KEYS,s=null;Component({data:{showCard:!1},methods:{onClick:function(){var e=n.loginExt.session&&n.loginExt.session.click;e&&e()},onGotoSMSPageClick:function(){var e=n.loginExt.session&&n.loginExt.session.gotoSMSPageClick;e&&e()},onAllowPhone:function(){var e=n.loginExt.session&&n.loginExt.session.allowPhone;e&&e()},onRefusePhone:function(){var e=n.loginExt.session&&n.loginExt.session.refusePhone;e&&e()},onCloseCard:function(){var e=n.loginExt.session&&n.loginExt.session.closeCard;e&&e()},onCardLogin:function(n){this.setData({showCard:!1}),e.modules.event.emit(o.cardLogin,n.detail)},showCardListener:function(){}},lifetimes:{attached:function(){var n=this;this.active=!0,s=this,this.showCardListener=function(i){n.active&&s===n&&(n.setData({showCard:!0}),e.modules.event.emit(o.showCardLoginAck,i))},e.modules.event.on(o.showCardLogin,this.showCardListener)},detached:function(){e.modules.event.emit(o.cardLogin,{status:0,error:new i("用户退出弹窗登录页面")}),e.modules.event.off(o.showCardLogin,this.showCardListener)}},pageLifetimes:{show:function(){this.active=!0,s=this},hide:function(){this.active=!1}}});
},{isPage:false,isComponent:true,currentFile:'account/account-ext/components/login-card/index.js'});require("account/account-ext/components/login-card/index.js");