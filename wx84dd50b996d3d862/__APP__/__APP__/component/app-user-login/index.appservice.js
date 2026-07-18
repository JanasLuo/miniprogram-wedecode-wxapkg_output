$gwx_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_42 || [];
function gz$gwx_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isLoadFinish']])
Z([[7],[3,'palletShow']])
Z([3,'wxLoginTap'])
Z([3,'btn-sty'])
Z([[2,'&&'],[[7],[3,'sessionKey']],[[7],[3,'isChecked']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_42=true;
var x=['./component/app-user-login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_42_1()
var fCJ=_v()
_(r,fCJ)
if(_oz(z,0,e,s,gg)){fCJ.wxVkey=1
var cDJ=_n('view')
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,1,e,s,gg)){hEJ.wxVkey=1
}
var oFJ=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var cGJ=_v()
_(oFJ,cGJ)
if(_oz(z,4,e,s,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
_(cDJ,oFJ)
hEJ.wxXCkey=1
_(fCJ,cDJ)
}
fCJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/app-user-login/index.wxml'] = [$gwx_XC_42, './component/app-user-login/index.wxml'];else __wxAppCode__['component/app-user-login/index.wxml'] = $gwx_XC_42( './component/app-user-login/index.wxml' );
	;__wxRoute = "component/app-user-login/index";__wxRouteBegin = true;__wxAppCurrentFile__="component/app-user-login/index.js";define("component/app-user-login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../@babel/runtime/helpers/asyncToGenerator"),n=u(require("../../utils/debounce.js")),i=u(require("../../service/user.js")),s=u(require("../../utils/cache/cacheutil.js")),o=u(require("../../utils/dayjs.js")),r=require("../../service/getWxOpenId");function u(e){return e&&e.__esModule?e:{default:e}}var c=0,l=["pages/home/index","pages/index/index","pages/used/index"];Component({options:{addGlobalClass:!0},properties:{golbalClassName:String,zIndex:{type:Number,value:2e3},callType:{type:String,value:"default"}},data:{__backShowTabBar:!1,isLoadFinish:!1,palletShow:!1,animationData:null,isChecked:!1,sessionKey:"",isLogin:!1,userInfo:"",callFrom:"",statArgv:"",nativeUrl:""},lifetimes:{created:function(){this.updateUserInfo()}},pageLifetimes:{show:function(){this.data.__backShowTabBar&&(this.data.__backShowTabBar=!1,wx.showTabBar({animation:!0})),this.updateUserInfo()}},methods:{getUserInfo:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.data.callFrom=e.callFrom||"",this.data.statArgv=e.statArgv||"",this.data.nativeUrl=e.nativeUrl||"",this.popShowFunction()},updateUserInfo:function(){var e=this;new Promise((function(e){var t=wx.getStorageSync("cachekey.userinfo");t&&t.data?e({userid:t.data.userid,session:t.data.session,nickname:t.data.nickname,headimage:t.data.headimage}):e({userid:0,session:""})})).then((function(t){e.setData({userInfo:t,isLogin:t.userid>0})}))},loginSuccess:function(){this.popHideFunction();var e=this.data,t=e.callFrom,a=e.nativeUrl;if(this.triggerEvent("success",t),a)wx.navigateTo({url:a});else{var n=getCurrentPages(),i=n[n.length-1];if(t){if("moto-inquiry"===t)i.selectComponent("#motoInquiry").loginSuccess(t);if("pop-inquiry"===t){if("pintuan"==this.data.callType){var s=i.selectComponent("#pintuanInquiry");return void(s&&s.loginSuccess(t))}i.selectComponent("#appInquiry").loginSuccess(t)}}}},popShowFunction:function(){var e=this,t=this.data,a=t.isLogin,n=t.userInfo;if(a)this.triggerEvent("userinfo",n);else{this.setData({isChecked:!1,isLoadFinish:!0,palletShow:!0},(function(){e.animationShow()}));var i=getCurrentPages(),s=i[i.length-1];l.indexOf(s.route)>=0&&wx.hideTabBar({animation:!0}),this.wxLogin()}},popHideFunction:function(e){var t=this;e&&"tap"===e.type&&this.triggerEvent("close");var a=getCurrentPages(),n=a[a.length-1],i=this.data.userInfo,s=wx.createAnimation();s.translateY(c||1e3).step({duration:400,timingFunction:"linear"}),this.setData({animationData:s},(function(){i.userid>0&&t.triggerEvent("userinfo",i),setTimeout((function(){t.setData({palletShow:!1}),l.indexOf(n.route)>=0&&wx.showTabBar({animation:!0,fail:function(e){e&&-1!==e.errMsg.replace(/\s+/g,"").toLowerCase().indexOf("nottabbarpage")&&(t.data.__backShowTabBar=!0)}})}),400)}))},animationShow:function(){var e=wx.createAnimation();(e.translateY(0).step({duration:400,timingFunction:"linear"}),this.setData({animationData:e}),c)||this.createSelectorQuery().select("#popBox").boundingClientRect((function(e){c=e.height})).exec()},checkRead:function(){this.setData({isChecked:!this.data.isChecked})},goLoginPage:function(){var e=this.data,t=e.isChecked,a=e.callFrom,n=e.statArgv,i=e.nativeUrl;this.popHideFunction();var s=getCurrentPages(),o=s[s.length-1];if(o.data.pageWaitForLogin=!0,o.data.pageWaitForLoginName=a,wx.navigateTo({url:"/view/login/login?agreementChecked=".concat(t?1:0,"&statArgv=").concat(n,"&nativeUrl=").concat(encodeURIComponent(i))}),a&&"guide-block"===a){var r=getCurrentPages();r[r.length-1].selectComponent("#appGuideLogin").loginToNative()}},wxLogin:function(){var e=this;return a(t().mark((function a(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,r.getSessionKey)();case 2:n=t.sent,e.setData({sessionKey:n});case 4:case"end":return t.stop()}}),a)})))()},getPhoneNumber:function(e){e.detail.iv&&this.loginAuthorize(e)},loginAuthorize:function(e){var n=this;return a(t().mark((function a(){var r,u,c,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data.sessionKey,t.next=3,i.default.appAuthorize(e.detail,r);case 3:if(u=t.sent){t.next=8;break}return wx.showToast({icon:"none",title:"系统开了小差~再试一次吧"}),n.wxLogin(),t.abrupt("return");case 8:c=wx.getStorageSync(s.default.MineRedirectLogin),l=(0,o.default)().format("YYYYMMDD"),(!c||c&&c.time!==(0,o.default)().format("YYYY-MM-DD"))&&s.default.put(s.default.MineRedirectLogin,l,-1),n.setData({isLogin:!0,userInfo:u},(function(){n.loginSuccess(),n.loginSuccessStat(u.userid)}));case 12:case"end":return t.stop()}}),a)})))()},loginSuccessStat:function(t){var a=this.data.statArgv,n=getCurrentPages(),i={page:n[n.length-1].route,userid:t};a&&(i=e(e({},JSON.parse(a)),i)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",i)},wxLoginTap:function(){var e=this,t=this.data,a=t.isChecked,n=t.sessionKey;getApp().ah_stat().Event.stat("evt","click","wxapp_oauthpage_authorize_click"),a?n||wx.showToast({icon:"none",title:"请点击重试"}):wx.showModal({title:"温馨提示",content:"阅读并同意《用户协议》及《隐私政策》可以继续登录",success:function(t){t.confirm&&e.setData({isChecked:!0})}})},navigatorTo:(0,n.default)((function(e){var t=e.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(t)})}),300)}});
},{isPage:false,isComponent:true,currentFile:'component/app-user-login/index.js'});require("component/app-user-login/index.js");