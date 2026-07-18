$gwx29_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_7 || [];
function gz$gwx29_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_7=true;
var x=['./zhenguo/components/midas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_7_1()
var oXB=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var fYB=_n('slot')
_(oXB,fYB)
_(r,oXB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/components/midas/index.wxml'] = [$gwx29_XC_7, './zhenguo/components/midas/index.wxml'];else __wxAppCode__['zhenguo/components/midas/index.wxml'] = $gwx29_XC_7( './zhenguo/components/midas/index.wxml' );
	;__wxRoute = "zhenguo/components/midas/index";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/components/midas/index.js";define("zhenguo/components/midas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../npm/@zhenguo/cbt-enhancement/injections/component.js").Component,t=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,e=require("./event.js"),i=require("./emitter.js"),d=require("./enum.js");a({externalClasses:["my-midas-class"],properties:{env:{type:String,value:d.ENV.PRODUCT},serverType:{type:String,value:d.SERVER_TYPE.DIANPING},ishttps:{type:Boolean,value:!0},sendLoadPoint:{type:Boolean,value:!1},sendImpressionPoint:{type:Boolean,value:!0},sendReachPoint:{type:Boolean,value:!1},adidx:{type:String,value:""},feedback:{type:String,value:"",observer:"_feedbackChange"},customImpressionUrl:{type:String,value:""},customClickUrl:{type:String,value:""},extra:{type:String,value:""},callbackParams:{type:String,value:""},jumpLink:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""}},data:{},methods:{onClick:function(){var a=this,e=function(){a.triggerEvent("clickend",a.data.callbackParams),a.data.jumpLink&&t.navigateTo({url:a.data.jumpLink,success:function(){a.data.sendReachPoint&&a.data.feedback&&i.sendReachPoint(a.data.feedback,a.data.adidx,a.data.extra,a.data)},fail:function(e){e&&e.errMsg&&(e.errMsg.indexOf("webview count limit exceed")>-1||e.errMsg.indexOf("page limit")>-1)&&t.redirectTo({url:a.data.jumpLink,success:function(){a.data.sendReachPoint&&a.data.feedback&&i.sendReachPoint(a.data.feedback,a.data.adidx,a.data.extra,a.data)}})}})};(a.data.customClickUrl||a.data.feedback)&&i.sendClickPoint(a.data.customClickUrl||this.data.feedback,this.data.adidx,this.data.extra,a.data).then(e).catch(e)},_feedbackChange:function(a,t){a&&a!==t&&(this.isSendImpression=!1,this.isSendLoadPoint=!1,this.data.sendLoadPoint&&!this.isSendLoadPoint&&this.data.feedback&&(this.isSendLoadPoint=!0,i.sendLoadPoint(this.data.feedback,this.data.adidx,this.data.extra,this.data)))}},created:function(){this.isSendLoadPoint=!1,this.isSendImpression=!1},attached:function(){},ready:function(){var a=this;this.data.sendLoadPoint&&!a.isSendLoadPoint&&a.data.feedback&&(a.isSendLoadPoint=!0,i.sendLoadPoint(this.data.feedback,this.data.adidx,this.data.extra,a.data));var t=a.createSelectorQuery();t.selectViewport().fields({size:!0});var d=t.select(".midas-wraper").boundingClientRect(),n=this.data.paddingTop&&parseFloat(this.data.paddingTop)||0,s=this.data.paddingRight&&parseFloat(this.data.paddingRight)||0,o=this.data.paddingBottom&&parseFloat(this.data.paddingBottom)||0,r=this.data.paddingLeft&&parseFloat(this.data.paddingLeft)||0;this.__scroll=function(){a.data.sendImpressionPoint&&!a.isSendImpression&&d.exec((function(t){if(!a.isSendImpression){var e=t[0],d=t[1];if(d&&e){var c=d.top<e.height-o&&d.bottom>0+n,l=d.left<e.width-r&&d.right>0+s;c&&l&&(a.data.customImpressionUrl||a.data.feedback)&&(a.isSendImpression=!0,i.sendImpressionPoint(a.data.customImpressionUrl||a.data.feedback,a.data.adidx,a.data.extra,a.data),a.triggerEvent("sendimpressionend",a.data.customImpressionUrl||a.data.feedback))}}}))},e.onScroll(this.__scroll),setTimeout((function(){a.__scroll()}),10)},moved:function(){},detached:function(){e.offScroll(this.__scroll)}});
},{isPage:false,isComponent:true,currentFile:'zhenguo/components/midas/index.js'});require("zhenguo/components/midas/index.js");