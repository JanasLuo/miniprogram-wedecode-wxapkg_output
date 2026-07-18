$gwx7_XC_117=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_117 || [];
function gz$gwx7_XC_117_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_117_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_117_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_117_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'renderData']],[3,'length']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_117_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_117_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_117=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_117=true;
var x=['./pages/market/wzq-hq-page/components/upDown.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_117_1()
var c7Z=_v()
_(r,c7Z)
if(_oz(z,0,e,s,gg)){c7Z.wxVkey=1
}
c7Z.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_117";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_117();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/market/wzq-hq-page/components/upDown.wxml'] = [$gwx7_XC_117, './pages/market/wzq-hq-page/components/upDown.wxml'];else __wxAppCode__['pages/market/wzq-hq-page/components/upDown.wxml'] = $gwx7_XC_117( './pages/market/wzq-hq-page/components/upDown.wxml' );
	;__wxRoute = "pages/market/wzq-hq-page/components/upDown";__wxRouteBegin = true;__wxAppCurrentFile__="pages/market/wzq-hq-page/components/upDown.js";define("pages/market/wzq-hq-page/components/upDown.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../common/vendor.js"),(global.webpackJsonp=global.webpackJsonp||[]).push([["/pages/market/wzq-hq-page/components/upDown"],{"3d7e":function(t,n,e){e.r(n);var o=e("ed09");function r(t){return function(t){if(Array.isArray(t))return a(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,n){if(t){if("string"==typeof t)return a(t,n);var e=Object.prototype.toString.call(t).slice(8,-1);if("Object"===e&&t.constructor&&(e=t.constructor.name),"Map"===e||"Set"===e)return Array.from(t);if("Arguments"===e||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(e))return a(t,n)}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function a(t,n){(null==n||n>t.length)&&(n=t.length);for(var e=0,o=new Array(n);e<n;e++)o[e]=t[e];return o}var c=[{section:"涨停",count:0,flag:1},{section:">7%",count:0,flag:1},{section:"7~5%",count:0,flag:1},{section:"5~2%",count:0,flag:1},{section:"2~0%",count:0,flag:1},{section:"平",count:0,flag:0},{section:"0~2%",count:0,flag:-1},{section:"2~5%",count:0,flag:-1},{section:"5~7%",count:0,flag:-1},{section:"7%<",count:0,flag:-1},{section:"跌停",count:0,flag:-1}],u=Object(o.defineComponent)({props:{detailData:{type:Array,default:function(){return[]}}},setup:function(t){var n=Object(o.computed)((function(){return e(t.detailData)})),e=function(t){var n=0,e=t;(!t||!t.length)&&(e=c);var o=r(e);o.forEach((function(t){t.count>n&&(n=t.count)}));var a=["#e63535","#eb5d5d","#f5aeae","#fad6d6","#fcebeb"],u=["#1caa3c","#49bb63","#76cc8a","#d1eed8","#e8f6eb"];return o.forEach((function(t,e){t.color=t.flag>0?a[4-e]:t.flag<0?u[e-6]:"#98a0b3",n?(t.proportion=t.count/n*100*.7,t.percentage="".concat(t.proportion,"%")):(t.proportion=0,t.percentage="".concat(t.proportion,"%"))})),o};return{fmtDtl:e,renderData:n}}}),i=(e("d302"),e("2877")),p=Object(i.a)(u,(function(){this.$createElement;this._self._c}),[],!1,null,"149cd4a9",null);n.default=p.exports},abfe:function(t,n,e){},d302:function(t,n,e){var o=e("abfe");e.n(o).a}}]),(global.webpackJsonp=global.webpackJsonp||[]).push(["/pages/market/wzq-hq-page/components/upDown-create-component",{"/pages/market/wzq-hq-page/components/upDown-create-component":function(t,n,e){e("543d").createComponent(e("3d7e"))}},[["/pages/market/wzq-hq-page/components/upDown-create-component"]]]);
},{isPage:false,isComponent:true,currentFile:'pages/market/wzq-hq-page/components/upDown.js'});require("pages/market/wzq-hq-page/components/upDown.js");