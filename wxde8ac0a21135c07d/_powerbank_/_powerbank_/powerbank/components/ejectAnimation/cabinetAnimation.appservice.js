$gwx92_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_51 || [];
function gz$gwx92_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_51=true;
var x=['./powerbank/components/ejectAnimation/cabinetAnimation.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_51_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/ejectAnimation/cabinetAnimation.wxml'] = [$gwx92_XC_51, './powerbank/components/ejectAnimation/cabinetAnimation.wxml'];else __wxAppCode__['powerbank/components/ejectAnimation/cabinetAnimation.wxml'] = $gwx92_XC_51( './powerbank/components/ejectAnimation/cabinetAnimation.wxml' );
	;__wxRoute = "powerbank/components/ejectAnimation/cabinetAnimation";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/ejectAnimation/cabinetAnimation.js";define("powerbank/components/ejectAnimation/cabinetAnimation.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(e.webpackJsonp=e.webpackJsonp||[]).push([["components/ejectAnimation/cabinetAnimation"],{"20e6":function(e,t,n){var r=n("6e48");n.n(r).a},"33b6":function(e,t,n){n.r(t);var r=n("edee"),o=n("bcea");for(var i in o)"default"!==i&&function(e){n.d(t,e,(function(){return o[e]}))}(i);n("20e6");var c=n("f0c5"),a=Object(c.a)(o.default,r.b,r.c,!1,null,"72846ce0",null,!1,r.a,void 0);t.default=a.exports},"6e48":function(e,t,n){},a976:function(e,t,n){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0;var r=n("2f62");function o(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),n.push.apply(n,r)}return n}function i(e){for(var t=1;t<arguments.length;t++){var n=null!=arguments[t]?arguments[t]:{};t%2?o(Object(n),!0).forEach((function(t){c(e,t,n[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):o(Object(n)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))}))}return e}function c(e,t,n){return t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var a={"TS-4":[3,1,4,2],"TS-6":[4,1,5,2,6,3],"TS-8":[5,1,6,2,7,3,8,4],"TS-12":[7,1,8,2,9,3,10,4,11,5,12,6],TZ4:[7,1,8,2,9,3,10,4,11,5,12,6],TZ3:[8,4,7,3,6,2,5,1]},u={name:"CabinetAnimation",props:{isOpenTheme:{type:Boolean,default:!1},isInActivityOrder:{type:Boolean,default:!1}},computed:i(i({},(0,r.mapState)(["currentCabinMode","orderData","currentActiveInfo","expectPopBatteryTag"])),{},{batteryPositionList:function(){return a[this.currentCabinMode]||[]},currentLendPosition:function(){var e,t;return null!==(e=null===(t=this.orderData)||void 0===t?void 0:t.lendPosition)&&void 0!==e?e:null},activePosition:function(){var e=this.currentActiveInfo.themeColor;return this.isOpenTheme&&e?{background:e}:null},activeText:function(){return this.currentActiveInfo.ejectBatterLoadPageBatteryText||""}})};t.default=u},bcea:function(e,t,n){n.r(t);var r=n("a976"),o=n.n(r);for(var i in r)"default"!==i&&function(e){n.d(t,e,(function(){return r[e]}))}(i);t.default=o.a},edee:function(e,t,n){n.d(t,"b",(function(){return r})),n.d(t,"c",(function(){return o})),n.d(t,"a",(function(){}));var r=function(){var e=this,t=e.$createElement,n=(e._self._c,e.__map(e.batteryPositionList,(function(t,n){return{$orig:e.__get_orig(t),s0:e.__get_style([e.currentLendPosition===t?e.activePosition:null])}})));e.$mp.data=Object.assign({},{$root:{l0:n}})},o=[]}}]),(e.webpackJsonp=e.webpackJsonp||[]).push(["components/ejectAnimation/cabinetAnimation-create-component",{"components/ejectAnimation/cabinetAnimation-create-component":function(e,t,n){n("543d").createComponent(n("33b6"))}},[["components/ejectAnimation/cabinetAnimation-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/ejectAnimation/cabinetAnimation.js'});require("powerbank/components/ejectAnimation/cabinetAnimation.js");