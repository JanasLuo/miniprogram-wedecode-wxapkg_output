$gwx7_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_2 || [];
function gz$gwx7_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'comp-toast-animation-guide-login-toast'])
Z([[7],[3,'show']])
Z([3,'10'])
Z([3,'comp-guide-login-toast'])
Z([3,'fish-image'])
Z([3,'88'])
Z([3,'https://gw.alicdn.com/imgextra/i4/O1CN01yOf1me1IRfTT3PuVI_!!6000000000890-2-tps-84-76.png'])
Z(z[5])
Z([3,'handleNavLogin'])
Z([3,'nav-login-button'])
Z([3,'马上登录'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_2=true;
var x=['./sub-package-comp/comp-list/guide-login-toast/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_2_1()
var oJ=_mz(z,'toast-animation',['toastAnimationClass',0,'visible',1,'zIndex',1],[],e,s,gg)
var lK=_n('view')
_rz(z,lK,'class',3,e,s,gg)
var aL=_mz(z,'fish-image',['class',4,'height',1,'src',2,'width',3],[],e,s,gg)
_(lK,aL)
var tM=_mz(z,'fish-button',['bind:tap',8,'buttonClass',1,'text',2],[],e,s,gg)
_(lK,tM)
_(oJ,lK)
_(r,oJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-comp/comp-list/guide-login-toast/index.wxml'] = [$gwx7_XC_2, './sub-package-comp/comp-list/guide-login-toast/index.wxml'];else __wxAppCode__['sub-package-comp/comp-list/guide-login-toast/index.wxml'] = $gwx7_XC_2( './sub-package-comp/comp-list/guide-login-toast/index.wxml' );
	;__wxRoute = "sub-package-comp/comp-list/guide-login-toast/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-comp/comp-list/guide-login-toast/index.js";define("sub-package-comp/comp-list/guide-login-toast/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[8601],{"5M4q":function(n,o,e){var i=e("3+UJ"),t=e("mjYm");Component({data:{show:!1},attached:function(){this.handleShowToast()},methods:{handleNavLogin:function(){i.EA.$goLogin(),(0,i.Xr)((function(){i.ap.clkReport("/idleFishWechatMiniProgram.wx_minipage.login_guideClk")}),t.Hr.P2)},handleShowToast:(0,i.Ds)((function(){var n=this;i.EA.$checkUserLoginAsync().then((function(o){var e,t=n.data.show&&o,a=!o;if(n.setData({show:a}),i.ap.expReport("/idleFishWechatMiniProgram.wx_minipage.login_guideExp"),t){var h=getCurrentPages(),s=h[h.length-1];null===(e=null==s?void 0:s.handlePullDownRefresh)||void 0===e||e.call(s)}}))}),1e3)},pageLifetimes:{show:function(){this.handleShowToast()}}})}},function(n){n.O(0,[9986,2993],(function(){return"5M4q",n(n.s="5M4q")})),n.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-comp/comp-list/guide-login-toast/index.js'});require("sub-package-comp/comp-list/guide-login-toast/index.js");