$gwx17_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_11 || [];
function gz$gwx17_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_11=true;
var x=['./modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_11_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.wxml'] = [$gwx17_XC_11, './modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.wxml'];else __wxAppCode__['modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.wxml'] = $gwx17_XC_11( './modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.wxml' );
	;__wxRoute = "modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.js";define("modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e,a=(t=require("./wx-canvas"))&&t.__esModule?t:{default:t},n=function(t){if(t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var e=r();if(e&&e.has(t))return e.get(t);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in t)if(Object.prototype.hasOwnProperty.call(t,i)){var c=n?Object.getOwnPropertyDescriptor(t,i):null;c&&(c.get||c.set)?Object.defineProperty(a,i,c):a[i]=t[i]}a.default=t,e&&e.set(t,a);return a}(require("./echarts"));function r(){if("function"!=typeof WeakMap)return null;var t=new WeakMap;return r=function(){return t},t}var i=function(t,e){t=t.split("."),e=e.split(".");for(var a=Math.max(t.length,e.length);t.length<a;)t.push("0");for(;e.length<a;)e.push("0");for(var n=0;n<a;n++){var r=parseInt(t[n]),i=parseInt(e[n]);if(r>i)return 1;if(r<i)return-1}return 0};Component({properties:{canvasId:{type:String,value:"ec-canvas"},ec:{type:Object},forceUseOldCanvas:{type:Boolean,value:!1}},data:{isUseNewCanvas:!1},ready:function(){this.data.ec&&(this.data.ec.lazyLoad||this.init())},methods:{init:function(t){var e=wx.getSystemInfoSync().SDKVersion,a=i(e,"2.9.0")>=0,n=this.data.forceUseOldCanvas,r=a&&!n;if(this.setData({isUseNewCanvas:r}),r)this.initByNewWay(t);else{if(!(i(e,"1.9.91")>=0))return;this.initByOldWay(t)}},initByOldWay:function(t){var r=this;e=wx.createCanvasContext(this.data.canvasId,this);var i=new a.default(e,this.data.canvasId,!1);n.setCanvasCreator((function(){return i}));wx.createSelectorQuery().in(this).select(".ec-canvas").boundingClientRect((function(e){"function"==typeof t?r.chart=t(i,e.width,e.height,1):r.data.ec&&"function"==typeof r.data.ec.onInit?r.chart=r.data.ec.onInit(i,e.width,e.height,1):r.triggerEvent("init",{canvas:i,width:e.width,height:e.height,canvasDpr:1})})).exec()},initByNewWay:function(t){var e=this;wx.createSelectorQuery().in(this).select(".ec-canvas").fields({node:!0,size:!0}).exec((function(r){var i=r[0].node;e.canvasNode=i;var c=wx.getSystemInfoSync().pixelRatio,s=r[0].width,o=r[0].height,h=i.getContext("2d"),u=new a.default(h,e.data.canvasId,!0,i);n.setCanvasCreator((function(){return u})),"function"==typeof t?e.chart=t(u,s,o,c):e.data.ec&&"function"==typeof e.data.ec.onInit?e.chart=e.data.ec.onInit(u,s,o,c):e.triggerEvent("init",{canvas:u,width:s,height:o,dpr:c})}))},canvasToTempFilePath:function(t){var a=this;this.data.isUseNewCanvas?wx.createSelectorQuery().in(this).select(".ec-canvas").fields({node:!0,size:!0}).exec((function(e){var a=e[0].node;t.canvas=a,wx.canvasToTempFilePath(t)})):(t.canvasId||(t.canvasId=this.data.canvasId),e.draw(!0,(function(){wx.canvasToTempFilePath(t,a)})))},touchStart:function(t){if(this.chart&&t.touches.length>0){var e=t.touches[0],a=this.chart.getZr().handler;a.dispatch("mousedown",{zrX:e.x,zrY:e.y}),a.dispatch("mousemove",{zrX:e.x,zrY:e.y}),a.processGesture(c(t),"start")}},touchMove:function(t){if(this.chart&&t.touches.length>0){var e=t.touches[0],a=this.chart.getZr().handler;a.dispatch("mousemove",{zrX:e.x,zrY:e.y}),a.processGesture(c(t),"change")}},touchEnd:function(t){if(this.chart){var e=t.changedTouches?t.changedTouches[0]:{},a=this.chart.getZr().handler;a.dispatch("mouseup",{zrX:e.x,zrY:e.y}),a.dispatch("click",{zrX:e.x,zrY:e.y}),a.processGesture(c(t),"end")}}}});var c=function(t){for(var e=0;e<t.touches.length;++e){var a=t.touches[e];a.offsetX=a.x,a.offsetY=a.y}return t};
},{isPage:false,isComponent:true,currentFile:'modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.js'});require("modules/trails/miniprogram_npm/@tencent/ec-canvas/ec-canvas.js");