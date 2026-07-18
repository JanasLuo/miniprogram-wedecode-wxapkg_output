$gwx92_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx92_XC_64 || [];
function gz$gwx92_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx92_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx92_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx92_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'header _div data-v-49ce2868'])
Z([3,'header'])
Z([[7],[3,'showBack']])
Z([[4],[[5],[[5],[[5],[1,'title _div data-v-49ce2868']],[[2,'?:'],[[2,'==='],[[7],[3,'titleLayout']],[1,'center']],[1,'title-center'],[1,'']]],[[2,'?:'],[[7],[3,'isTitleLeft']],[1,'title-left'],[1,'']]]])
Z([[6],[[7],[3,'$slots']],[3,'title']])
Z([3,'title'])
})(__WXML_GLOBAL__.ops_cached.$gwx92_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx92_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx92_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx92_XC_64=true;
var x=['./powerbank/components/navigationBar/navigationBar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx92_XC_64_1()
var c9Q=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var o0Q=_v()
_(c9Q,o0Q)
if(_oz(z,2,e,s,gg)){o0Q.wxVkey=1
}
var lAR=_n('view')
_rz(z,lAR,'class',3,e,s,gg)
var aBR=_v()
_(lAR,aBR)
if(_oz(z,4,e,s,gg)){aBR.wxVkey=1
var tCR=_n('slot')
_rz(z,tCR,'name',5,e,s,gg)
_(aBR,tCR)
}
else{aBR.wxVkey=2
}
aBR.wxXCkey=1
_(c9Q,lAR)
o0Q.wxXCkey=1
_(r,c9Q)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx92_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx92_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['powerbank/components/navigationBar/navigationBar.wxml'] = [$gwx92_XC_64, './powerbank/components/navigationBar/navigationBar.wxml'];else __wxAppCode__['powerbank/components/navigationBar/navigationBar.wxml'] = $gwx92_XC_64( './powerbank/components/navigationBar/navigationBar.wxml' );
	;__wxRoute = "powerbank/components/navigationBar/navigationBar";__wxRouteBegin = true;__wxAppCurrentFile__="powerbank/components/navigationBar/navigationBar.js";define("powerbank/components/navigationBar/navigationBar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../npm/@mtfe/mt-power-api/index.js").getGlobal();(t.webpackJsonp=t.webpackJsonp||[]).push([["components/navigationBar/navigationBar"],{"365f":function(t,e,n){(function(t){Object.defineProperty(e,"__esModule",{value:!0}),e.default=void 0;var a=n("2f62"),r=n("c07e");function i(t,e){var n=Object.keys(t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(t);e&&(a=a.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),n.push.apply(n,a)}return n}function o(t){for(var e=1;e<arguments.length;e++){var n=null!=arguments[e]?arguments[e]:{};e%2?i(Object(n),!0).forEach((function(e){u(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):i(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function u(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}var c={name:"NavigationBar",props:{title:{type:String,default:""},panelStatus:{type:Number,default:0},titleLayout:{type:String,default:"left"},imgStyle:{type:String,default:""},showBack:{type:Boolean,default:!1},resetNavigationBeforeDestory:{type:Boolean,default:!0}},data:function(){return{statusBarHeight:20,X_PANEL_STATUS:r.X_PANEL_STATUS}},computed:o(o({},(0,a.mapState)(["systemInfo"])),{},{statusBarHeightFormatted:function(){return this.statusBarHeight?"height: ".concat(this.statusBarHeight,"px"):""},isTitleLeft:function(){return"left"===this.titleLayout}}),created:function(){var t=this,e=this.getStatusBarHeight();this.$nextTick((function(){t.statusBarHeight=e}))},mounted:function(){this.init();var t=getCurrentPages();t[t.length-1].isCustomBar=!0},methods:o(o({},(0,a.mapMutations)(["setNavigationBarHeight"])),{},{init:function(){this.statusBarHeight=this.getStatusBarHeight(),this.setNavigationBarHeight("".concat(2*this.statusBarHeight+88,"rpx"))},getStatusBarHeight:function(){var e=this.systemInfo.statusBarHeight;return e||(e=t.getSystemInfoSync().statusBarHeight),e},handleGoBack:function(){this.$emit("leftBtnHandle")}})};e.default=c}).call(this,n("543d").default)},"3b59":function(t,e,n){n.r(e);var a=n("ca49"),r=n("c5d8");for(var i in r)"default"!==i&&function(t){n.d(e,t,(function(){return r[t]}))}(i);n("a14b");var o=n("f0c5"),u=Object(o.a)(r.default,a.b,a.c,!1,null,"49ce2868",null,!1,a.a,void 0);e.default=u.exports},a14b:function(t,e,n){var a=n("e942");n.n(a).a},c5d8:function(t,e,n){n.r(e);var a=n("365f"),r=n.n(a);for(var i in a)"default"!==i&&function(t){n.d(e,t,(function(){return a[t]}))}(i);e.default=r.a},ca49:function(t,e,n){n.d(e,"b",(function(){return a})),n.d(e,"c",(function(){return r})),n.d(e,"a",(function(){}));var a=function(){var t=this.$createElement;this._self._c},r=[]},e942:function(t,e,n){}}]),(t.webpackJsonp=t.webpackJsonp||[]).push(["components/navigationBar/navigationBar-create-component",{"components/navigationBar/navigationBar-create-component":function(t,e,n){n("543d").createComponent(n("3b59"))}},[["components/navigationBar/navigationBar-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'powerbank/components/navigationBar/navigationBar.js'});require("powerbank/components/navigationBar/navigationBar.js");