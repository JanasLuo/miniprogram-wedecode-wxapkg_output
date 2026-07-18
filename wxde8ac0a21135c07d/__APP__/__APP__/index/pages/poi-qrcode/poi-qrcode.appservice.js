$gwx_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_37 || [];
function gz$gwx_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_37=true;
var x=['./index/pages/poi-qrcode/poi-qrcode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_37_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/poi-qrcode/poi-qrcode.wxml'] = [$gwx_XC_37, './index/pages/poi-qrcode/poi-qrcode.wxml'];else __wxAppCode__['index/pages/poi-qrcode/poi-qrcode.wxml'] = $gwx_XC_37( './index/pages/poi-qrcode/poi-qrcode.wxml' );
	;__wxRoute = "index/pages/poi-qrcode/poi-qrcode";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/poi-qrcode/poi-qrcode.js";define("index/pages/poi-qrcode/poi-qrcode.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/slicedToArray"),t=require("../../../utils/util.js"),r=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),a=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,o=require("../../../utils/lx.js"),c=getApp(),n="https://i.meituan.com/platform/qr/query";a({data:{},onLoad:function(a){var i={},s=decodeURIComponent(a.q||"");if(0!==s.indexOf("https://i.meituan.com/platform/qr/original")){var l="",u=[];0===s.indexOf("http://test.i.meituan.com/platform/qr/r")?(u=s.replace("http://test.i.meituan.com/platform/qr/r","").split("?"),n="https://test.i.meituan.com/platform/qr/query"):0===s.indexOf("https://test.i.meituan.com/platform/qr/r")?(u=s.replace("https://test.i.meituan.com/platform/qr/r","").split("?"),n="https://test.i.meituan.com/platform/qr/query"):0===s.indexOf("https://i.meituan.com/platform/qr/r")&&(u=s.replace("https://i.meituan.com/platform/qr/r","").split("?")),l=u&&u.length>0?u[1]:"",console.log("url-----------",s,l),l&&l.split("&").forEach((function(t){var r=t.split("="),a=e(r,2),o=a[0],c=a[1];i[o]=c})),i.secretKey&&(0,t.request)(n,{query:{secretKey:i.secretKey}}).then((function(e){var t=e.data;if(!t||null==t.data||t.data.error)r.showModal({title:"未绑定店铺",content:"请使用美团 APP 扫码，然后绑定店铺",showCancel:!1,success:function(e){e.confirm&&r.switchTab({url:"/index/pages/mt/mt"})}});else{var a=t.data,n=a.poiId,s=void 0===n?"":n,l=a.channelParam,u=void 0===l?"":l,d=a.createType,m=void 0===d?0:d,p=a.bindUrl,f=void 0===p?"":p,h=a.redirectUrl,q=void 0===h?"/index/pages/mt/mt":h;try{var v=o.get("utm")||{};v.utm_source=u,o.setUTM(v);var g=c.globalData&&c.globalData.scene;g&&o.set("scene",g)}catch(e){console.error("设置utmsource",e)}if("7004"==t.code&&f)return void r.redirectTo({url:"/index/pages/h5/h5?f_token=1&f_userId=1&weburl=".concat(encodeURIComponent(f))});switch(m){case 0:case 1:case 2:t.data.redirectUrl?r.redirectTo({url:t.data.redirectUrl}):r.redirectTo({url:"/mt/pages/food/poi?id=".concat(s,"&utm_source=").concat(u,"&secretKey=").concat(i.secretKey)});break;case 3:case 4:case 5:r.redirectTo({url:"/dynamic-page/index?scene=health-default-c:caster-app&id=".concat(s,"&utm_source=").concat(u)});break;default:r.redirectTo({url:q})}}}))}else{var d=s.split("?")[1];if(d&&d.split("&").forEach((function(t){var r=t.split("="),a=e(r,2),o=a[0],c=a[1];i[o]=c})),i.channelParam){var m="https://i.meituan.com/awp/hfe/block/fc5055ee57dbaac89caf/70032/index.html?createType=5&channelParam=".concat(i.channelParam);r.redirectTo({url:"/index/pages/h5/h5?weburl=".concat(encodeURIComponent(m),"&f_token=1&f_userId=1")})}}},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'index/pages/poi-qrcode/poi-qrcode.js'});require("index/pages/poi-qrcode/poi-qrcode.js");