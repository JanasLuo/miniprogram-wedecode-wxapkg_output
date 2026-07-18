$gwx56_XC_97=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_97 || [];
function gz$gwx56_XC_97_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_97_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_97_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_97_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'longPressCheck']],[1,'handleLongPress'],[1,null]])
Z([[2,'?:'],[[7],[3,'clickCheck']],[1,'handleTap'],[1,null]])
Z([a,[3,'mads-wxapp-wrapper '],[[2,'?:'],[[7],[3,'inline']],[1,'mads-wxapp-wrapper-inline'],[1,'']]])
Z([[7],[3,'wrapperStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_97_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_97_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_97=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_97=true;
var x=['./shangou/npm/r2x/module-container/lib/renderer/components/mads/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_97_1()
var oHBB=_mz(z,'view',['catchlongpress',0,'catchtap',1,'class',1,'style',2],[],e,s,gg)
var lIBB=_n('slot')
_(oHBB,lIBB)
_(r,oHBB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_97";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_97();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/npm/r2x/module-container/lib/renderer/components/mads/index.wxml'] = [$gwx56_XC_97, './shangou/npm/r2x/module-container/lib/renderer/components/mads/index.wxml'];else __wxAppCode__['shangou/npm/r2x/module-container/lib/renderer/components/mads/index.wxml'] = $gwx56_XC_97( './shangou/npm/r2x/module-container/lib/renderer/components/mads/index.wxml' );
	;__wxRoute = "shangou/npm/r2x/module-container/lib/renderer/components/mads/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/npm/r2x/module-container/lib/renderer/components/mads/index.js";define("shangou/npm/r2x/module-container/lib/renderer/components/mads/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0});Component({options:{pureDataPattern:/^_/,virtualHost:!0},properties:{clickCheck:{type:Boolean,value:!0},impressionCheck:{type:Boolean,value:!0},longPressCheck:{type:Boolean,value:!1},imperssionInPageOnce:{type:Boolean,value:!0},imperssionPageShowReset:{type:Boolean,value:!0},wrapperStyle:{type:String,value:""},useOldViewLogic:{type:Boolean,value:!1},refreshId:{type:String,value:""},inline:{type:Boolean,value:!1}},data:{_canImpressionSent:!0,_intersectionObserver:null,_windowWidth:0,_windowHeight:0},lifetimes:{created:function(){this.data._canImpressionSent=!0},ready:function(){this.resetObserver()},detached:function(){this.cancelObserver()}},observers:{refreshId:function(){(this.data._intersectionObserver||this.properties.useOldViewLogic)&&this.resetObserver()}},pageLifetimes:{show:function(){(this.data._intersectionObserver&&this.properties.imperssionPageShowReset||this.properties.useOldViewLogic)&&this.resetObserver()}},methods:{cancelObserver:function(){try{this.data._intersectionObserver&&this.data._intersectionObserver.disconnect()}catch(e){console.log("[Mads] Error: ",e)}},resetObserver:function(){var t=this;if(this.properties.impressionCheck){this.cancelObserver(),this.data._canImpressionSent=!0;var i=this.getPageId()===getCurrentPages()[getCurrentPages().length-1].getPageId();this.properties.useOldViewLogic&&!i?this.domInViewPortCheck():e.createIntersectionObserver?(this.data._intersectionObserver=e.createIntersectionObserver(this),this.data._intersectionObserver.relativeToViewport(),this.data._intersectionObserver.observe(".mads-wxapp-wrapper",(function(e){e.intersectionRatio>0&&t.handleImpression(e)}))):console.log("[Mads] Error: Not support createIntersectionObserver")}},handleTap:function(e){this.triggerEvent("event",{type:"click",eventType:"tap",nativeEvent:e})},handleLongPress:function(e){this.triggerEvent("event",{type:"click",eventType:"longPress",nativeEvent:e})},handleImpression:function(e){var t;this.data._canImpressionSent&&(this.triggerEvent("event",{type:"impression",eventType:"show",nativeEvent:e}),this.properties.imperssionInPageOnce&&(this.data._canImpressionSent=!1,null===(t=this.data._intersectionObserver)||void 0===t||t.disconnect()))},domInViewPortCheck:function(){var e=this;try{var t=this.createSelectorQuery();t&&t.selectViewport().fields({size:!0,rect:!0,scrollOffset:!0}),t.select(".mads-wxapp-wrapper").boundingClientRect().exec((function(t){if(e.data._canImpressionSent){var i=t[0]||e.getWindowSize(),s=t[1];if(s&&i){var n=s.top<i.height-1&&s.bottom>1,r=s.left<i.width-1&&s.right>1;n&&r&&e.handleImpression({dataset:s.dataset})}}}))}catch(t){console.log("[Mads] Error: 铂金老曝光逻辑检查出错:",t)}},getWindowSize:function(){if(this.data._windowWidth&&this.data._windowHeight)return{width:this.data._windowWidth,height:this.data._windowHeight};var t=e.getSystemInfoSync();return this.data._windowWidth=t.windowWidth,this.data._windowHeight=t.windowHeight,{width:this.data._windowWidth,height:this.data._windowHeight}}}});
},{isPage:false,isComponent:true,currentFile:'shangou/npm/r2x/module-container/lib/renderer/components/mads/index.js'});require("shangou/npm/r2x/module-container/lib/renderer/components/mads/index.js");