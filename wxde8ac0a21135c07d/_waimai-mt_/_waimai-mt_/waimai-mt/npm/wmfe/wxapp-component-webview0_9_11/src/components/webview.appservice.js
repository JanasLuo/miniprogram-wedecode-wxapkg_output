$gwx65_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_63 || [];
function gz$gwx65_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'web-view-component'])
Z([[7],[3,'showSlot']])
Z([3,'before'])
Z([[7],[3,'showWebView']])
Z(z[1])
Z([3,'after'])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_63=true;
var x=['./waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_63_1()
var b1X=_n('view')
_rz(z,b1X,'class',0,e,s,gg)
var o2X=_v()
_(b1X,o2X)
if(_oz(z,1,e,s,gg)){o2X.wxVkey=1
var f5X=_n('slot')
_rz(z,f5X,'name',2,e,s,gg)
_(o2X,f5X)
}
var x3X=_v()
_(b1X,x3X)
if(_oz(z,3,e,s,gg)){x3X.wxVkey=1
}
var o4X=_v()
_(b1X,o4X)
if(_oz(z,4,e,s,gg)){o4X.wxVkey=1
var c6X=_n('slot')
_rz(z,c6X,'name',5,e,s,gg)
_(o4X,c6X)
}
o2X.wxXCkey=1
x3X.wxXCkey=1
o4X.wxXCkey=1
_(r,b1X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.wxml'] = [$gwx65_XC_63, './waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.wxml'];else __wxAppCode__['waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.wxml'] = $gwx65_XC_63( './waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.wxml' );
	;__wxRoute = "waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.js";define("waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/typeof"),t=require("../../../../../mt-app-adaptor.js"),r=t.Component,i=t.wx,a=t.getCurrentPages,n=require("../../../../babel/runtime7_2_0/helpers/interopRequireDefault.js")(require("../../../../babel/runtime7_2_0/helpers/extends.js")),o=function(t,r){if(!r&&t&&t.__esModule)return t;if(null===t||"object"!=e(t)&&"function"!=typeof t)return{default:t};var i=l(r);if(i&&i.has(t))return i.get(t);var a={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in t)if("default"!==o&&Object.prototype.hasOwnProperty.call(t,o)){var s=n?Object.getOwnPropertyDescriptor(t,o):null;s&&(s.get||s.set)?Object.defineProperty(a,o,s):a[o]=t[o]}return a.default=t,i&&i.set(t,a),a}(require("./lib/constant.js")),s=require("./lib/middleware.js");function l(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,r=new WeakMap;return(l=function(e){return e?r:t})(e)}var c=require("../../../wxapp-component-monitor1_0_5/dist/components/index.js").default({project:"takeaway-waimai-wxapp-webview",name:"webview",dev:!1,time:10});r({options:{multipleSlots:!0},properties:{defaultType:{type:String,value:""},wmData:{type:Object,value:o.defaultState,observer:function(){this.data.inited&&this.resolveUrl()}}},data:{showWebView:!1,showSlot:!1,showLoading:!0,inited:!1,url:"",redirectUrl:""},attached:function(){var e=i.getSystemInfoSync().SDKVersion;i.canIUse("web-view")&&(0,s.compareVersion)(e,o.minVersion)>=0||this.setData({showWebView:!1,showSlot:!0})},ready:function(){this.initRedirectUrl(),this.initType(),this.resolveUrl(),this.setData({inited:!0}),i.hideNavigationBarLoading()},moved:function(){},detached:function(){},methods:{initType:function(){var e=this.properties,t=e.wmData,r=e.defaultType;t.type||this.setData({wmData:(0,n.default)({},t,{type:r||o.REDIRECT})})},initRedirectUrl:function(){var e=this.properties.wmData,t=e.env,r=e.redirectUrl;this.setData({redirectUrl:r||(0,s.getDefaultRedirectUrl)(t)})},showLoading:function(){i.showLoading({title:"加载中"})},hideLoading:function(){i.hideLoading()},onMessageWebview:function(e){var t=e.detail;if(this.triggerEvent("onBindMessage",t),t&&t.data){var r={};try{r=t.data[t.data.length-1]||{}}catch(e){}this.resolveShareConfig(r)}},onLoadWebview:function(e){var t=e.detail;this.triggerEvent("onBindLoad",t)},onErrorWebview:function(e){var t=e.detail;this.triggerEvent("onBindError",t)},resolveShareConfig:function(e){var t=e.type;(void 0===t?"":t)===o.SHARE&&i.setStorageSync(o.WEBVIEW_SHARE_CONFIG,JSON.stringify(e))},delayBack:function(e,t){void 0===e&&(e=""),void 0===t&&(t=0),i.showToast({title:e}),setTimeout((function(){i.navigateBack()}),t)},showModle:function(e,t){void 0===t&&(t=""),i.showModal({title:e,content:t})},resolveUrl:function(){var e=this.properties.wmData,t=e.loginData,r=e.baseData,i=e.webviewUrl,l=e.type,u=e.q,d=e.ctype,p=e.wm_ctype,h=this.properties.wmData.queryData;h=h||{};var w=this.data.redirectUrl;if(i&&l){var f=(0,s.decodeUrl)(i);if(f=this.removeQueryParam(f,"wm_ctype"),this.targetUrl){if(this.targetUrl===f)return}else this.targetUrl=f;var v=a()&&a().length?a().length:0,g=o.MAX_PAGE_COUNT-v,m=(0,s.checkValidUrl)(f);m&&(c.addError({sign:"CHECK_URL_VALID",name:"webviewUrl校验错误",message:{errMsg:m,url:i,type:l}},!0),c.onceReport());var y=(0,s.getHash)(f,!0).url,b=t||{};if(l!==o.REDIRECT||b.token||(b=(0,s.getLoginData)()),l===o.DIRECT&&!u)return this.setData({url:(0,s.serialize)(f,r,Object.assign(h,{other:!0,ctype:d,wm_ctype:p,webview_source:u?o.SOURCE_QRCODE:o.SOURCE_NATIVE,page_remain:g})),showWebView:!0,showSlot:!1});var E,_=(0,s.getCommonParam)(b),D=Object.assign({},(0,n.default)({},_,{wm_ctype:p,logindata:b||{},redirecturl:(0,s.serialize)(y,r,Object.assign(h,{other:!0,ctype:d,wm_ctype:p,webview_source:u?o.SOURCE_QRCODE:o.SOURCE_NATIVE,page_remain:g}))}));if(u){var O=(0,s.filterParam)(u,D);E=(0,s.serialize)(i,O,Object.assign(h,{hash:!0,other:!0,ctype:d,webview_source:u?o.SOURCE_QRCODE:o.SOURCE_NATIVE,page_remain:g}))}else D.redirecturl=D.redirecturl+(0,s.getHash)(f,!0).hash,E=D.redirecturl&&-1!==D.redirecturl.indexOf("mp.weixin.qq.com")?D.redirecturl:(0,s.serialize)(l===o.REDIRECT&&w||i,D,{hash:!0});this.setData({url:E,showWebView:!0,showSlot:!1})}},removeQueryParam:function(e,t){var r=new RegExp("&?"+t+"=[^&]*","i");return e.replace(r,"")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.js'});require("waimai-mt/npm/wmfe/wxapp-component-webview0_9_11/src/components/webview.js");