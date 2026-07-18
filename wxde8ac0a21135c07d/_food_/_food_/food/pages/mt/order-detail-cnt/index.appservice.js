$gwx53_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_53 || [];
function gz$gwx53_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoading']])
Z([3,'https://p0.meituan.net/codeman/e017dad44816215310e9319571d6820b1057.png'])
Z([[7],[3,'canIUseWebView']])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_53=true;
var x=['./food/pages/mt/order-detail-cnt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_53_1()
var eZQ=_v()
_(r,eZQ)
if(_oz(z,0,e,s,gg)){eZQ.wxVkey=1
var x3Q=_n('image')
_rz(z,x3Q,'src',1,e,s,gg)
_(eZQ,x3Q)
}
var b1Q=_v()
_(r,b1Q)
if(_oz(z,2,e,s,gg)){b1Q.wxVkey=1
}
var o2Q=_v()
_(r,o2Q)
if(_oz(z,3,e,s,gg)){o2Q.wxVkey=1
}
eZQ.wxXCkey=1
eZQ.wxXCkey=3
b1Q.wxXCkey=1
o2Q.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/order-detail-cnt/index.wxml'] = [$gwx53_XC_53, './food/pages/mt/order-detail-cnt/index.wxml'];else __wxAppCode__['food/pages/mt/order-detail-cnt/index.wxml'] = $gwx53_XC_53( './food/pages/mt/order-detail-cnt/index.wxml' );
	;__wxRoute = "food/pages/mt/order-detail-cnt/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/order-detail-cnt/index.js";define("food/pages/mt/order-detail-cnt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../npm/@mtfe/mt-weapp-city/index.js"),o=require("../../../common/index.js"),i=require("../../../fw/core/index.js"),n=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js"),a=["cityId","locCityId"],s=["userId","token"],d=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),l={sceneToken:"dd-f36a462fbf125d8d"},u=getApp(),c="https://awp.hfe.st.meituan.com/dfe/duo-page/food-order-detail-duo/web/index.html",f="https://awp.meituan.com/dfe/duo-page/food-order-detail-duo/web/index.html",g=n.config&&"test"===n.config.env?c:f,m=(d.getSystemInfoSync()||{}).platform;(0,i.MsPage)({$_fw:{pageName:"food-order-detail-cnt"},shareParams:null,originQuery:{},data:{showWebview:!1,isLoading:!0,webviewUrl:"",canIUseWebView:!!d.canIUse&&d.canIUse("web-view",!1)},onLoad:function(e){var r=this;return e&&e.orderId&&"undefined"!==e.orderId&&"null"!==e.orderId?(this.originQuery=this.handleUrlParams(e),this.originQuery&&this.originQuery.orderId?void(u.globalData&&u.globalData.token?this.onLoadNext(e):u.login((function(){r.onLoadNext(e)}),(function(e){(0,o.errorReport)("deal-order-detail-cnt-onload登录失败",e,{level:"error"}),d.navigateBack()}))):(d.showToast({title:"页面中缺少订单号，查询不到订单，请重新进入",icon:"error",duration:5e3}),void(0,o.errorReport)("新版订详跳链没有orderId1",new Error("新版订详跳链没有orderId1"),{tags:e}))):(d.showToast({title:"页面中缺少订单号，查询不到订单，请重新进入~",icon:"error",duration:5e3}),void(0,o.errorReport)("新版订详跳链没有orderId",new Error("新版订详跳链没有orderId"),{tags:e}))},onShow:function(){},onLoadNext:function(e){var r=this,t=e.weburl;if(t){var i=this.parseQueryWebUrl(t);this.updateWebViewUrl(i)}else this.getPageParams().then((function(e){var t=o.commonUtil.urlCompose(g,e);console.log("deal-order-detail-cnt页面拼接参数的url",t),r.updateWebViewUrl(t)})).catch((function(t){var i=o.commonUtil.urlCompose(g,e);r.updateWebViewUrl(i),(0,o.errorReport)("deal-order-detail-cnt处理跳链参数失败",t)}))},updateWebViewUrl:function(e){this.setData({showWebview:!0,webviewUrl:e})},toggleLoading:function(e){this.setData({isLoading:e})},onShareAppMessage:function(){return this.shareParams},getAsyncParams:function(){var e=u.globalData||{},r=e.mt_localCity,o=e.cityInfo,i=void 0===o?{}:o,n=r&&r.id||"",a=i?i.id:"";return Promise.all([n?Promise.resolve({id:n}):(0,t.getMarsCityInfo)({_mt:l}).catch((function(){})),a?Promise.resolve({id:a}):(0,t.getCityInfo)({_mt:l}).catch((function(){})),(0,t.getMarsLocation)({_mt:l}).catch((function(){})),u.finger.catch((function(){}))])},handleUrlParams:function(e){var t=r({},e);t=Object.keys(e).reduce((function(r,t){return r[t]=decodeURIComponent(e[t]),r}),{});var i=e.barfcol?"#".concat(e.barfcol):"#000000",n=e.barcol?"#".concat(e.barcol):"#f4f4f4";return d.setNavigationBarColor({frontColor:i,backgroundColor:n}),d.setNavigationBarTitle({title:e.title||"订单详情"}),e.lch&&o.lx.setLch&&o.lx.setLch(e.lch),1===e.noshare&&setTimeout((function(){return d.hideShareMenu()}),100),t},getBaseParams:function(){var e=u.globalData||{},t=e.userId,i=void 0===t?"":t,n=e.token,a=void 0===n?"":n,s=e.openId,d=void 0===s?"":s,l=e.sysInfo,c=void 0===l?{}:l,f=e.uuid,g=void 0===f?"":f,p=e.unionId,h=void 0===p?"":p,v=e.openIdCipher,b=void 0===v?"":v,I=o.lx.get("utm")||{},w=(c||{}).platform,y=I.utm_campaign||"",P={programName:"mt",mina_name:"mt-weapp",openId:d,token:a,userId:i,uuid:g,utmMedium:"WEIXINPROGRAM",appVersion:u.version,envPlatform:"wx",platform:w&&"ios"===w.toLowerCase()?"IOS":"ANDROID",uniPlatform:m,expoId:b,utmTerm:y,utmCampaign:y,unionId:h,app_version:u.version},C=r(r({},this.originQuery),P);return console.log("deal-order-detail-cnt-getBaseParams获取的参数",C),C},getPageParams:function(){var t=this,o=this.getBaseParams();return new Promise((function(i){t.getAsyncParams().then((function(n){var s=n[0]||{},d=n[1]||{},l=n[2]||{},u=n[3]||{},c=o.cityId,f=o.locCityId,g=e(o,a),m=r({cityId:d.id||c,locCityId:s.id||f,lat:l.latitude,lng:l.longitude,finger:u.finger&&u.finger.d()},g);i(t.filterQueries(m))})).catch((function(){var e=r({cityId:1,lat:-1,lng:-1},o);i(t.filterQueries(e))}))}))},parseQueryWebUrl:function(t){var i=decodeURIComponent(t).split("?"),n=i[0],a=this.getQueryVariables(i[1]||""),d=a.userId,l=void 0===d?"":d,c=a.token,f=void 0===c?"":c,g=e(a,s),m=u.globalData||{},p=m.userId,h=void 0===p?l:p,v=m.token,b=r({token:void 0===v?f:v,userId:h},g),I=this.filterQueries(b);return o.commonUtil.urlCompose(n,I)},filterQueries:function(e){return Object.keys(e).reduce((function(r,t){return e[t]&&(r[t]=e[t]),r}),{})},getQueryVariables:function(e){if(!e)return{};var r={};return e.split("&").forEach((function(e){var t=e.indexOf("="),o=e.substring(0,t),i=e.substring(t+1);r[o]=decodeURIComponent(i)})),r},getMessage:function(e){if(e&&e.detail){var r=e.detail.data;try{if(Array.isArray(r)){var t=r.filter((function(e){return"groupShare"===e.type&&e.clear})),i=r.filter((function(e){return"groupShare"===e.type&&!e.clear})),n=r.filter((function(e){return"share"===e.type}));if(!i.length&&!n.length)return;if(!t.length)return void(this.shareParams=i.length>0?i[0]:n[0]);this.shareParams=n[0]}}catch(r){d.showToast({title:"分享异常，请稍后重试~",icon:"error",duration:5e3}),(0,o.errorReport)("新版-餐-订单详情-分享数据异常","share-params-error",{category:"jsError",level:"error",tags:e})}}},webLoaded:function(e){var r=this,t=e.detail.src.split("?"),i=this.getQueryVariables(t[1]),n=null==i?void 0:i.openmini,a=null==i?void 0:i.appid,s=null==i?void 0:i.path;"true"===n&&a&&d.navigateToMiniProgram({appId:a,path:s,success:function(e){console.log("跳转成功",e)},fail:function(e){(0,o.errorReport)("新版-餐-订单详情-打开外部微信小程序",e)}}),setTimeout((function(){r.toggleLoading(!1)}),500)},webLoadError:function(e){try{var r=e&&e.detail||{},t=r.url,i=r.errMsg;i="".concat(t||(t="unknown domain"),": ").concat(i||(i="no errMsg"));var n="";i&&-1!==i.indexOf("web-view load failed due to not in domain list")&&(n="notInDomainListError");var a={methodName:n};try{var s=(getCurrentPages()||[]).map((function(e){return e&&e.route?e.route:""})),d=s.length-2;Object.assign(a,{routes:s,prevRoute:d>=0&&s[d]?s[d]:"",scene:u&&u.globalData&&u.globalData.scene?u.globalData.scene:""})}catch(e){console.warn(e)}(0,o.errorReport)("新版-餐-订单详情-webView加载失败",i,{category:"jsError",level:"error",tags:a})}catch(e){}}});
},{isPage:true,isComponent:true,currentFile:'food/pages/mt/order-detail-cnt/index.js'});require("food/pages/mt/order-detail-cnt/index.js");