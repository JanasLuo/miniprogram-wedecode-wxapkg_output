$gwx10_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
function gz$gwx10_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_6=true;
var x=['./pages/accounts/pages/silentlogin/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_6_1()
var c8=e_[x[0]].i
_ai(c8,x[1],e_,x[0],1,1)
var h9=_v()
_(r,h9)
var o0=_oz(z,1,e,s,gg)
var cAB=_gd(x[0],o0,e_,d_)
if(cAB){
var oBB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[0],2,14)
c8.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/accounts/pages/silentlogin/index.wxml'] = [$gwx10_XC_6, './pages/accounts/pages/silentlogin/index.wxml'];else __wxAppCode__['pages/accounts/pages/silentlogin/index.wxml'] = $gwx10_XC_6( './pages/accounts/pages/silentlogin/index.wxml' );
	;__wxRoute = "pages/accounts/pages/silentlogin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/accounts/pages/silentlogin/index.js";define("pages/accounts/pages/silentlogin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../sub-vendors.js"),(wx.tripTaroGlobal62=wx.tripTaroGlobal62||[]).push([[7564],{3759:function(e,t,n){var o=n(2180),i=n(298),r=n(9301),a=n(5308),s=n(7042),c=n(4460),u=n(597),l=n(1867),g=n(5023),f=n(2954),v=n(201),d=n(6294),h=n(5543),L=n(3831),T=n(3779),p=n(250),C=n(8972),S=n(5436),w=T.FZ.miniappSilentLogin,R=(0,C.gH)(w),U=T.bW[w],x=function(e){function t(){var e;(0,s.Z)(this,t);for(var n=arguments.length,o=new Array(n),i=0;i<n;i++)o[i]=arguments[i];return e=(0,u.Z)(this,t,[].concat(o)),(0,g.Z)(e,"state",{backUrl:void 0,useSwitchTab:void 0}),(0,g.Z)(e,"pageId",T.Vo.silentLogin),e}return(0,l.Z)(t,e),(0,c.Z)(t,[{key:"getPageId",value:function(){return T.Vo.silentLogin}},{key:"componentDidShow",value:function(){var e=this;L.$Q.showLoading();var t=(0,f.getCurrentInstance)();setTimeout((function(){if(t){var n,o,i,r=null===(n=t.router)||void 0===n?void 0:n.params;L.tY.logDevTrace({info:"routerParams",params:r}),e.setState({backUrl:decodeURIComponent(null!==(o=null==r?void 0:r.backUrl)&&void 0!==o?o:""),switchTab:Boolean(null!==(i=null==r?void 0:r.useSwitchTab)&&void 0!==i&&i)},(function(){if((0,L.bg)()){var t={ok:!0,returnCode:0,message:"user has login",stage:"isLogin"};L.tY.logDevTrace({info:"silentLogin",response:t}),e.handleLoginResult(p.sC.RESULT.SUCCESS,t)}else e.login()}))}else e.notifyLoginResult(p.sC.RESULT.FAIL,{ok:!1,returnCode:-1,stage:"getCurrentInstance",message:"error: getCurrentInstance() null"})}),0)}},{key:"login",value:function(){var e=(0,a.Z)((0,r.Z)().mark((function e(){var t,n,o;return(0,r.Z)().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return R.start(),e.prev=1,e.next=4,d.thirdPartLogin.silentLoginV2();case 4:t=e.sent,R.success(),L.tY.logTrace(T.Mx.c_wechat_login_success,{type:U}),this.handleLoginResult(p.sC.RESULT.SUCCESS,t),e.next=17;break;case 10:e.prev=10,e.t0=e.catch(1),L.tY.logDevTrace({info:"silentLogin",errorResponse:e.t0}),o=null!==(n=null===e.t0||void 0===e.t0?void 0:e.t0.returnCode)&&void 0!==n?n:C.r2.INTERNAL_ERROR,R.fail(o),L.tY.logTrace(T.Mx.c_wechat_login_fail,{type:U,code:o}),this.handleLoginResult(p.sC.RESULT.FAIL,e.t0);case 17:case"end":return e.stop()}}),e,this,[[1,10]])})));return function(){return e.apply(this,arguments)}}()},{key:"handleLoginResult",value:function(e,t){var n=this;L.$Q.hideLoading();var o=this.state,i=o.backUrl,r=o.useSwitchTab,a=e===p.sC.RESULT.SUCCESS;if(i){var s=r?"switchTab":"redirectTo";L.Te[s]({url:i,success:function(){n.notifyLoginResult(e,t)},fail:function(o){L.tY.logDevTrace({message:"login ".concat(a?"success":"fail",",\n                        ").concat(s," error(").concat(o.message,"),\n                        now jump to default backUrl(").concat(p.sC.DEFAULT_BACK_URL,")"),stage:"redirectToDefaultBackUrl"}),n.switchToDefaultBackUrl(e,t)}})}else this.switchToDefaultBackUrl(e,t)}},{key:"switchToDefaultBackUrl",value:function(e,t){var n=this;L.Te.switchTab({url:p.sC.DEFAULT_BACK_URL,success:function(){n.notifyLoginResult(e,t)}})}},{key:"notifyLoginResult",value:function(e,t){if(L.tY.logDevTrace((0,i.Z)({info:"notifyLoginResult"},t)),e===p.sC.RESULT.SUCCESS)L.F$.emit(T.Zy.loginSuccess,t);else if(e===p.sC.RESULT.FAIL){var n=p.sC.MESSAGE[t.returnCode]||p.sC.MESSAGE.GATEWAY_ERROR;L.F$.emit(T.Zy.loginFail,(0,i.Z)((0,i.Z)({},t),{},{message:"".concat(n,"(").concat(t.returnCode,")")}))}}},{key:"render",value:function(){return(0,S.jsx)(v.Fragment,{children:this.checkPerformanceFunc()})}}])}(h.Z);Page((0,o.createPageConfig)(x,"pages/accounts/pages/silentlogin/index",{root:{cn:[]}},{}||{}))},9181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},1783:function(e){e.exports=require("../../../../cwx/cpage/ubt_wx")},6884:function(e){e.exports=require("../../../../cwx/cwx")},5238:function(e){e.exports=require("../../../../cwx/ext/global")},9270:function(e){e.exports=require("../../../../agreementConfig")},3675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[2378,2107,1216,8592],(function(){return t=3759,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/accounts/pages/silentlogin/index.js'});require("pages/accounts/pages/silentlogin/index.js");