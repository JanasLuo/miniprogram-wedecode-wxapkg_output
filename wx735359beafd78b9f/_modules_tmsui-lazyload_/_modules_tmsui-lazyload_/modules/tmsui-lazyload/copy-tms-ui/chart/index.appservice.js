$gwx17_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_0 || [];
function gz$gwx17_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_0=true;
var x=['./modules/tmsui-lazyload/copy-tms-ui/chart/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_0_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tmsui-lazyload/copy-tms-ui/chart/index.wxml'] = [$gwx17_XC_0, './modules/tmsui-lazyload/copy-tms-ui/chart/index.wxml'];else __wxAppCode__['modules/tmsui-lazyload/copy-tms-ui/chart/index.wxml'] = $gwx17_XC_0( './modules/tmsui-lazyload/copy-tms-ui/chart/index.wxml' );
	;__wxRoute = "modules/tmsui-lazyload/copy-tms-ui/chart/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tmsui-lazyload/copy-tms-ui/chart/index.js";define("modules/tmsui-lazyload/copy-tms-ui/chart/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("./wx-canvas"))&&e.__esModule?e:{default:e},r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=n();if(t&&t.has(e))return t.get(e);var r={},o=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var i in e)if(Object.prototype.hasOwnProperty.call(e,i)){var c=o?Object.getOwnPropertyDescriptor(e,i):null;c&&(c.get||c.set)?Object.defineProperty(r,i,c):r[i]=e[i]}r.default=e,t&&t.set(e,r);return r}(require("./echarts"));function n(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return n=function(){return e},e}Component({lifetimes:{created:function(){var e=this;this.chartPromise=new Promise((function(t){e.chartResolve=t}))},ready:function(){var e=this;this.createSelectorQuery().select(".tms-chart-canvas").fields({node:!0,size:!0}).exec((function(n){var o=n[0].node,i=o.getContext("2d"),c=new t.default(i,o);r.setCanvasCreator((function(){return c}));var a=r.init(c,null,{width:n[0].width,height:n[0].height,devicePixelRatio:e.getPixelRatio()});c.setChart(a),e.triggerEvent("init"),e.chartResolve(a)}))}},methods:{setChartOptions:function(e){this.chartPromise.then((function(t){t.setOption(e)}))},getLinearGradient:function(){return r.graphic.LinearGradient},addChartEventListener:function(e){for(var t=arguments.length,r=new Array(t>1?t-1:0),n=1;n<t;n++)r[n-1]=arguments[n];this.chartPromise.then((function(t){t.on.apply(t,[e].concat(r))}))},getPixelRatio:function(){try{if(1168===wx.getLaunchOptionsSync().scene)return 1}catch(e){console.error(e)}return wx.getSystemInfoSync().pixelRatio},onTouchStart:function(e){this.chartPromise.then((function(t){var r=e.touches[0],n=t.getZr().handler;n.dispatch("mousedown",{zrX:r.x,zrY:r.y}),n.dispatch("mousemove",{zrX:r.x,zrY:r.y}),n.processGesture(o(e),"start")}))},onTouchMove:function(e){this.chartPromise.then((function(t){var r=e.touches[0],n=t.getZr().handler;n.dispatch("mousemove",{zrX:r.x,zrY:r.y}),n.processGesture(o(e),"change")}))},onTouchEnd:function(e){this.chartPromise.then((function(t){var r=e.changedTouches[0],n=t.getZr().handler;n.dispatch("mouseup",{zrX:r.x,zrY:r.y}),n.dispatch("click",{zrX:r.x,zrY:r.y}),n.processGesture(o(e),"end")}))}}});var o=function(e){for(var t=0;t<e.touches.length;++t){var r=e.touches[t];r.offsetX=r.x,r.offsetY=r.y}return e};
},{isPage:false,isComponent:true,currentFile:'modules/tmsui-lazyload/copy-tms-ui/chart/index.js'});require("modules/tmsui-lazyload/copy-tms-ui/chart/index.js");