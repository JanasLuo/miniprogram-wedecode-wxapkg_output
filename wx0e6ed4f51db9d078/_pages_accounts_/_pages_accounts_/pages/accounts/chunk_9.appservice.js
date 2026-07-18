$gwx9_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_9 || [];
function gz$gwx9_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_9=true;
var x=['./pages/accounts/pages/silentlogin/index.wxml','../../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_9_1()
var oPB=e_[x[0]].i
_ai(oPB,x[1],e_,x[0],1,1)
var lQB=_v()
_(r,lQB)
var aRB=_oz(z,1,e,s,gg)
var tSB=_gd(x[0],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[0],2,14)
oPB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/accounts/pages/silentlogin/index.wxml'] = [$gwx9_XC_9, './pages/accounts/pages/silentlogin/index.wxml'];else __wxAppCode__['pages/accounts/pages/silentlogin/index.wxml'] = $gwx9_XC_9( './pages/accounts/pages/silentlogin/index.wxml' );
	;__wxRoute = "pages/accounts/pages/silentlogin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/accounts/pages/silentlogin/index.js";define("pages/accounts/pages/silentlogin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[7564],{53759:function(e,n,t){var o=t(32180),i=t(298),r=t(68118),a=t(95308),s=t(57042),c=t(24460),u=t(20597),l=t(21867),g=t(45023),f=t(92954),v=t(90201),w=t(46294),h=t(95543),T=t(66731),d=t(94538),x=t(70250),L=t(8972),p=t(2269),S=d.FZ.miniappSilentLogin,R=(0,L.gH)(S),U=d.bW[S],m=function(e){function n(){var e;(0,s.Z)(this,n);for(var t=arguments.length,o=new Array(t),i=0;i<t;i++)o[i]=arguments[i];return e=(0,u.Z)(this,n,[].concat(o)),(0,g.Z)(e,"state",{backUrl:void 0,useSwitchTab:void 0}),(0,g.Z)(e,"pageId",d.Vo.silentLogin),e}return(0,l.Z)(n,e),(0,c.Z)(n,[{key:"getPageId",value:function(){return wx.j("iAX"),d.Vo.silentLogin}},{key:"componentDidShow",value:function(){var e=this;T.$Q.showLoading();var n=(0,f.getCurrentInstance)();setTimeout((function(){if(wx.j("EFO"),n){var t,o,i,r=null===(t=n.router)||void 0===t?void 0:t.params;T.tY.logDevTrace({info:"routerParams",params:r}),e.setState({backUrl:decodeURIComponent(null!==(o=null==r?void 0:r.backUrl)&&void 0!==o?o:""),switchTab:Boolean(null!==(i=null==r?void 0:r.useSwitchTab)&&void 0!==i&&i)},(function(){if(wx.j("lBz"),(0,T.bg)()){var n={ok:!0,returnCode:0,message:"user has login",stage:"isLogin"};T.tY.logDevTrace({info:"silentLogin",response:n}),e.handleLoginResult(x.s.RESULT.SUCCESS,n)}else e.login()}))}else e.notifyLoginResult(x.s.RESULT.FAIL,{ok:!1,returnCode:-1,stage:"getCurrentInstance",message:"error: getCurrentInstance() null"})}),0)}},{key:"login",value:function(){var e=(0,a.Z)((0,r.Z)().m((function e(){var n,t,o,i;return(0,r.Z)().w((function(e){for(;;)switch(e.n){case 0:return wx.j("x9u"),R.start(),e.p=1,e.n=2,w.thirdPartLogin.silentLoginV2();case 2:n=e.v,R.success(),T.tY.logTrace(d.Mx.c_wechat_login_success,{type:U}),this.handleLoginResult(x.s.RESULT.SUCCESS,n),e.n=4;break;case 3:e.p=3,i=e.v,T.tY.logDevTrace({info:"silentLogin",errorResponse:i}),o=null!==(t=null==i?void 0:i.returnCode)&&void 0!==t?t:L.r2.INTERNAL_ERROR,R.fail(o),T.tY.logTrace(d.Mx.c_wechat_login_fail,{type:U,code:o}),this.handleLoginResult(x.s.RESULT.FAIL,i);case 4:return e.a(2)}}),e,this,[[1,3]])})));return function(){return e.apply(this,arguments)}}()},{key:"handleLoginResult",value:function(e,n){var t=this;wx.j("3pa"),T.$Q.hideLoading();var o=this.state,i=o.backUrl,r=o.useSwitchTab,a=e===x.s.RESULT.SUCCESS;if(i){var s=r?"switchTab":"redirectTo";T.Te[s]({url:i,success:function(){wx.j("LwT"),t.notifyLoginResult(e,n)},fail:function(o){wx.j("1U0"),T.tY.logDevTrace({message:"login ".concat(a?"success":"fail",",\n                        ").concat(s," error(").concat(o.message,"),\n                        now jump to default backUrl(").concat(x.s.DEFAULT_BACK_URL,")"),stage:"redirectToDefaultBackUrl"}),t.switchToDefaultBackUrl(e,n)}})}else this.switchToDefaultBackUrl(e,n)}},{key:"switchToDefaultBackUrl",value:function(e,n){var t=this;wx.j("u0Z"),T.Te.switchTab({url:x.s.DEFAULT_BACK_URL,success:function(){wx.j("ewm"),t.notifyLoginResult(e,n)}})}},{key:"notifyLoginResult",value:function(e,n){if(wx.j("NC0"),T.tY.logDevTrace((0,i.Z)({info:"notifyLoginResult"},n)),e===x.s.RESULT.SUCCESS)T.F$.emit(d.Zy.loginSuccess,n);else if(e===x.s.RESULT.FAIL){var t=x.s.MESSAGE[n.returnCode]||x.s.MESSAGE.GATEWAY_ERROR;T.F$.emit(d.Zy.loginFail,(0,i.Z)((0,i.Z)({},n),{},{message:"".concat(t,"(").concat(n.returnCode,")")}))}}},{key:"render",value:function(){return wx.j("FFH"),(0,p.jsx)(v.Fragment,{children:this.checkPerformanceFunc()})}}])}(h.Z);Page((0,o.createPageConfig)(m,"pages/accounts/pages/silentlogin/index",{root:{cn:[]}},{}||{}))},79181:function(e){e.exports=require("../../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../../cwx/cwx")},65238:function(e){e.exports=require("../../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../../cwx/ext/performance/checkTTI")},39270:function(e){e.exports=require("../../../../agreementConfig")},33675:function(e){e.exports=require("../../../../cwx/cwx")}},function(e){e.O(0,[3487,2107,1216,8592],(function(){return n=53759,e(e.s=n);var n})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/accounts/pages/silentlogin/index.js'});require("pages/accounts/pages/silentlogin/index.js");