$gwx30_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx30_XC_23 || [];
function gz$gwx30_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx30_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx30_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx30_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx30_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx30_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx30_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx30_XC_23=true;
var x=['./pages/async-packages/common-comps/components/highlight/highlight.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx30_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx30_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx30_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/async-packages/common-comps/components/highlight/highlight.wxml'] = [$gwx30_XC_23, './pages/async-packages/common-comps/components/highlight/highlight.wxml'];else __wxAppCode__['pages/async-packages/common-comps/components/highlight/highlight.wxml'] = $gwx30_XC_23( './pages/async-packages/common-comps/components/highlight/highlight.wxml' );
	;__wxRoute = "pages/async-packages/common-comps/components/highlight/highlight";__wxRouteBegin = true;__wxAppCurrentFile__="pages/async-packages/common-comps/components/highlight/highlight.js";define("pages/async-packages/common-comps/components/highlight/highlight.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../../@babel/runtime/helpers/toConsumableArray");Component({externalClasses:["general-class","highlight-class"],properties:{text:{type:String,value:""},keyword:{type:String,optionalTypes:[Array],value:""},highlightColor:{type:String,value:"#FF3A3A"},flags:{type:String,value:"ig"},highlightable:{type:Boolean,value:!0}},data:{segments:[]},observers:{"text,keyword,flags,highlightable":function(){this.setSegments()}},methods:{isValidString:function(e){return"string"==typeof e&&e.length>0},parseFlags:function(e){var t={ignoreCase:!1,global:!1};return this.isValidString(e)?(-1!==e.indexOf("i")&&(t.ignoreCase=!0),-1!==e.indexOf("g")&&(t.global=!0),t):t},formatKeywords:function(e){var i=this.isValidString.bind(this);return Array.isArray(e)?t(new Set(e.filter(i))):i(e)?[e]:[]},genSegments:function(e,t){if(!this.isValidString(e))return[];if(!t.length)return[{text:e,highlight:!1}];var i=0,r="",n=[],g=this.parseFlags(this.properties.flags),s=g.ignoreCase?e.toUpperCase():e,a=g.ignoreCase?t.map((function(e){return e.toUpperCase()})):t,h=new Set,l=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:e.length,r=arguments.length>2&&void 0!==arguments[2]&&arguments[2],n=e.slice(t,i);return{text:n,highlight:r}},o=function(e){for(var t=-1,i=0;i<a.length;i++){var n=a[i];if(g.global||!h.has(n)){var l=s.indexOf(n,e);-1!==l&&(-1===t||l<t)&&(t=l,r=n,h.add(n))}}return t},u=o(i);if(u<0)return[{text:e,highlight:!1}];for(;-1!==u;)i!==u&&n.push(l(i,u,!1)),n.push(l(u,u+r.length,!0)),u=o(i=u+r.length);return i<e.length&&n.push(l(i)),n},setSegments:function(){var e=this.properties,t=e.text,i=e.keyword,r=e.highlightable,n=this.genSegments(t,this.formatKeywords(i)),g=r?n:n.length?[{text:t,highlight:!1}]:[],s=n.filter((function(e){return e.highlight}));this.setData({segments:g},!0),this.triggerEvent("match",{match:s.length})},onTapSegment:function(t){var i=t.currentTarget.dataset.index,r=this.data.segments[i];r&&r.highlight&&this.triggerEvent("tap-keyword",e({},r))}}});
},{isPage:false,isComponent:true,currentFile:'pages/async-packages/common-comps/components/highlight/highlight.js'});require("pages/async-packages/common-comps/components/highlight/highlight.js");