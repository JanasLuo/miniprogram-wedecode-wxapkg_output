$gwx56_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_38 || [];
function gz$gwx56_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_38=true;
var x=['./shangou/components/midas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_38_1()
var a0S=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var tAT=_n('slot')
_(a0S,tAT)
_(r,a0S)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/midas/index.wxml'] = [$gwx56_XC_38, './shangou/components/midas/index.wxml'];else __wxAppCode__['shangou/components/midas/index.wxml'] = $gwx56_XC_38( './shangou/components/midas/index.wxml' );
	;__wxRoute = "shangou/components/midas/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/midas/index.js";define("shangou/components/midas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,require("../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../app.js"));var e,t,a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),i=require("./event.js"),r=require("./emitter.js"),n=require("./emitter_waimai.js"),s=require("./enum.js"),d=require("./utils_waimai.js");require("./midas.outlet.js");function o(e){return e===s.SERVER_TYPE.MEITUAN_WAIMAI?n:r}var c=d.createMidasFactory("midas-id-");Component({externalClasses:["midas"],properties:{env:{type:String,value:s.ENV.PRODUCT},serverType:{type:String,value:s.SERVER_TYPE.MEITUAN_WAIMAI},ishttps:{type:Boolean,value:!0},sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},adidx:{type:String,value:""},feedback:{type:String,value:""},extra:{type:String,value:""},callbackParams:{type:String,value:""},jumpLink:{type:String,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},reachExtra:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0}},data:{midasId:""},methods:{onClick:function(){var e=this;o(this.data.serverType).sendClickPoint(this.data.feedback,this.data.adidx,this.data.extra,e.data).then((function(){try{e.triggerEvent("clickend",e.data.callbackParams)}catch(e){}e.data.jumpLink&&a.navigateTo({url:e.data.jumpLink,success:function(){e.data.sendReachPoint&&o(e.data.serverType).sendReachPoint(e.data.feedback,e.data.adidx,e.data.extra,e.data);try{e.triggerEvent("reachend",e.data.callbackParams)}catch(e){}}})}))}},created:function(){this.isSendImpression=!1,this.data.groupName||(this.data.groupName=d.getCurrentPageName());var e=this;this._cleanSendImpressionHandle=function(t,a){(a||t===e.data.groupName)&&(e.isSendImpression=!1)},d.addCleanImpressionFn(this._cleanSendImpressionHandle)},attached:function(){},ready:function(){this.midasId=c(),this.setData({midasId:this.midasId});var r=this;this.data.sendLoadPoint&&o(this.data.serverType).sendLoadPoint(this.data.feedback,this.data.adidx,this.data.extra,r.data);try{r.triggerEvent("loadend",r.data.callbackParams)}catch(e){}var n=r.createSelectorQuery();n.selectViewport().fields({size:!0});var s,d=n.select(".midas-wraper").boundingClientRect(),l=function(){r.isSendImpression||d.exec((function(i){if(!r.isSendImpression){var n=i[0]||function(){if(e&&t)return{width:e,height:t};var i=a.getSystemInfoSync();return e=i.windowWidth,t=i.windowHeight,{width:e,height:t}}(),s=i[1];if(s&&n){var d=s.top<n.height-1&&s.bottom>1,o=s.left<n.width-1&&s.right>1;d&&o&&u()}}}))};function u(){if(!r.isSendImpression){r.isSendImpression=!0,o(r.data.serverType).sendImpressionPoint(r.data.feedback,r.data.adidx,r.data.extra,r.data);try{r.triggerEvent("impressionend",r.data.callbackParams)}catch(e){}}}var h=this.data.gapTime||100;this.__scroll=function(){clearTimeout(s),s=setTimeout(l,h)},a.createIntersectionObserver&&(this.__intersectionScroll=u,this.intersectionObserver=a.createIntersectionObserver(this).relativeToViewport(),this.intersectionObserver.observe("#".concat(this.midasId),r.__intersectionScroll)),i.onScroll(this.__scroll),setTimeout((function(){r.__scroll()}),10)},moved:function(){},detached:function(){i.offScroll(this.__scroll);try{this.intersectionObserver&&this.intersectionObserver.disconnect()}catch(e){}d.removeCleanImpressionFn(this._cleanSendImpressionHandle)}});
},{isPage:false,isComponent:true,currentFile:'shangou/components/midas/index.js'});require("shangou/components/midas/index.js");