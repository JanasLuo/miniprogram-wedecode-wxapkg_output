$gwx_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_70 || [];
function gz$gwx_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_70=true;
var x=['./component/price-slider/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_70_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/price-slider/index.wxml'] = [$gwx_XC_70, './component/price-slider/index.wxml'];else __wxAppCode__['component/price-slider/index.wxml'] = $gwx_XC_70( './component/price-slider/index.wxml' );
	;__wxRoute = "component/price-slider/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/price-slider/index.js";define("component/price-slider/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/toConsumableArray"),t=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../@babel/runtime/helpers/defineProperty");Component({options:{pureDataPattern:/^_/},properties:{ranges:{type:Array,value:[]},values:{type:Array,value:[],observer:"initValuesFunc"},theme:{type:String,value:""},maxprice:{type:Number,value:99}},data:{_sliderBoxPageMinX:0,_sliderBoxPageMaxX:0,_sliderBoxWidth:0,_sliderValuesSteps:[],_returns:[],minValue:0,minDotLeft:0,maxValue:0,maxDotLeft:0},methods:{touchMoveClick:function(e){var t=this,a=this.data,n=a._sliderValuesSteps,i=a._sliderBoxPageMinX,u=a._sliderBoxPageMaxX,l=a._sliderBoxWidth,o=a.minDotLeft,s=a.maxDotLeft,f=e.currentTarget.dataset.rendername,d=e.changedTouches[0].pageX,c=d-i;if("minDotLeft"===f){var h=n[n.length-1];if(c>=h)return void console.log("左滑块越界了");var g=n.filter((function(e){return e<=c})).length;if(n.filter((function(e){return e<=s})).length-g<2)return}if("maxDotLeft"===f){var m=n[1];if(c<m)return void console.log("左滑块越界了");var v=n.filter((function(e){return e<=o})).length;if(n.filter((function(e){return e<=c})).length-v<2)return}d<i&&(c=0),d>u&&(c=l),this.setData(r({},f,c));var p=n.filter((function(e){return e<c})).length;"minDotLeft"===f&&this.setData({minValue:p},(function(){var e=[t.data.minValue,t.data.maxValue];JSON.stringify(e)!==JSON.stringify(t.data._returns)&&(t.data._returns=e,t.triggerEvent("change",t.data._returns))})),"maxDotLeft"===f&&this.setData({maxValue:p},(function(){var e=[t.data.minValue,t.data.maxValue];JSON.stringify(e)!==JSON.stringify(t.data._returns)&&(t.data._returns=e,t.triggerEvent("change",t.data._returns))}))},initValuesFunc:function(e){var r=this;this.checkValuesType(e)||console.error("数组不是纯数字数组！！！"),this.createSelectorQuery().select(".SliderBox").boundingClientRect().exec((function(a){if(a&&a.length){if(!a.filter((function(e){return e})).length)return;var n=a[0],i=n.left,u=n.width;r.data._sliderBoxPageMinX=i,r.data._sliderBoxWidth=u,r.data._sliderBoxPageMaxX=u+i;var l=r.handleValueStepX(e,u);r.data._sliderValuesSteps=l;var o=0,s=e[e.length-1],f=0,d=l[l.length-1];if(r.data.ranges.length){var c=t(r.data.ranges,2),h=c[0],g=c[1];o=h,s=g,f=l[h],d=l[g]}r.setData({sliderBoxPageX:i,sliderBoxWidth:u,minValue:o,maxValue:s,minDotLeft:f,maxDotLeft:d})}}))},checkValuesType:function(e){return!e.filter((function(e){return"number"!=typeof e})).length>0},handleValueStepX:function(t,r){var a=r/(t.length-1),n=[];return t.reduce((function(e,t){if(t>1e4)return t;var r=new Array(t-e).fill(0).map((function(t,r){return e+r+1}));return n.push(r),t}),0),n.map((function(e,t){if(!e.length)return[0];var r=a/e.length;return e.map((function(e,n){return r*(n+1)+a*(t-1)}))})).reduce((function(t,r){return[].concat(e(t),e(r))}),[])}}});
},{isPage:false,isComponent:true,currentFile:'component/price-slider/index.js'});require("component/price-slider/index.js");