$gwx_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_40 || [];
function gz$gwx_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_40=true;
var x=['./components/midas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_40_1()
var tKQ=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var eLQ=_n('slot')
_(tKQ,eLQ)
_(r,tKQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/midas/index.wxml'] = [$gwx_XC_40, './components/midas/index.wxml'];else __wxAppCode__['components/midas/index.wxml'] = $gwx_XC_40( './components/midas/index.wxml' );
	;__wxRoute = "components/midas/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/midas/index.js";define("components/midas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,a=require("./event.js"),i=require("./emitter.js"),r=require("./emitter_waimai.js"),n=require("./enum.js"),s=require("./utils_waimai.js");require("./midas.outlet.js");function d(e){return e===n.SERVER_TYPE.MEITUAN_WAIMAI?r:i}var o=s.createMidasFactory("midas-id-");require("../../npm/@sgfe/sg-replace-comp/index.js").component({externalClasses:["midas"],properties:{env:{type:String,value:n.ENV.PRODUCT},serverType:{type:String,value:n.SERVER_TYPE.MEITUAN_WAIMAI},ishttps:{type:Boolean,value:!0},sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},adidx:{type:String,value:""},feedback:{type:String,value:""},extra:{type:String,value:""},callbackParams:{type:String,value:""},jumpLink:{type:String,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},reachExtra:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0}},data:{midasId:""},methods:{onClick:function(){var e=this;d(this.data.serverType).sendClickPoint(this.data.feedback,this.data.adidx,this.data.extra,e.data).then((function(){try{e.triggerEvent("clickend",e.data.callbackParams)}catch(e){}e.data.jumpLink&&wx.navigateTo({url:e.data.jumpLink,success:function(){e.data.sendReachPoint&&d(e.data.serverType).sendReachPoint(e.data.feedback,e.data.adidx,e.data.extra,e.data);try{e.triggerEvent("reachend",e.data.callbackParams)}catch(e){}}})}))}},created:function(){this.isSendImpression=!1,this.data.groupName||(this.data.groupName=s.getCurrentPageName());var e=this;this._cleanSendImpressionHandle=function(t,a){(a||t===e.data.groupName)&&(e.isSendImpression=!1)},s.addCleanImpressionFn(this._cleanSendImpressionHandle)},attached:function(){},ready:function(){this.midasId=o(),this.setData({midasId:this.midasId});var i=this;this.data.sendLoadPoint&&d(this.data.serverType).sendLoadPoint(this.data.feedback,this.data.adidx,this.data.extra,i.data);try{i.triggerEvent("loadend",i.data.callbackParams)}catch(e){}var r=i.createSelectorQuery();r.selectViewport().fields({size:!0});var n,s=r.select(".midas-wraper").boundingClientRect(),c=function(){i.isSendImpression||s.exec((function(a){if(!i.isSendImpression){var r=a[0]||function(){if(e&&t)return{width:e,height:t};var a=wx.getSystemInfoSync();return e=a.windowWidth,t=a.windowHeight,{width:e,height:t}}(),n=a[1];if(n&&r){var s=n.top<r.height-1&&n.bottom>1,d=n.left<r.width-1&&n.right>1;s&&d&&l()}}}))};function l(){if(!i.isSendImpression){i.isSendImpression=!0,d(i.data.serverType).sendImpressionPoint(i.data.feedback,i.data.adidx,i.data.extra,i.data);try{i.triggerEvent("impressionend",i.data.callbackParams)}catch(e){}}}var u=this.data.gapTime||100;this.__scroll=function(){clearTimeout(n),n=setTimeout(c,u)},wx.createIntersectionObserver&&(this.__intersectionScroll=l,this.intersectionObserver=wx.createIntersectionObserver(this).relativeToViewport(),this.intersectionObserver.observe("#".concat(this.midasId),i.__intersectionScroll)),a.onScroll(this.__scroll),setTimeout((function(){i.__scroll()}),10)},moved:function(){},detached:function(){a.offScroll(this.__scroll);try{this.intersectionObserver&&this.intersectionObserver.disconnect()}catch(e){}s.removeCleanImpressionFn(this._cleanSendImpressionHandle)}});
},{isPage:false,isComponent:true,currentFile:'components/midas/index.js'});require("components/midas/index.js");