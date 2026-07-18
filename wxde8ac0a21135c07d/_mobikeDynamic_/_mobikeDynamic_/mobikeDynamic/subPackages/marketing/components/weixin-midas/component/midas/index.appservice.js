$gwx37_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx37_XC_53 || [];
function gz$gwx37_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx37_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx37_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx37_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'midas-wraper'])
})(__WXML_GLOBAL__.ops_cached.$gwx37_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx37_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx37_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx37_XC_53=true;
var x=['./mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx37_XC_53_1()
var hO9=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var oP9=_n('slot')
_(hO9,oP9)
_(r,hO9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx37_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx37_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.wxml'] = [$gwx37_XC_53, './mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.wxml'];else __wxAppCode__['mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.wxml'] = $gwx37_XC_53( './mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.wxml' );
	;__wxRoute = "mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index";__wxRouteBegin = true;__wxAppCurrentFile__="mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.js";define("mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../../npm/@bike/mozzy-pt/dist/mozzy.pt.js").wx,t=require("./event.js"),e=require("./emitter.js"),i=require("./enum.js");Component({externalClasses:["my-midas-class"],properties:{env:{type:String,value:i.ENV.PRODUCT},serverType:{type:String,value:i.SERVER_TYPE.DIANPING},ishttps:{type:Boolean,value:!0},sendLoadPoint:{type:Boolean,value:!1},sendImpressionPoint:{type:Boolean,value:!0},sendReachPoint:{type:Boolean,value:!1},adidx:{type:String,value:""},feedback:{type:String,value:"",observer:"_feedbackChange"},customImpressionUrl:{type:String,value:""},customClickUrl:{type:String,value:""},extra:{type:String,value:""},callbackParams:{type:String,value:""},jumpLink:{type:String,value:""},paddingTop:{type:String,value:""},paddingRight:{type:String,value:""},paddingBottom:{type:String,value:""},paddingLeft:{type:String,value:""}},data:{},methods:{onClick:function(){var t=this,i=function(){t.triggerEvent("clickend",t.data.callbackParams),t.data.jumpLink&&a.navigateTo({url:t.data.jumpLink,success:function(){t.data.sendReachPoint&&t.data.feedback&&e.sendReachPoint(t.data.feedback,t.data.adidx,t.data.extra,t.data)},fail:function(i){i&&i.errMsg&&(i.errMsg.indexOf("webview count limit exceed")>-1||i.errMsg.indexOf("page limit")>-1)&&a.redirectTo({url:t.data.jumpLink,success:function(){t.data.sendReachPoint&&t.data.feedback&&e.sendReachPoint(t.data.feedback,t.data.adidx,t.data.extra,t.data)}})}})};(t.data.customClickUrl||t.data.feedback)&&e.sendClickPoint(t.data.customClickUrl||this.data.feedback,this.data.adidx,this.data.extra,t.data).then(i).catch(i)},_feedbackChange:function(a,t){a&&a!==t&&(this.isSendImpression=!1,this.isSendLoadPoint=!1,this.data.sendLoadPoint&&!this.isSendLoadPoint&&this.data.feedback&&(this.isSendLoadPoint=!0,e.sendLoadPoint(this.data.feedback,this.data.adidx,this.data.extra,this.data)))}},created:function(){this.isSendLoadPoint=!1,this.isSendImpression=!1},attached:function(){},ready:function(){var a,i,d,n,s,o,r,c,l=this;this.data.sendLoadPoint&&!l.isSendLoadPoint&&l.data.feedback&&(l.isSendLoadPoint=!0,e.sendLoadPoint(this.data.feedback,this.data.adidx,this.data.extra,l.data)),null!==(a=l.createSelectorQuery)&&void 0!==a&&a.call(l)&&((i=l.createSelectorQuery()).selectViewport().fields({size:!0}),d=i.select(".midas-wraper"),n=d.boundingClientRect(),s=this.data.paddingTop&&parseFloat(this.data.paddingTop)||0,o=this.data.paddingRight&&parseFloat(this.data.paddingRight)||0,r=this.data.paddingBottom&&parseFloat(this.data.paddingBottom)||0,c=this.data.paddingLeft&&parseFloat(this.data.paddingLeft)||0,this.__scroll=function(){l.data.sendImpressionPoint&&!l.isSendImpression&&n.exec((function(a){var t,i,d,n;l.isSendImpression||(t=a[0],(i=a[1])&&t&&(d=i.top<t.height-r&&i.bottom>0+s,n=i.left<t.width-o&&i.right>0+c,d&&n&&(l.data.customImpressionUrl||l.data.feedback)&&(l.isSendImpression=!0,e.sendImpressionPoint(l.data.customImpressionUrl||l.data.feedback,l.data.adidx,l.data.extra,l.data),l.triggerEvent("sendimpressionend",l.data.customImpressionUrl||l.data.feedback))))}))},t.onScroll(this.__scroll),setTimeout((function(){l.__scroll()}),10))},moved:function(){},detached:function(){t.offScroll(this.__scroll)}});
},{isPage:false,isComponent:true,currentFile:'mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.js'});require("mobikeDynamic/subPackages/marketing/components/weixin-midas/component/midas/index.js");