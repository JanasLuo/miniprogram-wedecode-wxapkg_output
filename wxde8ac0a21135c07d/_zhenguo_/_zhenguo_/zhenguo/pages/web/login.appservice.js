$gwx29_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_72 || [];
function gz$gwx29_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_72=true;
var x=['./zhenguo/pages/web/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_72_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/web/login.wxml'] = [$gwx29_XC_72, './zhenguo/pages/web/login.wxml'];else __wxAppCode__['zhenguo/pages/web/login.wxml'] = $gwx29_XC_72( './zhenguo/pages/web/login.wxml' );
	;__wxRoute = "zhenguo/pages/web/login";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/web/login.js";define("zhenguo/pages/web/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,t=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,i=(e=require("../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e};function n(){return(n=Object.assign||function(e){for(var r=1;r<arguments.length;r++){var t=arguments[r];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e}).apply(this,arguments)}var o=require("../../core/auth.js"),a=(0,i.default)();r({data:{successUrl:"",failUrl:""},jump:function(e){if(e){var r=decodeURIComponent(e);/^http/i.test(r)&&(r=a.phxNavigator.getUrl("web",{},{openUrl:r})),a.reportError("[P1]-web-login登录成功重定向",{level:"info",msg:r}),t.redirectTo({url:r,fail:function(e){a.reportError("[P1]-web-login登录成功重定向失败",{level:"warn",msg:""+JSON.stringify(n({},e,{url:r}))}),setTimeout((function(){return t.redirectTo({url:r,fail:function(e){a.reportError("[P1]-web-login登录成功重定向失败-2",{level:"warn",msg:""+JSON.stringify(n({},e,{url:r}))}),setTimeout((function(){return t.redirectTo({url:r,fail:function(e){a.reportError("[P1]-web-login登录成功重定向失败-3",{level:"warn",msg:""+JSON.stringify(n({},e,{url:r}))})}})}),500)}})}),500)}})}},onLoad:function(e){var r=this,t=e.from,i=void 0===t?"":t,n=e.to,a=void 0===n?"":n,l=e.needLogout,u=void 0===l?"0":l;this.setData({successUrl:a||i,failUrl:i}),"1"===u?o.logout().then((function(){r.loginAndJump()})).catch((function(e){return r.loginAndJump(),Promise.reject(e)})):this.loginAndJump()},onHide:function(){a.stats.pageDisappear()},onShow:function(){a.stats.pageView("c_lblu04f2",{custom:{inviteCode:a.globalData.inviteCode,successUrl:this.data.successUrl,failUrl:this.data.failUrl}})},loginAndJump:function(){var e=this;o.login().then((function(){e.jump(e.data.successUrl)})).catch((function(r){return e.jump(e.data.failUrl),Promise.reject(r)}))}});
},{isPage:true,isComponent:true,currentFile:'zhenguo/pages/web/login.js'});require("zhenguo/pages/web/login.js");