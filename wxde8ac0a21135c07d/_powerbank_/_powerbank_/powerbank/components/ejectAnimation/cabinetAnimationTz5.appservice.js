$gwx92_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_53 || [];
function gz$gwx92_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_53=true;
var x=['./powerbank/components/ejectAnimation/cabinetAnimationTz5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_53_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/ejectAnimation/cabinetAnimationTz5.wxml'] = [$gwx92_XC_53, './powerbank/components/ejectAnimation/cabinetAnimationTz5.wxml'];else __wxAppCode__['powerbank/components/ejectAnimation/cabinetAnimationTz5.wxml'] = $gwx92_XC_53( './powerbank/components/ejectAnimation/cabinetAnimationTz5.wxml' );
	;__wxRoute = "powerbank/components/ejectAnimation/cabinetAnimationTz5";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/ejectAnimation/cabinetAnimationTz5.js";define("powerbank/components/ejectAnimation/cabinetAnimationTz5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(e.webpackJsonp=e.webpackJsonp||[]).push([["components/ejectAnimation/cabinetAnimationTz5"],{"04b6":function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=n("2f62"),o=n("c07e");function a(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function i(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?a(Object(n),!0).forEach((function(t){c(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):a(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function c(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var u={name:"CabinetAnimationTz5",computed:i(i({},(0,r.mapState)(["currentActiveInfo","expectPopBatteryTag"])),{},{activePosition:function(){var e=this.currentActiveInfo.themeColor;return this.isOpenTheme&&e?{background:e}:null},isOpenTheme:function(){return!(!this.expectPopBatteryTag||this.expectPopBatteryTag===o.COMMON_BATTERY_TAG)}})};t.default=u},"06da":function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return o})),n.d(t,"a",(function(){}));var r=function(){var e=this.$createElement,t=(this._self._c,this.__get_style([this.activePosition]));this.$mp.data=Object.assign({},{$root:{s0:t}})},o=[]},"5d61":function(e,t,n){},"8aa6":function(e,t,n){n.r(t);var r=n("04b6"),o=n.n(r);for(var a in r)"default"!==a&&function(e){n.d(t,e,(function(){return r[e]}))}(a);t.default=o.a},"8f44":function(e,t,n){n.r(t);var r=n("06da"),o=n("8aa6");for(var a in o)"default"!==a&&function(e){n.d(t,e,(function(){return o[e]}))}(a);n("e5aa");var i=n("f0c5"),c=Object(i.a)(o.default,r.b,r.c,!1,null,"332a4ef4",null,!1,r.a,void 0);t.default=c.exports},e5aa:function(e,t,n){var r=n("5d61");n.n(r).a}}]),(e.webpackJsonp=e.webpackJsonp||[]).push(["components/ejectAnimation/cabinetAnimationTz5-create-component",{"components/ejectAnimation/cabinetAnimationTz5-create-component":function(e,t,n){n("543d").createComponent(n("8f44"))}},[["components/ejectAnimation/cabinetAnimationTz5-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/ejectAnimation/cabinetAnimationTz5.js'});require("powerbank/components/ejectAnimation/cabinetAnimationTz5.js");