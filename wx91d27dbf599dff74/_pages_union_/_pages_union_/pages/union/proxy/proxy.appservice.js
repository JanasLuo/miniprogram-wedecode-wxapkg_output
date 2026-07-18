$gwx34_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_6 || [];
function gz$gwx34_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_6=true;
var x=['./pages/union/proxy/proxy.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/union/proxy/proxy.wxml'] = [$gwx34_XC_6, './pages/union/proxy/proxy.wxml'];else __wxAppCode__['pages/union/proxy/proxy.wxml'] = $gwx34_XC_6( './pages/union/proxy/proxy.wxml' );
	;__wxRoute = "pages/union/proxy/proxy";__wxRouteBegin = true;__wxAppCurrentFile__="pages/union/proxy/proxy.js";define("pages/union/proxy/proxy.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function o(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(o[n]=e[n]);return o.default=e,o}var n=Object.assign||function(e){for(var o=1;o<arguments.length;o++){var n=arguments[o];for(var t in n)Object.prototype.hasOwnProperty.call(n,t)&&(e[t]=n[t])}return e},t=o(require("../core/common/navigator.js")),r=o(require("../core/common/cookie-v2/cookie.js")),a=e(require("../core/utils/config.js")),i=e(require("../core/utils/zwx")),d=require("../core/common/request/request"),s=o(require("../core/npm_base/storage/index")),u=require("../core/npm_base/cookie/index.js"),c=require("../core/common/fe_report/drasdk.js"),p=void 0;p=requirePlugin("unionBlankPlugin");var l="develop"===(getApp({allowDefault:!0}).env||wx.getAccountInfoSync().miniProgram.envVersion)?"//storage.jd.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/beta/AagX6IzD.json?t="+(new Date).getTime():"//storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/AagX6IzD.json?t="+(new Date).getTime(),g=p,f=g.unionPluginInit,m=g.handleLink,h=null,x="";Page({miniAppId:"wx91d27dbf599dff74",data:{jumpConfig:[]},onLoad:function(e){(0,c.draCustomPerfReport)({path:"pages/union/proxy/proxy"});var o=this;o.initOptions=Object.assign({},e),wx.login({success:function(e){e.code&&(x=e.code)},complete:function(){h=Date.now(),d.request.get(l).then(function(n){var t=n.body,r=void 0===t?{}:t;console.log("----configUrls------,",r.urlArrs),o.setData({jumpConfig:r.urlArrs||[]},function(){o.initProxy(e)})}).catch(function(n){console.log(n),(0,c.draCustomErrorReport)({opId:4,path:"pages/union/proxy/proxy",message:n&&n.message}),o.initProxy(e)})}})},onShow:function(){(0,u.initCookie)();var e=(wx.getEnterOptionsSync||wx.getLaunchOptionsSync||function(){return{}})().referrerInfo||{},o=e&&e.appId||this.miniAppId,n=(this.initOptions||{}).spreadUrl,t=void 0===n?"":n;i.default.pv({pparam:{from:o,spreadurl:t}}),i.default.exposure({eid:"W_jdgwxcx_cpsproxy_onshow",eparam:{from:o,spreadurl:t}}),this.initOptions&&this.execOnShow&&this.initProxy(this.initOptions),this.execOnShow=!0},initProxy:function(e){var o=this;console.log("这里啊",e),"function"==typeof p.setToken&&p.setToken(token),a.default.onLoad(e,p);var d=(wx.getEnterOptionsSync||wx.getLaunchOptionsSync||function(){return{}})().referrerInfo||{},u=e.spreadUrl,l=e.d,g=e.sUrl,v=e.rurl,w=e.loginReturnUrl,I=e.redirectTo,k=e.scene,U=e.customerinfo,y=e.cps_package,C=e.currentShare,_=void 0===C?0:C;if(this.data.originParamUrl=u,f(this),u||l||!I){if(w)return console.warn("【【【1. 中间页参数的loginReturnUrl】】】:"+w),/pages\/my_pages\/accountv2\/index/.test(e.referer)||(w=decodeURIComponent(w)),void(this.doLogin?wx.navigateBack({delta:1,fail:function(){console.log("独立分包啦","失败啦我要返回上一页啦"),t.goto("/pages/index/index",{},"redirectTo")}}):(this.doLogin=!0,wx.showToast({title:"登录中...",icon:"loading",duration:1e4,mask:!0}),a.default.navigate.toLoginReturn(w)));wx.showToast({title:"加载中...",icon:"loading",duration:1e4,mask:!0});var j=null;if(k){var R=(k=decodeURIComponent(k)).split("&");l=l||R[1],j=R[2],U=U||R[0]}if(console.log("【链接参数】: spraedUrl: "+u+", sUrl: "+g+", d: "+l+", cps_package: "+y),!u&&g&&(u=g),!u&&l&&(u=encodeURIComponent("https://u.jd.com/"+decodeURIComponent(l)+(j?"?s="+j:""))),u&&y){var P=decodeURIComponent(u);u=P.indexOf("&e=")>0||P.indexOf("?e=")>0?encodeURIComponent(P.replace(new RegExp("e=([^&]*)","i"),"e="+y)):encodeURIComponent(P+"&e="+y)}if(console.log("【处理后的spreadUrl】: "+u),u=encodeURIComponent(decodeURIComponent(u)),U?s.setItemSync("customerinfo",U):s.removeItem("customerinfo"),this.data.spreadUrl=u,this.data.currentShare=_,this.data.options=e,u){var b=d&&d.appId||"",S={url:u,wxCode:x,jda:r.getCookie("__jda"),pin:r.getCookie("jdpin"),token:a.default.unionToken,wxUnionId:r.getCookie("unionid"),openId:r.getCookie("wxapp_openid"),s:j,sourceAppId:b,jump:a.default.customMethods.isJump()};console.log("-----联盟传参----",S),(0,c.draCustomInitReport)({opId:3,path:"pages/union/proxy/proxy"}),m(S).then(function(e){var r=Date.now(),a=e||{},d=a.linkType,s=a.url;console.log("----返回参数---，",e);var c=r-h;h=r;var p={tu:s,from:b||o.miniAppId,linktype:d,spreadurl:u};i.default.exposure({eparam:n({},p,{expotime:c}),eid:"W_jdgwxcx_cpsproxy_return"}),console.log("spreadUrl解析值: ",e),v?t.goto(decodeURIComponent(v),"redirectTo"):o.handleResponse(e,p)}).catch(a.default.handleError)}}else wx.redirectTo({url:decodeURIComponent(I)})},handleResponse:function(e,o){var t=this,r=e.linkType,d=e.skuId,s=e.url,u=e.tk,c=e.wxUnionId;c&&wx.setStorageSync("union_wx_unionId",c);var p=d,l=(decodeURIComponent(this.data.spreadUrl),function(){var e=Date.now()-h;i.default.exposure({eparam:n({},o,{expotime:e}),eid:"W_jdgwxcx_cpsproxy_redirect"})});switch(r){case 0:a.default.navigate.toUnknownPage(s,u,0,l,t.data.jumpConfig,c,"",t.data.originParamUrl);break;case 1:if(/deal\/confirmorder\/main/.test(s)&&this.data.options.forceItem){a.default.navigate.toUnknownPage(s,void 0,void 0,l);break}if(/pingou_cps\/coupon\/draw_coupon/.test(s)){a.default.navigate.toUnknownPage(s,u,void 0,l);break}if(this.data.options&&this.data.options.forceItem){a.default.navigate.toProductDetail(p,null,s,l);break}a.default.navigate.toProductDetail(p,null,s,l);break;case 2:a.default.navigate.toCommonCoupon({spreadUrl:this.data.spreadUrl,currentShare:this.data.currentShare,url:s,cbFn:l});break;case 3:a.default.navigate.toGiftCoupon({spreadUrl:this.data.spreadUrl,currentShare:this.data.currentShare,url:s,cbFn:l});break;default:a.default.navigate.toUnknownPage(s,u,void 0,l,[],c)}},setUnpl:function(e){wx.setStorageSync("unpl",e),a.default.handleUNPL(e)},setJdv:function(e){e&&a.default.handleJDV(e)},config:a.default,goIndex:function(){t.goto("/pages/index/index")},goNormalItem:function(e,o){var n={sku:e};o&&(n.topLiveId=o),t.goto("/pages/gold/item/pages/detail/index",n,"redirectTo")},getQueryString:function(e,o){var n=new RegExp("(^|&)"+o+"=([^&]*)(&|$)","i"),t=e.substr(1).match(n);return null!=t?unescape(t[2]):""}});
},{isPage:true,isComponent:true,currentFile:'pages/union/proxy/proxy.js'});require("pages/union/proxy/proxy.js");