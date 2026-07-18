$gwx11_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_5 || [];
function gz$gwx11_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1=[];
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
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_5=true;
var x=['./gnc/components-wx/MCPage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_5_1()
var oR=_mz(z,'scroll-view',['bindscroll',0,'bounces',1,'class',1,'enhanced',2,'id',3,'scrollTop',4,'scrollWithAnimation',5,'scrollX',6,'scrollY',7,'style',8],[],e,s,gg)
var fS=_n('slot')
_(oR,fS)
_(r,oR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gnc/components-wx/MCPage/index.wxml'] = [$gwx11_XC_5, './gnc/components-wx/MCPage/index.wxml'];else __wxAppCode__['gnc/components-wx/MCPage/index.wxml'] = $gwx11_XC_5( './gnc/components-wx/MCPage/index.wxml' );
	;__wxRoute = "gnc/components-wx/MCPage/index";__wxRouteBegin = true;__wxAppCurrentFile__="gnc/components-wx/MCPage/index.js";define("gnc/components-wx/MCPage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc",{privacyMode:!0}),t=require("../../perf-wrapper.js").perfComponent;require("../../../mc-one-base/one-mini-sdk/one-mini-sdk"),t(e.mc_one_base_runtime.reactCompHelper({options:{virtualHost:!0},properties:{pageId:String,uid:String,st:String,enableBounce:Boolean,hasOnScroll:Boolean},ready:function(){var t=this;this.perfFMP&&e.createIntersectionObserver(null,{thresholds:[0,1],initialRatio:1}).relativeToViewport().observe(".root-view >>> .__fst_judge_target",(function(e){e&&0===e.intersectionRatio&&(t.hasFMP||(t.hasFMP=!0,t.perfFMP()))})),this.triggerEvent("ready",{pageStatus:getCurrentPages()[getCurrentPages().length-1].getPageId()==this.getPageId()?"pageShow":"pageHide"}),this.createSelectorQuery().select("#".concat(this.properties.pageId)).boundingClientRect().exec((function(e){e&&e.length>0&&e[0]&&(t.data._selfHeight=e[0].height,t.data._selfTop=e[0].top)}))},lifetimes:{attached:function(){var t=this;this.triggerEvent("attached"),e.onAppShow((function(){t.triggerEvent("appshow")})),e.onAppHide((function(){t.triggerEvent("apphide")}))},detached:function(){this.triggerEvent("detached")}},pageLifetimes:{show:function(){this.triggerEvent("pageshow")},hide:function(){this.triggerEvent("pagehide")}},methods:{formatEvent:function(e){return{nativeEvent:{contentOffset:{x:e.detail.scrollLeft,y:e.detail.scrollTop}}}},onScroll:function(e){this.properties.hasOnScroll&&this.triggerEvent("scroll",this.formatEvent(e))},scrollIntoView:function(t){var o=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,r=this.createSelectorQuery();r.select("#".concat(this.properties.pageId)).scrollOffset((function(r){var i=r.scrollTop;e.createSelectorQuery().select(".root-view >>> #".concat(t)).boundingClientRect((function(e){var t=e.top-n-o.data._selfTop+(o.data.needScrollSpan?1.1:1);0!==Math.round(t)&&o.setData({withAni:!1,outTop:i+t,needScrollSpan:!o.data.needScrollSpan})})).exec()})).exec()},setAnchor:function(t,o,n){var r=this;e.nextTick((function(){var i=e.createIntersectionObserver(null,{thresholds:[0]});i.relativeTo(".root-view >>> .".concat(r.properties.pageId),{bottom:-(r.data._selfHeight-(n&&n.top?n.top:0))}).observe(".root-view >>> #".concat(t),(function(e){var n=e.boundingClientRect,r=e.relativeRect,i=!1;n.bottom>r.bottom&&(i=n.top<r.bottom,o(t,i))})),r.data._anchorMaps[t]=i}))},removeAnchor:function(e){var t=this.data._anchorMaps[e];t&&(t.disconnect(),delete this.data._anchorMaps[e])}},data:{withAni:!1,outTop:null,_anchorMaps:{},_selfHeight:0,needScrollSpan:!1}}));
},{isPage:false,isComponent:true,currentFile:'gnc/components-wx/MCPage/index.js'});require("gnc/components-wx/MCPage/index.js");