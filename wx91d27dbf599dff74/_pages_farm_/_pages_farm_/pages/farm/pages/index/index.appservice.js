$gwx54_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_89 || [];
function gz$gwx54_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([1,true])
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z(z[1])
Z([3,'onLittleHornDisplay'])
Z([3,'little-horn'])
Z([[7],[3,'littleHornData']])
Z([[7],[3,'showUserInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_89=true;
var x=['./pages/farm/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_89_1()
var oJU=_v()
_(r,oJU)
if(_oz(z,0,e,s,gg)){oJU.wxVkey=1
var xKU=_n('view')
var fMU=_mz(z,'nav-bar',['__fn_onGetnavinfo',1,'bindgetnavinfo',1,'navBarData',2],[],e,s,gg)
_(xKU,fMU)
var cNU=_mz(z,'little-horn',['__fn_onLittleHornDisplay',4,'bindlittleHornDisplay',1,'id',2,'littleHornData',3],[],e,s,gg)
_(xKU,cNU)
var oLU=_v()
_(xKU,oLU)
if(_oz(z,8,e,s,gg)){oLU.wxVkey=1
var hOU=_n('user-info')
_(oLU,hOU)
}
var oPU=_n('main-page')
_(xKU,oPU)
oLU.wxXCkey=1
oLU.wxXCkey=3
_(oJU,xKU)
}
oJU.wxXCkey=1
oJU.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/index/index.wxml'] = [$gwx54_XC_89, './pages/farm/pages/index/index.wxml'];else __wxAppCode__['pages/farm/pages/index/index.wxml'] = $gwx54_XC_89( './pages/farm/pages/index/index.wxml' );
	;__wxRoute = "pages/farm/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/index/index.js";define("pages/farm/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function n(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":r(t))&&"function"!=typeof t?e:t}function o(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":r(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var r="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var a,i,s,c,u=function(){function e(e,t){for(var n=0;n<t.length;n++){var o=t[n];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(e,o.key,o)}}return function(t,n,o){return n&&e(t.prototype,n),o&&e(t,o),t}}(),p=function e(t,n,o){null===t&&(t=Function.prototype);var r=Object.getOwnPropertyDescriptor(t,n);if(void 0===r){var a=Object.getPrototypeOf(t);return null===a?void 0:e(a,n,o)}if("value"in r)return r.value;var i=r.get;return void 0!==i?i.call(o):void 0},d=require("../../npm/@tarojs/taro-weapp/index.js"),f=e(d),l=require("../../npm/@tarojs/redux/index.js"),m=require("../../npm/@jmfe/jm-common/bundle/jm-common.js"),h=require("../../redux/store/index.js"),g=e(require("../../libs/common/imageFormatter/checkImageSupport/index.weapp.js")),_=require("../../adapters/report.js"),v=e(require("../../libs/common/api.js")),y=require("../../libs/common/shareConfig.js"),w=require("../../adapters/newReport/index.weapp.js"),P=require("../../adapters/lbs/index.weapp.js"),b=require("../../adapters/localStorage/index.weapp.js"),T=e(require("../../libs/common/riskHandle.js")),S=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n]);return t.default=e,t}(require("../../redux/action/MainPageAction.js")),I=require("../../redux/action/FriendTabAction.js"),k=require("../../redux/action/TaskListAction.js"),C=require("../../redux/action/DetentionAction.js"),x=require("../../redux/action/FriendAssistNewAction.js"),F=require("../../redux/action/SignInAction.js"),j=require("../../redux/action/ConfigAction.js"),B=(0,h.getGardenStore)();(0,l.setStore)(B),l.ReduxContext.Provider&&(l.ReduxContext.Provider({store:B}),l.ReduxContext.Provider({store:B}));var D=(a=(0,l.connect)(function(e){return{farmUserPro:e.MainPageReduce.farmUserPro,h5ShieldConfig:e.MainPageReduce.h5ShieldConfig,farmShareConfig:e.ConfigReduce.farmShareConfig,masterPin:e.ConfigReduce.masterPin,showSignInPage:e.SignInReduce.showSignInPage,clockInConfig:e.SignInReduce.clockInConfig,showFriendTab:e.FriendTabReduce.showFriendTab,surpriseModal:e.SurpriseReduce.surpriseModal,showUserInfo:e.UserInfoReduce.showUserInfo,demotion:e.MainPageReduce.demotion,demotionUrl:e.MainPageReduce.demotionUrl,demotionExp:e.MainPageReduce.demotionExp}},function(e){return{setPageParam:function(t){e((0,j.Set_Page_Params_Action)(t))},fetchToStay:function(t){e((0,C.fetchToStayModal)(t))},fetchPageConfig:function(){e((0,j.Async_Fetch_Img_Config)()),e((0,j.Async_Fetch_Share_Config)()),e((0,j.Async_Fetch_MPin)()),e((0,x.fetchFarmMarkStatus)())},setNavBarInfo:function(t){e((0,j.Set_Nav_Bar_Info_Action)(t))},Show_Friend_Tab:function(t){e((0,I.asyncGetFriendList)(null,t))},Fetch_Task_Data_Static:function(){e((0,k.Asnyc_Refresh_Task_List)())},Clock_In_Visible:function(t){e((0,F.ClockInPageVisible)(t))},Hide_Popup:function(){e({type:"Hide_Easter_Egg_Browse_Toast"}),e({type:"Hide_Timing_Toast"}),e({type:"Hide_Reward_For_Old_Toast"}),e({type:"HIDE_CHECK_IN"}),e({type:"Clear_Popup_Queue"})},refreshInitData:function(){e(S.Async_Refresh_Init_Data())},Do_Browse_Task:function(t,n,o){var r=2<arguments.length&&void 0!==o?o:0;(0,v.default)("browseAdTaskForFarm",{advertId:t,type:n,adType:r},!1).then(function(t){switch(t.code){case"0":(0,v.default)("taskInitForFarm",{},!1).then(function(t){"0"==t.code&&(e(function(e){return{type:"Fetch_List_Data_SUCCESS",data:e}}(t)),e(S.onActionInitSuccess()))});break;case"400":f.default.showToast({title:t.message||"活动参与异常，请您通过正规渠道参与活动哦~",icon:"none"});break;default:f.default.showToast({title:"啊哦～出了点问题",icon:"none"})}}).catch(function(e){f.default.showToast({title:e.message||"啊哦～出了点问题",icon:"none"})})}}}))((c=s=function(){function e(){var o,r,a;t(this,e);for(var i=arguments.length,s=Array(i),c=0;c<i;c++)s[c]=arguments[c];return(r=a=n(this,(o=e.__proto__||Object.getPrototypeOf(e)).call.apply(o,[this].concat(s)))).$usedState=["navBarData","littleHornData","setPageParam","fetchPageConfig","showFriendTab","refreshInitData","Show_Friend_Tab","Hide_Popup","masterPin","farmShareConfig","farmUserPro","surpriseModal","showSignInPage","Clock_In_Visible","clockInConfig","Do_Browse_Task","Fetch_Task_Data_Static","fetchToStay","setNavBarInfo","showUserInfo"],a.config={navigationBarTitleText:"免费水果",usingComponents:{"nav-bar":"../../../../components/nav-bar/nav-bar","little-horn":"/pages/common-components/little-horn/little-horn"},componentPlaceholder:{"little-horn":"view"},navigationStyle:"custom"},a.getPageParams=function(){var e=a.$router.params||{},t=Object.keys(e).filter(function(e){return-1===["originParams","navStart","originOpts"].indexOf(e)}),n={},o=!0,r=!1,i=void 0;try{for(var s,c=t[Symbol.iterator]();!(o=(s=c.next()).done);o=!0){var u=s.value;n[u]=decodeURIComponent(e[u])}}catch(e){r=!0,i=e}finally{try{!o&&c.return&&c.return()}finally{if(r)throw i}}return n},a.getPagePath=function(){return a.$router.path||{}},a.handleWebviewVisible=function(){(0,m.isApp)("jd")&&(window.webviewVisible=function(e){e&&(a.handleBrowseTaskBack(!0),a.props.showSignInPage&&a.props.Clock_In_Visible(a.props.clockInConfig),a.props.showFriendTab&&(a.props.Show_Friend_Tab(!0),a.props.refreshInitData()))})},a.handleBrowseTaskBack=function(){var e=0<arguments.length&&void 0!==arguments[0]&&arguments[0],t=(0,b.getStorageSync)("Browse_Start_Time"),n=(0,b.getStorageSync)("Browse_Task_Info")||{},o=n.taskInfo,r=n.adType,i=void 0===r?0:r;t&&o.advertId?((new Date).getTime()-t<(o.time?1e3*o.time:5e3)?f.default.showToast({title:"时间不够哦~",icon:"none"}):a.props.Do_Browse_Task(o.advertId,0,i),(0,b.removeStorage)("Browse_Start_Time"),(0,b.removeStorage)("Browse_Task_Info")):e&&a.props.Fetch_Task_Data_Static()},a.onNavBack=function(){a.detenTionToastLimit("back")},a.onGoHome=function(){a.detenTionToastLimit("home")},a.detenTionToastLimit=function(e){a.props.fetchToStay(e)},a.setNavInfo=function(e){a.props.setNavBarInfo(e.detail)},a.onLittleHornDisplay=function(e){e.detail},a.customComponents=["UserInfo","MainPage"],n(a,r)}return o(e,d.Component),u(e,[{key:"_constructor",value:function(t){p(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.state={navBarData:{title:"免费水果",capsuleType:"full"},littleHornData:{pageKey:"garden"}},this.isReportABExposure=!1,this.$$refs=[]}},{key:"componentWillMount",value:function(){var e=this.getPageParams();(0,T.default)(e),this.props.setPageParam(e),this.props.fetchPageConfig(),wx.showShareMenu({withShareTicket:!0}),w.logUtil.set({urlParam:e,pageId:"W_jdgwxcx_farm_home"}),(0,g.default)()}},{key:"componentDidMount",value:function(){}},{key:"componentDidShow",value:function(){this.handleBrowseTaskBack(!0),this.props.showFriendTab&&(this.props.refreshInitData(),this.props.Show_Friend_Tab(!0)),(0,w.universalReportPv)({pageId:"W_jdgwxcx_farm_home",pparam:{area:(0,P.getLBSArea)()}}),(0,_.universalReportPv)()}},{key:"componentDidHide",value:function(){this.props.Hide_Popup()}},{key:"componentWillUpdate",value:function(e,t){}},{key:"onShareAppMessage",value:function(e){if("button"===e.from){var t=e.target.id,n=this.props,o=n.masterPin,r=n.farmShareConfig,a=n.farmUserPro,i=n.surpriseModal,s=e.target.dataset.shareinfo.shareCode,c=void 0===s?"":s;switch(t){case"friendAssistBtn":return{title:r.masterHelpTask||"拜托帮我点一下，你也能拿免费水果哦！",path:(0,y.getWxFarmPath)(r)+"?shareCode="+c+"&mpin="+o,imageUrl:r.shareImg&&r.shareImg.masterHelpTaskImg||""};case"inviteToFarmBtn":var u=a.name,p=void 0===u?"":u,d=r.inviteToFarm,f=void 0===d?"":d;return{title:p&&f?p+f:"水果免费领，包邮送到家哦！",path:(0,y.getWxFarmPath)(r)+"?inviteCode="+c+"&mpin="+o,imageUrl:r.shareImg&&r.shareImg.inviteToFarmImg[p]||""};case"callFriendBtn":case"inviteFriendBtn":case"inviteFriendToFarmBtn":var l=r.farmFriendShareTitle,m=void 0===l?"":l,h=r.farmFriendImg,g=void 0===h?"":h;return{title:m||"水果免费领，包邮送到家哦！",path:(0,y.getWxFarmPath)(r)+"?shareCode="+c+"&mpin="+o,imageUrl:g||""};case"surpiseInviteBtn":var _=i.shareIcon,v=void 0===_?"":_,w=i.shareDesc;return{title:(void 0===w?"":w)||"水果免费领，包邮送到家哦！",path:(0,y.getWxFarmPath)(r)+"?shareCode="+c+"&mpin="+o,imageUrl:v||""}}}else if("menu"===e.from){var P=this.props,b=P.farmUserPro,T=P.farmShareConfig,S=P.masterPin,I=b.name,k=void 0===I?"":I,C=T.inviteToFarm,x=void 0===C?"":C;return b&&b.shareCode?{title:k&&x?k+x:"水果免费领，包邮送到家哦！",path:(0,y.getWxFarmPath)(T)+"?inviteCode="+b.shareCode+"&mpin="+S,imageUrl:T.shareImg&&T.shareImg.inviteToFarmImg[b.name]||""}:{title:"【【免费水果】您有一箱免费水果待领取>>",path:""+(0,y.getWxFarmPath)(T),imageUrl:"https://m.360buyimg.com/wq/jfs/t1/50863/2/6950/178962/5d48fc47E26d4a154/579ee3312c986ed4.jpg"}}}},{key:"_createData",value:function(e,t,n){this.__state=e||this.state||{},this.__props=t||this.props||{},this.$prefix;var o=this.__state;return o.navBarData,o.littleHornData,Object.assign(this.__state,{}),this.__state}}]),e}(),s.$$events=["setNavInfo","onLittleHornDisplay"],s.$$componentPath="pages/index/index",i=c))||i;exports.default=D,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(D,!0));
},{isPage:true,isComponent:true,currentFile:'pages/farm/pages/index/index.js'});require("pages/farm/pages/index/index.js");