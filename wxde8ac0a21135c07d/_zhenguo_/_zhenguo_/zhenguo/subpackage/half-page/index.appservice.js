$gwx29_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_77 || [];
function gz$gwx29_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'pageOptions']])
Z(z[0])
Z([[8],'isPage',[1,true]])
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_77=true;
var x=['./zhenguo/subpackage/half-page/index.wxml','/zhenguo/components/loading'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_77_1()
var o6U=e_[x[0]].i
_ai(o6U,x[1],e_,x[0],1,1)
var l7U=_v()
_(r,l7U)
if(_oz(z,0,e,s,gg)){l7U.wxVkey=1
var a8U=_n('landing')
_rz(z,a8U,'pageOptions',1,e,s,gg)
_(l7U,a8U)
}
else{l7U.wxVkey=2
var t9U=_v()
_(l7U,t9U)
var e0U=_oz(z,3,e,s,gg)
var bAV=_gd(x[0],e0U,e_,d_)
if(bAV){
var oBV=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
t9U.wxXCkey=3
bAV(oBV,oBV,t9U,gg)
gg.f=cur_globalf
}
else _w(e0U,x[0],1,155)
}
l7U.wxXCkey=1
l7U.wxXCkey=3
o6U.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/subpackage/half-page/index.wxml'] = [$gwx29_XC_77, './zhenguo/subpackage/half-page/index.wxml'];else __wxAppCode__['zhenguo/subpackage/half-page/index.wxml'] = $gwx29_XC_77( './zhenguo/subpackage/half-page/index.wxml' );
	;__wxRoute = "zhenguo/subpackage/half-page/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/subpackage/half-page/index.js";define("zhenguo/subpackage/half-page/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/typeof"),e=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,r=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!==t(e)&&"function"!=typeof e)return{default:e};var r=n();if(r&&r.has(e))return r.get(e);var o={},i=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var a in e)if(Object.prototype.hasOwnProperty.call(e,a)){var s=i?Object.getOwnPropertyDescriptor(e,a):null;s&&(s.get||s.set)?Object.defineProperty(o,a,s):o[a]=e[a]}o.default=e,r&&r.set(e,o);return o}(require("../../npm/core/qs.js"));function n(){if("function"!=typeof WeakMap)return null;var t=new WeakMap;return n=function(){return t},t}function o(){return(o=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t}).apply(this,arguments)}e({data:{pageOptions:null},onLoad:function(t){var e=this._options=o({},r.wxOptionsToObject(t));this.setData({pageOptions:e})},onPullDownRefresh:function(){var t=this;this.setData({pageOptions:null},(function(){setTimeout((function(){t.setData({pageOptions:t._options})}),500)}))}});
},{isPage:true,isComponent:true,currentFile:'zhenguo/subpackage/half-page/index.js'});require("zhenguo/subpackage/half-page/index.js");