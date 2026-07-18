$gwx66_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_18 || [];
function gz$gwx66_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
Z([[7],[3,'midasId']])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_18=true;
var x=['./waimai-mt-sub-1/packages/restaurant/mc$44/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_18_1()
var o4P=_mz(z,'view',['bindtap',0,'class',1,'id',1],[],e,s,gg)
var l5P=_n('slot')
_(o4P,l5P)
_(r,o4P)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-1/packages/restaurant/mc$44/index.wxml'] = [$gwx66_XC_18, './waimai-mt-sub-1/packages/restaurant/mc$44/index.wxml'];else __wxAppCode__['waimai-mt-sub-1/packages/restaurant/mc$44/index.wxml'] = $gwx66_XC_18( './waimai-mt-sub-1/packages/restaurant/mc$44/index.wxml' );
	;__wxRoute = "waimai-mt-sub-1/packages/restaurant/mc$44/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-1/packages/restaurant/mc$44/index.js";define("waimai-mt-sub-1/packages/restaurant/mc$44/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,i=require("../../../../waimai-mt/mt-app-adaptor.js"),a=i.Component,r=i.wx,n=require("../../../../waimai-mt/components/midas-simple/event.js"),s=require("../../../../waimai-mt/components/midas-simple/utils.js"),o=require("../../../../waimai-mt/components/midas-simple/owl.js");var d=s.createMidasFactory("midas-id-");a({externalClasses:["midas-simple"],properties:{sendLoadPoint:{type:Boolean,value:!1},sendReachPoint:{type:Boolean,value:!1},extra:{type:String,value:""},callbackParams:{type:String,value:""},loadExtra:{type:String,value:""},impressionExtra:{type:String,value:""},clickExtra:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""},groupName:{type:String,value:""},gapTime:{type:Number,value:0}},data:{midasId:""},methods:{onClick:function(){try{this.triggerEvent("clickend",this.data.callbackParams,this.data.clickExtra)}catch(e){o.errorLog("clickend-error",e.message)}}},created:function(){o.tryRun(function(){this.isSendImpression=!1;var e=this;this._cleanSendImpressionHandle=function(t,i){(i||t===e.data.groupName)&&(e.isSendImpression=!1)},s.addCleanImpressionFn(this._cleanSendImpressionHandle)}.bind(this))},attached:function(){},ready:function(){o.tryRun(function(){var i=this;this.midasId=d(),this.setData({midasId:this.midasId});try{i.triggerEvent("loadend",i.data.callbackParams,i.data.loadExtra)}catch(i){o.errorLog("loadend-error",i.message)}var a=i.createSelectorQuery();a.selectViewport().fields({size:!0});var s,c=this.data.paddingTop&&parseFloat(this.data.paddingTop)||0,l=this.data.paddingRight&&parseFloat(this.data.paddingRight)||0,m=this.data.paddingBottom&&parseFloat(this.data.paddingBottom)||0,p=this.data.paddingLeft&&parseFloat(this.data.paddingLeft)||0,h=a.select(".midas-wraper").boundingClientRect(),g=function(){i.isSendImpression||h.exec((function(a){if(!i.isSendImpression){var n=a[0]||function(){if(e&&t)return{width:e,height:t};var i=r.getSystemInfoSync();return e=i.windowWidth,t=i.windowHeight,{width:e,height:t}}(),s=a[1];if(s&&n){var o=s.top<n.height-m&&s.bottom>0+c,d=s.left<n.width-p&&s.right>0+l;o&&d&&u()}}}))};function u(){if(!i.isSendImpression){i.isSendImpression=!0;try{i.triggerEvent("impressionend",i.data.callbackParams,i.data.impressionExtra)}catch(e){o.errorLog("impressionend-error",e.message)}}}var v=this.data.gapTime||100;this.__scroll=function(){clearTimeout(s),s=setTimeout(g,v)},r.createIntersectionObserver&&(this.__intersectionScroll=u,this.intersectionObserver=r.createIntersectionObserver(this).relativeToViewport(),setTimeout(function(){this.intersectionObserver.observe("#"+this.midasId,i.__intersectionScroll)}.bind(this),10)),n.onScroll(this.__scroll),setTimeout((function(){i.__scroll()}),10)}.bind(this))},moved:function(){},detached:function(){o.tryRun(function(){n.offScroll(this.__scroll);try{this.intersectionObserver&&this.intersectionObserver.disconnect()}catch(e){o.errorLog("impressionend-error",e.message)}s.removeCleanImpressionFn(this._cleanSendImpressionHandle)}.bind(this))}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-1/packages/restaurant/mc$44/index.js'});require("waimai-mt-sub-1/packages/restaurant/mc$44/index.js");