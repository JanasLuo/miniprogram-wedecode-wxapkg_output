$gwx_XC_139=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_139 || [];
function gz$gwx_XC_139_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_139_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_139_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_139_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_139_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_139_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_139=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_139=true;
var x=['./pages/outside/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_139_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_139";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_139();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/outside/index.wxml'] = [$gwx_XC_139, './pages/outside/index.wxml'];else __wxAppCode__['pages/outside/index.wxml'] = $gwx_XC_139( './pages/outside/index.wxml' );
	;__wxRoute = "pages/outside/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/outside/index.js";define("pages/outside/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=i(require("../../utils/cache/cacheutil.js")),a=i(require("../../utils/util.js")),n=i(require("../../utils/log.js")),o=i(require("../../utils/aes.js")),r=i(require("../../requests/request.js"));function i(e){return e&&e.__esModule?e:{default:e}}var c=getApp();function s(e){c.globalData.unionid=e,t.default.put(t.default.UNIONID,e,-1)}function u(e){c.globalData.openid=e,t.default.put(t.default.OPENID,e,-1)}Page({data:{},onLoad:function(i){n.default.info(JSON.stringify(e({name:"outside"},i)));var p=this;new Promise((function(e,a){var n=wx.getStorageSync(t.default.OPENID);n&&n.data?(u(n.data),e(n.data)):wx.login({success:function(t){var a={data:{app:"main",jscode:t.code}};r.default.getWxSessionKey(a).then((function(t){s(t.result.unionid),u(t.result.openid),e(t.result.openid)})).catch((function(t){s(0),u(0),e("")}))},fail:function(t){s(0),u(0),e("")}})})).then((function(t){c.ah_stat().Page.init(i),getApp().ah_stat().Event.stat("evt","show","wxapp_pingan_outside_show",i);var r="",s="";i.auto_open_from?"pinganshouxian"===i.auto_open_from&&(r=a.default.setQueryParam(i),s=d("https://vip.autohome.com.cn/member/activate/sxcarwash".concat(r))):(r=a.default.setQueryParam(e(e({},i),{},{showmembertypes:1,stype:"2,20007"})),s=d("https://vip.autohome.com.cn/member/welcome".concat(r)));var u=function(e){var t=wx.getStorageSync("cachekey.userinfo");if(t&&t.data){var a=t.data.session,n=o.default.AES.encrypt(a,o.default.enc.Utf8.parse("_sessionFromMini"),{iv:o.default.enc.Utf8.parse("0000000000000000"),mode:o.default.mode.CBC,padding:o.default.pad.Pkcs7}).toString(),r=encodeURIComponent(n.trim().replace(/[\r\n]/g,""));return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(r,"&returnUrl=").concat(encodeURIComponent(e))}return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&returnUrl=").concat(encodeURIComponent(e))}(s);p.setData({webUrl:u}),n.default.info(JSON.stringify({name:"外部投放页",options:i,sessionUrl:u}))})).catch((function(e){console.error(e),wx.reLaunch({url:"/pages/home/index"})}))}});function d(e){var t=getApp().globalData.openid;return"".concat("https://pay.autohome.com.cn/cashier-wap/setCookie.htm","?type=wxMiniprogram&appId=").concat("wx84dd50b996d3d862","&openId=").concat(t,"&returnUrl=").concat(encodeURIComponent(e))}
},{isPage:true,isComponent:true,currentFile:'pages/outside/index.js'});require("pages/outside/index.js");