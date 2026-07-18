$gwx91_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx91_XC_6 || [];
function gz$gwx91_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx91_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx91_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx91_XC_6=true;
var x=['./fup-wallet/pages/h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx91_XC_6_1()
var t5D=_v()
_(r,t5D)
if(_oz(z,0,e,s,gg)){t5D.wxVkey=1
}
var e6D=_v()
_(r,e6D)
if(_oz(z,1,e,s,gg)){e6D.wxVkey=1
var b7D=_n('mt-back')
_(e6D,b7D)
}
t5D.wxXCkey=1
e6D.wxXCkey=1
e6D.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx91_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx91_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['fup-wallet/pages/h5/index.wxml'] = [$gwx91_XC_6, './fup-wallet/pages/h5/index.wxml'];else __wxAppCode__['fup-wallet/pages/h5/index.wxml'] = $gwx91_XC_6( './fup-wallet/pages/h5/index.wxml' );
	;__wxRoute = "fup-wallet/pages/h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="fup-wallet/pages/h5/index.js";define("fup-wallet/pages/h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../npm/@mtfe/mt-weapp-url/url.js"),a=["promptContent"],s=["title","share","weburl","f_token","f_openId","f_wxUserInfo","f_utm","f_userId","f_ci","f_pos","login_share","app_version","f_finger","f_onShowReload","f_openIdCipher","lch","appAction","appParam"],u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("fup",{privacyMode:!1}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,p=require("../../../utils/util.js"),d=require("../../../utils/lx.js"),h=require("../../../npm/@mtfe/mt-weapp-city/index.js").getLocation,l=getApp(),f=require("../../../utils/public-report"),g=f.h5Monitor,m=f.STATE,b="1",v="0",I=function(e){return"".concat(e)===b},_=function(e){return"".concat(e)===v},w=p.canIUse;c((e="fup-wallet",{data:{url:"",showWebview:!1,canIUseWebView:w("web-view",!1)},f_onShowReload:null,onShowReloadRenderId:0,originQuery:"",onLoad:function(e){var t=this;if(this.isDenyLogin=!1,e.lch&&d.setLch&&d.setLch(e.lch),this.setShareParam(),this.originQuery=Object.keys(e).map((function(t){return"".concat(t||"","=").concat(e[t]||"")})).join("&"),(e=Object.keys(e).reduce((function(t,n){return t[n]=decodeURIComponent(e[n]),t}),{})).barcol||e.barfcol){var n=e.barfcol?"#"+e.barfcol:"#000000",r=e.barcol?"#"+e.barcol:"#ffffff";u.setNavigationBarColor({frontColor:n,backgroundColor:r})}1==e.noshare&&setTimeout((function(){return u.hideShareMenu()}),100),this.options=e;var o=e,i=o.appAction,a=o.appParam;return this.handleAppAction(i,a),this.updateConfig(e).catch((function(e){console.error("mt-group parse error: ",e)})).then((function(n){var r=e.ad_source,o=void 0===r?"":r,i={custom:{url:n||e.portm_id||e.scene||"null"}};o&&t.setData({ad_source:o}),l.lxPvReport("c_gya2akq1",i)}))},onShow:function(){if(d.clearTag(this),"string"==typeof this.f_onShowReload&&this.data.url&&this.onShowReloadRenderId){var e="".concat("/fup-wallet/pages/h5/index","?").concat(this.originQuery);u.redirectTo({url:e})}this.onShowReloadRenderId++;var t=(this.options||{}).f_token;!l.globalData.token&&this.isDenyLogin&&"0"!==t&&((getCurrentPages()||[]).length>=2?u.navigateBack():l.login())},handleAppAction:function(e,t){try{if("1"===e||"2"===e){if(!t)return;var n=JSON.parse(t)||{},r=n.promptContent,i=o(n,a);this.showEmbeddedMiniProgram(e,r,i)}}catch(e){}},showEmbeddedMiniProgram:function(e,t,n){u.showModal({content:t||"即将离开美团小程序",showCancel:!1,success:function(t){if(t.confirm){var o="release";try{o=u.getAccountInfoSync().miniProgram.envVersion}catch(e){}var i=r({envVersion:o},n);"1"===e&&u.openEmbeddedMiniProgram?u.openEmbeddedMiniProgram(i):u.navigateToMiniProgram(i)}else u.navigateBack()}})},webloaded:function(t){try{(!(t&&t.detail.src&&t.detail.src.includes("mp.weixin.qq.com"))||this.data.url&&this.data.url.includes("mp.weixin.qq.com"))&&g&&g.report("load",m.SUCC,{businessName:e})}catch(e){}},webLoadError:function(t){try{var n=t&&t.detail||{},r=n.url,o=n.errMsg,i="load",a=!1;(o="".concat(r||(r="unknown domain"),": ").concat(o||(o="no errMsg")))&&-1!==o.indexOf("web-view load failed due to not in domain list")&&(i="notInDomainListError",a=!0);var s={businessName:e};try{var u=(getCurrentPages()||[]).map((function(e){return e&&e.route?e.route:""})),c=u.length-2;Object.assign(s,{routes:u,prevRoute:c>=0&&u[c]?u[c]:"",scene:l&&l.globalData&&l.globalData.scene?l.globalData.scene:""})}catch(e){console.error(e)}g.report(i,m.FAIL,s,o,a)}catch(e){}},onShareAppMessage:function(){var e=this.data;if(e.activityId,e.ad_source,e.title,this.shareParam)return this.shareParam.path&&(this.shareParam.path="/fup-wallet/pages/h5/index"),this.shareParam},setShareParam:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.options||{};if(e){if("never"===e)return void u.hideShareMenu();var n=Object.assign({},e);n.path||(n.path="/".concat(this.route||this.__route__,"?").concat(Object.keys(t).map((function(e){return"".concat(e,"=").concat(encodeURIComponent(t[e]))})).join("&"))),n.title||(n.title=this.title),this.shareParam=n}},getWxUserInfo:function(){return Promise.resolve({})},getPortmConfig:function(e){var t=Object.assign({},e),r=t.portm_id,o=t.scene,i=r||o;return i?p.request("https://s3plus.meituan.net/mpoperation/weapp/group/webview/".concat(i)).then((function(e){var r=e&&e.data;return"object"===n(r)?Object.assign(t,r):p.request("https://portal-portm.meituan.com/weapp/group/webview?portm_id=".concat(i)).then((function(e){var n=e&&e.data;return Object.assign(t,n)}))})):Promise.resolve(t)},updateConfig:function(e){var t=this,n=e.needForm,r=void 0!==n&&n;return(e.forceLogin?l.login():Promise.resolve()).then().then((function(){return t.getPortmConfig(e).then((function(e){return t.parseConfig(e)})).then((function(e){return e.length,t.setData({needForm:r,url:e,showWebview:!r}),e}))}))},parseConfig:function(e){var t=e.title,n=e.share,r=e.weburl,a=e.f_token,c=e.f_openId,p=e.f_wxUserInfo,f=e.f_utm,g=e.f_userId,m=e.f_ci,b=e.f_pos,v=e.login_share,w=e.app_version,y=e.f_finger,P=e.f_onShowReload,C=e.f_openIdCipher,j=e.lch,O=(e.appAction,e.appParam,o(e,s));e.hash,t&&(this.title=t,u.setNavigationBarTitle({title:t})),j&&d.setLch&&d.setLch(j),this.setShareParam(n);var q=r&&-1===r.indexOf("https://")?decodeURIComponent(r):r,x=(0,i.urlParse)(q),k=l.globalData,S=[],R={};x.query.uuid||(R.uuid=k.openId,R.uuid||S.push(new Promise((function(e,t){l.getOpenId((function(t){R.uuid=t,e()}),t)})))),P&&(this.f_onShowReload=P),I(v)&&!k.token&&setTimeout((function(){return u.hideShareMenu()}),100),I(a)||I(g)?(this.isDenyLogin=!0,S.push(l.login().then((function(){I(a)&&(R.token=k.token),I(g)&&(R.userId=k.userId,R.userid=k.userId)})))):(_(a)||_(g))&&S.push(l.getAuthInfo().then((function(){_(a)&&k.token&&(R.token=k.token),_(g)&&k.userId&&(R.userId=k.userId,R.userid=k.userId)}))),I(c)?(R.openId=k.openId,R.openId||S.push(new Promise((function(e,t){l.getOpenId((function(t){R.openId=t,e()}),t)})))):_(c)&&(R.openId=k.openId),I(C)?k.openIdCipher?R.openIdCipher=k.openIdCipher:S.push(l.accountSDK.getWxIds().then((function(e){R.openIdCipher=e.openIdCipher}))):_(C)&&k.openIdCipher&&(R.openIdCipher=k.openIdCipher);var M=k.userInfo&&k.userInfo.userInfo;if(I(p)?M?Object.assign(R,M):S.push(this.getWxUserInfo().then((function(e){Object.assign(R,e.userInfo)}))):_(p)&&Object.assign(R,M),I(f)){var D=d.get("utm");D&&Object.assign(R,D)}var L=l.globalData.cityInfo;I(m)?S.push(l.getCityInfo({useIpGeo:!0}).then((function(e){Object.assign(R,{cityId:e.id,cityid:e.id,ci:e.id})}))):_(m)&&L&&Object.assign(R,{cityId:L.id,cityid:L.id,ci:L.id}),(I(y)||_(y))&&S.push(new Promise((function(e,t){l.finger.then((function(t){return e(t.finger.d())})).catch((function(e){return t(e)}))})).then((function(e){Object.assign(R,{finger:e})})));var A=l.globalData.location;return I(b)?S.push(h({useIpGeo:!0,latest:!0}).then((function(e){Object.assign(R,{lat:e.latitude,lng:e.longitude})}))):_(b)&&A&&Object.assign(R,{lat:A.latitude,lng:A.longitude}),R.mina_name="mt-weapp",(I(w)||_(w))&&(R.app_version=l.version),Promise.all(S).then((function(){R.__lxsdk_params=d.setURLEnv({withEnvKeys:["ch","net","ct"]})})).then((function(){delete x.query.__lxsdk_params,delete x.query._lx_tag,delete x.query._lx_ver,Object.assign(R,O),Object.assign(x.query,R);var e=x.format();return e=e.replace(encodeURIComponent(R.__lxsdk_params),R.__lxsdk_params),console.log("打开h5页：".concat(e)),e}))},getMessage:function(e){console.log(e);var n,r=e.detail.data,o=t(r);try{for(o.s();!(n=o.n()).done;){var i=n.value;"share"===i.type&&(this.shareParam=i.data),i.mtlm&&d.setUTM({utm_term:i.mtlm},!0)}}catch(e){o.e(e)}finally{o.f()}}}));
},{isPage:true,isComponent:true,currentFile:'fup-wallet/pages/h5/index.js'});require("fup-wallet/pages/h5/index.js");