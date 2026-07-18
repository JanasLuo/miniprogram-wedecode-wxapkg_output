$gwx65_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_29 || [];
function gz$gwx65_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'webpLoadError'])
Z([3,'webpLoadSuccess'])
Z([3,'webp webp-image'])
Z([[7],[3,'lazyLoad']])
Z([[7],[3,'mode']])
Z([[2,'?:'],[[2,'!'],[[7],[3,'loadFail']]],[[7],[3,'computedSrc']],[[7],[3,'defaultImgSrc']]])
Z([[7],[3,'imageStyle']])
Z([[7],[3,'webpSupport']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_29=true;
var x=['./waimai-mt/components/webp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_29_1()
var bMQ=_mz(z,'image',['binderror',0,'bindload',1,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5,'webp',6],[],e,s,gg)
_(r,bMQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/components/webp/index.wxml'] = [$gwx65_XC_29, './waimai-mt/components/webp/index.wxml'];else __wxAppCode__['waimai-mt/components/webp/index.wxml'] = $gwx65_XC_29( './waimai-mt/components/webp/index.wxml' );
	;__wxRoute = "waimai-mt/components/webp/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/components/webp/index.js";define("waimai-mt/components/webp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/typeof"),r=require("../../mt-app-adaptor.js").Component,t=function(r,t){if(!t&&r&&r.__esModule)return r;if(null===r||"object"!=e(r)&&"function"!=typeof r)return{default:r};var a=o(t);if(a&&a.has(r))return a.get(r);var i={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var u in r)if("default"!==u&&Object.prototype.hasOwnProperty.call(r,u)){var s=n?Object.getOwnPropertyDescriptor(r,u):null;s&&(s.get||s.set)?Object.defineProperty(i,u,s):i[u]=r[u]}return i.default=r,a&&a.set(r,i),i}(require("./webp.js")),a=require("../../utils/warden.config.js");function o(e){if("function"!=typeof WeakMap)return null;var r=new WeakMap,t=new WeakMap;return(o=function(e){return e?t:r})(e)}r({properties:{src:{type:String,value:"",observer:function(e){this.setSrc(e)}},size:{type:String,value:"",observer:function(e){var r="";if(e){var t=e.split(","),a=t[0],o=t[1],i=t[2];a&&(r+="width:"+a+"rpx;"),o&&(r+="height:"+o+"rpx;"),i&&(r+="border-radius:"+(/%$/.test(i)?i:i+"rpx")+";")}this.setData({imageStyle:r})}},defaultImgSrc:{type:String,value:""},mode:{type:String,value:"scaleToFill"},lazyLoad:{type:Boolean,value:!1}},data:{computedSrc:"",loadFail:!1,imageStyle:"",webpSupport:t.webpSupport},methods:{setSrc:function(e){this.setData({computedSrc:(0,t.default)(e,this.data.size)})},webpLoadError:function(e){var r=e.detail;this.setData({loadFail:!0}),(0,a.customError)({level:a.LEVEL.WARN,error_level_sub:"webpImageError",content:{message:"image load error, src: "+this.data.computedSrc,error:r?r.errMsg:void 0}}),this.triggerEvent("error")},webpLoadSuccess:function(){this.triggerEvent("load")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/components/webp/index.js'});require("waimai-mt/components/webp/index.js");