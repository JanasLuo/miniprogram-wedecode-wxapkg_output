$gwx_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_41 || [];
function gz$gwx_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_41=true;
var x=['./pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_41_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/index.wxml'] = [$gwx_XC_41, './pages/index/index.wxml'];else __wxAppCode__['pages/index/index.wxml'] = $gwx_XC_41( './pages/index/index.wxml' );
	;__wxRoute = "pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/index/index.js";define("pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/index/index"],{11:function(n,e,t){t.r(e);var o=t(12);for(var a in o)["default"].indexOf(a)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(a);t(34);var r=t(36),i=Object(r.default)(o.default,void 0,void 0,!1,null,null,null,!1,void 0,void 0);i.options.__file="App.vue",e.default=i.exports},12:function(n,e,t){t.r(e);var o=t(13),a=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=a.a},13:function(n,e,t){(function(n,o){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,r(t(14));var a=r(t(16));function r(n){return n&&n.__esModule?n:{default:n}}var i={data:function(){},onLaunch:function(){if(n.canIUse("getUpdateManager")){var e=n.getUpdateManager();e.onCheckForUpdate((function(t){t.hasUpdate&&(e.onUpdateReady((function(){n.showModal({title:"更新提示",content:"新版本已经准备好，是否重启应用？",success:function(n){n.confirm&&e.applyUpdate()}})})),e.onUpdateFailed((function(){n.showModal({title:"已经有新版本",content:"新版本已经上线，请您删除当前小程序，重新搜索打开"})})))}))}else n.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试"});o.addInterceptor("navigateTo",{invoke:function(e){console.log("----------invoke------------"),console.log(e);var t=getApp().globalData.userInfo;if(t){var o=t.member;if(o&&"1"==o.delFlag)return n.showModal({title:"账号提示",content:"检测你的账号异常，无法正常使用",success:function(n){n.confirm&&a.default.redirectTo("/pages/login")}}),!1}return!0},success:function(n){},fail:function(n){console.log("interceptor-fail",n)},complete:function(n){console.log("interceptor-complete",n)}});try{o.getLocale("zh-Hans")}catch(n){}},onShow:function(){o.getStorageSync("phone")&&(this.globalData.loginPhone=o.getStorageSync("phone")),o.getStorageSync("UserInfo")&&(this.globalData.userInfo=o.getStorageSync("UserInfo")),o.getStorageSync("token")&&(this.globalData.token=o.getStorageSync("token")),o.getStorageSync("getConed")&&o.setStorageSync("getConed","0"),o.getStorageSync("sonGetConed")&&o.setStorageSync("sonGetConed","0"),console.log("App Show:"+JSON.stringify(this.globalData)),o.setStorageSync("remind_close",!1),o.removeStorageSync("message_dot")},onHide:function(){console.log("App Hide")},globalData:{loginPhone:"",userInfo:"",token:"",showLicense:!1,locationInfo:{latitude:0,longitude:0,time:0},photoInfo:"",needRequestSubscribeOrder:!1,template:""}};e.default=i}).call(this,t(1).default,t(2).default)},167:function(n,e,t){(function(n,e){t(6),t(7),a(t(5));var o=a(t(168));function a(n){return n&&n.__esModule?n:{default:n}}n.__webpack_require_UNI_MP_PLUGIN__=t,e(o.default)}).call(this,t(1).default,t(2).createPage)},168:function(n,e,t){t.r(e);var o=t(169),a=t(171);for(var r in a)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return a[n]}))}(r);t(173);var i=t(36),c=Object(i.default)(a.default,o.render,o.staticRenderFns,!1,null,null,null,!1,o.components,void 0);c.options.__file="pages/index/index.vue",e.default=c.exports},169:function(n,e,t){t.r(e);var o=t(170);t.d(e,"render",(function(){return o.render})),t.d(e,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(e,"recyclableRender",(function(){return o.recyclableRender})),t.d(e,"components",(function(){return o.components}))},170:function(n,e,t){t.r(e),t.d(e,"render",(function(){return o})),t.d(e,"staticRenderFns",(function(){return r})),t.d(e,"recyclableRender",(function(){return a})),t.d(e,"components",(function(){}));var o=function(){this.$createElement;this._self._c},a=!1,r=[];o._withStripped=!0},171:function(n,e,t){t.r(e);var o=t(172),a=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=a.a},172:function(n,e,t){(function(n){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0,function(n){n&&n.__esModule}(t(16));var o={data:function(){return{path:"../../static/luncher.jpg"}},onShow:function(){setTimeout((function(){n.reLaunch({url:"/pages/index/home"})}),2e3)},onLoad:function(e){var t=n.getStorageSync("homeOpenAlbum");t&&(this.path=t)},methods:{errorBanner:function(e){this.path="../../static/luncher.jpg",n.removeStorageSync("homeOpenAlbum"),console.error(e)}}};e.default=o}).call(this,t(2).default)},173:function(n,e,t){t.r(e);var o=t(174),a=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=a.a},174:function(n,e,t){},34:function(n,e,t){t.r(e);var o=t(35),a=t.n(o);for(var r in o)["default"].indexOf(r)<0&&function(n){t.d(e,n,(function(){return o[n]}))}(r);e.default=a.a},35:function(n,e,t){}},[[167,"common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/index/index.js'});require("pages/index/index.js");