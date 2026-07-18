$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./components/item-activity-user/item-activity-user.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/item-activity-user/item-activity-user.wxml'] = [$gwx_XC_8, './components/item-activity-user/item-activity-user.wxml'];else __wxAppCode__['components/item-activity-user/item-activity-user.wxml'] = $gwx_XC_8( './components/item-activity-user/item-activity-user.wxml' );
	;__wxRoute = "components/item-activity-user/item-activity-user";__wxRouteBegin = true;__wxAppCurrentFile__="components/item-activity-user/item-activity-user.js";define("components/item-activity-user/item-activity-user.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["components/item-activity-user/item-activity-user"],{11:function(e,t,n){n.r(t);var o=n(12);for(var i in o)["default"].indexOf(i)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(i);n(34);var a=n(36),r=Object(a.default)(o.default,void 0,void 0,!1,null,null,null,!1,void 0,void 0);r.options.__file="App.vue",t.default=r.exports},12:function(e,t,n){n.r(t);var o=n(13),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);t.default=i.a},13:function(e,t,n){(function(e,o){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,a(n(14));var i=a(n(16));function a(e){return e&&e.__esModule?e:{default:e}}var r={data:function(){},onLaunch:function(){if(e.canIUse("getUpdateManager")){var t=e.getUpdateManager();t.onCheckForUpdate((function(n){n.hasUpdate&&(t.onUpdateReady((function(){e.showModal({title:"更新提示",content:"新版本已经准备好，是否重启应用？",success:function(e){e.confirm&&t.applyUpdate()}})})),t.onUpdateFailed((function(){e.showModal({title:"已经有新版本",content:"新版本已经上线，请您删除当前小程序，重新搜索打开"})})))}))}else e.showModal({title:"提示",content:"当前微信版本过低，无法使用该功能，请升级到最新微信版本后重试"});o.addInterceptor("navigateTo",{invoke:function(t){console.log("----------invoke------------"),console.log(t);var n=getApp().globalData.userInfo;if(n){var o=n.member;if(o&&"1"==o.delFlag)return e.showModal({title:"账号提示",content:"检测你的账号异常，无法正常使用",success:function(e){e.confirm&&i.default.redirectTo("/pages/login")}}),!1}return!0},success:function(e){},fail:function(e){console.log("interceptor-fail",e)},complete:function(e){console.log("interceptor-complete",e)}});try{o.getLocale("zh-Hans")}catch(e){}},onShow:function(){o.getStorageSync("phone")&&(this.globalData.loginPhone=o.getStorageSync("phone")),o.getStorageSync("UserInfo")&&(this.globalData.userInfo=o.getStorageSync("UserInfo")),o.getStorageSync("token")&&(this.globalData.token=o.getStorageSync("token")),o.getStorageSync("getConed")&&o.setStorageSync("getConed","0"),o.getStorageSync("sonGetConed")&&o.setStorageSync("sonGetConed","0"),console.log("App Show:"+JSON.stringify(this.globalData)),o.setStorageSync("remind_close",!1),o.removeStorageSync("message_dot")},onHide:function(){console.log("App Hide")},globalData:{loginPhone:"",userInfo:"",token:"",showLicense:!1,locationInfo:{latitude:0,longitude:0,time:0},photoInfo:"",needRequestSubscribeOrder:!1,template:""}};t.default=r}).call(this,n(1).default,n(2).default)},34:function(e,t,n){n.r(t);var o=n(35),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);t.default=i.a},35:function(e,t,n){},606:function(e,t,n){n.r(t);var o=n(607),i=n(609);for(var a in i)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return i[e]}))}(a);n(611);var r=n(36),u=Object(r.default)(i.default,o.render,o.staticRenderFns,!1,null,null,null,!1,o.components,void 0);u.options.__file="components/item-activity-user/item-activity-user.vue",t.default=u.exports},607:function(e,t,n){n.r(t);var o=n(608);n.d(t,"render",(function(){return o.render})),n.d(t,"staticRenderFns",(function(){return o.staticRenderFns})),n.d(t,"recyclableRender",(function(){return o.recyclableRender})),n.d(t,"components",(function(){return o.components}))},608:function(e,t,n){n.r(t),n.d(t,"render",(function(){return o})),n.d(t,"staticRenderFns",(function(){return a})),n.d(t,"recyclableRender",(function(){return i})),n.d(t,"components",(function(){}));var o=function(){this.$createElement;this._self._c},i=!1,a=[];o._withStripped=!0},609:function(e,t,n){n.r(t);var o=n(610),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);t.default=i.a},610:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var o=function(e){return e&&e.__esModule?e:{default:e}}(n(16));var i={name:"item-activity-user",props:{value:{type:Object,defalt:function(){return{}}},index:0,extraData:null},computed:{isClue:function(){return this.extraData&&this.extraData.accountId?"1":""},statusColor:function(){return this.value&&this.value.level?o.default.levelTextColor(this.value.level):o.default.levelTextColor("")},levelText:function(){return this.value?o.default.levelText(this.value.level):"0.0"},sexText:function(){if(this.value&&this.value.sex){if("1"==this.value.sex)return"男";if("2"==this.value.sex)return"女";if("3"==this.value.sex)return"未知"}return"--"},sexImage:function(){if(this.value&&this.value.sex){if(1==this.value.sex)return"../../static/home/sex_man.png";if(2==this.value.sex)return"../../static/home/sex_woman.png"}return""}},data:function(){return{}},methods:{itemClick:function(){},inActivity:function(){}}};t.default=i},611:function(e,t,n){n.r(t);var o=n(612),i=n.n(o);for(var a in o)["default"].indexOf(a)<0&&function(e){n.d(t,e,(function(){return o[e]}))}(a);t.default=i.a},612:function(e,t,n){}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/item-activity-user/item-activity-user-create-component",{"components/item-activity-user/item-activity-user-create-component":function(e,t,n){n("2").createComponent(n(606))}},[["components/item-activity-user/item-activity-user-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/item-activity-user/item-activity-user.js'});require("components/item-activity-user/item-activity-user.js");