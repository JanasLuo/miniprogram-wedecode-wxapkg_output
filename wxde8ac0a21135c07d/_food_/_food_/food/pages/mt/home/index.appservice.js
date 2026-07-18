$gwx53_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx53_XC_39 || [];
function gz$gwx53_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx53_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx53_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx53_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx53_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx53_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx53_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx53_XC_39=true;
var x=['./food/pages/mt/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx53_XC_39_1()
var o0O=_v()
_(r,o0O)
if(_oz(z,0,e,s,gg)){o0O.wxVkey=1
}
var cAP=_v()
_(r,cAP)
if(_oz(z,1,e,s,gg)){cAP.wxVkey=1
}
o0O.wxXCkey=1
cAP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx53_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx53_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['food/pages/mt/home/index.wxml'] = [$gwx53_XC_39, './food/pages/mt/home/index.wxml'];else __wxAppCode__['food/pages/mt/home/index.wxml'] = $gwx53_XC_39( './food/pages/mt/home/index.wxml' );
	;__wxRoute = "food/pages/mt/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="food/pages/mt/home/index.js";define("food/pages/mt/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../../npm/@mtfe/mt-weapp-url/url.js"),o=require("../../../../npm/@mtfe/mt-weapp-city/index.js"),r=require("../../../common/index.js"),i=require("../../../fw/core/index.js"),a=["title","share","weburl","f_token","f_openId","f_wxUserInfo","f_utm","f_code","f_userId","f_ci","f_pos","login_share","app_version","f_finger","f_onShowReload","f_platform","lch","f_locCi"],s=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("food",{privacyMode:!0}),c=getApp(),u="1",l="0",d=function(e){return"".concat(e)===u},f=function(e){return"".concat(e)===l},h=Promise.allSettled?Promise.allSettled.bind(Promise):function(e){return Promise.all(e.map((function(e){return e.then((function(e){return{status:"fulfilled",value:e}}),(function(e){return{status:"rejected",reason:e}}))})))};(0,i.MsPage)({data:{$_fw:{pageName:"food-channel-h5"},url:"https%3A%2F%2Fawp.meituan.com%2Fdfe%2Fbiz-cross-food-channel%2Fweb%2Findex.html",showWebview:!1,canIUseWebView:s.canIUse("web-view",!1),isEventRegister:!1,pinnedDealGroupId:null},onLoad:function(e){this.handleUrlOptions(e)},onShow:function(){var e=(this.options||{}).f_token;!c.globalData.token&&this.isDenyLogin&&"1"===e&&((getCurrentPages()||[]).length>=2?s.navigateBack():c.login())},handleUrlOptions:function(e){e.weburl||(e.weburl=this.data.url);var t;if(t=Object.keys(e).reduce((function(t,n){return t[n]=decodeURIComponent(e[n]),t}),{}),e.barcol||e.barfcol){var n=e.barfcol?"#".concat(e.barfcol):"#000000",o=e.barcol?"#".concat(e.barcol):"#ffffff";s.setNavigationBarColor({frontColor:n,backgroundColor:o})}1===e.noshare&&setTimeout((function(){return s.hideShareMenu()}),100),this.options=t,this.updateData(e).catch((function(e){console.error("food-home-channel parse error: ",e)})),this.$_fw.metricReport("food-home-channel-h5OrWx-count",1)},webLoadError:function(e){try{var t=e&&e.detail||{},n=t.url,o=t.errMsg,r=void 0===o?"no errMsg":o;r="".concat(n||(n="unknown domain"),": ").concat(r);var i={};try{var a=(getCurrentPages()||[]).map((function(e){return e&&e.route?e.route:""})),s=a.length-2;Object.assign(i,{routes:a,prevRoute:s>=0&&a[s]?a[s]:"",scene:c&&c.globalData&&c.globalData.scene?c.globalData.scene:""}),this.$_fw.errorReport("meishi-home-webview-error",r,{tags:i})}catch(e){console.warn(e)}}catch(e){this.$_fw.errorReport("meishi-home-webview-error",e)}},updateData:function(e){var t=this,n=e.needForm,o=void 0!==n&&n;return(e.forceLogin?c.login():Promise.resolve()).then().then((function(){return t.parseOptions(e)})).then((function(e){return console.log("url",e),t.setData({needForm:o,url:e,showWebview:!o}),e})).catch((function(e){console.log("error\n",e),t.$_fw.errorReport("meishi-home-h5-updateData",e)}))},onShareAppMessage:function(){if(this.shareParam)return this.shareParam},setShareParam:function(e){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.options||{};if(e){if("never"===e)return void s.hideShareMenu();var o=t({},e);o.path||(o.path="/".concat(this.route||this.__route__,"?").concat(Object.keys(n).map((function(e){return"".concat(e,"=").concat(encodeURIComponent(n[e]))})).join("&"))),o.title||(o.title=this.title),this.shareParam=o}},parseOptions:function(t){var i=this,u=t||{},l=u.title,p=u.share,m=u.weburl,g=u.f_token,_=void 0===g?0:g,I=u.f_openId,v=u.f_wxUserInfo,b=void 0===v?0:v,w=u.f_utm,y=(u.f_code,u.f_userId),j=u.f_ci,O=void 0===j?1:j,D=u.f_pos,k=void 0===D?0:D,x=u.login_share,C=u.app_version,P=u.f_finger,S=u.f_onShowReload,R=u.f_platform,U=u.lch,q=u.f_locCi,L=void 0===q?1:q,M=e(u,a);l&&(this.title=l,s.setNavigationBarTitle({title:l})),U&&r.lx.setLch&&r.lx.setLch(U),this.setShareParam(p);var W,F=m&&-1===m.indexOf("https://")?decodeURIComponent(m):m,G=(0,n.urlParse)(F),$=c.globalData,A=[],T={};G.query.uuid||(T.uuid=$.openId,T.openIdCipher=$.openIdCipher,T.uuid&&T.openIdCipher||(null!==(W=c.accountSDK)&&void 0!==W&&W.getWxIds?A.push(c.accountSDK.getWxIds().then((function(e){var t=e.openId,n=e.openIdCipher;T.uuid=t,T.openIdCipher=n}))):A.push(new Promise((function(e,t){c.getOpenId((function(t){T.uuid=t,e()}),t)})))));this.data.pinnedDealGroupId&&(T.pinnedDealGroupId=this.data.pinnedDealGroupId,this.setData({pinnedDealGroupId:null})),S&&(this.f_onShowReload=S),d(x)&&!$.token&&setTimeout((function(){return s.hideShareMenu()}),100),d(_)||d(y)?(this.isDenyLogin=!0,A.push(c.login().then((function(){d(_)&&(T.token=$.token),d(y)&&(T.userId=$.userId,T.userid=$.userId)})))):(f(_)||f(y))&&A.push(c.getAuthInfo().then((function(){f(_)&&$.token&&(T.token=$.token),f(y)&&$.userId&&(T.userId=$.userId,T.userid=$.userId)}))),d(I)?(T.openId=$.openId,T.openId||A.push(new Promise((function(e,t){c.getOpenId((function(t){T.openId=t,e()}),t)})))):f(I)&&(T.openId=$.openId);var E=$.userInfo&&$.userInfo.userInfo;if(f(b)&&Object.assign(T,E),d(w)){var B=r.lx.get("utm");B&&Object.assign(T,B)}var K=c.globalData.cityInfo;d(O)?A.push(c.getCityInfo({useIpGeo:!0}).then((function(e){Object.assign(T,{cityId:e.id,cityid:e.id,ci:e.id})}))):f(O)&&K&&Object.assign(T,{cityId:K.id,cityid:K.id,ci:K.id}),d(L)&&A.push((0,o.getLocalCity)().then((function(e){Object.assign(T,{locCityId:e.id})}))),(d(P)||f(P))&&A.push(new Promise((function(e,t){c.finger.then((function(t){return e(t.finger.d())})).catch((function(e){return t(e)}))})).then((function(e){Object.assign(T,{finger:e})})));var N=c.globalData.location;if(d(k)?A.push((0,o.getMarsLocation)({useIpGeo:!0,latest:!0,_mt:{sceneToken:"dd-b23fcf228ddaf850"}}).then((function(e){Object.assign(T,{lat:e.latitude,lng:e.longitude})}))):f(k)&&N&&Object.assign(T,{lat:N.latitude,lng:N.longitude}),T.mina_name="mt-weapp",(d(C)||f(C))&&(T.app_version=c.version),d(R)||f(R))try{var z=s.getSystemInfoSync();z&&z.platform&&(T.platform=z.platform)}catch(e){this.$_fw.errorReport("meishi-home-h5-getSystemInfoSync",e)}return h(A).then((function(){T.__lxsdk_params=r.lx.setURLEnv({withEnvKeys:["ch","net","ct"]})})).then((function(){Object.assign(T,M),Object.assign(G.query,T);var e=G.format();return e=e.replace(encodeURIComponent(T.__lxsdk_params),T.__lxsdk_params),console.log("打开h5页：".concat(e)),e})).catch((function(e){Object.assign(T,M),Object.assign(G.query,T);var t=G.format();return t=t.replace(encodeURIComponent(T.__lxsdk_params),T.__lxsdk_params),console.log("打开h5页：".concat(t)),i.$_fw.errorReport("meishi-home-h5-parseOptions",e),t}))},getMessage:function(e){var t=this,n=e.detail.data;Array.isArray(n)&&n.forEach((function(e){if(console.log("item",e),"share"===e.type&&(t.shareParam=e.data),"refesh"===e.type){t.setData({showWebview:!1});var n=setTimeout((function(){t.setData({showWebview:!0}),n&&clearTimeout(n)}),1e3)}}))}});
},{isPage:true,isComponent:true,currentFile:'food/pages/mt/home/index.js'});require("food/pages/mt/home/index.js");