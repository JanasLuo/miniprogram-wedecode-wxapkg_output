$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'p']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./components/nav/search-input.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var o0C=_v()
_(r,o0C)
if(_oz(z,0,e,s,gg)){o0C.wxVkey=1
}
o0C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/nav/search-input.wxml'] = [$gwx_XC_10, './components/nav/search-input.wxml'];else __wxAppCode__['components/nav/search-input.wxml'] = $gwx_XC_10( './components/nav/search-input.wxml' );
	;__wxRoute = "components/nav/search-input";__wxRouteBegin = true;__wxAppCurrentFile__="components/nav/search-input.js";define("components/nav/search-input.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../B26897A0C2DFB9CFD40EFFA786590F17.js"),r=require("../../ADA2E216C2DFB9CFCBC48A113C490F17.js"),n=require("../../960BFF92C2DFB9CFF06D9795965C0F17.js"),t=e.defineComponent({__name:"search-input",props:{disabled:{type:Boolean},autoFocus:{type:Boolean},bg:{},word:{},placeHolder:{}},emits:["status-change","user-input","clear-input","user-confirm","user-click"],setup:function(t,u){var o=u.emit;e.useCssVars((function(r){return{"3a9b2052":e.unref(m)}}));var a=t,i=e.toRefs(a).word,s=e.computed((function(){return(null==i?void 0:i.value)||""})),l=o,c=function(e){l("status-change",e)},d=function(e){l("user-input",e.detail.value),e.detail.value.length&&n.reportSearchPageElementClickPoint("search_search_input_delete_impression",{inputWord:e.detail.value})},p=function(){l("clear-input"),n.reportSearchPageElementClickPoint("search_search_input_delete",{inputWord:s.value})},f=function(){l("user-confirm")},_=function(){l("user-click")},m=e.computed((function(){return"blur"===a.bg?"var(--AlwaysLightTitle)":"var(--Placeholder)"}));return e.onMounted((function(){n.reportSearchPageImpressionPoint("search_default_word","#search-input",{default_search_word:a.placeHolder})})),function(n,t){return e.e({a:"blur"!==n.bg},"blur"!==n.bg?{b:r._imports_0$3}:{c:r._imports_1$2},{d:n.disabled},n.disabled?{e:e.t(n.placeHolder),f:e.unref(m)}:{g:n.placeHolder,h:n.disabled,i:n.autoFocus,j:e.o([function(r){return e.isRef(s)?s.value=r.detail.value:null},d]),k:e.o((function(e){return c("focus")})),l:e.o(f),m:e.o((function(e){return c("blur")})),n:e.o(_),o:e.unref(s)},{p:e.unref(i)},e.unref(i)?{q:r._imports_2$1,r:e.o(p)}:{},{s:e.s({"background-color":"blur"===n.bg?"var(--AlwaysDarkFill4)":"var(--Fill1)"}),t:e.s(n.__cssVars())})}}}),u=e._export_sfc(t,[["__scopeId","data-v-f06b5ae4"]]);wx.createComponent(u);
},{isPage:false,isComponent:true,currentFile:'components/nav/search-input.js'});require("components/nav/search-input.js");