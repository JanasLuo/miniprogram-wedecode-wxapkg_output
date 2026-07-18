$gwx_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_39 || [];
function gz$gwx_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_39=true;
var x=['./pages/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_39_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5.wxml'] = [$gwx_XC_39, './pages/h5.wxml'];else __wxAppCode__['pages/h5.wxml'] = $gwx_XC_39( './pages/h5.wxml' );
	;__wxRoute = "pages/h5";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5.js";define("pages/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["pages/h5"],{11:function(e,n,t){t.r(n);var o=t(12);for(var r in o)["default"].indexOf(r)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(r);t(34);var a=t(36),c=Object(a.default)(o.default,void 0,void 0,!1,null,null,null,!1,void 0,void 0);c.options.__file="App.vue",n.default=c.exports},12:function(e,n,t){t.r(n);var o=t(13),r=t.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(a);n.default=r.a},13:function(e,n,t){(function(e,o){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0,a(t(14));var r=a(t(16));function a(e){return e&&e.__esModule?e:{default:e}}var c={data:function(){},onLaunch:function(){if(e.canIUse("getUpdateManager")){var n=e.getUpdateManager();n.onCheckForUpdate((function(t){t.hasUpdate&&(n.onUpdateReady((function(){e.showModal({title:"更新提示",content:"新版本已经准备好，是否重启应用？",success:function(e){e.confirm&&n.applyUpdate()}})})),n.onUpdateFailed((function(){e.showModal({title:"已经有新版本",content:"新版本已经上线，请您删除当前小程序，重新搜索打开"})})))}))}else e.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试"});o.addInterceptor("navigateTo",{invoke:function(n){console.log("----------invoke------------"),console.log(n);var t=getApp().globalData.userInfo;if(t){var o=t.member;if(o&&"1"==o.delFlag)return e.showModal({title:"账号提示",content:"检测你的账号异常，无法正常使用",success:function(e){e.confirm&&r.default.redirectTo("/pages/login")}}),!1}return!0},success:function(e){},fail:function(e){console.log("interceptor-fail",e)},complete:function(e){console.log("interceptor-complete",e)}});try{o.getLocale("zh-Hans")}catch(e){}},onShow:function(){o.getStorageSync("phone")&&(this.globalData.loginPhone=o.getStorageSync("phone")),o.getStorageSync("UserInfo")&&(this.globalData.userInfo=o.getStorageSync("UserInfo")),o.getStorageSync("token")&&(this.globalData.token=o.getStorageSync("token")),o.getStorageSync("getConed")&&o.setStorageSync("getConed","0"),o.getStorageSync("sonGetConed")&&o.setStorageSync("sonGetConed","0"),console.log("App Show:"+JSON.stringify(this.globalData)),o.setStorageSync("remind_close",!1),o.removeStorageSync("message_dot")},onHide:function(){console.log("App Hide")},globalData:{loginPhone:"",userInfo:"",token:"",showLicense:!1,locationInfo:{latitude:0,longitude:0,time:0},photoInfo:"",needRequestSubscribeOrder:!1,template:""}};n.default=c}).call(this,t(1).default,t(2).default)},228:function(e,n,t){(function(e,n){t(6),t(7),r(t(5));var o=r(t(229));function r(e){return e&&e.__esModule?e:{default:e}}e.__webpack_require_UNI_MP_PLUGIN__=t,n(o.default)}).call(this,t(1).default,t(2).createPage)},229:function(e,n,t){t.r(n);var o=t(230),r=t(232);for(var a in r)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return r[e]}))}(a);var c=t(36),u=Object(c.default)(r.default,o.render,o.staticRenderFns,!1,null,null,null,!1,o.components,void 0);u.options.__file="pages/h5.vue",n.default=u.exports},230:function(e,n,t){t.r(n);var o=t(231);t.d(n,"render",(function(){return o.render})),t.d(n,"staticRenderFns",(function(){return o.staticRenderFns})),t.d(n,"recyclableRender",(function(){return o.recyclableRender})),t.d(n,"components",(function(){return o.components}))},231:function(e,n,t){t.r(n),t.d(n,"render",(function(){return o})),t.d(n,"staticRenderFns",(function(){return a})),t.d(n,"recyclableRender",(function(){return r})),t.d(n,"components",(function(){}));var o=function(){this.$createElement;this._self._c},r=!1,a=[];o._withStripped=!0},232:function(e,n,t){t.r(n);var o=t(233),r=t.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(a);n.default=r.a},233:function(e,n,t){Object.defineProperty(n,"__esModule",{value:!0}),n.default=void 0,function(e){e&&e.__esModule}(t(16));n.default={data:function(){return{src_url:""}},onLoad:function(e){e.url&&(this.src_url=e.url)},methods:{}}},34:function(e,n,t){t.r(n);var o=t(35),r=t.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){t.d(n,e,(function(){return o[e]}))}(a);n.default=r.a},35:function(e,n,t){}},[[228,"common/runtime","common/vendor"]]]);
},{isPage:true,isComponent:true,currentFile:'pages/h5.js'});require("pages/h5.js");