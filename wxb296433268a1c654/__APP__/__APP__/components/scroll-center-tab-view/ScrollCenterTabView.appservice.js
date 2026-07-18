$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./components/scroll-center-tab-view/ScrollCenterTabView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/scroll-center-tab-view/ScrollCenterTabView.wxml'] = [$gwx_XC_21, './components/scroll-center-tab-view/ScrollCenterTabView.wxml'];else __wxAppCode__['components/scroll-center-tab-view/ScrollCenterTabView.wxml'] = $gwx_XC_21( './components/scroll-center-tab-view/ScrollCenterTabView.wxml' );
	;__wxRoute = "components/scroll-center-tab-view/ScrollCenterTabView";__wxRouteBegin = true;__wxAppCurrentFile__="components/scroll-center-tab-view/ScrollCenterTabView.js";define("components/scroll-center-tab-view/ScrollCenterTabView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../B26897A0C2DFB9CFD40EFFA786590F17.js"),t=e.defineComponent({__name:"ScrollCenterTabView",props:{tabs:{},disableSwitchTab:{type:Boolean}},emits:["tab-change"],setup:function(t,n){var a=n.expose,c=n.emit,r=e.ref(0),i=e.ref(0),o=e.getCurrentInstance(),l=t,s=c,u=function(t){var n=e.wx$1.getSystemInfoSync().windowWidth,a=e.wx$1.createSelectorQuery().in(o);a.select("#item-".concat(t)).boundingClientRect(),a.select("#scroll-view").scrollOffset(),a.exec((function(e){var a=e[0],c=a.width,o=a.left+e[1].scrollLeft+c/2-n/2;i.value=t,r.value=o}))};return a({handleTabSlide:function(e){var t=i.value+e,n=l.tabs[t];!l.disableSwitchTab&&n&&(u(t),s("tab-change",{type:"slide",key:n.key}))}}),function(t,n){return{a:e.f(l.tabs,(function(t,n,a){return{a:e.t(t.label),b:e.unref(i)===n?1:"",c:e.unref(i)!==n?1:"",d:"item-".concat(n),e:n,f:e.o((function(e){return function(e,t){l.disableSwitchTab||(u(t),s("tab-change",{type:"click",key:e.key}))}(t,n)}),n),g:n}})),b:e.unref(r)}}}}),n=e._export_sfc(t,[["__scopeId","data-v-3d5c0a94"]]);wx.createComponent(n);
},{isPage:false,isComponent:true,currentFile:'components/scroll-center-tab-view/ScrollCenterTabView.js'});require("components/scroll-center-tab-view/ScrollCenterTabView.js");