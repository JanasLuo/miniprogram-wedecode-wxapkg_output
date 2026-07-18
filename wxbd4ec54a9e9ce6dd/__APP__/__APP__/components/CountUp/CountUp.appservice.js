$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./components/CountUp/CountUp.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/CountUp/CountUp.wxml'] = [$gwx_XC_4, './components/CountUp/CountUp.wxml'];else __wxAppCode__['components/CountUp/CountUp.wxml'] = $gwx_XC_4( './components/CountUp/CountUp.wxml' );
	;__wxRoute = "components/CountUp/CountUp";__wxRouteBegin = true;__wxAppCurrentFile__="components/CountUp/CountUp.js";define("components/CountUp/CountUp.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(global.webpackJsonp=global.webpackJsonp||[]).push([["components/CountUp/CountUp"],{"01eb":function(n,t,e){Object.defineProperty(t,"__esModule",{value:!0}),t.default=void 0,t.default={props:{num:[String,Number],status:[String,Number],color:{type:String,default:"#000000"},width:{type:String,default:"15"},height:{type:String,default:"15"},fontSize:{type:String,default:"15"}},data:function(){return{indexArr:[]}},created:function(){var n=this.num,t=new Array(n.toString().length);t.fill(0),this.indexArr=t},watch:{num:function(n,t){var e=Array.prototype.slice.apply(this.indexArr),o=n.toString().length,r=t.toString().length;if(o>r){for(var i=0;i<o-r;i++)e.push(0);this.indexArr=e}if(o<r){for(var u=0;u<r-o;u++)e.pop();this.indexArr=e}this.numChange(n)}},mounted:function(){var n=this;this._time=setTimeout((function(){n.numChange(n.num),clearTimeout(n._time)}),100)},methods:{numChange:function(n){for(var t=this.indexArr,e=Array.prototype.slice.apply(t),o=n.toString(),r=0;r<o.length;r++)"."===o[r]?e[r]=10:e[r]=Number(o[r]);this.indexArr=e}}}},1221:function(n,t,e){},"2f57":function(n,t,e){e.r(t);var o=e("01eb"),r=e.n(o);for(var i in o)["default"].indexOf(i)<0&&function(n){e.d(t,n,(function(){return o[n]}))}(i);t.default=r.a},"3c48":function(n,t,e){e.d(t,"b",(function(){return o})),e.d(t,"c",(function(){return r})),e.d(t,"a",(function(){}));var o=function(){this.$createElement,this._self._c},r=[]},"4f8e":function(n,t,e){var o=e("1221");e.n(o).a},"807b":function(n,t,e){e.r(t);var o=e("3c48"),r=e("2f57");for(var i in r)["default"].indexOf(i)<0&&function(n){e.d(t,n,(function(){return r[n]}))}(i);e("4f8e");var u=e("f0c5"),a=Object(u.a)(r.default,o.b,o.c,!1,null,null,null,!1,o.a,void 0);t.default=a.exports}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["components/CountUp/CountUp-create-component",{"components/CountUp/CountUp-create-component":function(n,t,e){e("543d").createComponent(e("807b"))}},[["components/CountUp/CountUp-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'components/CountUp/CountUp.js'});require("components/CountUp/CountUp.js");