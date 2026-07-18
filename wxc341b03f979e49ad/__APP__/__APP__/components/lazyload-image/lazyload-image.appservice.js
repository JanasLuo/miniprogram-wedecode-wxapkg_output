$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./components/lazyload-image/lazyload-image.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/lazyload-image/lazyload-image.wxml'] = [$gwx_XC_32, './components/lazyload-image/lazyload-image.wxml'];else __wxAppCode__['components/lazyload-image/lazyload-image.wxml'] = $gwx_XC_32( './components/lazyload-image/lazyload-image.wxml' );
	;__wxRoute = "components/lazyload-image/lazyload-image";__wxRouteBegin = true;__wxAppCurrentFile__="components/lazyload-image/lazyload-image.js";define("components/lazyload-image/lazyload-image.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/slicedToArray");require("../../@babel/runtime/helpers/Arrayincludes");var i=e(require("../../utils/business/errorInfoReport.js")),p=require("../../utils/compare-versions.js"),s=e(require("../../utils/config-data.js")),n="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",o=/^https?:\/\/(p\d+|img|osp)\.meituan\.net\/.*/;require("../../npm/@sgfe/sg-replace-comp/index.js").component({data:{src:n},properties:{imgSrc:{type:String,value:n,observer:function(e,t){e!==t&&t!==n&&this.init()}},imgMode:{type:String,value:""},imageStyle:{type:String,value:""},width:{type:Number,value:0},height:{type:Number,value:0},lazy:{type:Boolean,value:!0},quality:{type:Number,value:80},ratio:{type:Number,value:2},moduleName:{type:String,value:""},moduleSiteIndex:{type:Number,value:0},extra:{type:Object,value:{}}},pageLifetimes:{show:function(){}},ready:function(){this.init()},methods:{init:function(){var e=this;(this.retryCnt=0,this.clipUrl=this.getClipImgSrc(),this.properties.lazy)?this.createIntersectionObserver().relativeToViewport().observe(".lazyload-image",(function(t){t.intersectionRatio<=0||e.setData({src:e.clipUrl})})):this.setData({src:this.clipUrl})},getClipImgSrc:function(){var e=this.properties,t=e.width,r=e.height,i=e.imgSrc,p=e.ratio,n=e.quality,o=(i||"").replace(/^http:\/\//i,"https://");if(!this.isVenusUrl(o))return o;if(o.includes(".gif")||o.includes(".webp"))return o;if(/@\d+/.test(o))return o;var a=this.rpxToPx(t*p),u=this.rpxToPx(r*p),c="".concat(o,"@").concat(a,"w_").concat(u,"h_").concat(n,"q");return s.default.getCD().webpEnabled&&this.isWebpSupported()?"".concat(c,".webp"):c},isWebpSupported:function(){return void 0!==getApp().webpSupported||(getApp().webpSupported=this.isMiniProgramSupported()),getApp().webpSupported},isMiniProgramSupported:function(){try{var e=wx.getSystemInfoSync(),t=e.system,i=e.SDKVersion,s=(t||"").split(" "),n=r(s,2),o=n[0],a=n[1];return getApp().webpSysName=o,getApp().webpSysVersion=a,!((0,p.compareMiniAppVersions)(i,"2.9.0")<0)&&("ANDROID"===o.toUpperCase()&&(0,p.compareMiniAppVersions)(a,"4.2.0")>=0||"IOS"===o.toUpperCase()&&(0,p.compareMiniAppVersions)(a,"14.0.0")>=0)}catch(e){return!1}},isH5AndMMPSupported:function(){try{var e=(wx.getSystemInfoSync().system||"").split(" "),t=r(e,2),i=t[0],s=t[1];return getApp().webpSysName=i,getApp().webpSysVersion=s,"ANDROID"===i.toUpperCase()&&(0,p.compareMiniAppVersions)(s,"4.2.0")>=0||"IOS"===i.toUpperCase()&&(0,p.compareMiniAppVersions)(s,"14.0.0")>=0}catch(e){return!1}},isVenusUrl:function(e){return o.test(e)},rpxToPx:function(e){var t=getApp().oneRpxToPx;t||(t=wx.getSystemInfoSync().windowWidth/750,getApp().oneRpxToPx=t);var r=t.toFixed(4)*e;return parseInt(r,10)},onImgLoad:function(){this.triggerEvent("onImgLoad"),i.default.raptorSetMetric("SG_IMG_SUCCESS",1)},onImgError:function(e){var t=this.properties.imgSrc;this.retryCnt<1?(this.retryCnt=this.retryCnt+1,this.setData({src:t}),i.default.raptorSetMetric("SG_IMG_CLIP_FAIL",1,this.getRaptorTag(e))):(this.setData({src:n}),i.default.raptorSetMetric("SG_IMG_CDN_FAIL",1,this.getRaptorTag(e))),this.triggerEvent("onImgError")},getRaptorTag:function(e){var i=this.properties,p=i.imgSrc,s=i.extra,n=i.moduleName,o=i.moduleSiteIndex;if(!getApp().webpSysName||!getApp().webpSysVersion){var a=(wx.getSystemInfoSync().system||"").split(" "),u=r(a,2),c=u[0],l=u[1];getApp().webpSysName=c,getApp().webpSysVersion=l}var g=getApp(),m=g.webpSysName,A=g.webpSysVersion;return t({originUrl:p,clipUrl:this.clipUrl,webpSystem:"".concat(m," ").concat(A),moduleName:n,moduleSiteIndex:o,reason:JSON.stringify(e.detail)},s)}}});
},{isPage:false,isComponent:true,currentFile:'components/lazyload-image/lazyload-image.js'});require("components/lazyload-image/lazyload-image.js");