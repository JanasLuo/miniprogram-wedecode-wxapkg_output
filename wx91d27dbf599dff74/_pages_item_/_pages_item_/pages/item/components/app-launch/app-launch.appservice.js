$gwx25_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_1 || [];
function gz$gwx25_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_1=true;
var x=['./pages/item/components/app-launch/app-launch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/item/components/app-launch/app-launch.wxml'] = [$gwx25_XC_1, './pages/item/components/app-launch/app-launch.wxml'];else __wxAppCode__['pages/item/components/app-launch/app-launch.wxml'] = $gwx25_XC_1( './pages/item/components/app-launch/app-launch.wxml' );
	;__wxRoute = "pages/item/components/app-launch/app-launch";__wxRouteBegin = true;__wxAppCurrentFile__="pages/item/components/app-launch/app-launch.js";define("pages/item/components/app-launch/app-launch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),n=require("../../common/js/util/util.js"),e=function(t){if(t&&t.__esModule)return t;var n={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(n[e]=t[e]);return n.default=t,n}(require("../../common/constants/ptag-constants"));new t.JDComponent({properties:{skuId:String,top:{type:String,value:0},aniFlag:String},behaviors:[],data:{parameter:"",animationClass:""},observers:{skuId:function(t){t&&this._init()},aniFlag:function(t,n){t!=n&&this._showAni()}},created:function(){},attached:function(){},ready:function(){},moved:function(){},detached:function(){},methods:{_init:function(){var t=this,r=this.data.skuId,i="",a=getApp(),o=getCurrentPages().length,s=getCurrentPages()[o-1];a&&a.isAppShare&&s.baseSkuId==a.isAppShare.sku?(i=e.APP_LAUNCH_EXP,this.clickPtag=e.APP_LAUNCH_CLICK):(i=e.APP_ACROSS_ITEM_LAUNCH_EXP,this.clickPtag=e.APP_ACROSS_ITEM_LAUNCH_CLICK),this.reportExposure||(this.reportExposure=!0,n.reporter.reportExposure(i)),wx.require("../../common-components/launch-jdapp/util.js",function(n){t.setData({parameter:n.getAppSchema("item",{skuId:r,source:"wxapp",ptag:t.clickPtag})})},function(t){var n=t.mod,e=t.errMsg;console.error("path: "+n+", "+e)})},onLaunchAppError:function(){this.triggerEvent("onLaunchAppError")},onClick:function(){n.reporter.reportClick(this.clickPtag)},_showAni:function(){var t=this.data.aniFlag;"1"==t?this.setData({animationClass:"foldAnimation"}):"2"==t&&this.setData({animationClass:"expandAnimation"})}}});
},{isPage:false,isComponent:true,currentFile:'pages/item/components/app-launch/app-launch.js'});require("pages/item/components/app-launch/app-launch.js");