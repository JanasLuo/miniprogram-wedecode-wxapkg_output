$gwx26_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx26_XC_44 || [];
function gz$gwx26_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx26_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx26_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx26_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showWebview']],[[7],[3,'canIUseWebView']]])
Z([[2,'!'],[[7],[3,'canIUseWebView']]])
})(__WXML_GLOBAL__.ops_cached.$gwx26_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx26_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx26_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx26_XC_44=true;
var x=['./waimai/pages/h5/h5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx26_XC_44_1()
var oJB=_v()
_(r,oJB)
if(_oz(z,0,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(r,fKB)
if(_oz(z,1,e,s,gg)){fKB.wxVkey=1
var cLB=_n('mt-back')
_(fKB,cLB)
}
oJB.wxXCkey=1
fKB.wxXCkey=1
fKB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx26_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx26_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai/pages/h5/h5.wxml'] = [$gwx26_XC_44, './waimai/pages/h5/h5.wxml'];else __wxAppCode__['waimai/pages/h5/h5.wxml'] = $gwx26_XC_44( './waimai/pages/h5/h5.wxml' );
	;__wxRoute = "waimai/pages/h5/h5";__wxRouteBegin = true;__wxAppCurrentFile__="waimai/pages/h5/h5.js";define("waimai/pages/h5/h5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/createForOfIteratorHelper"),n=require("../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../npm/@mtfe/mt-weapp-url/url.js"),r=e(require("../../../utils/promise-6.1.0.js")),o=require("../../utils/uuid.js"),s=["title","share","weburl","f_token","f_openId","f_wxUserInfo","f_utm","f_userId","f_ci","f_pos","f_pos_init"],u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx,c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,d=require("../../../npm/@analytics/wechat-sdk/lib/index.js"),h=require("../../../npm/@mtfe/mt-weapp-city/index.js").getLocation,l=require("../../../utils/util.js"),f=getApp(),p="1",g="0",m=function(e){return"".concat(e)===p},b=function(e){return"".concat(e)===g};c({data:{url:"",showWebview:!1,canIUseWebView:(0,l.canIUse)("web-view",!1)},onLoad:function(e){var t=this;return e=Object.keys(e).reduce((function(t,n){return t[n]=decodeURIComponent(e[n]),t}),{}),this.options=e,this.updateConfig(e).catch((function(e){console.error("mt-group parse error: ",e)})).then((function(n){var i=e.ad_source,a=void 0===i?"":i,r={source:"union"==a?"联盟广告":"",refer_page_url:n||e.portm_id||e.scene||"null"};a&&t.setData({ad_source:a}),f.lxPvReport(l.getCid(),r)}))},webloaded:function(){},getSceneConfig:function(e){return f.login().then((function(){return l.request("https://web.meituan.com/web/communitySend/getScene",{method:"POST",data:{sendId:e.scene,userId:"".concat(f.globalData.userId),token:f.globalData.token}}).then((function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=t&&t.data;if(0===n.code){var a=n.data,r=void 0===a?{}:a,o=r.scene,s=void 0===o?{}:o,u=r.lch;return u&&d.setLch(u),Object.assign(e,i({},s))}throw Error("request fail")}))}))},getPortmConfig:function(e){var t=i({},e),n=t.portm_id;return t.scene?this.getSceneConfig(t):n?l.request("https://portal-portm.meituan.com/weapp/group/webview?portm_id=".concat(n)).then((function(e){var n=e&&e.data;return Object.assign(t,n)})):r.default.resolve(t)},updateConfig:function(e){var t=this,n=e.needForm,i=void 0!==n&&n;return(e.forceLogin?f.login():r.default.resolve()).then().then((function(){return t.getPortmConfig(e).then((function(e){return t.parseConfig(e)})).then((function(e){return console.log({url:e}),t.setData({needForm:i,url:e,showWebview:!i}),e}))}))},onShareAppMessage:function(){var e=this.data,t=e.activityId,n=void 0===t?"":t,i=e.ad_source,a=void 0===i?"":i,r=e.title,o=void 0===r?"":r;return d.moduleClick("b_j85o0bqf",{type_id:n,type:"union"==a?"activity":"",title:o,source:"union"==a?"联盟广告":""}),this.shareParam?this.shareParam:{title:"美团外卖",path:"/waimai/pages/h5/h5?f_token=1&weburl=https%3A%2F%2Fh5.waimai.meituan.com"}},setShareParam:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:this.options||{};if(e){if("never"===e)return void u.hideShareMenu();var n=i({},e);n.path||(n.path="/".concat(this.route||this.__route__,"?").concat(Object.keys(t).map((function(e){return"".concat(e,"=").concat(encodeURIComponent(t[e]))})).join("&"))),n.title||(n.title=this.title),this.shareParam=n}},getWxUserInfo:function(){return r.default.resolve({})},parseConfig:function(e){var t=e.title,i=e.share,c=e.weburl,l=e.f_token,p=e.f_openId,g=e.f_wxUserInfo,v=e.f_utm,I=e.f_userId,_=e.f_ci,w=e.f_pos,j=e.f_pos_init,O=n(e,s);t&&(this.title=t,u.setNavigationBarTitle({title:t})),this.setShareParam(i);var k=c&&-1===c.indexOf("https://")?decodeURIComponent(c):c,y=(0,a.urlParse)(k),q=f.globalData,P=[],C={channel:"tuanxcx",utm_source:60360};y.query.uuid||(C.uuid=q.openId,C.uuid||P.push(new r.default((function(e,t){f.getOpenId((function(t){C.uuid=t,e()}),t)})))),m(l)||m(I)?P.push(f.login().then((function(){var e=(0,o.encodeToken)(q.token,q.userId),t=e.userId,n=e.token,i=e.loginHash;C.token=n,C.user_id=t,C.login_hash=i}))):(b(l)||b(I))&&P.push(f.getAuthInfo().then((function(){if(q.token){var e=(0,o.encodeToken)(q.token,q.userId),t=e.userId,n=e.token,i=e.loginHash;C.token=n,C.user_id=t,C.login_hash=i}}))),m(p)?(C.openId=q.openId,C.openId||P.push(new r.default((function(e,t){f.getOpenId((function(t){C.openId=t,e()}),t)})))):b(p)&&(C.openId=q.openId);var x=q.userInfo&&q.userInfo.userInfo;if(m(g)?x?Object.assign(C,x):P.push(this.getWxUserInfo().then((function(e){Object.assign(C,e.userInfo)}))):b(g)&&Object.assign(C,x),m(v)){var U=d.get("utm");U&&Object.assign(C,U)}var S=f.globalData.cityInfo;m(_)?P.push(f.getCityInfo({useIpGeo:!0}).then((function(e){Object.assign(C,{cityId:e.id,ci:e.id})}))):b(_)&&S&&Object.assign(C,{ci:S.id,cityId:S.id}),m(j)&&P.push(f.getCityInfo().then((function(e){Object.assign(C,{initialLat:e.lat,initialLng:e.lng})})));var D=f.globalData.location;return m(w)?P.push(h({useIpGeo:!0,latest:!0}).then((function(e){Object.assign(C,{lat:e.latitude,lng:e.longitude})}))):b(w)&&D&&Object.assign(C,{lat:D.latitude,lng:D.longitude}),C.mina_name="mt-weapp",C.__lxsdk_params=d.setURLEnv({withEnvKeys:["ch","net"]}),r.default.all(P).then((function(){return Object.assign(C,(0,o.genWaimaiPrams)(C.uuid)),delete C.uuid,Object.assign(C,O),delete C.scene,Object.assign(y.query,C),y.format()}))},getMessage:function(e){var n,i=e.detail.data,a=t(i);try{for(a.s();!(n=a.n()).done;){var r=n.value;"share"===r.type&&(this.shareParam=r.data)}}catch(e){a.e(e)}finally{a.f()}this.shareParam&&this.shareParam.path&&0===this.shareParam.path.search("https://")&&(this.shareParam.path="/waimai/pages/h5/h5?f_token=1&weburl=".concat(encodeURIComponent(this.shareParam.path)))}});
},{isPage:true,isComponent:true,currentFile:'waimai/pages/h5/h5.js'});require("waimai/pages/h5/h5.js");