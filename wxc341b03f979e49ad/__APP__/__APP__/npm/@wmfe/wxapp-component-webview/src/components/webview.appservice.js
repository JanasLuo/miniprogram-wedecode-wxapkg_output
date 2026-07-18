$gwx_XC_96=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_96 || [];
function gz$gwx_XC_96_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_96_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_96_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_96_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'web-view-component'])
Z([[7],[3,'showSlot']])
Z([3,'before'])
Z([[7],[3,'showWebView']])
Z(z[1])
Z([3,'after'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_96_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_96_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_96=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_96=true;
var x=['./npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_96_1()
var o05=_n('view')
_rz(z,o05,'class',0,e,s,gg)
var lA6=_v()
_(o05,lA6)
if(_oz(z,1,e,s,gg)){lA6.wxVkey=1
var eD6=_n('slot')
_rz(z,eD6,'name',2,e,s,gg)
_(lA6,eD6)
}
var aB6=_v()
_(o05,aB6)
if(_oz(z,3,e,s,gg)){aB6.wxVkey=1
}
var tC6=_v()
_(o05,tC6)
if(_oz(z,4,e,s,gg)){tC6.wxVkey=1
var bE6=_n('slot')
_rz(z,bE6,'name',5,e,s,gg)
_(tC6,bE6)
}
lA6.wxXCkey=1
aB6.wxXCkey=1
tC6.wxXCkey=1
_(r,o05)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_96";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_96();	if (__vd_version_info__.delayedGwx) __wxAppCode__['npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'] = [$gwx_XC_96, './npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'];else __wxAppCode__['npm/@wmfe/wxapp-component-webview/src/components/webview.wxml'] = $gwx_XC_96( './npm/@wmfe/wxapp-component-webview/src/components/webview.wxml' );
	;__wxRoute = "npm/@wmfe/wxapp-component-webview/src/components/webview";__wxRouteBegin = true;__wxAppCurrentFile__="npm/@wmfe/wxapp-component-webview/src/components/webview.js";define("npm/@wmfe/wxapp-component-webview/src/components/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=e(require("./lib/constant.js")),i=require("./lib/middleware.js"),a=require("../../../wxapp-component-monitor/dist/components/index.js").default({project:"takeaway-waimai-wxapp-webview",name:"webview",dev:!1,time:10});Component({options:{multipleSlots:!0},properties:{wmData:{type:Object,value:r.defaultState,observer:function(){this.data.inited&&this.resolveUrl()}}},data:{showWebView:!1,showSlot:!1,showLoading:!0,inited:!1,url:"",redirectUrl:""},attached:function(){var e=wx.getSystemInfoSync().SDKVersion;wx.canIUse("web-view")&&(0,i.compareVersion)(e,r.minVersion)>=0||this.setData({showWebView:!1,showSlot:!0})},ready:function(){this.initRedirectUrl(),this.initType(),this.resolveUrl(),this.setData({inited:!0}),wx.hideNavigationBarLoading()},moved:function(){},detached:function(){},methods:{initType:function(){var e=this.properties.wmData;e.type||this.setData({wmData:t(t({},e),{},{type:r.REDIRECT})})},initRedirectUrl:function(){var e=this.properties.wmData,t=e.env,r=e.redirectUrl;this.setData({redirectUrl:r||(0,i.getDefaultRedirectUrl)(t)})},showLoading:function(){wx.showLoading({title:"加载中"})},hideLoading:function(){wx.hideLoading()},onMessageWebview:function(e){var t=e.detail;if(this.triggerEvent("onBindMessage",t),t&&t.data){var r={};try{r=t.data[t.data.length-1]||{}}catch(e){}this.resolveShareConfig(r)}},onLoadWebview:function(e){var t=e.detail;this.triggerEvent("onBindLoad",t)},onErrorWebview:function(e){var t=e.detail;this.triggerEvent("onBindError",t)},resolveShareConfig:function(e){var t=e.type;(void 0===t?"":t)===r.SHARE&&wx.setStorageSync(r.WEBVIEW_SHARE_CONFIG,JSON.stringify(e))},delayBack:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0;wx.showToast({title:e}),setTimeout((function(){wx.navigateBack()}),t)},showModle:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";wx.showModal({title:e,content:t})},resolveUrl:function(){var e=this.properties.wmData,o=e.loginData,s=e.baseData,n=e.webviewUrl,l=e.type,c=e.q,h=e.ctype,d=this.properties.wmData.queryData;d=d||{};var g=this.data.redirectUrl;if(n&&l){var w=(0,i.decodeUrl)(n);if(console.log("targetUrl",w),console.log("this.targeturl",this.targetUrl),this.targetUrl){if(this.targetUrl===w)return}else this.targetUrl=w;var u=getCurrentPages()&&getCurrentPages().length?getCurrentPages().length:0,v=r.MAX_PAGE_COUNT-u,p=(0,i.checkValidUrl)(w);p&&(a.addError({sign:"CHECK_URL_VALID",name:"webviewUrl校验错误",message:{errMsg:p,url:n,type:l}},!0),a.onceReport(),this.showModle("schema错误提示",p));var m=(0,i.getHash)(w,!0).url,f=o||{};if(l!==r.REDIRECT||f.token||(f=(0,i.getLoginData)()),l===r.DIRECT&&!c)return this.setData({url:(0,i.serialize)(w,s,Object.assign(d,{other:!0,ctype:h,webview_source:c?r.SOURCE_QRCODE:r.SOURCE_NATIVE,page_remain:v})),showWebView:!0,showSlot:!1});var U,E=(0,i.getCommonParam)(f),b=Object.assign({},t(t({},E),{},{logindata:f||{},redirecturl:(0,i.serialize)(m,s,Object.assign(d,{other:!0,ctype:h,webview_source:c?r.SOURCE_QRCODE:r.SOURCE_NATIVE,page_remain:v}))}));if(console.log("type",l),console.log("redirectUrl",g),console.log("webviewUrl",n),console.log("params",b),c){var D=(0,i.filterParam)(c,b);console.log("qrParams",D),U=(0,i.serialize)(n,D,Object.assign(d,{hash:!0,other:!0,ctype:h,webview_source:c?r.SOURCE_QRCODE:r.SOURCE_NATIVE,page_remain:v}))}else b.redirecturl=b.redirecturl+(0,i.getHash)(w,!0).hash,console.log("params.redirectUrl",b.redirecturl),U=(0,i.serialize)(l===r.REDIRECT&&g||n,b,{hash:!0});console.log("finalUrl",U),this.setData({url:U,showWebView:!0,showSlot:!1})}}}});
},{isPage:false,isComponent:true,currentFile:'npm/@wmfe/wxapp-component-webview/src/components/webview.js'});require("npm/@wmfe/wxapp-component-webview/src/components/webview.js");