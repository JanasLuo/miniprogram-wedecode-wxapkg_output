$gwx3_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_57 || [];
function gz$gwx3_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_57=true;
var x=['./view/wxpay/h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_57_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/wxpay/h5/index.wxml'] = [$gwx3_XC_57, './view/wxpay/h5/index.wxml'];else __wxAppCode__['view/wxpay/h5/index.wxml'] = $gwx3_XC_57( './view/wxpay/h5/index.wxml' );
	;__wxRoute = "view/wxpay/h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/wxpay/h5/index.js";define("view/wxpay/h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var t=o(require("../../../utils/cache/cacheutil.js")),e=o(require("../../../utils/util.js")),a=o(require("../../../requests/request.js")),n=o(require("../../../utils/aes.js")),r=o(require("../../../utils/log.js"));function o(t){return t&&t.__esModule?t:{default:t}}var i=getApp();function c(e){i.globalData.unionid=e,t.default.put(t.default.UNIONID,e,-1)}function u(e){i.globalData.openid=e,t.default.put(t.default.OPENID,e,-1)}Page({data:{returnUrl:"",webUrl:"",shareData:""},onLoad:function(o){try{o.pvEvent&&getApp().AH_STAT.Event.stat("evt","pv",o.pvEvent),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_h5_pv",{webUrl:o.returnUrl})}catch(t){}var s=this,p=o.test,d=o.returnUrl;p=p||!1,d=decodeURIComponent(d);try{if(d.indexOf("?")>-1){var l=e.default.decryptLink(d);if("https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html"===l.linkUrl){var h=e.default.decryptLink(decodeURIComponent(l.returnUrl));["https://pay.autohome.com.cn/cashier-wap/setCookie.htm","https://testpay.autohome.com.cn/cashier-wap/setCookie.htm"].includes(h.linkUrl)&&(console.error("错误的打开场景，打开此原生页时 returnUrl 不应该带这么多次中转"),d=decodeURIComponent(h.returnUrl),r.default.info(JSON.stringify({name:"错误的打开场景",options:o})))}}}catch(t){console.error(t)}this.data.returnUrl=d,new Promise((function(e,n){var r=wx.getStorageSync(t.default.OPENID);r&&r.data?(u(r.data),e(r.data)):wx.login({success:function(t){var n={data:{app:"main",jscode:t.code}};a.default.getWxSessionKey(n).then((function(t){c(t.result.unionid),u(t.result.openid),e(t.result.openid)})).catch((function(t){c(0),u(0),e("")}))},fail:function(t){c(0),u(0),e("")}})})).then((function(t){i.ah_stat().Page.init(o);var e=p?function(t){var e=getApp().globalData.openid;return"".concat("https://testpay.autohome.com.cn/cashier-wap/setCookie.htm","?type=wxMiniprogram&appId=").concat("wx84dd50b996d3d862","&openId=").concat(e,"&returnUrl=").concat(encodeURIComponent(t))}(d):function(t){var e=getApp().globalData.openid;return"".concat("https://pay.autohome.com.cn/cashier-wap/setCookie.htm","?type=wxMiniprogram&appId=").concat("wx84dd50b996d3d862","&openId=").concat(e,"&returnUrl=").concat(encodeURIComponent(t))}(d);r.default.info(e);var a=function(t){var e=wx.getStorageSync("cachekey.userinfo");if(e&&e.data){var a=e.data.session,r=n.default.AES.encrypt(a,n.default.enc.Utf8.parse("_sessionFromMini"),{iv:n.default.enc.Utf8.parse("0000000000000000"),mode:n.default.mode.CBC,padding:n.default.pad.Pkcs7}).toString(),o=encodeURIComponent(r.trim().replace(/[\r\n]/g,""));return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(o,"&returnUrl=").concat(encodeURIComponent(t))}return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&returnUrl=").concat(encodeURIComponent(t))}(e);s.setData({webUrl:a})})).catch((function(t){console.error(t),wx.reLaunch({url:"/pages/home/index"})}))},getMessageData:function(t){var e=this;try{t.detail.data&&t.detail.data.map((function(t){"makeShareInfo"===t.agreement&&(e.data.shareData=t.data)}))}catch(t){}},onShareAppMessage:function(t){var e=this.data,a=e.returnUrl,n=e.shareData,r="汽车之家",o=a;return this.options.shareReturnUrl&&(o=this.data.returnUrl),n&&(n.title&&(r=n.title),n.imageUrl&&(r=n.imageUrl),n.path&&(o=encodeURIComponent(n.path))),getApp().globalShareAction({title:r,imageUrl:"",path:"/view/wxpay/h5/index?returnUrl=".concat(encodeURIComponent(o))})}});
},{isPage:true,isComponent:true,currentFile:'view/wxpay/h5/index.js'});require("view/wxpay/h5/index.js");