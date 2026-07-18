$gwx54_XC_215=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_215 || [];
function gz$gwx54_XC_215_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_215_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_215_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_215_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_215_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_215_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_215=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_215=true;
var x=['./food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_215_1()
var oNYB=_n('slot')
_(r,oNYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_215";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_215();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.wxml'] = [$gwx54_XC_215, './food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.wxml'];else __wxAppCode__['food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.wxml'] = $gwx54_XC_215( './food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.wxml' );
	;__wxRoute = "food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index";__wxRouteBegin = true;__wxAppCurrentFile__="food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.js";define("food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../_babel/runtime_7.18.3/helpers/interopRequireDefault.js"),t=require("./defaultOpts"),r=e(require("../../utils/tools")),o=e(require("../event")),i=require("../eventCtrl"),s=require("../utils/index");Component({options:{multipleSlots:!0},properties:{gapTop:{type:Number,value:t.ModuleDefaultOpts.gapTop},gapBottom:{type:Number,value:t.ModuleDefaultOpts.gapBottom},name:{type:String},wxObserveRatio:{type:Number,value:t.ModuleDefaultOpts.wxObserveRatio},wxRelativeToViewport:{type:Object,value:t.ModuleDefaultOpts.wxRelativeToViewport},wxModuleStyle:{type:String,value:t.ModuleDefaultOpts.wxModuleStyle},hoverOffset:{type:Number,value:0,observer:function(){this.observerHoverStatus()}},hoverType:{type:String,value:"alwaysHover"},childHeight:{type:Number,value:-1,observer:function(){this.observerHoverStatus()}},zIndex:{type:Number,value:1}},data:{fixed:!1,hasExposed:!1,pageTop:0,isAndroid:(0,s.isAndroid)()},methods:{observerHoverStatus:function(){var e,t,r,o,i,s=this;"topHover"===this.data.name&&(this.observer&&this.observer.disconnect&&this.observer.disconnect(),t=(e=this.data||{}).hoverOffset,r=e.childHeight,o=Number(t)||0,i=Number(r)||0,this.observer=this.createIntersectionObserver(),this.observer.relativeToViewport({top:-(o+i)}).observe("#topHover",(function(e){var t=e.intersectionRatio<=0;s.data.fixed!==t&&(s.setData({fixed:t}),s.triggerEvent("hoverstatuschanged",{hoverStatus:t?"hovering":"not-start-hover"}))})))},getCurrentTop:function(){var e=this;return new Promise((function(t){e.createSelectorQuery().select(".__ModueView__module-item-container").fields({rect:!0},(function(e){t(null==e?void 0:e.top)})).exec()}))}},lifetimes:{ready:function(){var e=this,t=(0,s.getWxScreenWidth)();this.obShow=this.createIntersectionObserver({thresholds:[this.properties.wxObserveRatio]}).relativeToViewport(r.default.handleRelativeToViewport(this.properties.wxRelativeToViewport,t)).observe(".__ModueView__module-item-container",(function(t){e.data.hasExposed||(e.triggerEvent("expose",t),e.setData({hasExposed:!0})),t.intersectionRatio>=e.properties.wxObserveRatio&&e.triggerEvent("appear",t),0===t.intersectionRatio&&e.triggerEvent("disappear",t)})),"topHover"===this.data.name&&(0,s.isAndroid)()&&o.default.on(this.getPageId()+i.EVENT_NAMES.SET_TOP_HOVER_DATA,(function(t){null!=(null==t?void 0:t.top)&&null!=(null==t?void 0:t.bottom)&&e.setData({pageTop:t.top})}))},detached:function(){this.obShow&&this.obShow.disconnect(),this.observer&&this.observer.disconnect()}}});
},{isPage:false,isComponent:true,currentFile:'food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.js'});require("food2/pages/npm/_max/max-module-view_0.0.8-beta.1/lib/miniapp-wechat/Module/index.js");