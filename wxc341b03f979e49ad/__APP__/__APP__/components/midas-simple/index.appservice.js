$gwx_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_39 || [];
function gz$gwx_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper midas-simple'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_39=true;
var x=['./components/midas-simple/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_39_1()
var oHQ=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var lIQ=_n('slot')
_(oHQ,lIQ)
_(r,oHQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/midas-simple/index.wxml'] = [$gwx_XC_39, './components/midas-simple/index.wxml'];else __wxAppCode__['components/midas-simple/index.wxml'] = $gwx_XC_39( './components/midas-simple/index.wxml' );
	;__wxRoute = "components/midas-simple/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/midas-simple/index.js";define("components/midas-simple/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("./event.js"),r=require("./utils.js"),i=require("./owl.js");var n=r.createMidasFactory("midas-id-");require("../../npm/@sgfe/sg-replace-comp/index.js").component({externalClasses:["midas-simple"],properties:{sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},extra:{type:String,value:""},callbackParams:{type:String,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0},visibleArea:{type:Object,value:{}}},data:{midasId:""},methods:{onClick:function(){try{this.triggerEvent("clickend",this.data.callbackParams,this.data.clickExtra)}catch(e){i.errorLog("clickend-error",e.message)}}},created:function(){var e=this;i.tryRun((function(){e.isSendImpression=!1;var t=e;e._cleanSendImpressionHandle=function(e,a){(a||e===t.data.groupName)&&(t.isSendImpression=!1)},r.addCleanImpressionFn(e._cleanSendImpressionHandle)}))},attached:function(){},ready:function(){var r=this;i.tryRun((function(){var o=r;r.midasId=n(),r.setData({midasId:r.midasId});try{o.triggerEvent("loadend",o.data.callbackParams,o.data.loadExtra)}catch(e){i.errorLog("loadend-error",e.message)}var s=o.createSelectorQuery();s.selectViewport().fields({size:!0});var d,c=r.data.paddingTop&&parseFloat(r.data.paddingTop)||0,l=r.data.paddingRight&&parseFloat(r.data.paddingRight)||0,p=r.data.paddingBottom&&parseFloat(r.data.paddingBottom)||0,m=r.data.paddingLeft&&parseFloat(r.data.paddingLeft)||0,g=s.select(".midas-wraper").boundingClientRect(),u=function(){o.isSendImpression||g.exec((function(a){if(!o.isSendImpression){var r=a[0]||function(){if(e&&t)return{width:e,height:t};var a=wx.getSystemInfoSync();return e=a.windowWidth,t=a.windowHeight,{width:e,height:t}}(),i=a[1];if(i&&r){var n=i.top<r.height-p&&i.bottom>0+c,s=i.left<r.width-m&&i.right>0+l;n&&s&&v()}}}))};function v(){if(!o.isSendImpression){o.isSendImpression=!0;try{o.triggerEvent("impressionend",o.data.callbackParams,o.data.impressionExtra)}catch(e){i.errorLog("impressionend-error",e.message)}}}var f=r.data.gapTime||100;r.__scroll=function(){clearTimeout(d),d=setTimeout(u,f)},wx.createIntersectionObserver&&(r.__intersectionScroll=v,r.intersectionObserver=wx.createIntersectionObserver(r).relativeToViewport(r.data.visibleArea),setTimeout((function(){r.intersectionObserver.observe("#".concat(r.midasId),o.__intersectionScroll)}),10)),a.onScroll(r.__scroll),setTimeout((function(){o.__scroll()}),10)}))},moved:function(){},detached:function(){var e=this;i.tryRun((function(){a.offScroll(e.__scroll);try{e.intersectionObserver&&e.intersectionObserver.disconnect()}catch(e){i.errorLog("impressionend-error",e.message)}r.removeCleanImpressionFn(e._cleanSendImpressionHandle)}))}});
},{isPage:false,isComponent:true,currentFile:'components/midas-simple/index.js'});require("components/midas-simple/index.js");