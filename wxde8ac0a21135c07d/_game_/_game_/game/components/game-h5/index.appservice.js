$gwx101_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx101_XC_3 || [];
function gz$gwx101_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx101_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx101_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx101_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx101_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx101_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx101_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx101_XC_3=true;
var x=['./game/components/game-h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx101_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx101_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx101_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['game/components/game-h5/index.wxml'] = [$gwx101_XC_3, './game/components/game-h5/index.wxml'];else __wxAppCode__['game/components/game-h5/index.wxml'] = $gwx101_XC_3( './game/components/game-h5/index.wxml' );
	;__wxRoute = "game/components/game-h5/index";__wxRouteBegin = true;__wxAppCurrentFile__="game/components/game-h5/index.js";define("game/components/game-h5/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../@babel/runtime/helpers/typeof"),t=require("../utils"),r=require("../../../npm/@mtfe/mt-weapp-sdks/index.js"),o=["title","weburl","f_token","f_mp_uuid","f_openId","f_wxUserInfo","f_utm","f_code","f_userId","f_ci","f_pos","login_share","app_version","f_finger","f_openIdCipher","f_mgc_code","mgc_app_id"],i=["lxParams"],s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,u=getApp(),a=getApp().owl,c="1",p="0",f=function(e){return"".concat(e)===c},d=function(e){return"".concat(e)===p},h="c_group_ctwekdqv",g="b_group_r5f6pnss_mv";Component({data:{url:""},shareParams:{},startTime:null,pageLifetimes:{show:function(){r.lxSDK.pageView(h)}},attached:function(){var e=this,n=getCurrentPages();n[n.length-1].onShareAppMessage=function(){return e.onShareAppMessage()}},ready:function(){var e=this,n=getCurrentPages(),t=n[n.length-1],o=t&&t.options||{};if(o.lch&&r.lxSDK.setLch&&r.lxSDK.setLch(o.lch),(o=Object.keys(o).reduce((function(e,n){return e[n]=decodeURIComponent(o[n]),e}),{})).barcol||o.barfcol){var i=o.barfcol?"#"+o.barfcol:"#000000",u=o.barcol?"#"+o.barcol:"#ffffff";s.setNavigationBarColor({frontColor:i,backgroundColor:u})}1==o.noshare&&setTimeout((function(){return s.hideShareMenu()}),100),this.options=o,this.updateConfig(o).then((function(){e.startTime=Date.now()})).catch((function(e){return console.error("config parse error: ",e)}))},methods:{getPortmConfig:function(e){var t=Object.assign({},e),o=t.portm_id,i=t.scene,s=o||i;return s?r.apiSDK.request({url:"https://s3plus.meituan.net/mpoperation/weapp/group/webview/".concat(s),method:"GET"}).then((function(e){return"object"===n(e)?Object.assign(t,e):r.apiSDK.request({url:"https://portal-portm.meituan.com/weapp/group/webview?portm_id=".concat(s),method:"GET"}).then((function(e){return Object.assign(t,e)}))})):Promise.resolve(t)},updateConfig:function(e){var n=this;return this.getPortmConfig(e).then((function(e){return n.parseConfig(e).then((function(e){return n.setData({url:e}),e}))}))},parseConfig:function(n){var i=n.title,a=n.weburl,c=n.f_token,p=n.f_mp_uuid,h=n.f_openId,g=n.f_wxUserInfo,l=n.f_utm,m=n.f_code,_=n.f_userId,I=(n.f_ci,n.f_pos,n.login_share),b=n.app_version,v=n.f_finger,w=n.f_openIdCipher,x=n.f_mgc_code,C=n.mgc_app_id,P=e(n,o);i&&(this.title=i,s.setNavigationBarTitle({title:i}));var k=a&&-1===a.indexOf("https://")?decodeURIComponent(a):a,j=r.urlSDK.urlParse(k),S=u.globalData,y=[],O={};j.query.uuid||n.hasOwnProperty("f_mgc_code")||(O.uuid=S.openId,O.uuid||y.push(new Promise((function(e,n){u.getOpenId((function(n){O.uuid=n,e()}),n)})))),(f(p)||d(p))&&(O.mp_uuid=S.uuid),f(I)&&!S.token&&setTimeout((function(){return s.hideShareMenu()}),100),f(c)||f(_)?y.push(u.login().then((function(){f(c)&&(O.token=S.token),f(_)&&(O.userId=S.userId,O.userid=S.userId)}))):(d(c)||d(_))&&y.push(u.getAuthInfo().then((function(){d(c)&&S.token&&(O.token=S.token),d(_)&&S.userId&&(O.userId=S.userId,O.userid=S.userId)}))),f(h)?(O.openId=S.openId,O.openId||y.push(new Promise((function(e,n){u.getOpenId((function(n){O.openId=n,e()}),n)})))):d(h)&&(O.openId=S.openId),(f(w)||d(w))&&(O.openIdCipher=S.openIdCipher);var D=S.userInfo&&S.userInfo.userInfo;if(f(g)?D?Object.assign(O,D):y.push(this.getWxUserInfo().then((function(e){Object.assign(O,e.userInfo)}))):d(g)&&Object.assign(O,D),f(l)){var T=r.lxSDK.get("utm");T&&Object.assign(O,T)}return(f(v)||d(v))&&y.push(new Promise((function(e,n){u.finger.then((function(n){return e(n.finger.d())})).catch((function(e){return n(e)}))})).then((function(e){Object.assign(O,{finger:e})}))),(f(b)||d(b))&&(O.app_version=u.version),f(x)&&(C?y.push(new Promise((function(e){(0,t.getMgcCode)(C).then((function(n){O.mgc_code=n,e()}))}))):O.mgc_code=""),Promise.all(y).then((function(){if(O.__lxsdk_params=r.lxSDK.setURLEnv({withEnvKeys:["ch","net","ct"]}),f(m))return getLoginCode().then((function(e){O.code=e}))})).then((function(){Object.assign(O,P,{sourceApp:"wxapp"}),Object.assign(j.query,O);var e=j.format();return e=e.replace(encodeURIComponent(O.__lxsdk_params),O.__lxsdk_params)}))},getWxUserInfo:function(){return Promise.resolve({})},onShareAppMessage:function(){var n=this.shareParams||{},t=n.lxParams,o=e(n,i);return t&&r.lxSDK.moduleView(g,t),o},getMessage:function(e){var n=this;(e.detail.data||[]).forEach((function(e){e&&"share"===e.type&&(n.shareParams=e.data)}))},onPageLoad:function(){if(this.startTime){var e=Date.now()-this.startTime,n=s.getSystemInfoSync(),t=a.newMetric();t.setTags(n||{}),t.setMetric("h5_game_load",e),t.report()}},reportError:function(e){if(a&&a.error&&a.error.pushError){var n=(e||{}).detail,t=void 0===n?{}:n,r=u.globalData||{},o={userId:r.userId||-1,uuid:r.uuid||"",token:r.token||null,openId:r.openId||"",scene:r.scene||-1,weburl:t.src||"",sysInfo:r.sysInfo||{}};a.error.pushError({sec_category:"美小平台h5游戏webview报错信息",content:o,category:"ajaxError",level:"error",tags:{errorTypeMessage:"h5页面打开出错"}},!0)}}}});
},{isPage:false,isComponent:true,currentFile:'game/components/game-h5/index.js'});require("game/components/game-h5/index.js");