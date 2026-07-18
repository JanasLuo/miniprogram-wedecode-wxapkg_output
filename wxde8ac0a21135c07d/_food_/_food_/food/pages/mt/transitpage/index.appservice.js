$gwx53_XC_134=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_134 || [];
function gz$gwx53_XC_134_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_134_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_134_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_134_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'errorText']])
Z([3,'error-content'])
Z([3,'error-icon db'])
Z([3,'https://p0.meituan.net/travelcube/219fb3528e2b34c640f358ebb62a80ed3028.png'])
Z([[7],[3,'needRetry']])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_134_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_134_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_134=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_134=true;
var x=['./food/pages/mt/transitpage/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_134_1()
var b7JB=_v()
_(r,b7JB)
if(_oz(z,0,e,s,gg)){b7JB.wxVkey=1
var o8JB=_n('view')
_rz(z,o8JB,'class',1,e,s,gg)
var o0JB=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(o8JB,o0JB)
var x9JB=_v()
_(o8JB,x9JB)
if(_oz(z,4,e,s,gg)){x9JB.wxVkey=1
}
x9JB.wxXCkey=1
_(b7JB,o8JB)
}
b7JB.wxXCkey=1
b7JB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_134";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_134();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/transitpage/index.wxml'] = [$gwx53_XC_134, './food/pages/mt/transitpage/index.wxml'];else __wxAppCode__['food/pages/mt/transitpage/index.wxml'] = $gwx53_XC_134( './food/pages/mt/transitpage/index.wxml' );
	;__wxRoute = "food/pages/mt/transitpage/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/transitpage/index.js";define("food/pages/mt/transitpage/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../../npm/@mtfe/mt-weapp-url/url.js"),i=require("../../../../npm/@dp/owl-wxapp/es6/index.js"),n=require("../../../common/index.js"),a=require("../../../fw/core/index.js"),s=e(require("../../../conf/config.js")),c=require("./constanst"),d=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),l=require("../../../../npm/@mtfe/mt-weapp-city/index.js").getCityInfo;(0,a.MsPage)({$_fw:{pageName:"transitPage"},data:{errorText:"",needRetry:!1},useRebateApi:!1,from:"",codePlatform:!1,onLoad:function(e){var r=e||{},o=r.q,i=r.scancode_time,a=r.useRebateApi,s=r.from,d=r.codePlatform;this.useRebateApi=a,this.from=s,this.codePlatform=d,this.onLoadTime=Date.now(),(0,n.owlPvMetricReport)(c.transitPageReportKey.pv),o?(this.setPath(),i&&(this.scancodeTime=i*c.MILLISECONDS_A_SECOND,this.addPoint(3,this.onLoadTime-this.scancodeTime)),t=getApp()||{},this.init()):this.showErrorText(c.ERROR_TIPS.NO_QUERY)},setPath:function(){this.pagePath=this.is||this.route||this.__route__||""},init:function(){var e=this;this.showLoading();var r=this;(t.login?t.login((function(){}),(function(){}),{sessionEvent:{naviBack:function(){((getApp()||{}).globalData||{}).token||r.showErrorText(c.ERROR_TIPS.LOGIN,!0)}}}):Promise.resolve()).then((function(){return e.loginTime=Date.now(),e.getParams()})).then((function(t){return e.getMiniProgramUrl(t)})).catch((function(t){e.showErrorText(c.ERROR_TIPS.NETWORK),(0,n.errorReport)("food-transitpage-init-error",t,{level:n.OWL_ERROR_LEVEL.INFO})}))},showLoading:function(){var t=!(arguments.length>0&&void 0!==arguments[0])||arguments[0];d[t?"showLoading":"hideLoading"]()},getMiniProgramUrl:function(t){var e=this,r="";r=this.codePlatform?"".concat(s.default.QRCODE_PLATFORM).concat(s.default.API.QRCODE_PLATFORM_REBATE):this.useRebateApi?"".concat(s.default.API_MOBILE).concat(s.default.API.OFFLINE_CUSTOMER_QRCODE_REBATE):"".concat(s.default.MOBILENECT_WEB_DOMAIN).concat(s.default.API.OFFLINE_CUSTOMER_QRCODE),console.log("[getMiniProgramUrl]",{params:t,reqUrl:r}),n.commonUtil.request({url:r,data:t}).then((function(){var o=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};e.showLoading(!1);var i=o||{},a=i.data,s=i.msg,d=void 0===s?"":s,l=i.success,u=void 0===l?0:l,g=a||{},h=g.url,R=g.utmSource;if(!h)return(0,n.metricReport)(c.transitPageReportKey.getUrlByCode,0,{msg:d,reqUrl:r}),e.handlerError(d,u),void(0,n.errorReport)("[transitpage]getminiprogramurl-fail",o,{level:n.OWL_ERROR_LEVEL.ERROR,tags:{params:t,reqUrl:r,res:o}});e.goPage(h,R),(0,n.metricReport)(c.transitPageReportKey.getUrlByCode,1,{reqUrl:r})})).catch((function(o){(0,n.metricReport)(c.transitPageReportKey.getUrlByCode,0,{reqUrl:r}),e.showErrorText(c.ERROR_TIPS.NETWORK,!0),(0,n.errorReport)("[transitpage]getminiprogramurl-fail",o,{level:n.OWL_ERROR_LEVEL.ERROR,tags:{params:t,reqUrl:r}})}))},handlerError:function(t,e){var r=9===e;this.showErrorText(r?c.ERROR_TIPS.LOGIN:t,r)},getCode:function(){var t;if(this.code)return this.code;var e=(this.options||{}).q,r=decodeURIComponent(e),i=((0,o.urlParse)(r)||{}).query,n=null!==(t=this.codePlatform?i.q:i.code)&&void 0!==t?t:"";return this.code=n,n},getCityInfo:function(){var e=((t||{}).globalData||{}).cityInfo||{},r=e.id,o=e.lat,i=e.lng;return new Promise((function(t){if(r&&o&&i)return t({id:r,lat:o,lng:i});l({useIpGeo:!0}).then((function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t(e)})).catch((function(e){(0,n.errorReport)("transitpage-cityinfo-fail",e,{level:n.OWL_ERROR_LEVEL.INFO}),t({})}))}))},getParams:function(){var e=(t||{}).globalData||{},r=e.openId,o=void 0===r?"":r,i=e.unionId,n={mina_name:"meituan-wxapp",uuid:o,unionId:void 0===i?"":i,lat:"",lng:"",offlinecode:this.getCode(),from:"mtwxmp"===this.from?"wx_spring_promotion":null};return this.getCityInfo().then((function(t){return n.cityid=t.id||1,n.lat=t.lat||"",n.lng=t.lng||"",n}))},showErrorText:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:c.ERROR_TIPS.SYSTEM,e=arguments.length>1&&void 0!==arguments[1]&&arguments[1];this.setData({errorText:t,needRetry:e}),this.showLoading(!1),(0,n.errorReport)(c.transitPageReportKey.errorTip,{},{tags:{text:t,code:this.getCode()},level:n.OWL_ERROR_LEVEL.INFO})},addPoint:function(t,e){i.owl.pageSpeed.addPoint({position:t,duration:e},this.pagePath)},onUnload:function(){i.owl.pageSpeed.report()},getTargetPage:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return t?t.split("?")[0]:t},goPage:function(t,e){if(t){this.sendPoint();var r=this.getTargetPage(t),o=c.pagePathNameMap[r]||r;this.setLxData(e),setTimeout((function(){n.commonUtil.gotoPage(t,!0,{fail:function(){(0,n.metricReport)(c.transitPageReportKey.jumpRatio,0,{targetPage:o})},success:function(){(0,n.metricReport)(c.transitPageReportKey.jumpRatio,1,{targetPage:o})}})}),500)}},sendPoint:function(){var t=Date.now();this.addPoint(4,t-this.onLoadTime),this.addPoint(5,t-this.loginTime),this.scancodeTime&&this.addPoint(6,t-this.scancodeTime)},setLxData:function(t){if(n.lx&&(n.lx.setLch("mhqgb0Lf_viFcLzB8fAaRkczA"),t)){var e=n.lx.get("utm")||{};n.lx.setUTM(r(r({},e),{},{utm_source:t}))}}});
},{isPage:true,isComponent:true,currentFile:'food/pages/mt/transitpage/index.js'});require("food/pages/mt/transitpage/index.js");