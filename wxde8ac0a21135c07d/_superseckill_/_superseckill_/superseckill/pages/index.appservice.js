$gwx89_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx89_XC_0 || [];
function gz$gwx89_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx89_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx89_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx89_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx89_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx89_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx89_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx89_XC_0=true;
var x=['./superseckill/pages/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx89_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
var xC=_v()
_(r,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_n('weapp-comp-privacy')
_(r,oD)
oB.wxXCkey=1
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx89_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx89_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['superseckill/pages/index.wxml'] = [$gwx89_XC_0, './superseckill/pages/index.wxml'];else __wxAppCode__['superseckill/pages/index.wxml'] = $gwx89_XC_0( './superseckill/pages/index.wxml' );
	;__wxRoute = "superseckill/pages/index";__wxRouteBegin = true;__wxAppCurrentFile__="superseckill/pages/index.js";define("superseckill/pages/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../@babel/runtime/helpers/slicedToArray"),r=require("../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../@babel/runtime/helpers/objectWithoutProperties"),a=require("../../npm/@mtfe/mt-weapp-url/url.js"),i=require("../../npm/@dp/owl-wxapp/es6/index.js"),s=t(require("../../npm/@mtfe/mt-weapp-event/lib/index.js")),c=["title","share","weburl","f_token","f_openId","f_wxUserInfo","f_utm","f_code","f_userId","f_ci","f_pos","login_share","app_version","f_finger","f_onShowReload","f_platform","lch","f_locCi"],u=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("superseckill",{privacyMode:!1}),l=require("../../npm/@mtfe/archer/dist/es6/index.js").page,p=require("../../npm/@analytics/wechat-sdk/lib/index.js"),f=require("../../npm/@mtfe/mt-weapp-city/index.js"),d=f.getLocation,h=f.getLocalCity,g=getApp(),m=new i.owl.OWL({project:"com.sankuai.specialgroup.mtwxapp",wxAppVersion:"1.0.0"}),b="1",I="0",w=function(e){return"".concat(e)===b},v=function(e){return"".concat(e)===I},_="DAODIAN_ORDER_PAID",D="SHARE_SUCCESS_REFRESH";l({data:{url:"",showWebview:!1,canIUseWebView:u.canIUse("web-view",!1),isEventRegister:!1,pinnedDealGroupId:null},onLoad:function(e){if(console.log("特团 options",e),e=Object.keys(e).reduce((function(t,o){return t[o]=decodeURIComponent(e[o]),t}),{}),(e=this.parseOptionsForDealPoster(e)).barcol||e.barfcol){var t=e.barfcol?"#"+e.barfcol:"#000000",o=e.barcol?"#"+e.barcol:"#ffffff";u.setNavigationBarColor({frontColor:t,backgroundColor:o})}return 1==e.noshare&&setTimeout((function(){return u.hideShareMenu()}),100),this.options=e,this.updateData(e).catch((function(e){console.error("mt-group parse error: ",e)}))},onShow:function(){var e=this;this.data.isEventRegister||(this.setData({isEventRegister:!0}),s.default.on(_,(function(){console.log("收到了支付成功事件"),e.setData({showWebview:!1}),console.log("设置showWebview为false");var t=setTimeout((function(){e.setData({showWebview:!0}),console.log("设置showWebview为true"),t&&clearTimeout(t),console.log("清理定时器")}),1e3);console.log("刷新执行完毕")})),s.default.on(D,(function(t){(null==t?void 0:t.pinnedDealGroupId)&&e.setData({pinnedDealGroupId:null==t?void 0:t.pinnedDealGroupId}),e.updateData(e.options),u.showToast({icon:"none",title:t.successMsg||"分享成功！\n赶快抢购活动商品吧"}),e.setData({showWebview:!1});var o=setTimeout((function(){e.setData({showWebview:!0}),o&&clearTimeout(o)}),1e3)})))},onUnload:function(){this.data.isEventRegister&&(console.log("取消监听"),s.default.off(_))},webLoadError:function(e){try{var t=e&&e.detail||{},o=t.url,r=t.errMsg;(r="".concat(o||(o="unknown domain"),": ").concat(r||(r="no errMsg")))&&-1!==r.indexOf("web-view load failed due to not in domain list")&&(methodName="notInDomainListError",forceReport=!0);var n={businessName:businessName};try{var a=(getCurrentPages()||[]).map((function(e){return e&&e.route?e.route:""})),i=a.length-2;Object.assign(n,{routes:a,prevRoute:i>=0&&a[i]?a[i]:"",scene:g&&g.globalData&&g.globalData.scene?g.globalData.scene:""})}catch(e){console.warn(e)}m.error.pushError({category:"jsError",content:r,sec_category:"webView加载失败",level:"error",tags:{}},!0)}catch(e){}},updateData:function(e){var t=this,o=e.needForm,r=void 0!==o&&o;return(e.forceLogin?g.login():Promise.resolve()).then().then((function(){return t.parseOptions(e)})).then((function(e){return console.log("url",e),e.length,t.setData({needForm:r,url:e,showWebview:!r}),e})).catch((function(e){console.log("error\n",e)}))},onShareAppMessage:function(){if(this.shareParam)return this.shareParam},setShareParam:function(e){e&&(e.path||(e.path="/".concat(this.route||this.__route__,"?").concat(Object.keys(options).map((function(e){return"".concat(e,"=").concat(encodeURIComponent(options[e]))})).join("&"))),e.title||(e.title=this.title),this.shareParam=e)},parseOptions:function(e){console.log("parseOptions");var t=e.title,o=e.share,r=e.weburl,i=e.f_token,s=e.f_openId,l=e.f_wxUserInfo,f=e.f_utm,m=(e.f_code,e.f_userId),b=e.f_ci,I=e.f_pos,_=e.login_share,D=e.app_version,y=e.f_finger,O=e.f_onShowReload,j=e.f_platform,E=e.lch,P=e.f_locCi,R=n(e,c);t&&(this.title=t,u.setNavigationBarTitle({title:t})),E&&p.setLch&&p.setLch(E),this.setShareParam(o);var k=r&&-1===r.indexOf("https://")?decodeURIComponent(r):r,x=(0,a.urlParse)(k),C=g.globalData,F=[],S={};x.query.uuid||(S.uuid=C.openId,S.uuid||F.push(new Promise((function(e,t){g.getOpenId((function(t){S.uuid=t,e()}),t)})))),x.query.expoId||(S.expoId=C.openIdCipher),this.data.pinnedDealGroupId&&(S.pinnedDealGroupId=this.data.pinnedDealGroupId,this.setData({pinnedDealGroupId:null})),O&&(this.f_onShowReload=O),w(_)&&!C.token&&setTimeout((function(){return u.hideShareMenu()}),100),w(i)||w(m)?(this.isDenyLogin=!0,F.push(g.login().then((function(){w(i)&&(S.token=C.token),w(m)&&(S.userId=C.userId,S.userid=C.userId)})))):(v(i)||v(m))&&F.push(g.getAuthInfo().then((function(){v(i)&&C.token&&(S.token=C.token),v(m)&&C.userId&&(S.userId=C.userId,S.userid=C.userId)}))),w(s)?(S.openId=C.openId,S.openId||F.push(new Promise((function(e,t){g.getOpenId((function(t){S.openId=t,e()}),t)})))):v(s)&&(S.openId=C.openId);var q=C.userInfo&&C.userInfo.userInfo;if(v(l)&&Object.assign(S,q||{}),w(f)){var L=p.get("utm");L&&Object.assign(S,L)}var U=g.globalData.cityInfo;w(b)?F.push(g.getCityInfo({useIpGeo:!0}).then((function(e){Object.assign(S,{cityId:e.id,cityid:e.id,ci:e.id})}))):v(b)&&U&&Object.assign(S,{cityId:U.id,cityid:U.id,ci:U.id}),w(P)&&F.push(h().then((function(e){Object.assign(S,{locCityId:e.id})}))),(w(y)||v(y))&&F.push(new Promise((function(e,t){g.finger.then((function(t){return e(t.finger.d())})).catch((function(e){return t(e)}))})).then((function(e){Object.assign(S,{finger:e})})));var W=g.globalData.location;if(w(I)?F.push(d({useIpGeo:!0,latest:!0,_mt:{sceneToken:"dd-0b5905072e225068"}}).then((function(e){Object.assign(S,{lat:e.latitude,lng:e.longitude})}))):v(I)&&W&&Object.assign(S,{lat:W.latitude,lng:W.longitude}),(w(D)||v(D))&&(S.app_version=g.version),w(j)||v(j))try{var A=u.getSystemInfoSync();A&&A.platform&&(S.platform=A.platform)}catch(e){}return Promise.all(F).then((function(){S.__lxsdk_params=p.setURLEnv({withEnvKeys:["ch","net","ct"]})})).then((function(){Object.assign(S,R),Object.assign(x.query,S);var e=x.format();return e=e.replace(encodeURIComponent(S.__lxsdk_params),S.__lxsdk_params),console.log("打开h5页：".concat(e)),e}))},getMessage:function(e){var t=this,o=e.detail.data;Array.isArray(o)&&o.forEach((function(e){if(console.log("item",e),"share"===e.type&&(t.shareParam=e.data),"refesh"===e.type){t.setData({showWebview:!1});var o=setTimeout((function(){t.setData({showWebview:!0}),o&&clearTimeout(o)}),1e3)}}))},parseOptionsForDealPoster:function(e){if(!e.scene)return e;try{var t=decodeURIComponent(e.scene),o=this.parseQueryString(t);return this.isFromDealPoster(o)?(m.error.pushError({category:"",content:"商详海报特殊处理逻辑打点观察流量（无需关注）",level:"info",tags:{}},!0),{weburl:"https%3A%2F%2Fawp.meituan.com%2Fdfe%2Fbiz-cross-superseckill%2Fdetail%2Fweb%2Findex.html",dealId:o.d,poiId:o.p,scene:"SECOND_KILL",bizLine:"FOOD",source:"costEffective",f_userId:"1",app_version:"1",f_pos:"1",f_ci:"1",f_token:"1",forceLogin:"true",barcol:"f4f4f4",barfcol:"000000",noshare:"1"}):e}catch(t){return console.warn("parseOptionsForDealPoster error",t),m.error.pushError({category:"jsError",content:"parseOptionsForDealPoster error",level:"warn",tags:{error:t}},!0),e}},isFromDealPoster:function(t){try{return 1===Number(t._s)}catch(t){return console.warn("isFromDealPoster error",e),m.error.pushError({category:"jsError",content:"isFromDealPoster error",level:"warn",tags:{error:t}},!0),!1}},parseQueryString:function(e){var t,n={},a=e.split("&"),i=r(a);try{for(i.s();!(t=i.n()).done;){var s=t.value.split("="),c=o(s,2),u=c[0],l=c[1];n[decodeURIComponent(u)]=decodeURIComponent(l)}}catch(e){i.e(e)}finally{i.f()}return n}});
},{isPage:true,isComponent:true,currentFile:'superseckill/pages/index.js'});require("superseckill/pages/index.js");