$gwx59_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx59_XC_39 || [];
function gz$gwx59_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx59_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx59_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx59_XC_39=true;
var x=['./sub_drug/sub-drug-inner/component/wm-sticky/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx59_XC_39_1()
var cGQ=_n('slot')
_(r,cGQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx59_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx59_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_drug/sub-drug-inner/component/wm-sticky/index.wxml'] = [$gwx59_XC_39, './sub_drug/sub-drug-inner/component/wm-sticky/index.wxml'];else __wxAppCode__['sub_drug/sub-drug-inner/component/wm-sticky/index.wxml'] = $gwx59_XC_39( './sub_drug/sub-drug-inner/component/wm-sticky/index.wxml' );
	;__wxRoute = "sub_drug/sub-drug-inner/component/wm-sticky/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_drug/sub-drug-inner/component/wm-sticky/index.js";define("sub_drug/sub-drug-inner/component/wm-sticky/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("./index.outlet.js"),i=r.onScroll,a=r.offScroll,n=require("./is-sticky-available.js");Component({properties:{top:{type:Number,value:0},forceDock:{type:Boolean,value:!1,observer:function(e){var t=this;if(e&&this.data.wrapperHeight<-1){var r=this.createSelectorQuery();r.select(".sticky-component-wrapper").boundingClientRect(),r.exec((function(e){e&&e[0]&&e[0].height&&t.setData({wrapperHeight:e[0].height})}))}}},forceTrigger:{type:Boolean,value:!1}},data:{wrapperHeight:-1,dock:!1},ready:function(){var r=this;return t(e().mark((function t(){var a,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return(a=r.createSelectorQuery()).select(".sticky-component-wrapper").boundingClientRect(),o=function(){a.exec((function(e){if(e[0]&&e[0].top){var t=Math.floor(e[0].top),i=e[0].height;if(void 0===t)return;var a=r.data.dock;a&&t>r.data.top?(r.triggerEvent("isFixedStatus",!1),r.setData({dock:!1},(function(){}))):!a&&t<=r.data.top&&(r.triggerEvent("isFixedStatus",!0),r.setData({dock:!0,wrapperHeight:i},(function(){})))}}))},e.next=5,n();case 5:e.sent&&!r.data.forceTrigger||(r.scrollListener=i(o),r.triggerEvent("stickyready",!0));case 7:case"end":return e.stop()}}),t)})))()},detached:function(){this.scrollListener&&a(this.scrollListener)}});
},{isPage:false,isComponent:true,currentFile:'sub_drug/sub-drug-inner/component/wm-sticky/index.js'});require("sub_drug/sub-drug-inner/component/wm-sticky/index.js");