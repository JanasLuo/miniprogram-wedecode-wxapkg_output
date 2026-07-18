$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'border-left-color: black; border-bottom-color: black;'])
Z([[7],[3,'customBack']])
Z([3,'customNavigtaion'])
Z([3,'#fff'])
Z([3,'登录猫眼电影演出'])
Z([3,'color: black'])
Z([[7],[3,'loginModalShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./pages/login/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=e_[x[0]].j
var oD=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',0,'customBack',1,'id',1,'navBgColor',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,oD)
var xC=_v()
_(r,xC)
if(_oz(z,6,e,s,gg)){xC.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/login/index.wxml'] = [$gwx0_XC_0, './pages/login/index.wxml'];else __wxAppCode__['pages/login/index.wxml'] = $gwx0_XC_0( './pages/login/index.wxml' );
	;__wxRoute = "pages/login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/login/index.js";define("pages/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function o(n,i){try{var a=t[n](i),s=a.value}catch(e){return void r(e)}if(!a.done)return Promise.resolve(s).then((function(e){o("next",e)}),(function(e){o("throw",e)}));e(s)}("next")}))}}var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(e[o]=r[o])}return e},r=require("../../scripts/utils"),o=require("../user/static/_user"),n=require("../../scripts/user"),i=require("../../scripts/login"),a=require("../../scripts/user"),s=require("../../config/wallet").tabBarPages,c=getApp();c.MoviePage({val_cid:"c_movie_wxlogin",data:{loginModalShow:!1,isAgreePolicy:!1,canIUseGetUserProfile:!1},onLoad:function(e){this.options=e,this.customNavigtaion=this.selectComponent("#customNavigtaion"),this.initOption();var t=c.systemInfoSync(),o=t&&t.SDKVersion||"",n=!!wx.getUserProfile&&(0,r.compareVersion)(o,"2.10.4")>-1&&(0,r.compareVersion)(o,"2.27.1")<0;this.setData({customBack:this.customBack.bind(this),canIUseGetUserProfile:n})},onShow:function(){c.updateCode()},initOption:function(){var e=this.options,t=e.url,r=e.ignoreLogin,o=e.fromCheckLogin;try{t&&-1===t.indexOf("/pages/webview/webview")&&-1===t.indexOf("/pages/mt/webview")&&(t=decodeURIComponent(t))}catch(e){t=""}this.setData({url:t,ignoreLogin:"true"===r,fromCheckLogin:"true"===o})},customBack:function(){var t=this;return e(regeneratorRuntime.mark((function e(){var r,o,n,i;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=t.data,o=r.url,n=r.fromCheckLogin,i=r.ignoreLogin,t.stats("b_movie_return_mc"),!n||1!==c.pages().length||s.includes(o.split("?")[0])){e.next=5;break}return c.goto("/pages/movie/index",!0),e.abrupt("return");case 5:if(!n||!c.loginFail){e.next=8;break}return c.loginFail.call(t),e.abrupt("return");case 8:if(!i||!o){e.next=11;break}return c.goto(o,!0),e.abrupt("return");case 11:c.goto(-1);case 12:case"end":return e.stop()}}),e,t)})))()},closeLoginModal:function(){this.setData({loginModalShow:!1})},onGetPhoneNumber:function(t){var r=this;return e(regeneratorRuntime.mark((function e(){var o,n,s,u,l,g,f,d,h;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=t.detail,n=o.errMsg,s=o.encryptedData,u=o.iv,r.stats("b_movie_z8swk2to_mc"),"getPhoneNumber:ok"!==n){e.next=20;break}if(r.setMetric("getPhoneNumber",1,{type:"login"}),l=r.ticket,r.stats("b_movie_ckymqwlc_mc"),r.closeLoginModal(),c.$openId){e.next=10;break}return e.next=10,c.openid().then((function(e){c.$openId=e}));case 10:return g={code:c.getCode(),encryptedData:s,iv:u},e.next=13,c.getFingerprint();case 13:f=e.sent,d=c.$systemInfo?c.$systemInfo.system.split(" ")[0].toLocaleLowerCase():"",h="android"===d?1:"ios"===d?2:3,r.getPhoneNumberParams={thirdType:i.loginAppName[c.appName]||"maoyan",authParam:JSON.stringify(g),ticket:l,loginChannel:c.channelId,fingerprint:f,os:h,clientType:2},a.bindPhoneNumberFromLogin(r.getPhoneNumberParams,r.handleUserInfo.bind(r)),e.next=22;break;case 20:r.stats("b_movie_2kw7hnrh_mc"),r.reportError({message:"核心业务-微信授权手机号失败",err:t});case 22:case"end":return e.stop()}}),e,r)})))()},onMaoyanLogin:function(e){this.stats("b_movie_clickwxlogin_mc");var t=(c.getPropSafely("detail.currentTarget.dataset.url",e,"")?e.detail:e).detail;if(t.errMsg&&"getUserInfo:ok"!==t.errMsg)return this.stats("b_movie_vsdqczol_mc"),void this.loginFail();this.stats("b_movie_necxz0rr_mc"),this.login()},login:function(e){this.data.canIUseGetUserProfile||(e=null);var t=this;wx.showToast({title:"登录中...",icon:"loading",duration:1e4}),wx.login({timeout:5e3,success:function(r){if(r.code){c.setCode(r.code);var o=function(e,r){c.uuidV2().then((function(){return i.wxUserInfo(e,r)})).then((function(e){var r=e.body,o=r.error,n=r.data;if(o)throw o;if(!n.ticket)throw n;c.updateCode(),wx.hideToast(),t.ticket=n.ticket,t.setData({loginModalShow:!0},(function(){return t.viewReport()}))})).catch((function(e){if(wx.hideToast(),e&&"risk"!==e.message){var r=new Error(e.message);throw r.code=e.code,t.loginFail("登录失败，请稍后重试"),r}throw e})).catch((function(e){t.reportError({message:"核心业务-注册登录兜底错误",error:{stack:e.stack,message:e.message}})}))};e?o(r.code,e):wx.getUserInfo({success:function(e){var n=e.userInfo;t.data.canIUseGetUserProfile||(n.nickName=null,n.avatarUrl=null,e.userInfo=n,e.rawData=JSON.stringify(n)),o(r.code,e)},fail:function(e){t.loginFail("登录失败，请稍后重试"),t.reportError({message:"核心业务-获取用户信息失败",err:e})}})}else t.reportError({message:"核心业务-wx.login 没有获取到code",res:r})},fail:function(e){t.loginFail("登录失败，请稍后重试"),e&&e.errMsg&&e.errMsg.includes("timeout")?t.reportError({message:"核心业务-wx.login - 请求超过5s",err:e}):t.reportError({message:"核心业务-wx.login 没有获取到code",err:e})}})},getUserProfile:function(){var e=this,t=this;this.stats("b_movie_clickwxlogin_mc");var r=function(){t.stats("b_movie_vsdqczol_mc"),t.loginFail()};wx.getUserProfile({lang:"zh_CN",desc:"为用户提供更好的功能和服务",success:function(o){o.errMsg&&"getUserProfile:ok"!==o.errMsg?r():(t.stats("b_movie_necxz0rr_mc"),e.login(o))},fail:function(e){r(),t.reportError({message:"核心业务 - getUserProfile 获取用户信息失败",err:e})}})},handleUserInfo:function(e){var r=e.token,i=e.userId,a=e.mobile,s=e.appUserId,u=e.avatarUrl;c.$openId||(c.$openId=s);var l=t({},e,{userInfo:e});c.$wxUserInfo&&c.$wxUserInfo.userInfo&&this.data.canIUseGetUserProfile&&(c.$wxUserInfo.avatarUrl=u||o.defaultValue.defaultAvatar,c.$wxUserInfo.userInfo.avatarUrl=u||o.defaultValue.defaultAvatar,l=c.$wxUserInfo);var g={token:r,userId:i,mobile:a,openId:c.$openId,wxUserInfo:l};c.$unionId||n.unionid(g),n.saveUser(g),c.remove("user-logout"),wx.hideToast(),this.afterLogin()},afterLogin:function(){var e=this.data.url;wx.setStorageSync("mt_myOpenId",""),e?c.goto(e,!0):c.goto(-1)},loginFail:function(e){var t=this.data,r=t.ignoreLogin,o=t.fromCheckLogin;return wx.hideToast(),r?(this.afterLogin(),void setTimeout((function(){e&&c.page().toast(e)}),1500)):o&&c.loginFail?(c.loginFail.call(this),void setTimeout((function(){e&&c.page().toast(e)}),1500)):void(e&&this.toast(e))},toggleCheck:function(){var e=this.data.isAgreePolicy;this.setData({isAgreePolicy:!e})},disableLogin:function(){this.toast("请先勾选同意服务协议")},handlerVerify:function(e){var r=e.detail,o=r.ret,n=r.ticket;0===o?a.bindPhoneNumberFromLogin(t({},this.getPhoneNumberParams,{ticket:this.data.riskRequestCode,riskValidateData:JSON.stringify({ticket:n})}),this.handleUserInfo.bind(this)):this.toast("验证失败，请稍后再试")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/login/index.js'});require("pages/login/index.js");