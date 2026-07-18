$gwx56_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_70 || [];
function gz$gwx56_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_70=true;
var x=['./shangou/components/wm-sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_70_1()
var hS5=_n('slot')
_(r,hS5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/wm-sticky/index.wxml'] = [$gwx56_XC_70, './shangou/components/wm-sticky/index.wxml'];else __wxAppCode__['shangou/components/wm-sticky/index.wxml'] = $gwx56_XC_70( './shangou/components/wm-sticky/index.wxml' );
	;__wxRoute = "shangou/components/wm-sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/wm-sticky/index.js";define("shangou/components/wm-sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),i=(e(require("../../app.js")),require("./index.outlet.js")),a=i.onScroll,n=i.offScroll,o=require("./is-sticky-available.js");Component({properties:{top:{type:Number,value:0},forceDock:{type:Boolean,value:!1,observer:function(e){var t=this;if(e&&this.data.wrapperHeight<-1){var r=this.createSelectorQuery();r.select(".sticky-component").boundingClientRect(),r.exec((function(e){e&&e[0]&&e[0].height&&t.setData({wrapperHeight:e[0].height})}))}}},forceTrigger:{type:Boolean,value:!1}},data:{wrapperHeight:-1,dock:!1},ready:function(){var e=this;return r(t().mark((function r(){var i,n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return(i=e.createSelectorQuery()).select(".sticky-component-wrapper").boundingClientRect(),e.getHeight(),n=function(){i.exec((function(t){if(t[0]&&t[0].top){var r=Math.floor(t[0].top),i=t[0]?t[0].height:0;if(void 0===r)return;e.height===e.data.wrapperHeight&&i===e.data.wrapperHeight||e.setData({wrapperHeight:e.height||i});var a=e.data.dock;a&&r>e.data.top?(e.triggerEvent("isFixedStatus",!1),e.setData({dock:!1},(function(){}))):!a&&r<=e.data.top&&(e.triggerEvent("isFixedStatus",!0),e.setData({dock:!0},(function(){})))}}))},t.next=6,o();case 6:t.sent&&!e.data.forceTrigger||(e.scrollListener=a(n),e.triggerEvent("stickyready",!0));case 8:case"end":return t.stop()}}),r)})))()},methods:{getHeight:function(){var e=this;this.createSelectorQuery().select(".sticky-component").boundingClientRect((function(t){e.height=t&&t.height})).exec()},setNewbarHeight:function(){var e=this;this.createSelectorQuery().select(".sticky-component").boundingClientRect((function(t){e.height=t&&t.height,e.height&&e.setData({wrapperHeight:e.height})})).exec()}},detached:function(){this.scrollListener&&n(this.scrollListener)}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/wm-sticky/index.js'});require("shangou/components/wm-sticky/index.js");