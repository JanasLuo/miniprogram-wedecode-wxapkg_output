$gwx65_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_52 || [];
function gz$gwx65_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'longPressCheck']],[1,'handleLongPress'],[1,null]])
Z([[2,'?:'],[[7],[3,'clickCheck']],[1,'handleTap'],[1,null]])
Z([a,[3,'mads-wxapp-wrapper '],[[2,'?:'],[[7],[3,'inline']],[1,'mads-wxapp-wrapper-inline'],[1,'']]])
Z([[7],[3,'wrapperStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_52=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_52_1()
var bIU=_mz(z,'view',['catchlongpress',0,'catchtap',1,'class',1,'style',2],[],e,s,gg)
var oJU=_n('slot')
_(bIU,oJU)
_(r,bIU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.wxml'] = [$gwx65_XC_52, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.wxml'] = $gwx65_XC_52( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.wxml' );
	;__wxRoute = "waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.js";define("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../mt-app-adaptor.js"),t=e.Component,i=e.wx,n=e.getCurrentPages;t({options:{pureDataPattern:/^_/,virtualHost:!0},properties:{clickCheck:{type:Boolean,value:!0},impressionCheck:{type:Boolean,value:!0},longPressCheck:{type:Boolean,value:!1},imperssionInPageOnce:{type:Boolean,value:!0},imperssionPageShowOnce:{type:Boolean,value:!1},wrapperStyle:{type:String,value:""},useOldViewLogic:{type:Boolean,value:!1},showPercent:{type:Number,value:0},refreshId:{type:String,value:""},inline:{type:Boolean,value:!1}},data:{_canImpressionSent:!0,_intersectionObserver:null,_windowWidth:0,_windowHeight:0},lifetimes:{created:function(){this.data._canImpressionSent=!0},ready:function(){this.resetObserver()},detached:function(){this.cancelObserver()}},observers:{refreshId:function(){(this.data._intersectionObserver||this.properties.useOldViewLogic)&&this.resetObserver()}},pageLifetimes:{show:function(){(this.data._intersectionObserver&&!this.properties.imperssionPageShowOnce||this.properties.useOldViewLogic)&&this.resetObserver()}},methods:{cancelObserver:function(){try{this.data._intersectionObserver&&this.data._intersectionObserver.disconnect()}catch(e){}},resetObserver:function(){var e=this;if(this.properties.impressionCheck){this.cancelObserver(),this.data._canImpressionSent=!0;var t=this.getPageId()===n()[n().length-1].getPageId();this.properties.useOldViewLogic&&!t?this.domInViewPortCheck():i.createIntersectionObserver&&(this.data._intersectionObserver=i.createIntersectionObserver(this,{thresholds:[this.properties.showPercent||0]}),this.data._intersectionObserver.relativeToViewport(),this.data._intersectionObserver.observe(".mads-wxapp-wrapper",(function(t){t.intersectionRatio>0&&e.handleImpression(t)})))}},handleTap:function(e){this.triggerEvent("event",{type:"click",eventType:"tap",nativeEvent:e})},handleLongPress:function(e){this.triggerEvent("event",{type:"click",eventType:"longPress",nativeEvent:e})},handleImpression:function(e){var t;this.data._canImpressionSent&&(this.triggerEvent("event",{type:"impression",eventType:"show",nativeEvent:e}),this.properties.imperssionInPageOnce&&(this.data._canImpressionSent=!1,null===(t=this.data._intersectionObserver)||void 0===t||t.disconnect()))},domInViewPortCheck:function(){var e=this;try{var t=this.createSelectorQuery();t&&t.selectViewport().fields({size:!0,rect:!0,scrollOffset:!0}),t.select(".mads-wxapp-wrapper").boundingClientRect().exec((function(t){if(e.data._canImpressionSent){var i=t[0]||e.getWindowSize(),n=t[1];if(n&&i){var s=n.top<i.height-1&&n.bottom>1,r=n.left<i.width-1&&n.right>1;s&&r&&e.handleImpression({dataset:n.dataset})}}}))}catch(t){}},getWindowSize:function(){if(this.data._windowWidth&&this.data._windowHeight)return{width:this.data._windowWidth,height:this.data._windowHeight};var e=i.getSystemInfoSync();return this.data._windowWidth=e.windowWidth,this.data._windowHeight=e.windowHeight,{width:this.data._windowWidth,height:this.data._windowHeight}}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.js'});require("waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/mads/index.js");