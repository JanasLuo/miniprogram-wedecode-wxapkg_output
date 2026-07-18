$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'border-left-color: black; border-bottom-color: black;'])
Z([[7],[3,'customBack']])
Z([3,'customNavigtaion'])
Z([3,'#fff'])
Z([[7],[3,'navigationText']])
Z([3,'color: black'])
Z([[7],[3,'loginModalShow']])
Z([[7],[3,'oauthFail']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./pages/login/oauth-login.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
var cF=e_[x[0]].j
var cI=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',0,'customBack',1,'id',1,'navBgColor',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,cI)
var hG=_v()
_(r,hG)
if(_oz(z,6,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(r,oH)
if(_oz(z,7,e,s,gg)){oH.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
hG.wxXCkey=1
oH.wxXCkey=1
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/oauth-login.wxml'] = [$gwx0_XC_1, './pages/login/oauth-login.wxml'];else __wxAppCode__['pages/login/oauth-login.wxml'] = $gwx0_XC_1( './pages/login/oauth-login.wxml' );
	;__wxRoute = "pages/login/oauth-login";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/oauth-login.js";define("pages/login/oauth-login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,o){return function i(r,a){try{var n=t[r](a),s=n.value}catch(e){return void o(e)}if(!n.done)return Promise.resolve(s).then((function(e){i("next",e)}),(function(e){i("throw",e)}));e(s)}("next")}))}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var o=arguments[t];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(e[i]=o[i])}return e},o=require("../../scripts/utils"),i=require("../user/static/_user"),r=require("../../scripts/user"),a=require("../../scripts/login"),n=require("../../scripts/user"),s=require("../../config/wallet").tabBarPages,c=require("../../config/oauth-info"),u=getApp();u.MoviePage({val_cid:"",data:{oauthFail:!1,isOauthLogin:!0,navigationText:"登录并授权",oauthFailMessage:"",loginModalShow:!1,isAgreePolicyMaoyan:!1,isAgreePolicyMeituan:!1,canIUseGetUserProfile:!1,authorizationMobile:""},init:function(e){this.options=e,this.initOption(),this.customNavigtaion=this.selectComponent("#customNavigtaion");var t=u.systemInfoSync(),i=t&&t.SDKVersion||"",r=!!wx.getUserProfile&&(0,o.compareVersion)(i,"2.10.4")>-1&&(0,o.compareVersion)(i,"2.27.1")<0;this.setData({customBack:this.customBack.bind(this),canIUseGetUserProfile:r}),u.$user&&u.$user.token?(this.val_cid="c_movie_od86sjwh",this.stats("pageView","",{},"c_movie_od86sjwh"),wx.setNavigationBarTitle({title:"信息授权"}),this.setData({navigationText:"信息授权",isOauthLogin:!1,authorizationMobile:u.$user.mobile})):(this.val_cid="c_movie_t6hx7he4",this.stats("pageView","",{},"c_movie_t6hx7he4"))},onLoad:function(e){this.init(e)},onShow:function(){u.updateCode()},initOption:function(){var e=this.options,t=e.url,o=e.ignoreLogin,i=e.fromCheckLogin;try{t&&-1===t.indexOf("/pages/webview/webview")&&(t=decodeURIComponent(t))}catch(e){t=""}this.setData({url:t,ignoreLogin:"true"===o,fromCheckLogin:"true"===i})},customBack:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var o,i,r,a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=t.data,i=o.url,r=o.fromCheckLogin,a=o.ignoreLogin,t.options.channelName,!r||1!==u.pages().length||s.includes(i.split("?")[0])){e.next=5;break}return u.goto("/pages/movie/index",!0),e.abrupt("return");case 5:if(!r||!u.loginFail){e.next=8;break}return u.loginFail.call(t),e.abrupt("return");case 8:if(!a||!i){e.next=11;break}return u.goto(i,!0),e.abrupt("return");case 11:u.goto(-1);case 12:case"end":return e.stop()}}),e,t)})))()},closeLoginModal:function(){this.setData({loginModalShow:!1})},onGetPhoneNumber:function(t){var o=this;return e(regeneratorRuntime.mark((function e(){var i,r,s,c,l,h,d,g,m;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=t.detail,r=i.errMsg,s=i.encryptedData,c=i.iv,o.stats("b_movie_dqpaaf81_mc",{},"c_movie_t6hx7he4"),"getPhoneNumber:ok"!==r){e.next=19;break}if(o.setMetric("getPhoneNumber",1,{type:"oauth-login"}),l=o.ticket,o.closeLoginModal(),u.$openId){e.next=9;break}return e.next=9,u.openid().then((function(e){u.$openId=e}));case 9:return h={code:u.getCode(),encryptedData:s,iv:c},e.next=12,u.getFingerprint();case 12:d=e.sent,g=u.$systemInfo?u.$systemInfo.system.split(" ")[0].toLocaleLowerCase():"",m="android"===g?1:"ios"===g?2:3,o.getPhoneNumberParams={thirdType:a.loginAppName[u.appName]||"maoyan",authParam:JSON.stringify(h),ticket:l,loginChannel:u.channelId,fingerprint:d,os:m,clientType:2},n.bindPhoneNumberFromLogin(o.getPhoneNumberParams,o.handleUserInfo.bind(o),!0),e.next=20;break;case 19:o.reportError({message:"核心业务-微信授权手机号失败",err:t});case 20:case"end":return e.stop()}}),e,o)})))()},onMaoyanLogin:function(e){var t=(u.getPropSafely("detail.currentTarget.dataset.url",e,"")?e.detail:e).detail;t.errMsg&&"getUserInfo:ok"!==t.errMsg?this.loginFail():this.login()},login:function(e){this.data.canIUseGetUserProfile||(e=null);var t=this;this.stats("b_movie_2bxwi6dy_mc"),wx.showToast({title:"登录中...",icon:"loading",duration:1e4}),wx.login({timeout:5e3,success:function(o){if(o.code){u.setCode(o.code);var i=function(e,o){u.uuidV2().then((function(){return a.wxUserInfo(e,o)})).then((function(e){var o=e.body,i=o.error,r=o.data;if(i)throw i;if(!r.ticket)throw r;u.updateCode(),wx.hideToast(),t.ticket=r.ticket,t.setData({loginModalShow:!0},(function(){return t.viewReport()}))})).catch((function(e){if(wx.hideToast(),e&&"risk"!==e.message){var o=new Error(e.message);throw o.code=e.code,t.loginFail("登录失败，请稍后重试"),o}throw e})).catch((function(e){t.reportError({message:"核心业务-注册登录兜底错误",error:{stack:e.stack,message:e.message}})}))};e?i(o.code,e):wx.getUserInfo({success:function(e){var r=e.userInfo;t.data.canIUseGetUserProfile||(r.nickName=null,r.avatarUrl=null,e.userInfo=r,e.rawData=JSON.stringify(r)),i(o.code,e)},fail:function(e){t.loginFail("登录失败，请稍后重试"),t.reportError({message:"核心业务-获取用户信息失败",err:e})}})}else t.reportError({message:"核心业务-wx.login 没有获取到code",res:o})},fail:function(e){t.loginFail("登录失败，请稍后重试"),e&&e.errMsg&&e.errMsg.includes("timeout")?t.reportError({message:"核心业务-wx.login - 请求超过5s",err:e}):t.reportError({message:"核心业务-wx.login 没有获取到code",err:e})}})},getUserProfile:function(){var e=this,t=this;this.stats("b_movie_2bxwi6dy_mc");var o=function(){t.loginFail()};wx.getUserProfile({lang:"zh_CN",desc:"为用户提供更好的功能和服务",success:function(t){t.errMsg&&"getUserProfile:ok"!==t.errMsg?o():e.login(t)},fail:function(e){o(),t.reportError({message:"核心业务 - getUserProfile 获取用户信息失败",err:e})}})},handleUserInfo:function(e){var o=e.token,a=e.userId,n=e.mobile,s=e.appUserId,c=e.avatarUrl;if(e.code)this.errorCodeFn(e.code);else{u.$openId||(u.$openId=s);var l=t({},e,{userInfo:e});u.$wxUserInfo&&u.$wxUserInfo.userInfo&&this.data.canIUseGetUserProfile&&(u.$wxUserInfo.avatarUrl=c||i.defaultValue.defaultAvatar,u.$wxUserInfo.userInfo.avatarUrl=c||i.defaultValue.defaultAvatar,l=u.$wxUserInfo);var h={token:o,userId:a,mobile:n,openId:u.$openId,wxUserInfo:l};u.$unionId||r.unionid(h),r.saveUser(h),u.remove("user-logout"),wx.hideToast(),this.afterLogin()}},afterLogin:function(){this.data.url,this.getAccesstoken()},loginFail:function(e){var t=this.data,o=t.ignoreLogin,i=t.fromCheckLogin;return wx.hideToast(),o?(this.afterLogin(),void setTimeout((function(){e&&u.page().toast(e)}),1500)):i&&u.loginFail?(u.loginFail.call(this),void setTimeout((function(){e&&u.page().toast(e)}),1500)):void(e&&this.toast(e))},toggleCheckMaoyan:function(){var e=this.data.isAgreePolicyMaoyan;this.stats("b_movie_qxpabbyo_mc"),this.setData({isAgreePolicyMaoyan:!e})},toggleCheckMeituan:function(){var e=this.data,t=e.isAgreePolicyMeituan;e.isOauthLogin?this.stats("b_movie_0p0kw1eu_mc"):this.stats("b_movie_btq1cxv8_mc",{},"c_movie_od86sjwh"),this.setData({isAgreePolicyMeituan:!t})},disableLogin:function(){this.toast("请先勾选同意服务协议")},handlerVerify:function(e){var o=e.detail,i=o.ret,r=o.ticket;0===i?n.bindPhoneNumberFromLogin(t({},this.getPhoneNumberParams,{ticket:this.data.riskRequestCode,riskValidateData:JSON.stringify({ticket:r})}),this.handleUserInfo.bind(this)):this.toast("验证失败，请稍后再试")},getAccesstoken:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var o,i,r,a,s,l,h,d,g,m,f,v,p,_,w,b;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.getOauthAccesstoken();case 2:if(o=e.sent,i=o.data,r=void 0===i?{}:i,t.data.isOauthLogin||t.stats("b_movie_ryt5nfqz_mc",{},"c_movie_od86sjwh"),!o.success){e.next=21;break}if(a=r.myOpenId,s=r.accessToken,l=u.$user.openId,h=t.options.channelName){e.next=14;break}return t.toast("未传 channelName 参数"),t.reportError({message:"核心业务 - 美团联合登录 获取accesstoken, 未传channelName参数",err:h}),e.abrupt("return");case 14:if(t.options.redirectUrl){e.next=18;break}return t.toast("未传 redirectUrl 参数"),t.reportError({message:"核心业务 - 美团联合登录 获取accesstoken, 未传redirectUrl参数",err:redirectUrl}),e.abrupt("return");case 18:c.meituanChannelName[h]?(d=t.options.redirectUrl,g=d.indexOf("url="),m=d.slice(0,g+4),f=d.slice(g+4),v=decodeURIComponent(f),v=t.addParamToUrl(v,"accessToken",s),v=t.addParamToUrl(v,"openId",l),v=t.addParamToUrl(v,"myOpenId",a),p=""+m+encodeURIComponent(v),u.goto(p,!0)):"maoyan_ticket"===h&&(_=t.options.redirectUrl,w=c.meituan_daozong()+"?redirectUrl="+encodeURIComponent(_),w=t.addParamToUrl(w,"accessToken",s),w=t.addParamToUrl(w,"openId",l),w=t.addParamToUrl(w,"myOpenId",a),b="/pages/mt/webview?url="+encodeURIComponent(w),u.goto(b,!0)),e.next=22;break;case 21:t.errorCodeFn(r.code);case 22:return e.abrupt("return",o);case 23:case"end":return e.stop()}}),e,t)})))()},errorCodeFn:function(e){if(this.data.isOauthLogin?this.stats("view","b_movie_pa3ijcdq_mv",{},"c_movie_t6hx7he4"):this.stats("view","b_movie_k1wdgmba_mv",{},"c_movie_od86sjwh"),"登录令牌无效"===c.errorCode[e]){var t=this;this.setData({oauthFail:!0,oauthFailMessage:"因不可知的原因授权失败，请稍后再试"}),setTimeout((function(){n.logout(),t.setData({oauthFail:!1,oauthFailMessage:"",isOauthLogin:!0,isAgreePolicyMaoyan:!1,isAgreePolicyMeituan:!1}),t.init(t.options)}),3e3)}else c.errorCode[e]?this.setData({oauthFail:!0,oauthFailMessage:"因不可知的原因授权失败，请稍后再试"}):c.accountErrorCode[e]?this.setData({oauthFail:!0,oauthFailMessage:"您的账号出现异常，请联系猫眼客服"}):this.setData({oauthFail:!0,oauthFailMessage:"因不可知的原因授权失败，请稍后再试"})},gotoPreviousPage:function(){var e=this.options.channelName;this.data.isOauthLogin?this.stats("b_movie_688hjllb_mc",{},"c_movie_t6hx7he4"):this.stats("b_movie_mdtiujbb_mc",{},"c_movie_od86sjwh"),c.meituanChannelName[e]?wx.navigateBack({delta:2}):navigateBack()},closeOauthLoginModal:function(){this.data.isOauthLogin?this.stats("b_movie_zrqnpbtx_mc",{},"c_movie_t6hx7he4"):this.stats("b_movie_ucclvsyw_mc",{},"c_movie_od86sjwh"),this.setData({oauthFail:!1})},addParamToUrl:function(e,t,o){return e+(e.indexOf("?")<0?"?":"&")+t+"="+o}})}();
},{isPage:true,isComponent:true,currentFile:'pages/login/oauth-login.js'});require("pages/login/oauth-login.js");