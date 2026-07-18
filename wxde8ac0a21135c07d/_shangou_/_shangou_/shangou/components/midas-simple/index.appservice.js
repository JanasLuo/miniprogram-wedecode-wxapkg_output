$gwx56_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_37 || [];
function gz$gwx56_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper midas-simple'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_37=true;
var x=['./shangou/components/midas-simple/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_37_1()
var c7S=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var o8S=_n('slot')
_(c7S,o8S)
_(r,c7S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/midas-simple/index.wxml'] = [$gwx56_XC_37, './shangou/components/midas-simple/index.wxml'];else __wxAppCode__['shangou/components/midas-simple/index.wxml'] = $gwx56_XC_37( './shangou/components/midas-simple/index.wxml' );
	;__wxRoute = "shangou/components/midas-simple/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/midas-simple/index.js";define("shangou/components/midas-simple/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../app.js"));var e,t,a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),r=require("./event.js"),i=require("./utils.js"),n=require("./owl.js");var o=i.createMidasFactory("midas-id-");Component({externalClasses:["midas-simple"],properties:{sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},extra:{type:String,value:""},callbackParams:{type:String,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0},visibleArea:{type:Object,value:{}}},data:{midasId:""},methods:{onClick:function(){try{this.triggerEvent("clickend",this.data.callbackParams,this.data.clickExtra)}catch(e){n.errorLog("clickend-error",e.message)}}},created:function(){var e=this;n.tryRun((function(){e.isSendImpression=!1;var t=e;e._cleanSendImpressionHandle=function(e,a){(a||e===t.data.groupName)&&(t.isSendImpression=!1)},i.addCleanImpressionFn(e._cleanSendImpressionHandle)}))},attached:function(){},ready:function(){var i=this;n.tryRun((function(){var s=i;i.midasId=o(),i.setData({midasId:i.midasId});try{s.triggerEvent("loadend",s.data.callbackParams,s.data.loadExtra)}catch(e){n.errorLog("loadend-error",e.message)}var d=s.createSelectorQuery();d.selectViewport().fields({size:!0});var c,l=i.data.paddingTop&&parseFloat(i.data.paddingTop)||0,p=i.data.paddingRight&&parseFloat(i.data.paddingRight)||0,u=i.data.paddingBottom&&parseFloat(i.data.paddingBottom)||0,m=i.data.paddingLeft&&parseFloat(i.data.paddingLeft)||0,g=d.select(".midas-wraper").boundingClientRect(),v=function(){s.isSendImpression||g.exec((function(r){if(!s.isSendImpression){var i=r[0]||function(){if(e&&t)return{width:e,height:t};var r=a.getSystemInfoSync();return e=r.windowWidth,t=r.windowHeight,{width:e,height:t}}(),n=r[1];if(n&&i){var o=n.top<i.height-u&&n.bottom>0+l,d=n.left<i.width-m&&n.right>0+p;o&&d&&f()}}}))};function f(){if(!s.isSendImpression){s.isSendImpression=!0;try{s.triggerEvent("impressionend",s.data.callbackParams,s.data.impressionExtra)}catch(e){n.errorLog("impressionend-error",e.message)}}}var h=i.data.gapTime||100;i.__scroll=function(){clearTimeout(c),c=setTimeout(v,h)},a.createIntersectionObserver&&(i.__intersectionScroll=f,i.intersectionObserver=a.createIntersectionObserver(i).relativeToViewport(i.data.visibleArea),setTimeout((function(){i.intersectionObserver.observe("#".concat(i.midasId),s.__intersectionScroll)}),10)),r.onScroll(i.__scroll),setTimeout((function(){s.__scroll()}),10)}))},moved:function(){},detached:function(){var e=this;n.tryRun((function(){r.offScroll(e.__scroll);try{e.intersectionObserver&&e.intersectionObserver.disconnect()}catch(e){n.errorLog("impressionend-error",e.message)}i.removeCleanImpressionFn(e._cleanSendImpressionHandle)}))}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/midas-simple/index.js'});require("shangou/components/midas-simple/index.js");