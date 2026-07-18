/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={"p_./pages/daifu/tools.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./pages/daifu/daifu.wxml']={};
f_['./pages/daifu/daifu.wxml']['priceModule'] =f_['./common/wxs/price.wxs'] || nv_require("p_./common/wxs/price.wxs");
f_['./pages/daifu/daifu.wxml']['priceModule']();
f_['./pages/daifu/daifu.wxml']['tools'] =f_['./pages/daifu/tools.wxs'] || nv_require("p_./pages/daifu/tools.wxs");
f_['./pages/daifu/daifu.wxml']['tools']();

f_['./pages/daifu/tools.wxs'] = nv_require("p_./pages/daifu/tools.wxs");
function np_0(){var nv_module={nv_exports:{}};var nv_timeCalaCache = ({nv_time:'0',nv_hour:'00',nv_minute:'00',nv_second:'00',});function nv_timeFormat(nv_time_sec){if (nv_time_sec == nv_timeCalaCache.nv_time){return(nv_timeCalaCache)};nv_timeCalaCache.nv_time = nv_time_sec;var nv_timeTemp = nv_parseInt(nv_time_sec);nv_timeCalaCache.nv_second = nv_timeTemp % 60 + '';if (nv_timeCalaCache.nv_second.nv_length < 2)nv_timeCalaCache.nv_second = '0' + nv_timeCalaCache.nv_second;;nv_timeTemp = nv_parseInt(nv_timeTemp / 60);nv_timeCalaCache.nv_minute = nv_timeTemp % 60 + '';if (nv_timeCalaCache.nv_minute.nv_length < 2)nv_timeCalaCache.nv_minute = '0' + nv_timeCalaCache.nv_minute;;nv_timeTemp = nv_parseInt(nv_timeTemp / 60);nv_timeCalaCache.nv_hour = nv_timeTemp + '';if (nv_timeCalaCache.nv_hour.nv_length < 2)nv_timeCalaCache.nv_hour = '0' + nv_timeCalaCache.nv_hour;;return(nv_timeCalaCache)};nv_module.nv_exports = ({nv_timeFormat:nv_timeFormat,});return nv_module.nv_exports;}

var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx22();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/daifu/daifu_model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function n(e){if(e&&e.__esModule)return e;var n={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(n[t]=e[t]);return n.default=e,n}function t(e,n){var s=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;(0,r.getCookie)("wxapp_type");return new Promise(function(r,d){a.getLoginPromise().then(function(c){o.get(e,n,{success:function(o){if(o&&0!=Object.keys(o).length)if(13==o.errCode||13==o.errno){if(s>=1)return void d({code:77713,message:"登录失败或用户未授权"});a.doLogin().then(function(){r(t(e,n,++s))},function(e){d({code:e,message:"登录失败或用户未授权"})})}else e==f.view&&o.data&&0!=Object.keys(o).length&&delete(o=i({},o,o.data)).data,r(o);else d({code:-1,message:"抱歉，请求数据出错"})},fail:function(e){var n=e.code,t=e.message;d({code:n,message:t})}})}).catch(function(e){var n=e.code,t=e.message;d({code:n,message:t})})})}Object.defineProperty(exports,"__esModule",{value:!0}),exports.wxPay=exports.confirmOrder=exports.oldConfirmOrder=exports.oldLoadView=exports.loadView=void 0;var i=Object.assign||function(e){for(var n=1;n<arguments.length;n++){var t=arguments[n];for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i])}return e},o=n(require("../../models/pay/pay_request.js")),a=n(require("../../common/login/login.js")),r=require("../../common/cookie-v2/cookie.js"),s=e(require("../../models/pay/btwlog")),d=e(require("@legos/js-security-jdxcx/index.js")),c=require("../../libs/sha256"),p="develop"===getApp().env,u=p?"https://beta-api.m.jd.com/api":"https://api.m.jd.com/api",f={view:u+"?functionId=platDFPay&client=m&clientVersion=1.0.0&appid=platpay-mini",oldView:"https://wq.jd.com/bases/daifu/view",confirm:"https://wq.jd.com/bases/daifu/confirm",wxPay:"https://wq.jd.com/dfpaygw/wxsapay"},l=new d.default({appId:"80f74",debug:!1,preRequest:!1,onSign:function(e){e.code},onRequestTokenRemotely:function(e){e.code,e.message},onRequestToken:function(e){e.code,e.message}});exports.loadView=function(e,n){s.default.payDaifu(null,"daifu-view-entry",{dfid:e,appId:n});var i={dfid:e,appId:p?"applet_4y76tL44_beta":n,source:"mini",action:"view"},o={dfid:e,functionId:"platDFPay",appid:"platpay-mini",loginType:"11",client:"m",clientVersion:"1.0.0",body:JSON.stringify(i)},a={};return a.functionId=o.functionId,a.appid=o.appid,a.client=o.client,a.clientVersion=o.clientVersion,a.body=(0,c.sha256_digest)(o.body).toString(),l.sign(a).then(function(e){return o.h5st=e.h5st,t(f.view,o)})},exports.oldLoadView=function(e){var n={dfid:e,t:Math.random()};return s.default.payDaifu(null,"daifu-oldview-entry",{dfid:e}),t(f.oldView,n)},exports.oldConfirmOrder=function(e){var n={dfid:e,t:Math.random()};return t(f.confirm,n)},exports.confirmOrder=function(e,n){var i={dfid:n,appId:p?"applet_4y76tL44_beta":e,source:"mini",action:"wxPay"},o={functionId:"platDFPay",appid:"platpay-mini",loginType:"11",client:"m",clientVersion:"1.0.0",body:JSON.stringify(i)},a={};return a.functionId=o.functionId,a.appid=o.appid,a.client=o.client,a.clientVersion=o.clientVersion,a.body=(0,c.sha256_digest)(o.body).toString(),l.sign(a).then(function(e){return o.h5st=e.h5st,new Promise(function(e,n){return t(u,o).then(function(t){if(t.code&&"0"==t.code)if(0==t.errno){var i=t.data||{},o=i.nonceStr,a=i.paySign,r=i.signType,s=i.timeStamp;wx.requestPayment({timeStamp:s,nonceStr:o,package:i.package,signType:r,paySign:a,success:function(n){e({payId:n.payId})},fail:function(e){n({code:-1,message:e.errMsg})}})}else n({code:-1,message:t.errorMsg||"支付不可用"});else n(t.code&&"601"==t.code?{code:t.code,message:t.echo||"限流"}:{code:t.code,message:t.echo||"网关接口调用失败"})},function(e){var t=e.code,i=e.message;n({code:t,message:i})})})})},exports.wxPay=function(e){var n={dealId:e,appid:getApp().appId,t:(new Date).getTime()};return new Promise(function(i,o){t(f.wxPay,n).then(function(n){0==n.errno&&n.data?wx.requestPayment({timeStamp:n.data.timeStamp,nonceStr:n.data.nonceStr,package:n.data.package,signType:n.data.signType,paySign:n.data.paySign,success:function(n){i(e)},fail:function(e){o({code:-1,message:e.errMsg})}}):o({code:n.errno,message:n.msg})},function(e){var n=e.code,t=e.message;o({code:n,message:t})})})};
},{isPage:false,isComponent:false,currentFile:'pages/daifu/daifu_model.js'});