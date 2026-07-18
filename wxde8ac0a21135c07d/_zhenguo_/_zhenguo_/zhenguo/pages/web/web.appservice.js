$gwx29_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_74 || [];
function gz$gwx29_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_74=true;
var x=['./zhenguo/pages/web/web.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_74_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/web/web.wxml'] = [$gwx29_XC_74, './zhenguo/pages/web/web.wxml'];else __wxAppCode__['zhenguo/pages/web/web.wxml'] = $gwx29_XC_74( './zhenguo/pages/web/web.wxml' );
	;__wxRoute = "zhenguo/pages/web/web";__wxRouteBegin = true;__wxAppCurrentFile__="zhenguo/pages/web/web.js";define("zhenguo/pages/web/web.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/typeof"),a=require("../../npm/@mtfe/weapp-privacy-api/index.js").default,r=g(require("../../npm/core/qs.js")),n=require("../../npm/consts/app.js"),o=require("../../npm/helpers/public.js"),i=require("../../npm/core/app-utils.js"),s=require("../../core/auth"),p=(e=require("../../npm/helpers/get-app/index.js"))&&e.__esModule?e:{default:e},l=g(require("../../npm/core/wxnan.js")),c=require("../../npm/sdk.js"),u=require("../../core/common-page"),d=require("../../core/hds-redirect-manager"),f=require("../../npm/core/config.js");function h(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return h=function(){return e},e}function g(e){if(e&&e.__esModule)return e;if(null===e||"object"!==t(e)&&"function"!=typeof e)return{default:e};var a=h();if(a&&a.has(e))return a.get(e);var r={},n=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o)){var i=n?Object.getOwnPropertyDescriptor(e,o):null;i&&(i.get||i.set)?Object.defineProperty(r,o,i):r[o]=e[o]}return r.default=e,a&&a.set(e,r),r}function m(){return(m=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e}).apply(this,arguments)}var b=(0,p.default)(),_=[];b.phxUrlMapper.add("fallback-webview",/^https?:\/\/(.+)$/,(function(e,t){return"/zhenguo/pages/web/web"+r.stringify({openUrl:"https://"+t},{addPrefix:!0})}),{priority:9999999}),(0,u.getCommonPage)("web").finalPage({data:{src:""},onLoad:function(e){var t=this,p=this.options=m({},r.wxOptionsToObject(e));this.paf=b.paf.use(p);var c=p.openUrl||p.q&&p.q.replace(/\/\/(minsu|zhenguo)\.meituan\.com\/awp\//,"//i.meituan.com/awp/");if(_=[],(0,o.maybeWxapp)(c))return this._redirectToNative=!0,b.reportError("[P2]-web页面跳转小程序",{level:"info",msg:c}),void a.redirectTo({url:c});n.IS_RELEASE&&(c=(c||"").replace(/^((https?\:)?\/\/)?/i,"https://"));var u=!(0,o.maybeWeb)(c)||(0,o.maybeMTDPWeb)(c)||!n.IS_RELEASE,h=u&&("undefined"===p.phx||"true"===p.phx||"1"===p.phx),g=c&&c.split("?"),v=g[0],I=g.slice(1).join("?"),w=r.parse(I),y=w.phx_wake_up_type&&w.phx_wake_up_source?{phx_wake_up_type:w.phx_wake_up_type,phx_wake_up_source:w.phx_wake_up_source}:{},x=b.stats.phxWakeUp||{},D=b.stats.getUnreliableEffectVals(),k=Number(p.cityId)||Number((l.getStorageSafely("minsu-city")||{}).id)||b.globalData.selectCityId||310100,U=(0,f.getEnvName)(),j=u?m({swimlane:"test"===U?b.globalData.swimlane:void 0,mContext:"test"!==U?b.globalData.mContext:void 0},x,(0,i.getUTMQuery)(),this.getAccountInfo(),{mina_name:b.minaName||"zhenguo-wxapp",mina_version:n.APP_VERSION,uuid:b.stats.uuid,request_client:"miniprogram",adDeliveryId:D.ad_delivery_id,recommendTraceId:D.recommend_trace_id,effectTraceId:D.effect_trace_id,phx_city_id:k,phx_select_city_id:b.globalData.selectCityId||"",phx_select_front_city_id:b.globalData.selectFrontCityId||""}):{},P="";this.needLxParams(v)&&("function"==typeof b.stats.setURLEnv?P=(P=b.stats.setURLEnv())?"__lxsdk_params="+P:P:"function"==typeof b.stats.collectParamsToWeb&&(P=(P=b.stats.collectParamsToWeb())?"__lxsdk_params="+P:P));var q=function(e){void 0===e&&(e={});var a=h?(0,i.getPhxQuery)():{},n=m({},w,j,a,y,e),o=r.stringify(n,{addPrefix:!0});P&&(P=(/^\?/.test(o)?"&":"?")+P);var s=""+v+o+P+(p.noAnchor?"":"#wechat_redirect");b.reportError("访问h5",{level:"info",msg:s}),console.log(s),t.setData({src:s})},O=Promise.resolve({});j.token||"1"!==p.needLogin?j.openId||(O=(0,s.silentLogin)()):O=(0,s.login)(),O.then((function(){Object.assign(j,t.getAccountInfo()),q()})).catch((function(e){var t=b.globalData.openId||b.globalData.userInfo&&b.globalData.userInfo.openId;j.openId=t,j.unionId=b.globalData.unionId||b.globalData.userInfo&&b.globalData.userInfo.unionId,t||b.reportError("openId获取失败",{level:"warn",msg:JSON.stringify(e||{})}),q()})),/\/native\/host-direct-selling$/.test(v)&&(0,d.setHdsLocalStorage)()},getAccountInfo:function(){var e=b.globalData.userInfo||{};return{openId:b.globalData.openId||e.openId,unionId:b.globalData.unionId||e.unionId,user_info:this.getBaseUserInfo(),token:b.globalData.token||e.token||"",userid:e.mtUserId||"",userId:e.mtUserId||""}},getBaseUserInfo:function(){var e=b.globalData.userInfo||{},t=e.openId,a=e.nickName,r=e.avatarUrl;if(e.rawData){var n=JSON.parse(e.rawData)||{};a=n.nickName?n.nickName:a,r=n.avatarUrl?n.avatarUrl:r}return a=a&&a.replace(/[<>]/g,"*"),JSON.stringify({openId:t,nickName:a,avatarUrl:r})},needLxParams:function(e){return!/^(https|http):\/\/cube.meituan.com\//.test(e)},onShow:function(){"1"!==this.options.hideShareMenu&&"undefined"!==this.options.hideShareMenu||a.hideShareMenu();var e="",t="";try{e=b.globalData.openId||b.globalData.userInfo.openId,t=b.globalData.token||b.globalData.userInfo.token}catch(e){}this._redirectToNative||b.stats.moduleClick("b_airbnb_ocpb2md7_mc",{custom:{src:this.data.src,openUrl:this.options.openUrl||this.options.q,openId:e,token:t}})},messageHandler:function(e){var t,a=e.detail,r=a.data||[];_=[];for(var n=0;n<r.length;n++)"share"===(t=r[n]||{}).action&&_.push(t.data);this.paf.resolve({msgData:a},{noBack:!0})},loadHandler:function(){c.metrics.addWebview&&c.metrics.addWebview("load",{url:this.data.src})},errorHandler:function(){c.metrics.addWebview&&c.metrics.addWebview("error",{url:this.data.src})},onShareAppMessage:function(){for(var e=_.length-1;e>=0;e--){_[e].path=/\/pages\/web\/web/.test(_[e].path)||/web-web/.test(_[e].path)?_[e].path:decodeURIComponent(_[e].path);var t=_[e].path;return/^(https?:)?\/\//.test(t)&&(_[e].path=b.phxNavigator.getUrl("web",{},{openUrl:t})),console.log("[share config]",_[e]),_[e]}return{title:"美团民宿",path:b.phxNavigator.getUrl("web",{},m({},this.options,b.stats.phxWakeUp))}}});
},{isPage:true,isComponent:true,currentFile:'zhenguo/pages/web/web.js'});require("zhenguo/pages/web/web.js");