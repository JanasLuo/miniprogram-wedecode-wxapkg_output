$gwx12_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_6 || [];
function gz$gwx12_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_6=true;
var x=['./statistics/utils/ec-canvas/ec-canvas.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['statistics/utils/ec-canvas/ec-canvas.wxml'] = [$gwx12_XC_6, './statistics/utils/ec-canvas/ec-canvas.wxml'];else __wxAppCode__['statistics/utils/ec-canvas/ec-canvas.wxml'] = $gwx12_XC_6( './statistics/utils/ec-canvas/ec-canvas.wxml' );
	;__wxRoute = "statistics/utils/ec-canvas/ec-canvas";__wxRouteBegin = true;__wxAppCurrentFile__="statistics/utils/ec-canvas/ec-canvas.js";define("statistics/utils/ec-canvas/ec-canvas.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("../../../@babel/runtime/helpers/typeof"),n=(e=require("./wx-canvas"))&&e.__esModule?e:{default:e},r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var a=s(t);if(a&&a.has(e))return a.get(e);var n={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if("default"!==i&&Object.prototype.hasOwnProperty.call(e,i)){var c=r?Object.getOwnPropertyDescriptor(e,i):null;c&&(c.get||c.set)?Object.defineProperty(n,i,c):n[i]=e[i]}n.default=e,a&&a.set(e,n);return n}(require("./echarts"));function s(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,a=new WeakMap;return(s=function(e){return e?a:t})(e)}function i(e,t){e=e.split("."),t=t.split(".");for(var a=Math.max(e.length,t.length);e.length<a;)e.push("0");for(;t.length<a;)t.push("0");for(var n=0;n<a;n++){var r=parseInt(e[n]),s=parseInt(t[n]);if(r>s)return 1;if(r<s)return-1}return 0}function c(e){for(var t=0;t<e.touches.length;++t){var a=e.touches[t];a.offsetX=a.x,a.offsetY=a.y}return e}Component({properties:{canvasId:{type:String,value:"ec-canvas"},ec:{type:Object},forceUseOldCanvas:{type:Boolean,value:!1}},data:{isUseNewCanvas:!1},ready:function(){r.registerPreprocessor((function(e){e&&e.series&&(e.series.length>0?e.series.forEach((function(e){e.progressive=0})):"object"===a(e.series)&&(e.series.progressive=0))})),this.data.ec?this.data.ec.lazyLoad||this.init():console.warn('组件需绑定 ec 变量，例：<ec-canvas id="mychart-dom-bar" canvas-id="mychart-bar" ec="{{ ec }}"></ec-canvas>')},methods:{init:function(e){var t=wx.getSystemInfoSync().SDKVersion,a=i(t,"2.9.0")>=0,n=this.data.forceUseOldCanvas,r=a&&!n;if(this.setData({isUseNewCanvas:r}),n&&a&&console.warn("开发者强制使用旧canvas,建议关闭"),r)this.initByNewWay(e);else{if(!(i(t,"1.9.91")>=0))return void console.error("微信基础库版本过低，需大于等于 1.9.91。参见：https://github.com/ecomfe/echarts-for-weixin#%E5%BE%AE%E4%BF%A1%E7%89%88%E6%9C%AC%E8%A6%81%E6%B1%82");console.warn("建议将微信基础库调整大于等于2.9.0版本。升级后绘图将有更好性能"),this.initByOldWay(e)}},initByOldWay:function(e){var a=this;t=wx.createCanvasContext(this.data.canvasId,this);var s=new n.default(t,this.data.canvasId,!1);r.setCanvasCreator((function(){return s}));wx.createSelectorQuery().in(this).select(".ec-canvas").boundingClientRect((function(t){"function"==typeof e?a.chart=e(s,t.width,t.height,1):a.data.ec&&"function"==typeof a.data.ec.onInit?a.chart=a.data.ec.onInit(s,t.width,t.height,1):a.triggerEvent("init",{canvas:s,width:t.width,height:t.height,canvasDpr:1})})).exec()},initByNewWay:function(e){var t=this;wx.createSelectorQuery().in(this).select(".ec-canvas").fields({node:!0,size:!0}).exec((function(a){var s=a[0].node;t.canvasNode=s;var i=wx.getSystemInfoSync().pixelRatio,c=a[0].width,o=a[0].height,h=s.getContext("2d"),u=new n.default(h,t.data.canvasId,!0,s);r.setCanvasCreator((function(){return u})),"function"==typeof e?t.chart=e(u,c,o,i):t.data.ec&&"function"==typeof t.data.ec.onInit?t.chart=t.data.ec.onInit(u,c,o,i):t.triggerEvent("init",{canvas:u,width:c,height:o,dpr:i})}))},canvasToTempFilePath:function(e){var a=this;this.data.isUseNewCanvas?wx.createSelectorQuery().in(this).select(".ec-canvas").fields({node:!0,size:!0}).exec((function(t){var a=t[0].node;e.canvas=a,wx.canvasToTempFilePath(e)})):(e.canvasId||(e.canvasId=this.data.canvasId),t.draw(!0,(function(){wx.canvasToTempFilePath(e,a)})))},touchStart:function(e){if(this.chart&&e.touches.length>0){var t=e.touches[0],a=this.chart.getZr().handler;a.dispatch("mousedown",{zrX:t.x,zrY:t.y}),a.dispatch("mousemove",{zrX:t.x,zrY:t.y}),a.processGesture(c(e),"start")}},touchMove:function(e){if(this.chart&&e.touches.length>0){var t=e.touches[0],a=this.chart.getZr().handler;a.dispatch("mousemove",{zrX:t.x,zrY:t.y}),a.processGesture(c(e),"change")}},touchEnd:function(e){if(this.chart){var t=e.changedTouches?e.changedTouches[0]:{},a=this.chart.getZr().handler;a.dispatch("mouseup",{zrX:t.x,zrY:t.y}),a.dispatch("click",{zrX:t.x,zrY:t.y}),a.processGesture(c(e),"end")}}}});
},{isPage:false,isComponent:true,currentFile:'statistics/utils/ec-canvas/ec-canvas.js'});require("statistics/utils/ec-canvas/ec-canvas.js");