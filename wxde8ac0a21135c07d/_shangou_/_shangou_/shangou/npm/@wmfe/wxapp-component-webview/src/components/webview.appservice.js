$gwx56_XC_86=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_86 || [];
function gz$gwx56_XC_86_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_86_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_86_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_86_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'web-view-component'])
Z([[7],[3,'showSlot']])
Z([3,'before'])
Z([[7],[3,'showWebView']])
Z(z[1])
Z([3,'after'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_86_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_86_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_86=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_86=true;
var x=['./shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_86_1()
var lY0=_n('view')
_rz(z,lY0,'class',0,e,s,gg)
var aZ0=_v()
_(lY0,aZ0)
if(_oz(z,1,e,s,gg)){aZ0.wxVkey=1
var b30=_n('slot')
_rz(z,b30,'name',2,e,s,gg)
_(aZ0,b30)
}
var t10=_v()
_(lY0,t10)
if(_oz(z,3,e,s,gg)){t10.wxVkey=1
}
var e20=_v()
_(lY0,e20)
if(_oz(z,4,e,s,gg)){e20.wxVkey=1
var o40=_n('slot')
_rz(z,o40,'name',5,e,s,gg)
_(e20,o40)
}
aZ0.wxXCkey=1
t10.wxXCkey=1
e20.wxXCkey=1
_(r,lY0)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_86";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_86();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'] = [$gwx56_XC_86, './shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'];else __wxAppCode__['shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'] = $gwx56_XC_86( './shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.wxml' );
	;__wxRoute = "shangou/npm/@wmfe/wxapp-component-webview/src/components/webview";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.js";define("shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),i=e(require("./lib/constant.js")),r=require("./lib/middleware.js"),a=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("shangou",{privacyMode:!0}),o=require("../../../wxapp-component-monitor/dist/components/index.js").default({project:"takeaway-waimai-wxapp-webview",name:"webview",dev:!1,time:10});Component({options:{multipleSlots:!0},properties:{wmData:{type:Object,value:i.defaultState,observer:function(){this.data.inited&&this.resolveUrl()}}},data:{showWebView:!1,showSlot:!1,showLoading:!0,inited:!1,url:"",redirectUrl:""},attached:function(){var e=a.getSystemInfoSync().SDKVersion;a.canIUse("web-view")&&(0,r.compareVersion)(e,i.minVersion)>=0||this.setData({showWebView:!1,showSlot:!0})},ready:function(){this.initRedirectUrl(),this.initType(),this.resolveUrl(),this.setData({inited:!0}),a.hideNavigationBarLoading()},moved:function(){},detached:function(){},methods:{initType:function(){var e=this.properties.wmData;e.type||this.setData({wmData:t(t({},e),{},{type:i.REDIRECT})})},initRedirectUrl:function(){var e=this.properties.wmData,t=e.env,i=e.redirectUrl;this.setData({redirectUrl:i||(0,r.getDefaultRedirectUrl)(t)})},showLoading:function(){a.showLoading({title:"加载中"})},hideLoading:function(){a.hideLoading()},onMessageWebview:function(e){var t=e.detail;if(this.triggerEvent("onBindMessage",t),t&&t.data){var i={};try{i=t.data[t.data.length-1]||{}}catch(e){}this.resolveShareConfig(i)}},onLoadWebview:function(e){var t=e.detail;this.triggerEvent("onBindLoad",t)},onErrorWebview:function(e){var t=e.detail;this.triggerEvent("onBindError",t)},resolveShareConfig:function(e){var t=e.type;(void 0===t?"":t)===i.SHARE&&a.setStorageSync(i.WEBVIEW_SHARE_CONFIG,JSON.stringify(e))},delayBack:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;a.showToast({title:e}),setTimeout((function(){a.navigateBack()}),t)},showModle:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";a.showModal({title:e,content:t})},resolveUrl:function(){var e=this.properties.wmData,a=e.loginData,s=e.baseData,n=e.webviewUrl,l=e.type,c=e.q,d=e.ctype,h=this.properties.wmData.queryData;h=h||{};var g=this.data.redirectUrl;if(n&&l){var u=(0,r.decodeUrl)(n);if(console.log("targetUrl",u),console.log("this.targeturl",this.targetUrl),this.targetUrl){if(this.targetUrl===u)return}else this.targetUrl=u;var w=getCurrentPages()&&getCurrentPages().length?getCurrentPages().length:0,v=i.MAX_PAGE_COUNT-w,p=(0,r.checkValidUrl)(u);p&&(o.addError({sign:"CHECK_URL_VALID",name:"webviewUrl校验错误",message:{errMsg:p,url:n,type:l}},!0),o.onceReport(),this.showModle("schema错误提示",p));var m=(0,r.getHash)(u,!0).url,f=a||{};if(l!==i.REDIRECT||f.token||(f=(0,r.getLoginData)()),l===i.DIRECT&&!c)return this.setData({url:(0,r.serialize)(u,s,Object.assign(h,{other:!0,ctype:d,webview_source:c?i.SOURCE_QRCODE:i.SOURCE_NATIVE,page_remain:v})),showWebView:!0,showSlot:!1});var U,E=(0,r.getCommonParam)(f),b=Object.assign({},t(t({},E),{},{logindata:f||{},redirecturl:(0,r.serialize)(m,s,Object.assign(h,{other:!0,ctype:d,webview_source:c?i.SOURCE_QRCODE:i.SOURCE_NATIVE,page_remain:v}))}));if(console.log("type",l),console.log("redirectUrl",g),console.log("webviewUrl",n),console.log("params",b),c){var D=(0,r.filterParam)(c,b);console.log("qrParams",D),U=(0,r.serialize)(n,D,Object.assign(h,{hash:!0,other:!0,ctype:d,webview_source:c?i.SOURCE_QRCODE:i.SOURCE_NATIVE,page_remain:v}))}else b.redirecturl=b.redirecturl+(0,r.getHash)(u,!0).hash,console.log("params.redirectUrl",b.redirecturl),U=(0,r.serialize)(l===i.REDIRECT&&g||n,b,{hash:!0});console.log("finalUrl",U),this.setData({url:U,showWebView:!0,showSlot:!1})}}}});
},{isPage:false,isComponent:true,currentFile:'shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.js'});require("shangou/npm/@wmfe/wxapp-component-webview/src/components/webview.js");