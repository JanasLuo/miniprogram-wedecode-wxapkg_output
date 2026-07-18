$gwx_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_73 || [];
function gz$gwx_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_73=true;
var x=['./components/wm-sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_73_1()
var fOZ=_n('slot')
_(r,fOZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/wm-sticky/index.wxml'] = [$gwx_XC_73, './components/wm-sticky/index.wxml'];else __wxAppCode__['components/wm-sticky/index.wxml'] = $gwx_XC_73( './components/wm-sticky/index.wxml' );
	;__wxRoute = "components/wm-sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/wm-sticky/index.js";define("components/wm-sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../@babel/runtime/helpers/asyncToGenerator"),r=require("./index.outlet.js"),i=r.onScroll,n=r.offScroll,a=require("./is-sticky-available.js");require("../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{top:{type:Number,value:0},forceDock:{type:Boolean,value:!1,observer:function(e){var t=this;if(e&&this.data.wrapperHeight<-1){var r=this.createSelectorQuery();r.select(".sticky-component").boundingClientRect(),r.exec((function(e){e&&e[0]&&e[0].height&&t.setData({wrapperHeight:e[0].height})}))}}},forceTrigger:{type:Boolean,value:!1}},data:{wrapperHeight:-1,dock:!1},ready:function(){var r=this;return t(e().mark((function t(){var n,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return(n=r.createSelectorQuery()).select(".sticky-component-wrapper").boundingClientRect(),r.getHeight(),o=function(){n.exec((function(e){if(e[0]&&e[0].top){var t=Math.floor(e[0].top),i=e[0]?e[0].height:0;if(void 0===t)return;r.height===r.data.wrapperHeight&&i===r.data.wrapperHeight||r.setData({wrapperHeight:r.height||i});var n=r.data.dock;n&&t>r.data.top?(r.triggerEvent("isFixedStatus",!1),r.setData({dock:!1},(function(){}))):!n&&t<=r.data.top&&(r.triggerEvent("isFixedStatus",!0),r.setData({dock:!0},(function(){})))}}))},e.next=6,a();case 6:e.sent&&!r.data.forceTrigger||(r.scrollListener=i(o),r.triggerEvent("stickyready",!0));case 8:case"end":return e.stop()}}),t)})))()},methods:{getHeight:function(){var e=this;this.createSelectorQuery().select(".sticky-component").boundingClientRect((function(t){e.height=t&&t.height})).exec()},setNewbarHeight:function(){var e=this;this.createSelectorQuery().select(".sticky-component").boundingClientRect((function(t){e.height=t&&t.height,e.height&&e.setData({wrapperHeight:e.height})})).exec()}},detached:function(){this.scrollListener&&n(this.scrollListener)}});
},{isPage:false,isComponent:true,currentFile:'components/wm-sticky/index.js'});require("components/wm-sticky/index.js");