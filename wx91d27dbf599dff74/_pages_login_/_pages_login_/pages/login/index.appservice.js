$gwx16_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_0 || [];
function gz$gwx16_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([[7],[3,'isShowAuthInfo']])
Z([[7],[3,'isShowLoginGuide']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_0=true;
var x=['./pages/login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
_(r,oB)
var fE=_n('privacy-popup')
_(r,fE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/index.wxml'] = [$gwx16_XC_0, './pages/login/index.wxml'];else __wxAppCode__['pages/login/index.wxml'] = $gwx16_XC_0( './pages/login/index.wxml' );
	;__wxRoute = "pages/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/index.js";define("pages/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}function t(e,t,a){var o=arguments.length>3&&void 0!==arguments[3]?arguments[3]:"";c.umpBiz({bizid:e,operation:t,result:a,message:o})}var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var o in a)Object.prototype.hasOwnProperty.call(a,o)&&(e[o]=a[o])}return e},o=require("../../bases/page"),i=require("../../common/user_info.js"),n=e(require("../../common/login/login")),r=e(require("../../common/cookie-v2/cookie.js")),c=e(require("../../common/fe_report/usability.js")),d=require("../../api/Ptag/report_manager"),s=require("../../api/Ptag/Ptag_utils"),g=e(require("../../common/localStorage")),u=e(require("../../common/url_utils")),l=require("../../common/utils"),p=require("../../config-api"),_={OLD_PAGE:{EXPOSE_ALL:"7608.2.1",CLICK_CONFIRM:"7608.2.2"},NEW_PAGE:{EXPOSE_ALL:"7608.2.12",CLICK_WX:"7608.2.7",CLICK_ACCOUNT:"7608.2.25",CLICK_TEXT:"7608.2.9",CLICK_PROTOCOL:"7597.2.6"},WX_FROM_PAGE:{EXPOSE_USER_INFO:"7608.2.2",CLICK_USER_INFO_ALLOW:"7608.2.4",CLICK_USER_INFO_CANCEL:"7608.2.5",EXPOSE_PHONE_NUMBER:"7608.2.20",CLICK_PHONE_NUMBER_ALLOW:"7608.2.22",CLICK_PHONE_NUMBER_CANCEL:"7608.2.21"}};new o.JDPage({data:{rurl:"",returnData:{},isJingXiApp:!1},onLoad:function(e){var t=e.rurl,a=e.returnData,o=e.pageType,i=void 0===o?"auth":o,n=e.isNeedOfficialPin,c=void 0!==n&&n,s=e.isFromUserInfo,g=void 0!==s&&s,l=e.isFromLoginLib204,_=void 0!==l&&l,P=e.bindSceneID,m=e.bindPtag,C=e.bindActiveID,f=e.bindReturnText,E=e.bindActiveLevel,h=e.bindForceScene,v=e.bindNavBackType,N=e.navBackType,O=void 0===N?"redirectTo":N,L=e.biz,b=void 0===L?"":L,U=e.loginData,I=(0,p.getConfig)("loginPage")||{},A=I.appName,R=I.appLogo,y="auth"===i,T="login"===i,w=2==r.getCookie("wxapp_type"),x=r.getCookie("wxAvatarUrl")||"https://img11.360buyimg.com/jdphoto/s120x120_jfs/t1/82031/9/5133/19337/5d36bcadE9cdb240c/ccc58f73b721ec2d.png",S=r.getCookie("wxNickName")||"京东用户";y?wx.setNavigationBarTitle({title:A}):wx.setNavigationBarTitle({title:"登录京东账号"}),P&&m&&(this.manualReportPV=!0,d.ReportManager.setCurrentPageAndAddPv({sceneid:P,ptag:m})),b?(t=decodeURIComponent(t),m&&P||(P=721194798,m="7608.3.2"),c=!0):(t="/"===t[0]||/^http/.test(t)?t:"/"+t,t=u.setUrlParamByObject(t,a)),this.bindPageData={sceneid:P||"721194759",ptag:m||"138268.9.1",activeid:C,returnText:f,activeLevel:E,forceScene:h,navBackType:v},_&&(this.bindPageData.force=1,this.bindPageData.loginData=U),this.setData({rurl:t,biz:b,isShowAuthInfo:y,isShowLoginGuide:T,isNeedOfficialPin:c,isFromUserInfo:g,isJingXiApp:w,wxAvatarUrl:x,wxNickName:S,navBackType:O,appName:A,appLogo:R})},bindGetUserInfo:function(e){var a=e.detail,o=a.errMsg,c=a.userInfo,d=a.rawData,u=a.data;if(u&&!d&&(d=u),c&&d){s.PtagUtils.addPtag(_.WX_FROM_PAGE.CLICK_USER_INFO_ALLOW),t(1002,6,0,""),g.setSync("_LAST_AUTH_USER_INFO_SUCCESS_TIME_",Date.now(),{expire:"365d"});var p={gender:c.gender||1,province:c.province||"Guangdong",city:c.city||"Shenzhen",country:c.country||"China",wxNickName:c.nickName||"京东用户",wxAvatarUrl:c.avatarUrl||"https://img11.360buyimg.com/jdphoto/s120x120_jfs/t1/82031/9/5133/19337/5d36bcadE9cdb240c/ccc58f73b721ec2d.png",nickName:c.nickName||"京东用户",avatarUrl:c.avatarUrl||"https://img11.360buyimg.com/jdphoto/s120x120_jfs/t1/82031/9/5133/19337/5d36bcadE9cdb240c/ccc58f73b721ec2d.png"};(0,i.updateUserData)(p);var P=this.data,m=P.rurl,C=P.biz,f=P.isNeedOfficialPin,E=P.isFromUserInfo,h=P.navBackType,v=this;r.setCookie({data:p,defaultExpires:!0,cb:function(){if(E)return v.$goto(m,{},{method:h});n.doLogin({isReturnObject:!0,isNeedErrorToast:!0}).then(function(e){var a=e.retCode,o=e.loginData,i=e.returnUrl;t(1002,16,0,"code:"+a+" realRefer:"+m),f?(C&&i&&(m=i),o&&n.isOfficialPin({isUseParam:!0,pinStatus:o.pinStatus})?v.$goto(m,{},{method:h}):(wx.setNavigationBarTitle({title:"登录京东账号"}),v.setData({rurl:m,isShowAuthInfo:!1,isShowLoginGuide:!0}))):v.$goto(m,{},{method:h})}).catch(function(e){var a=(0,l.isType)(e,"Number")?e:10086;C?t(1002,16,1,"code:"+a+" realRefer:"+m):t(1002,16,2,"code:"+a+" realRefer:"+m),console.warn("==>登录失败",e)})}})}else{s.PtagUtils.addPtag(_.WX_FROM_PAGE.CLICK_USER_INFO_CANCEL),t(1002,6,1,o);var N={gender:1,province:"Guangdong",city:"Shenzhen",country:"China",nickName:"京东用户",avatarUrl:"https://img11.360buyimg.com/jdphoto/s120x120_jfs/t1/82031/9/5133/19337/5d36bcadE9cdb240c/ccc58f73b721ec2d.png",wxNickName:"京东用户",wxAvatarUrl:"https://img11.360buyimg.com/jdphoto/s120x120_jfs/t1/82031/9/5133/19337/5d36bcadE9cdb240c/ccc58f73b721ec2d.png"};(0,i.updateUserData)(N),r.setCookie({data:N,defaultExpires:!0})}},bindGetPhoneNumber:function(e){var t=e.detail,a=t.iv,o=t.encryptedData,i=this.code;o&&a?(s.PtagUtils.addPtag(_.WX_FROM_PAGE.CLICK_PHONE_NUMBER_ALLOW),this.gotoAccountV2Page({mode:encodeURIComponent("wechat"),code:encodeURIComponent(i),iv:encodeURIComponent(a),encryptedData:encodeURIComponent(o)})):s.PtagUtils.addPtag(_.WX_FROM_PAGE.CLICK_PHONE_NUMBER_CANCEL)},onAccountLogin:function(){s.PtagUtils.addPtag(_.NEW_PAGE.CLICK_ACCOUNT),this.gotoAccountV2Page({mode:"account"})},onTextLogin:function(){s.PtagUtils.addPtag(_.NEW_PAGE.CLICK_TEXT),this.gotoAccountV2Page({mode:"mobile"})},onGetPhoneNumber:function(){var e=this;wx.login({success:function(t){t&&t.code?e.code=t.code:console.error("@showLoginMask：wx.login fail 1")},fail:function(e){console.error("@showLoginMask：wx.login fail 2")}}),s.PtagUtils.addPtag(_.NEW_PAGE.CLICK_WX),d.ReportManager.addPtagExposure(_.WX_FROM_PAGE.EXPOSE_PHONE_NUMBER)},onGetUserInfo:function(){s.PtagUtils.addPtag(_.OLD_PAGE.CLICK_CONFIRM)},gotoAccountV2Page:function(e){var t=this.data,o=t.rurl,i=t.biz,n=t.navBackType;i&&(o=encodeURIComponent(o));var r=Object.assign({},a({},this.bindPageData),{returnUrl:encodeURIComponent(o),navBackType:n},e);this.cleanObjectEmptyParam(r),this.$goto("/pages/my_pages/accountv2/index",r,{method:"redirectTo"})},gotoJDRegisterProtocol:function(){s.PtagUtils.addPtag(_.NEW_PAGE.CLICK_PROTOCOL),this.$goto("https://in.m.jd.com/help/app/register_info.html")},gotoJDPrivacyPolicy:function(){s.PtagUtils.addPtag(_.NEW_PAGE.CLICK_PROTOCOL),this.$goto("https://ihelp.jd.com/n/help/tip/getTipsFacade.json?tipId=143")},cleanObjectEmptyParam:function(e){for(var t in e)null==e[t]&&delete e[t]}});
},{isPage:true,isComponent:true,currentFile:'pages/login/index.js'});require("pages/login/index.js");