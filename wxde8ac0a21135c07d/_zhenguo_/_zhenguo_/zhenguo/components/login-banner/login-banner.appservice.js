$gwx29_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_6 || [];
function gz$gwx29_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showLoginBanner']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_6=true;
var x=['./zhenguo/components/login-banner/login-banner.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_6_1()
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/login-banner/login-banner.wxml'] = [$gwx29_XC_6, './zhenguo/components/login-banner/login-banner.wxml'];else __wxAppCode__['zhenguo/components/login-banner/login-banner.wxml'] = $gwx29_XC_6( './zhenguo/components/login-banner/login-banner.wxml' );
	;__wxRoute = "zhenguo/components/login-banner/login-banner";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/login-banner/login-banner.js";define("zhenguo/components/login-banner/login-banner.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,n=a(require("../../npm/helpers/get-app/index.js")),t=require("../../core/auth"),o=a(require("../../npm/core/wxthen.js")),i=require("../../npm/consts/run-env.js");function a(e){return e&&e.__esModule?e:{default:e}}var r=(0,n.default)();e({properties:{defaultPrevented:Boolean,isLogined:Boolean},options:{styleIsolation:"shared"},data:{showLoginBanner:!1},observers:{defaultPrevented:function(e){this.setData({defaultPrevented:e})}},lifetimes:{ready:function(){this.setData({showLoginBanner:!this.isLogined()})}},pageLifetimes:{show:function(){var e=this;setTimeout((function(){e.setData({showLoginBanner:!e.isLogined()})}),1e3)}},methods:{isLogined:function(){return i.isSubpackageMt?!!getApp().globalData.token:r&&r.globalData.userInfo&&r.globalData.userInfo.token},onLogin:function(){var e=this;(0,t.login)().then((function(n){n&&n.token&&(e.setData({showLoginBanner:!1}),e.triggerEvent("handle-login",!0))}),(function(n){n&&"navigateBack"===n.type&&(e.data.defaultPrevented||o.default.showModal({title:"您取消了登录",content:"登录才能继续操作",cancelText:"返回",confirmText:"继续登录"}).then((function(n){return n.confirm?e.onLogin():!n.cancel&&void 0})))}))}}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/login-banner/login-banner.js'});require("zhenguo/components/login-banner/login-banner.js");