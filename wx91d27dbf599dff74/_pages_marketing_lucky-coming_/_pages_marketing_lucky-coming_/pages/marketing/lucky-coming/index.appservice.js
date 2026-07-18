$gwx73_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx73_XC_13 || [];
function gz$gwx73_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([3,'onGoHome'])
Z([3,'onNavBack'])
Z([[7],[3,'navbarData']])
Z([[7],[3,'retainBgImg']])
Z([3,'closeRetainModal'])
Z([[7],[3,'showRetain']])
Z([[7],[3,'retainType']])
Z([3,'closeErrorModal'])
Z([[7],[3,'btnText']])
Z([[7],[3,'icon']])
Z([[7],[3,'showErrorModal']])
Z([[7],[3,'showTopTitle']])
Z([[7],[3,'errorTips']])
Z([3,'setAssistModal'])
Z([[7],[3,'channel']])
Z([[7],[3,'itemId']])
Z([[7],[3,'showAssistModal']])
Z([[7],[3,'assistType']])
Z([[2,'==='],[[7],[3,'subCode']],[1,0]])
Z([3,'pageInit'])
Z([3,'lucky-coming'])
Z([a,[3,'background-position: 0 calc('],[[7],[3,'navHeight']],[3,'px - 200rpx); padding-top:'],[[7],[3,'navHeight']],[3,'px;']])
Z([[7],[3,'isOnShow']])
Z(z[15])
Z([[7],[3,'enter']])
Z([[7],[3,'publicityArea']])
Z(z[15])
Z([[7],[3,'drawArea']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNewUser']])
Z([[6],[[7],[3,'controlInfo']],[3,'showNewUserGuide']])
Z([[7],[3,'resourceImg']])
Z([[7],[3,'resourceInfo']])
Z([[7],[3,'resourceUrl']])
Z(z[15])
Z(z[25])
Z([[7],[3,'showArea']])
Z([[2,'!=='],[[7],[3,'subCode']],[1,undefined]])
})(__WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx73_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx73_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx73_XC_13=true;
var x=['./pages/marketing/lucky-coming/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx73_XC_13_1()
var c1D=_mz(z,'nav-bar',['bindgetnavinfo',0,'bindtriggergohome',1,'bindtriggernavback',1,'navBarData',2],[],e,s,gg)
_(r,c1D)
var o2D=_mz(z,'retain-modal',['bgImg',4,'bindconfirm',1,'show',2,'type',3],[],e,s,gg)
_(r,o2D)
var l3D=_mz(z,'modal',['bindconfirm',8,'btnText',1,'icon',2,'show',3,'showTopTitle',4,'title',5],[],e,s,gg)
_(r,l3D)
var a4D=_mz(z,'assist-modal',['bindsetAssistModal',14,'channel',1,'itemId',2,'show',3,'type',4],[],e,s,gg)
_(r,a4D)
var oZD=_v()
_(r,oZD)
if(_oz(z,19,e,s,gg)){oZD.wxVkey=1
var t5D=_mz(z,'view',['bindpagedatareload',20,'class',1,'style',2],[],e,s,gg)
var e6D=_mz(z,'winner-comp',['autoplay',23,'channel',1,'enter',2,'props',3],[],e,s,gg)
_(t5D,e6D)
var b7D=_mz(z,'lottery-comp',['channel',27,'initDrawArea',1,'isLogin',2,'isNewUser',3,'showNewUserGuide',4],[],e,s,gg)
var o8D=_mz(z,'resource-banner',['resourceImg',32,'resourceInfo',1,'resourceUrl',2],[],e,s,gg)
_(b7D,o8D)
var x9D=_mz(z,'lottery-list',['channel',35,'enter',1,'props',2],[],e,s,gg)
_(b7D,x9D)
_(t5D,b7D)
_(oZD,t5D)
}
else if(_oz(z,38,e,s,gg)){oZD.wxVkey=2
}
oZD.wxXCkey=1
oZD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx73_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx73_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/lucky-coming/index.wxml'] = [$gwx73_XC_13, './pages/marketing/lucky-coming/index.wxml'];else __wxAppCode__['pages/marketing/lucky-coming/index.wxml'] = $gwx73_XC_13( './pages/marketing/lucky-coming/index.wxml' );
	;__wxRoute = "pages/marketing/lucky-coming/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/lucky-coming/index.js";define("pages/marketing/lucky-coming/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:1,a={red:0,green:0,blue:0};if("transparent"===e||void 0===e)return e;if(/#[0-9A-Fa-f]{6}/.test(e)){var o=e.replace("#","").replace(/([0-9A-Fa-f]{2})(?!$)/g,"$1-").split("-"),s=n(o,3),i=s[0],r=s[1],l=s[2];a.red=parseInt(i,16),a.green=parseInt(r,16),a.blue=parseInt(l,16)}return"rgba("+a.red+","+a.green+","+a.blue+","+t+")"}function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments[1],n=a({},c,e);return{title:n.shareTitle,path:t,imageUrl:n.shareImg}}var a=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(e[n]=a[n])}return e},n=function(){function e(e,t){var a=[],n=!0,o=!1,s=void 0;try{for(var i,r=e[Symbol.iterator]();!(n=(i=r.next()).done)&&(a.push(i.value),!t||a.length!==t);n=!0);}catch(e){o=!0,s=e}finally{try{!n&&r.return&&r.return()}finally{if(o)throw s}}return a}return function(t,a){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return e(t,a);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}(),o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a]);return t.default=e,t}(require("../../../common/login/login")),s=require("../../../bases/page.js"),i=require("./utils/api.js"),r=require("./utils/log.js"),l=require("./utils/login"),c={shareImg:"https://img13.360buyimg.com/imagetools/jfs/t1/137974/39/32083/77420/63915531E8764a311/2ca7bac2e519ae99.png",shareTitle:"天天好运来，欧气滚滚来，分享我的好运，祝你好运加倍来！"};new s.JDPage({data:{navbarData:{navigationBarTextStyle:"white",backgroundValue:"rgba(0, 0, 0, 0)",isShowCapsule:!0,isCustom:!1,isCustomNavBack:!0,isCustomGoHome:!0,title:"免费抽水果"},navHeight:0,showRetain:!1,retainBgImg:"",retainType:"",hasNavBack:!1,isOnShow:!0,showArea:[],publicityArea:{ruleText:"",luckyKing:null,winUser:[]},controlInfo:{showNewUserGuide:!1},drawArea:[],isLogin:!1,isNewUser:!1,isShowHelper:!1,helperTitle:"",helperBtn:"",resourceImg:"",showTopTitle:!1,errorTips:"",btnText:"",icon:"close",assistType:"0",showAssistModal:!1,showErrorModal:!1,hasItemId:""},onLoad:function(e){var t=e.channel,a=void 0===t?"":t,n=e.enter,o=void 0===n?"":n,s=e.itemId,i=void 0===s?"":s;this.setData({channel:a,enter:o,itemId:i})},onReady:function(){},onShow:function(){var e=this;r.ZwReport.pv(),o.login({mode:"silent"}).then(function(t){e.pageInit()}).catch(function(t){e.pageInit()}),this.setData({hasNavBack:!1,isOnShow:!0})},onHide:function(){this.setData({isOnShow:!1}),r.ZwReport.pageUnload()},onUnload:function(){r.ZwReport.pageUnload()},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(e){var a=this;if(console.log(e),"button"==e.from){var n=e.target.dataset.assistInfo;if(1==n.assistStatus)return new Promise(function(e,o){var s=n.assistId,r=a.data.channel;(0,i.requestDataBySign)("bocai_startFission",{channel:r,assistTaskId:s}).then(function(n){var s=n.code,i=n.subCode,r=n.data;if(0==s&&0==i){var l=t(a.data.shareInfo,"pages/marketing/lucky-coming/index?enter=6&channel="+a.data.channel+"&itemId="+r);e(l)}else 123===i?a.setData({showErrorModal:!0,errorTips:"未绑定手机\n需要绑定手机号才能参与活动哦",btnText:"立即绑定",showTopTitle:!1,assistType:"noLogin",icon:"close"}):124===i?a.setData({showErrorModal:!0,errorTips:"你已经参与过啦\n同个手机号下只能有1个账号参与哦",btnText:"我知道了",showTopTitle:!1,assistType:"3",icon:"close"}):(wx.showToast({icon:"error",title:n.message}),o());a.pageInit()})});if(2==n.assistStatus){var o=(e.target.dataset.assistInfo||{}).itemId;return t(this.data.shareInfo,"pages/marketing/lucky-coming/index?enter=6&channel="+this.data.channel+"&itemId="+o)}return Promise.reject()}return this.data.shareInfo&&0!=this.data.shareInfo.shareSwitch?(r.ZwReport.click({eid:"W_jdgwxcx_bocaigame_share"}),t(this.data.shareInfo,"pages/marketing/lucky-coming/index?enter=3&channel="+this.data.channel)):Promise.reject()},pageInit:function(){var e=this,t=wx.getSystemInfoSync().platform;if("windows"!==t&&"mac"!==t){var n=this.data,o=n.channel,s=n.navbarData,l=n.enter,c=function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:408,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"网络异常，请稍后再来~";wx.hideShareMenu({menus:["shareAppMessage"]}),e.setData({subCode:t,subCodeMsg:a})};(0,i.requestDataBySign)("bocaiGameMainPage",{channel:o},{verifyCode:"3d5f6"}).then(function(t){if(console.log("------ data: ",t),0!==t.code||0!==t.subCode)return e.setData({navbarData:a({},s,{navigationBarTextStyle:"black"})}),void c(t&&t.subCode,t&&t.message);if(t.data){var n=t.data,o=n.channel,i=n.userType,h=n.sceneId,u=n.shareInfo,d=n.userScene,g=0,p="";r.ZwReport.setCommonParams({enter:l,channel:o,userType:i,sceneId:h,userScene:d}),u&&!0===u.shareSwitch||(wx.hideShareMenu({menus:["shareAppMessage"]}),"3"===l&&(g=199,p="活动正在升级中，去首页逛逛吧")),e.setData(a({},t.data,{isLogin:1==h,isNewUser:1==i,subCode:g,subCodeMsg:p})),e.checkAssist()}else c()}).catch(function(e){console.log("bocaiGameMainPage:",e,e.message),c()})}else this.setData({navbarData:a({},s,{navigationBarTextStyle:"black"}),subCode:-1,subCodeMsg:"目前活动仅支持在手机端参与\n请更换设备进行体验哦~"})},checkAssist:function(){var e=this,t=this.data,a=t.channel,n=t.itemId,o=t.hasItemId,s=t.showAssistModal,r=t.showErrorModal;n&&o!==n?(0,i.requestDataBySign)("bocai_queryGuestAssist",{itemId:n,channel:a}).then(function(t){console.log("---------queryGuestAssist",o,n,t);var a=t.subCode,s=t.code,i=t.message;0===s&&0===a?e.setData({showAssistModal:!0,assistType:"0"}):[130,136].indexOf(a)>=0?getApp().event.emit("marketing:luckyComing:autoDialog"):102===a?e.setData({showErrorModal:!0,errorTips:"您还未登录\n登录后才能为好友助力哦~",btnText:"立即登录",icon:"nologin",assistType:"2",showTopTitle:!0}):[131,132,133,134].indexOf(a)>=0?e.setData({showErrorModal:!0,errorTips:i,btnText:"我也要免费抽",assistType:"3",icon:"close",showTopTitle:!0}):e.setData({showErrorModal:!0,errorTips:i||"活动太火爆了~去逛逛其他好货吧",btnText:"去领其他福利",assistType:"4",icon:"wait",showTopTitle:!0}),e.setData({hasItemId:n})}).catch(function(t){getApp().event.emit("marketing:luckyComing:autoDialog"),console.log("err queryGuestAssist:",t&&t.message),e.setData({hasItemId:n})}):s||r||(console.log("-------111"),getApp().event.emit("marketing:luckyComing:autoDialog"))},setNavInfo:function(e){console.log(e.detail),this.setData({navHeight:e.detail.navHeight})},onNavBack:(0,i.throttle)(function(){this.showRetainModal("back")}),onGoHome:(0,i.throttle)(function(){this.showRetainModal("home")}),showRetainModal:function(e){var t=this;console.log("showRetainModal:",e);var a=!1,n=this,o=function(){t.data.hasNavBack||a||(t.setData({hasNavBack:!0}),a=!0,console.log("showRetainModal 跳转-",e),"back"===e?wx.navigateBack():n.$goto("/pages/index/index"))};return 0!==this.data.subCode?(console.log("showRetainModal-主接口异常情况下，直接跳过"),void o()):(setTimeout(function(){a||(console.log("showRetainModal-timeout"),o())},3e3),(0,i.requestDataBySign)("miniTask_queryRetainPop",{source:"bocai-game"}).then(function(n){console.log("miniTask_queryRetainPop",n),n&&0===n.code&&0===n.subCode&&n.data&&n.data.bgImage&&!a?(a=!0,t.setData({showRetain:!0,retainBgImg:n.data.bgImage,retainType:e})):o()}).catch(function(e){console.log("miniTask_queryRetainPop: ",e&&e.message,a),o()}))},closeRetainModal:function(){this.setData({showRetain:!1})},handleClickToHelper:function(){this.setData({isShowHelper:!0,helperTitle:"今日邀请记录",helperBtn:"邀好友助力"})},setOpacity:function(t){this.setData({"navbarData.backgroundValue":e("#55016D",t)})},calculateNavConfig:function(e){var t=this.data.navHeight||0,a=void 0;a=e<=1/3*t?0:e<=t?(e-1/3*t)/(2/3*t):1,this.setOpacity(a)},onPageScroll:function(e){var t=(e||{}).scrollTop;this.calculateNavConfig(t),0===t&&this.setOpacity(0)},closeErrorModal:function(){var e=this.data,t=e.assistType,a=void 0===t?"":t,n=e.channel,o=e.enter;if(this.setData({showErrorModal:!1}),"noLogin"==a){var s="https://sec.m.jd.com/todo/bindMobile?s=1&returnURL="+encodeURIComponent("/pages/marketing/lucky-coming/index?enter="+o+"&channel="+n);console.log("-----------login",s),this.$goto(s)}else"2"==a?this.handelLogin():"4"==a?this.$goto("/pages/marketing/glb/glb/index?id=822&channel=fruit"):getApp().event.emit("marketing:luckyComing:autoDialog")},setAssistModal:function(e){var t=e.detail,a=t.showAssistModal,n=void 0!==a&&a,o=t.assistType,s=void 0===o?"":o;this.setData({showAssistModal:n,assistType:s})},handelLogin:function(){var e=this;console.log("handelLogin"),(0,l.login)({mode:"forced"}).then(function(t){console.log("登录成功",t),e.setData({hasItemId:""}),e.pageInit()}).catch(function(e){console.log("登录失败",e&&e.message),wx.showToast({icon:"none",title:e&&e.message,duration:2e3})})}});
},{isPage:true,isComponent:true,currentFile:'pages/marketing/lucky-coming/index.js'});require("pages/marketing/lucky-coming/index.js");