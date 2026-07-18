$gwx54_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_51 || [];
function gz$gwx54_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'showFriendInviteModal']]],[[2,'!'],[[7],[3,'showLotteryGuestToast']]]],[[2,'!'],[[7],[3,'showOldFriendAssist']]]])
Z([[7],[3,'$compid__45']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_51=true;
var x=['./pages/farm/pages/GuestAssistModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_51_1()
var cDJ=_v()
_(r,cDJ)
if(_oz(z,0,e,s,gg)){cDJ.wxVkey=1
var hEJ=_v()
_(cDJ,hEJ)
if(_oz(z,1,e,s,gg)){hEJ.wxVkey=1
}
else{hEJ.wxVkey=2
var oFJ=_n('new-common-modal')
_rz(z,oFJ,'compid',2,e,s,gg)
_(hEJ,oFJ)
}
hEJ.wxXCkey=1
hEJ.wxXCkey=3
}
cDJ.wxXCkey=1
cDJ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/GuestAssistModal/index.wxml'] = [$gwx54_XC_51, './pages/farm/pages/GuestAssistModal/index.wxml'];else __wxAppCode__['pages/farm/pages/GuestAssistModal/index.wxml'] = $gwx54_XC_51( './pages/farm/pages/GuestAssistModal/index.wxml' );
	;__wxRoute = "pages/farm/pages/GuestAssistModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/GuestAssistModal/index.js";define("pages/farm/pages/GuestAssistModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o]);return t.default=e,t}function t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function o(e,t){if(!e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!t||"object"!=(void 0===t?"undefined":n(t))&&"function"!=typeof t?e:t}function r(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function, not "+(void 0===t?"undefined":n(t)));e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,enumerable:!1,writable:!0,configurable:!0}}),t&&(Object.setPrototypeOf?Object.setPrototypeOf(e,t):e.__proto__=t)}var n="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e};Object.defineProperty(exports,"__esModule",{value:!0});var i,s,a,u,p=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var o=[],r=!0,n=!1,i=void 0;try{for(var s,a=e[Symbol.iterator]();!(r=(s=a.next()).done)&&(o.push(s.value),!t||o.length!==t);r=!0);}catch(e){n=!0,i=e}finally{try{!r&&a.return&&a.return()}finally{if(n)throw i}}return o}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},l=function(){function e(e,t){for(var o=0;o<t.length;o++){var r=t[o];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}return function(t,o,r){return o&&e(t.prototype,o),r&&e(t,r),t}}(),d=function e(t,o,r){null===t&&(t=Function.prototype);var n=Object.getOwnPropertyDescriptor(t,o);if(void 0===n){var i=Object.getPrototypeOf(t);return null===i?void 0:e(i,o,r)}if("value"in n)return n.value;var s=n.get;return void 0!==s?s.call(r):void 0},c=require("../../npm/@tarojs/taro-weapp/index.js"),f=(function(e){e&&e.__esModule}(c),require("../../npm/@tarojs/redux/index.js")),_=require("../../redux/store/index.js"),h=e(require("../../adapters/report.js")),y=e(require("../../redux/action/MainPageAction.js")),v=require("../../libs/common/ImageUrlMap.js"),m=require("../../adapters/redirect.js");(0,_.getGardenStore)();var g=(i=(0,f.connect)(function(e){return{farmImgConfig:e.ConfigReduce.farmImgConfig,farmUserPro:e.MainPageReduce.farmUserPro,farmShareConfig:e.ConfigReduce.farmShareConfig,pageParams:e.ConfigReduce.pageParams,friendAssistInfo:e.MainPageReduce.friendAssistInfo,helpResult:e.MainPageReduce.helpResult,showFriendInviteModal:e.MainPageReduce.showFriendInviteModal,showLotteryGuestToast:e.MainPageReduce.showLotteryGuestToast,showOldFriendAssist:e.MainPageReduce.showOldFriendAssist,showManualAssist:e.MainPageReduce.showManualAssist}},function(e){return{closeModal:function(){e({type:"Hide_Lottery_Guest_Toast"}),e({type:"Hide_Friend_Invite_Modal"}),e({type:"Hide_Old_Friend_Assist"}),e(y.onActionInitSuccess())},Hide_Lottery:function(){e({type:"Hide_Lottery_Guest_Toast"})},Hide_Invite:function(){e({type:"Hide_Friend_Invite_Modal"})},Hide_Old_Assist:function(){e({type:"Hide_Old_Friend_Assist"})},Show_Next_Popup:function(){e(y.onActionInitSuccess())},Drop_Water:function(t){t.salveHelpAddWater&&(e({type:"Show_Drop_Water"}),setTimeout(function(){e(function(e){return{type:"Change_Total_Energy",addNum:e}}(t.salveHelpAddWater)),e({type:"Hide_Drop_Water"})},1300))}}}))((u=a=function(){function e(){var r,n,i;t(this,e);for(var s=arguments.length,a=Array(s),u=0;u<s;u++)a[u]=arguments[u];return(n=i=o(this,(r=e.__proto__||Object.getPrototypeOf(e)).call.apply(r,[this].concat(a)))).$usedState=["anonymousState__temp","$compid__45","name","textOne","textTwo","btnText","showFriendInviteModal","showLotteryGuestToast","showOldFriendAssist","helpResult","farmImgConfig","friendAssistInfo","closeModal","Drop_Water","Hide_Lottery","Hide_Old_Assist","Hide_Invite","Show_Next_Popup","farmShareConfig"],i.handleBtnClick=function(){var e=i.props,t=e.showFriendInviteModal,o=e.showLotteryGuestToast,r=e.showOldFriendAssist,n=(e.friendAssistInfo,e.helpResult),s=void 0===n?{}:n;t?(i.props.closeModal(),s.masterUserInfo&&s.masterUserInfo.shareCode&&"-inviteFriend"===s.type&&setTimeout(function(){(0,m.toGuestPage)(s.masterUserInfo.shareCode)},50),"-inviteFriend"===s.type?h.universalReportClick({ptag:"138695.2.92"}):"-callFriend"===s.type&&h.universalReportClick({ptag:"138695.2.96"})):o?i.getOldFriendClick():r&&(h.universalReportClick({ptag:"138695.3.11",eventId:"Babel_dev_other_DDNC_OldPopupButton",eventParam:"00431259_6601118894_03451415_1"}),i.props.Drop_Water(i.props.friendAssistInfo),i.props.closeModal())},i.hideToast=function(){i.props.Hide_Lottery(),i.props.Hide_Old_Assist(),i.props.Hide_Invite(),i.props.Show_Next_Popup()},i.getOldFriendClick=function(){var e="",t=i.props.helpResult;switch((void 0===t?{}:t).code){case"0":e=0;break;case"13":e=2;break;case"10":e=1}h.universalReportClick({ptag:"",eventId:"Babel_dev_other_DDNC_LotteryOldGuestPopup",eventParam:"00672285_6601322906_03451415_1_"+e}),i.props.farmShareConfig.ActiveUrlWechat&&i.props.closeModal()},i.customComponents=["NewCommonModal"],o(i,n)}return r(e,c.Component),l(e,[{key:"_constructor",value:function(t){d(e.prototype.__proto__||Object.getPrototypeOf(e.prototype),"_constructor",this).call(this,t),this.$$refs=[]}},{key:"componentDidMount",value:function(){h.universalReportClick({ptag:"138695.14.4"})}},{key:"_createData",value:function(e,t,o){var r=this;this.__state=e||this.state||{},this.__props=t||this.props||{};var n=this.$prefix,i=(0,c.genCompid)(n+"$compid__45"),s=p(i,2),a=s[0],u=s[1];if(!this.__props.showFriendInviteModal&&!this.__props.showLotteryGuestToast&&!this.__props.showOldFriendAssist)return null;this.__props.showFriendInviteModal&&(this.__props.helpResult&&"-inviteFriend"===this.__props.helpResult.type?h.universalReportClick({ptag:"138695.2.91"}):this.__props.helpResult&&"-callFriend"===this.__props.helpResult.type&&h.universalReportClick({ptag:"138695.2.95"}));var l=this.__props,d=l.farmImgConfig,f=l.showFriendInviteModal,_=l.showLotteryGuestToast,y=l.showOldFriendAssist,m=l.friendAssistInfo,g=l.helpResult,w=void 0===g?{}:g,b=m.masterName||"TA",A=4<b.length?b.slice(0,4)+"...":b,I="和我一起领水果",O="还有水滴奖励",C="我知道了";if(f)I="快来浇水，和我一起加速领水果",O="还有大额水滴礼包送上哦",C="去浇水","-inviteFriend"===w.type&&(I="你已和"+A+"成为了农场好友",O="快去ta的农场参观下吧",C="去拜访TA");else if(_)switch(I="天天抽奖 送大额水滴京豆",C="立即抽大奖",w.code){case"0":O="谢谢帮忙，快和我一起领大奖";break;case"10":O="TA的助力人数已达上限啦";break;case"13":O="今天助力次数已达上限啦";break;case"14":O="为该好友助力次数已达上限啦"}else y&&(I=this.__props.friendAssistInfo.title||"",O=this.__props.friendAssistInfo.subTitle||"",C="去农场领水滴");O="你离免费水果只差一步啦",this.anonymousFunc0=function(){return r.hideToast()};var F=this.__props.friendAssistInfo.masterImg||(0,v.getImgUrl)(d,"defaultAvatar");return this.anonymousFunc1=function(){r.handleBtnClick()},c.propsManager.set({onClose:this.anonymousFunc0},u,a),Object.assign(this.__state,{anonymousState__temp:F,$compid__45:u,name:b,textOne:I,textTwo:O,btnText:C}),this.__state}},{key:"anonymousFunc0",value:function(e){}},{key:"anonymousFunc1",value:function(e){}}]),e}(),a.$$events=["anonymousFunc1"],a.$$componentPath="pages/GuestAssistModal/index",s=u))||s;exports.default=g,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(g));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/GuestAssistModal/index.js'});require("pages/farm/pages/GuestAssistModal/index.js");