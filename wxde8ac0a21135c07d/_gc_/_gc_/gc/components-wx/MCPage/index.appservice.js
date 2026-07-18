$gwx73_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_7 || [];
function gz$gwx73_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScroll'])
Z([[7],[3,'enableBounce']])
Z([a,[3,'mcpage-scrollview '],[[7],[3,'pageId']]])
Z([1,true])
Z(z[2][2])
Z([[2,'?:'],[[7],[3,'outTop']],[[7],[3,'outTop']],[1,0]])
Z([[7],[3,'withAni']])
Z([1,false])
Z(z[3])
Z([a,[3,'flex: 1; flex-basis: 0%;overflow:hidden;'],[[7],[3,'st']]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_7=true;
var x=['./gc/components-wx/MCPage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_7_1()
var cW=_mz(z,'scroll-view',['bindscroll',0,'bounces',1,'class',1,'enhanced',2,'id',3,'scrollTop',4,'scrollWithAnimation',5,'scrollX',6,'scrollY',7,'style',8],[],e,s,gg)
var oX=_n('slot')
_(cW,oX)
_(r,cW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gc/components-wx/MCPage/index.wxml'] = [$gwx73_XC_7, './gc/components-wx/MCPage/index.wxml'];else __wxAppCode__['gc/components-wx/MCPage/index.wxml'] = $gwx73_XC_7( './gc/components-wx/MCPage/index.wxml' );
	;__wxRoute = "gc/components-wx/MCPage/index";__wxRouteBegin = true;__wxAppCurrentFile__="gc/components-wx/MCPage/index.js";define("gc/components-wx/MCPage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),r=require("../../perf-wrapper.js").perfComponent;require("../../../mc-one-base/one-mini-sdk/one-mini-sdk"),r(t.mc_one_base_runtime.reactCompHelper({options:{virtualHost:!0},properties:{pageId:String,uid:String,st:String,enableBounce:Boolean,hasOnScroll:Boolean},ready:function(){var e=this;this.perfFMP&&t.createIntersectionObserver(null,{thresholds:[0,1],initialRatio:1}).relativeToViewport().observe(".root-view >>> .__fst_judge_target",(function(t){t&&0===t.intersectionRatio&&(e.hasFMP||(e.hasFMP=!0,e.perfFMP()))})),this.triggerEvent("ready",{pageStatus:getCurrentPages()[getCurrentPages().length-1].getPageId()==this.getPageId()?"pageShow":"pageHide"}),this.data._timer=setTimeout((function(){e.getPageHeight()}),1e3)},lifetimes:{attached:function(){var e=this;this.triggerEvent("attached"),t.onAppShow((function(){e.triggerEvent("appshow")})),t.onAppHide((function(){e.triggerEvent("apphide")}))},detached:function(){this.data._timer&&clearTimeout(this.data._timer),this.triggerEvent("detached")}},pageLifetimes:{show:function(){this.triggerEvent("pageshow")},hide:function(){this.triggerEvent("pagehide")}},methods:{_createSelectorQuery:function(){var e=this;return new Promise((function(t,r){e.data._isExecuting=!0,e.createSelectorQuery().select("#".concat(e.properties.pageId)).boundingClientRect().exec((function(i){null!=i&&i[0]?(e.data._isExecuting=!1,e.data._selfHeight=i[0].height,e.data._selfTop=i[0].top,t(i[0].height)):(e.data._isExecuting=!1,r())}))}))},getPageHeight:function(t){var r=this;t&&this.data._cbMaps.push(t),this.data._retryTimes>2||(this.data._retryTimes++,this.data._isExecuting||this._createSelectorQuery().then((function(t){if(t>1){var i,o=e(r.data._cbMaps);try{for(o.s();!(i=o.n()).done;){(0,i.value)()}}catch(e){o.e(e)}finally{o.f()}r.data._cbMaps=[]}else r.getPageHeight()})).catch((function(e){console.log("_createSelectorQuery error",e),r.getPageHeight()})))},formatEvent:function(e){return{nativeEvent:{contentOffset:{x:e.detail.scrollLeft,y:e.detail.scrollTop}}}},onScroll:function(e){this.properties.hasOnScroll&&this.triggerEvent("scroll",this.formatEvent(e))},scrollIntoView:function(e){var r=this,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,o=arguments.length>3?arguments[3]:void 0,a=this.createSelectorQuery();a.select("#".concat(this.properties.pageId)).scrollOffset((function(a){var n=a.scrollTop;t.createSelectorQuery().select(".root-view >>> #".concat(e)).boundingClientRect((function(e){var t=e.top-i-r.data._selfTop+(r.data.needScrollSpan?1.1:1);0!==Math.round(t)&&r.setData({withAni:!1,outTop:n+t,needScrollSpan:!r.data.needScrollSpan}),o&&o()})).exec()})).exec()},setTargetObserver:function(e,r,i){var o=t.createIntersectionObserver(null,{thresholds:[0]});o.relativeTo(".root-view >>> .".concat(this.properties.pageId),{bottom:-(this.data._selfHeight-(i&&i.top?i.top:0))}).observe(".root-view >>> #".concat(e),(function(t){var i=t.boundingClientRect,o=t.relativeRect,a=!1;i.bottom>o.bottom&&(a=i.top<o.bottom,r(e,a))})),this.data._anchorMaps[e]=o},setPlaceHolderObserver:function(e,r,i){var o=t.createIntersectionObserver(null,{thresholds:[0,1]}).relativeToViewport({top:-((i&&i.top?i.top:0)+this.data._selfTop),bottom:0}).observe(".root-view >>> #".concat(e),(function(t){if(t){var i=0!==t.intersectionRatio,o="top";Math.abs(t.boundingClientRect.bottom-t.relativeRect.bottom)<Math.abs(t.boundingClientRect.top-t.relativeRect.top)&&(o="bottom"),r(e,i,o)}}));this.data._anchorMaps[e]=o},setAnchor:function(e,t,r,i){var o=this;i?this.data._selfTop<0?this.getPageHeight((function(){o.setPlaceHolderObserver(e,t,r)})):this.setPlaceHolderObserver(e,t,r):this.data._selfHeight<=1?this.getPageHeight((function(){o.setTargetObserver(e,t,r)})):this.setTargetObserver(e,t,r)},removeAnchor:function(e){var t=this.data._anchorMaps[e];t&&(t.disconnect(),delete this.data._anchorMaps[e])}},data:{withAni:!1,outTop:null,_anchorMaps:{},_selfHeight:0,_selfTop:-1,needScrollSpan:!1,_cbMaps:[],_retryTimes:0,_timer:0}}));
},{isPage:false,isComponent:true,currentFile:'gc/components-wx/MCPage/index.js'});require("gc/components-wx/MCPage/index.js");