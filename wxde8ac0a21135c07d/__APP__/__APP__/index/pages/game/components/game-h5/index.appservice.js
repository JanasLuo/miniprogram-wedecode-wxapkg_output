$gwx_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_28 || [];
function gz$gwx_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasLogin']])
Z([3,'login'])
Z([3,'widthFix'])
Z([3,'https://p0.meituan.net/travelcube/8605f2a9f5af702e7c64fa109a5803c166625.jpg@80q'])
Z([3,'width: 750rpx;'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_28=true;
var x=['./index/pages/game/components/game-h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_28_1()
var cJK=_v()
_(r,cJK)
if(_oz(z,0,e,s,gg)){cJK.wxVkey=1
}
else{cJK.wxVkey=2
var hKK=_mz(z,'image',['bindtap',1,'mode',1,'src',2,'style',3],[],e,s,gg)
_(cJK,hKK)
}
cJK.wxXCkey=1
cJK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['index/pages/game/components/game-h5/index.wxml'] = [$gwx_XC_28, './index/pages/game/components/game-h5/index.wxml'];else __wxAppCode__['index/pages/game/components/game-h5/index.wxml'] = $gwx_XC_28( './index/pages/game/components/game-h5/index.wxml' );
	;__wxRoute = "index/pages/game/components/game-h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="index/pages/game/components/game-h5/index.js";define("index/pages/game/components/game-h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectWithoutProperties"),t=require("../../../../../@babel/runtime/helpers/typeof"),n=require("../../../../../@babel/runtime/helpers/objectSpread2"),r=require("../../../../../@babel/runtime/helpers/slicedToArray"),o=require("../../../../../npm/@mtfe/mt-weapp-sdks/index.js"),i=["title","weburl","f_token","f_mp_uuid","f_openId","f_wxUserInfo","f_utm","f_userId","login_share","app_version","f_finger","f_openIdCipher"],a=["lxParams"],s=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("index",{privacyMode:!0,monitorMode:!0}),u=getApp(),c=getApp().owl,p="1",f="0",h=function(e){return"".concat(e)===p},l=function(e){return"".concat(e)===f},d="c_group_ctwekdqv",g="b_group_r5f6pnss_mv",m={weburl:"https%3A%2F%2Fgame.meituan.com%2Fchicken%2Fwxapp%3Finner_source%3D10158_ch622",gameName:"Chicken",f_userId:"1",f_token:"1",f_mp_uuid:"1",f_openId:"1",f_openIdCipher:"1"};Component({data:{url:"",hasLogin:!0},hasInit:!1,shareParams:{},startTime:null,pageLifetimes:{show:function(){var e=this;if(o.lxSDK.pageView(d),this.hasInit){var t=this.data.hasLogin,n=this.checkLoginState();t!==n&&this.setData({hasLogin:n},(function(){n&&e.updateConfig(e.options).then((function(){e.startTime=Date.now()})).catch((function(e){return console.error("config parse error: ",e)}))}))}}},attached:function(){var e=this,t=getCurrentPages();t[t.length-1].onShareAppMessage=function(){return e.onShareAppMessage()}},ready:function(){var e=this,t=this.getOptions();if(t.lch&&o.lxSDK.setLch&&o.lxSDK.setLch(t.lch),(t=Object.keys(t).reduce((function(e,n){return e[n]=decodeURIComponent(t[n]),e}),{})).barcol||t.barfcol){var n=t.barfcol?"#".concat(t.barfcol):"#000000",r=t.barcol?"#".concat(t.barcol):"#ffffff";s.setNavigationBarColor({frontColor:n,backgroundColor:r})}1==t.noshare&&setTimeout((function(){return s.hideShareMenu()}),100),this.options=t,this.updateConfig(t).then((function(){e.startTime=Date.now()})).catch((function(e){return console.error("config parse error: ",e)})),this.hasInit=!0},methods:{checkLoginState:function(){return!!(u.globalData||{}).token},login:function(){u.login()},getOptions:function(){var e={};if(u&&u.globalData&&u.globalData.cbt_tabQuery){var t=u.globalData.cbt_tabQuery;u.globalData.cbt_tabQuery="",t.split("&").map((function(t){var n=t&&t.split("=")||[],o=r(n,2),i=o[0],a=o[1];i&&(e[i]=a)}))}var o=getCurrentPages(),i=o[o.length-1],a=i&&i.options||{};return n(n(n({},m),e),a)},getPortmConfig:function(e){var r=n({},e),i=r.portm_id,a=r.scene,s=i||a;return s?o.apiSDK.request({url:"https://s3plus.meituan.net/mpoperation/weapp/group/webview/".concat(s),method:"GET"}).then((function(e){return"object"===t(e)?Object.assign(r,e):o.apiSDK.request({url:"https://portal-portm.meituan.com/weapp/group/webview?portm_id=".concat(s),method:"GET"}).then((function(e){return Object.assign(r,e)}))})):Promise.resolve(r)},updateConfig:function(e){var t=this;return this.getPortmConfig(e).then((function(e){return t.parseConfig(e).then((function(e){t.setData({url:e})}))}))},parseConfig:function(t){var n=t.title,r=t.weburl,a=t.f_token,c=t.f_mp_uuid,p=t.f_openId,f=t.f_wxUserInfo,d=t.f_utm,g=t.f_userId,m=t.login_share,_=t.app_version,b=t.f_finger,I=t.f_openIdCipher,v=e(t,i);n&&(this.title=n,s.setNavigationBarTitle({title:n}));var w=r&&-1===r.indexOf("https://")?decodeURIComponent(r):r,k=o.urlSDK.urlParse(w),x=u.globalData,C=[],D={};k.query.uuid||(D.uuid=x.openId,D.uuid||C.push(new Promise((function(e,t){u.getOpenId((function(t){D.uuid=t,e()}),t)})))),(h(c)||l(c))&&(D.mp_uuid=x.uuid),h(m)&&!x.token&&setTimeout((function(){return s.hideShareMenu()}),100),h(a)||h(g)?C.push(u.login().then((function(){h(a)&&(D.token=x.token),h(g)&&(D.userId=x.userId,D.userid=x.userId)}))):(l(a)||l(g))&&C.push(u.getAuthInfo().then((function(){l(a)&&x.token&&(D.token=x.token),l(g)&&x.userId&&(D.userId=x.userId,D.userid=x.userId)}))),h(p)?(D.openId=x.openId,D.openId||C.push(new Promise((function(e,t){u.getOpenId((function(t){D.openId=t,e()}),t)})))):l(p)&&(D.openId=x.openId),(h(I)||l(I))&&(D.openIdCipher=x.openIdCipher);var y=x.userInfo&&x.userInfo.userInfo;if(h(f)?y?Object.assign(D,y):C.push(this.getWxUserInfo().then((function(e){Object.assign(D,e.userInfo)}))):l(f)&&Object.assign(D,y),h(d)){var S=o.lxSDK.get("utm");S&&Object.assign(D,S)}return(h(b)||l(b))&&C.push(new Promise((function(e,t){u.finger.then((function(t){return e(t.finger.d())})).catch((function(e){return t(e)}))})).then((function(e){Object.assign(D,{finger:e})}))),(h(_)||l(_))&&(D.app_version=u.version),Promise.all(C).then((function(){D.__lxsdk_params=o.lxSDK.setURLEnv({withEnvKeys:["ch","net","ct"]})})).then((function(){Object.assign(D,v,{sourceApp:"wxapp"}),Object.assign(k.query,D);var e=k.format();return e=e.replace(encodeURIComponent(D.__lxsdk_params),D.__lxsdk_params)}))},getWxUserInfo:function(){return Promise.resolve({})},onShareAppMessage:function(){var t=this.shareParams||{},n=t.lxParams,r=e(t,a);return n&&o.lxSDK.moduleView(g,n),r},getMessage:function(e){var t=this;(e.detail.data||[]).forEach((function(e){e&&"share"===e.type&&(t.shareParams=e.data)}))},onPageLoad:function(){if(this.startTime){var e=Date.now()-this.startTime,t=s.getSystemInfoSync(),n=c.newMetric();n.setTags(t||{}),n.setMetric("h5_game_load",e),n.report()}},reportError:function(e){if(c&&c.error&&c.error.pushError){var t=(e||{}).detail,n=void 0===t?{}:t,r=u.globalData||{},o={userId:r.userId||-1,uuid:r.uuid||"",token:r.token||null,openId:r.openId||"",scene:r.scene||-1,weburl:n.src||"",sysInfo:r.sysInfo||{}};c.error.pushError({sec_category:"美小平台h5游戏webview报错信息",content:o,category:"ajaxError",level:"error",tags:{errorTypeMessage:"h5页面打开出错"}},!0)}}}});
},{isPage:false,isComponent:true,currentFile:'index/pages/game/components/game-h5/index.js'});require("index/pages/game/components/game-h5/index.js");