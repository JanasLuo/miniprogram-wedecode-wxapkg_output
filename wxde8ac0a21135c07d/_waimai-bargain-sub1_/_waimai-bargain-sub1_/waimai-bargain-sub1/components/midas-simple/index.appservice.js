$gwx48_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_56 || [];
function gz$gwx48_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_56=true;
var x=['./waimai-bargain-sub1/components/midas-simple/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_56_1()
var oLR=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var cMR=_n('slot')
_(oLR,cMR)
_(r,oLR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/components/midas-simple/index.wxml'] = [$gwx48_XC_56, './waimai-bargain-sub1/components/midas-simple/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/components/midas-simple/index.wxml'] = $gwx48_XC_56( './waimai-bargain-sub1/components/midas-simple/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/components/midas-simple/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/components/midas-simple/index.js";define("waimai-bargain-sub1/components/midas-simple/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0}),a=require("./event.js"),r=require("./utils.js"),n=require("./owl.js");var s=r.createMidasFactory("midas-id-");Component({externalClasses:["midas-simple"],properties:{sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},extra:{type:String,value:""},callbackParams:{type:Object,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0}},data:{midasId:""},methods:{onClick:function(){try{this.triggerEvent("clickend",this.data.callbackParams,this.data.clickExtra)}catch(e){n.errorLog("clickend-error",e.message)}}},created:function(){n.tryRun(function(){this.isSendImpression=!1;var e=this;this._cleanSendImpressionHandle=function(t,i){(i||t===e.data.groupName)&&(e.isSendImpression=!1)},r.addCleanImpressionFn(this._cleanSendImpressionHandle)}.bind(this))},attached:function(){},ready:function(){n.tryRun(function(){var r=this;this.midasId=s(),this.setData({midasId:this.midasId});try{r.triggerEvent("loadend",r.data.callbackParams,r.data.loadExtra)}catch(e){n.errorLog("loadend-error",e.message)}var o=r.createSelectorQuery();o.selectViewport().fields({size:!0});var d,c=this.data.paddingTop&&parseFloat(this.data.paddingTop)||0,l=this.data.paddingRight&&parseFloat(this.data.paddingRight)||0,p=this.data.paddingBottom&&parseFloat(this.data.paddingBottom)||0,h=this.data.paddingLeft&&parseFloat(this.data.paddingLeft)||0,m=o.select(".midas-wraper").boundingClientRect(),g=function(){r.isSendImpression||m.exec((function(a){if(!r.isSendImpression){var n=a[0]||function(){if(e&&t)return{width:e,height:t};var a=i.getSystemInfoSync();return e=a.windowWidth,t=a.windowHeight,{width:e,height:t}}(),s=a[1];if(s&&n){var o=s.top<n.height-p&&s.bottom>0+c,d=s.left<n.width-h&&s.right>0+l;o&&d&&u()}}}))};function u(){if(!r.isSendImpression){r.isSendImpression=!0;try{r.triggerEvent("impressionend",r.data.callbackParams,r.data.impressionExtra)}catch(e){n.errorLog("impressionend-error",e.message)}}}var v=this.data.gapTime||100;this.__scroll=function(){clearTimeout(d),d=setTimeout(g,v)},i.createIntersectionObserver&&(this.__intersectionScroll=u,this.intersectionObserver=i.createIntersectionObserver(this).relativeToViewport(),setTimeout(function(){var e;if(null!==(e=this.intersectionObserver)&&void 0!==e&&e.observe)try{this.intersectionObserver.observe("#"+this.midasId,r.__intersectionScroll)}catch(e){if(-1==="".concat(e&&e.message).indexOf('"observe" call can be only called once in IntersectionObserver'))throw e}}.bind(this),10)),a.onScroll(this.__scroll),setTimeout((function(){r.__scroll()}),10)}.bind(this))},moved:function(){},detached:function(){n.tryRun(function(){a.offScroll(this.__scroll);try{this.intersectionObserver&&this.intersectionObserver.disconnect()}catch(e){n.errorLog("impressionend-error",e.message)}r.removeCleanImpressionFn(this._cleanSendImpressionHandle)}.bind(this))}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/components/midas-simple/index.js'});require("waimai-bargain-sub1/components/midas-simple/index.js");