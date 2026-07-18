$gwx52_XC_94=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_94 || [];
function gz$gwx52_XC_94_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_94_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_94_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_94_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_94_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_94_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_94=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_94=true;
var x=['./oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_94_1()
var o6S=_n('slot')
_(r,o6S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_94";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_94();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.wxml'] = [$gwx52_XC_94, './oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.wxml'] = $gwx52_XC_94( './oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.js";define("oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("oversea-hotel",{privacyMode:!0});Component({properties:{className:{type:String,value:""},styleSheet:{type:String,value:""},leftGap:{type:Number,value:0},rightGap:{type:Number,value:0},topGap:{type:Number,value:0},bottomGap:{type:Number,value:0},checkVisibilityMode:{type:String,value:"corner"},visibleThreshold:{type:Number,value:70},active:{type:Boolean,value:!0},once:{type:Boolean,value:!1}},lifetimes:{ready:function(){this.initIntersectionObserver()},detached:function(){this&&this._observer&&this._observer.disconnect&&this._observer.disconnect(),this._observer=null}},observers:{"leftGap, rightGap, topGap, bottomGap, checkVisibilityMode, visibleThreshold, once, active":function(){this.initIntersectionObserver()}},options:{styleIsolation:"apply-shared"},methods:{initIntersectionObserver:function(){var i=this;if(this._observer&&(this._observer.disconnect&&this._observer.disconnect(),this._observer=null),this.properties.active&&(!this.properties.once||!this._appearOneTime)){var t=this.properties,r=t.leftGap,s=t.rightGap,o=t.topGap,n=t.bottomGap,a=t.checkVisibilityMode,p=t.visibleThreshold,h={},l=(!p||p<0||p>100?70:p)/100,c={corner:0,full:1,threshold:l,windowThreshold:l},v=c[a]&&0!==c[a]?[0,c[a]]:[0];h.thresholds=v,this._observer=e.createIntersectionObserver(this,h),this._observer.relativeToViewport({left:-r,right:-s,top:-o,bottom:-n}).observe(".max-sensor-view",(function(e){v.length>1?e.intersectionRatio>=v[1]?i.isVisible||(i.handleAppear(e),i.isVisible=!0):e.intersectionRatio===v[0]&&i.isVisible&&(i.triggerEvent("Disappear",e),i.isVisible=!1):i.isVisible?(i.triggerEvent("Disappear",e),i.isVisible=!1):(i.handleAppear(e),i.isVisible=!0)}))}},measureInWindow:function(e){var i=this.createSelectorQuery();i.select(".max-sensor-view").boundingClientRect(),i.exec((function(i){var t,r,s,o,n;i&&Array.isArray(i)&&i[0]&&(r=(t=i[0]).top,s=t.left,o=t.width,n=t.height,e&&e(s,r,o,n))}))},measure:function(){},handleAppear:function(e){this.properties.once&&!this._appearOneTime&&(this._appearOneTime=!0,this._observer&&(this._observer.disconnect&&this._observer.disconnect(),this._observer=null)),this.triggerEvent("Appear",e)}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.js'});require("oversea-hotel/pages/npm/_max/mbc-sensor_0.0.6/lib/miniapp-wechat/index.js");