$gwx54_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx54_XC_93 || [];
function gz$gwx54_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx54_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx54_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx54_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'$taroCompReady']])
Z([3,'signin-view-warpper'])
Z([[7],[3,'anonymousState__temp']])
Z([3,'signin-view-container'])
Z([[2,'&&'],[[7],[3,'signInList']],[[2,'>'],[[6],[[7],[3,'signInList']],[3,'length']],[1,0]]])
Z([[7],[3,'$compid__8']])
Z([[7],[3,'showSurpriseModal']])
Z([[7],[3,'$compid__9']])
Z([[7],[3,'showAddSignModal']])
Z([[7],[3,'$compid__10']])
Z([[2,'>='],[[7],[3,'signCard']],[1,0]])
Z([[7],[3,'showSignSuccessModal']])
Z([[7],[3,'$compid__11']])
Z([[2,'||'],[1,false],[[7],[3,'isWeChat']]])
Z([3,'anonymousFunc11'])
Z([3,'remind'])
Z([[7],[3,'isPushRemind']])
})(__WXML_GLOBAL__.ops_cached.$gwx54_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx54_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx54_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx54_XC_93=true;
var x=['./pages/farm/pages/signIn/signInView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx54_XC_93_1()
var fEV=_v()
_(r,fEV)
if(_oz(z,0,e,s,gg)){fEV.wxVkey=1
var cFV=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oJV=_n('view')
_rz(z,oJV,'class',3,e,s,gg)
var lKV=_v()
_(oJV,lKV)
if(_oz(z,4,e,s,gg)){lKV.wxVkey=1
}
var aLV=_n('remind-component')
_rz(z,aLV,'compid',5,e,s,gg)
_(oJV,aLV)
lKV.wxXCkey=1
_(cFV,oJV)
var hGV=_v()
_(cFV,hGV)
if(_oz(z,6,e,s,gg)){hGV.wxVkey=1
var tMV=_n('new-common-modal')
_rz(z,tMV,'compid',7,e,s,gg)
_(hGV,tMV)
}
var oHV=_v()
_(cFV,oHV)
if(_oz(z,8,e,s,gg)){oHV.wxVkey=1
var eNV=_n('new-common-modal')
_rz(z,eNV,'compid',9,e,s,gg)
var bOV=_v()
_(eNV,bOV)
if(_oz(z,10,e,s,gg)){bOV.wxVkey=1
}
bOV.wxXCkey=1
_(oHV,eNV)
}
var cIV=_v()
_(cFV,cIV)
if(_oz(z,11,e,s,gg)){cIV.wxVkey=1
var oPV=_n('new-common-modal')
_rz(z,oPV,'compid',12,e,s,gg)
var xQV=_v()
_(oPV,xQV)
if(_oz(z,13,e,s,gg)){xQV.wxVkey=1
var oRV=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var fSV=_v()
_(oRV,fSV)
if(_oz(z,16,e,s,gg)){fSV.wxVkey=1
}
fSV.wxXCkey=1
_(xQV,oRV)
}
xQV.wxXCkey=1
_(cIV,oPV)
}
hGV.wxXCkey=1
hGV.wxXCkey=3
oHV.wxXCkey=1
oHV.wxXCkey=3
cIV.wxXCkey=1
cIV.wxXCkey=3
_(fEV,cFV)
}
fEV.wxXCkey=1
fEV.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx54_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx54_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/farm/pages/signIn/signInView.wxml'] = [$gwx54_XC_93, './pages/farm/pages/signIn/signInView.wxml'];else __wxAppCode__['pages/farm/pages/signIn/signInView.wxml'] = $gwx54_XC_93( './pages/farm/pages/signIn/signInView.wxml' );
	;__wxRoute = "pages/farm/pages/signIn/signInView";__wxRouteBegin = true;__wxAppCurrentFile__="pages/farm/pages/signIn/signInView.js";define("pages/farm/pages/signIn/signInView.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function n(n,e){if(!(n instanceof e))throw new TypeError("Cannot call a class as a function")}function e(n,e){if(!n)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return!e||"object"!=(void 0===e?"undefined":o(e))&&"function"!=typeof e?n:e}function t(n,e){if("function"!=typeof e&&null!==e)throw new TypeError("Super expression must either be null or a function, not "+(void 0===e?"undefined":o(e)));n.prototype=Object.create(e&&e.prototype,{constructor:{value:n,enumerable:!1,writable:!0,configurable:!0}}),e&&(Object.setPrototypeOf?Object.setPrototypeOf(n,e):n.__proto__=e)}var o="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(n){return typeof n}:function(n){return n&&"function"==typeof Symbol&&n.constructor===Symbol&&n!==Symbol.prototype?"symbol":typeof n};Object.defineProperty(exports,"__esModule",{value:!0});var i,a,s,r,u=function(n,e){if(Array.isArray(n))return n;if(Symbol.iterator in Object(n))return function(n,e){var t=[],o=!0,i=!1,a=void 0;try{for(var s,r=n[Symbol.iterator]();!(o=(s=r.next()).done)&&(t.push(s.value),!e||t.length!==e);o=!0);}catch(n){i=!0,a=n}finally{try{!o&&r.return&&r.return()}finally{if(i)throw a}}return t}(n,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},c=function(){function n(n,e){for(var t=0;t<e.length;t++){var o=e[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(n,o.key,o)}}return function(e,t,o){return t&&n(e.prototype,t),o&&n(e,o),e}}(),d=function n(e,t,o){null===e&&(e=Function.prototype);var i=Object.getOwnPropertyDescriptor(e,t);if(void 0===i){var a=Object.getPrototypeOf(e);return null===a?void 0:n(a,t,o)}if("value"in i)return i.value;var s=i.get;return void 0!==s?s.call(o):void 0},l=require("../../npm/@tarojs/taro-weapp/index.js"),g=function(n){return n&&n.__esModule?n:{default:n}}(l),m=require("../../npm/@tarojs/redux/index.js"),_=require("../../redux/store/index.js"),p=require("../../libs/common/ImageUrlMap.js"),y=require("../../redux/action/SignInAction.js"),S=require("../../redux/action/RemindAction.js"),f=require("../../redux/action/KnapsackAction.js"),I=require("../../libs/common/constant.js"),h=require("../../adapters/report.js"),v=require("../../adapters/subscribe/index.weapp.js"),C=require("../../adapters/newReport/index.weapp.js");(0,_.getGardenStore)();I.BABEL_URL;var w=(i=(0,m.connect)(function(n){return{farmImgConfig:n.ConfigReduce.farmImgConfig,clockInConfig:n.SignInReduce.clockInConfig,totalSigned:n.SignInReduce.totalSigned,todaySigned:n.SignInReduce.todaySigned,signInList:n.SignInReduce.signInList,gotClockInGift:n.SignInReduce.gotClockInGift,showSurpriseModal:n.SignInReduce.showSurpriseModal,showAddSignModal:n.SignInReduce.showAddSignModal,showSignSuccessModal:n.SignInReduce.showSignSuccessModal,surpriseType:n.SignInReduce.surpriseType,surpriseAmount:n.SignInReduce.surpriseAmount,signCard:n.SignInReduce.signCard,signCardUseTimesLimit:n.SignInReduce.signCardUseTimesLimit,amount:n.SignInReduce.amount,signDay:n.SignInReduce.signDay,isSignRemind:n.SignInReduce.isSignRemind,isH5SignInRemindOpen:n.RemindReduce.isH5SignInRemindOpen,isWXSignInRemindOpen:n.RemindReduce.isWXSignInRemindOpen,isWXSignInAuthorization:n.RemindReduce.isWXSignInAuthorization}},function(n){return{doSignIn:function(e){n((0,y.asyncDoSignIn)(e))},closeModal:function(){n((0,y.closeSurpriseModal)())},userSignCard:function(){n((0,f.fetchUseMyCard)("signCard"))},closeAddModal:function(){n((0,y.closeAddSignModal)())},closeSignSuccessModal:function(){n((0,y.closeSignSuccessModal)())},setRemind:function(e,t){e&&(t||n((0,S.fetchOpenRemind)(1)))},WX_Open_Remind:function(e,t){var o=1<arguments.length&&void 0!==t?t:2;n((0,S.fetchOpenRemind)(e,o))},Update_Remind_Authorization:function(e,t){n((0,S.updataRemindAuthorization)(e,t))}}}))((r=s=function(){function o(){var t,i,a;n(this,o);for(var s=arguments.length,r=Array(s),u=0;u<s;u++)r[u]=arguments[u];return(i=a=e(this,(t=o.__proto__||Object.getPrototypeOf(o)).call.apply(t,[this].concat(r)))).$usedState=["anonymousState__temp","anonymousState__temp2","anonymousState__temp5","anonymousState__temp6","anonymousState__temp7","anonymousState__temp8","anonymousState__temp9","anonymousState__temp10","anonymousState__temp11","anonymousState__temp12","anonymousState__temp13","anonymousState__temp14","anonymousState__temp15","anonymousState__temp16","anonymousState__temp17","anonymousState__temp18","anonymousState__temp19","anonymousState__temp20","anonymousState__temp21","anonymousState__temp22","anonymousState__temp23","loopArray0","$compid__8","$compid__9","$compid__10","$compid__11","signInList","todaySigned","signCard","signCardUseTimesLimit","totalSigned","gotClockInGift","showSurpriseModal","surpriseType","showAddSignModal","showSignSuccessModal","isWeChat","clockInConfig","isPushRemind","closeAddModal","isWXSignInRemindOpen","WX_Open_Remind","closeSignSuccessModal","userSignCard","doSignIn","closeModal","farmImgConfig","surpriseAmount","signDay","amount"],a.customComponents=["RemindComponent","NewCommonModal"],e(a,i)}return t(o,l.Component),c(o,[{key:"_constructor",value:function(n){d(o.prototype.__proto__||Object.getPrototypeOf(o.prototype),"_constructor",this).call(this,n),this.state={isPushRemind:!0},this.$$refs=[]}},{key:"componentDidMount",value:function(){}},{key:"closeAddSignModalFunc",value:function(n){this.props.closeAddModal(),(0,C.universalReportClick)({eventId:"Babel_dev_other_DDNC_AddCheckinPopup_Gotit",eventParam:"00431259_6601367474_03451415_1_"+this.props.signCard,eid:"W_jdgwxcx_farm_SigninAddPopup",pageId:"W_jdgwxcx_farm_signIn",eparam:{button_sort:n,num:this.props.signCard}})}},{key:"closeSignSuccessModalFunc",value:function(n){var e=this;(0,C.universalReportClick)({eid:"W_jdgwxcx_farm_SigninPopupButton",pageId:"W_jdgwxcx_farm_signIn",eparam:{button_sort:n}}),this.state.isPushRemind&&!this.props.isWXSignInRemindOpen&&(0,v.addSubscribe)(I.tmplIdsList).then(function(n){"ok"===n.status&&e.props.WX_Open_Remind(1)}),(0,h.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSignRemind",eventParam:"00431259_6601352579_03451415_1_on_2"}),this.props.closeSignSuccessModal()}},{key:"handleAddSignBtnClick",value:function(n){(0,C.universalReportClick)({eid:"W_jdgwxcx_farm_SigninPageCard",pageId:"W_jdgwxcx_farm_signIn",eparam:{button_state:n}});var e=this.props,t=e.signCard,o=e.signCardUseTimesLimit,i=e.todaySigned,a=e.totalSigned,s=e.gotClockInGift,r=!1;0===t?g.default.showToast({title:"帮助好友浇水，有机会获得加签卡哦~",icon:"none"}):i?s||7!==a?o?g.default.showToast({title:"今日使用已达上限，明天再来~",icon:"none"}):(r=!0,this.props.userSignCard()):g.default.showToast({title:"惊喜礼包还未领取，快去领取吧~",icon:"none"}):g.default.showToast({title:"完成今日签到，才能使用加签卡哦～~",icon:"none"}),(0,h.universalReportClick)({eventId:"Babel_dev_other_DDNC_AddCheckin",eventParam:"00431259_6601367473_03451415_1_"+(r?"1":"0"),ptag:r?"138695.3.62":"138695.3.61"})}},{key:"handleSignInBtnClick",value:function(n){var e=this.props,t=e.totalSigned,o=e.clockInConfig;switch(n){case 0:(0,C.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSign",eventParam:"00431259_6601352578_03451415_1_1_"+t,eid:"W_jdgwxcx_farm_SigninPageSign",pageId:"W_jdgwxcx_farm_signIn",eparam:{is_sign:"0",signinfo:t,amount:o.signAward}});break;case 1:(0,C.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSign",eventParam:"00431259_6601352578_03451415_1_0_"+t,eid:"W_jdgwxcx_farm_SigninPageSign",pageId:"W_jdgwxcx_farm_signIn",eparam:{is_sign:"1",signinfo:t,amount:o.signAward}}),this.props.doSignIn(n);break;case 2:(0,C.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSign",eventParam:"00431259_6601352578_03451415_1_2_"+t,eid:"W_jdgwxcx_farm_SigninPageSign",pageId:"W_jdgwxcx_farm_signIn",eparam:{is_sign:"2",signinfo:t,amount:o.signAward}}),this.props.doSignIn(n)}}},{key:"handleBtnClick",value:function(){(0,h.universalReportClick)({eventId:"Babel_dev_other_DDNC_NewSignTom",eventParam:"00431259_6601352580_03451415_1",ptag:"138695.3.47"}),this.props.closeModal()}},{key:"handleBtnRemind",value:function(){(0,C.universalReportClick)({eid:"W_jdgwxcx_farm_SigninPopupReminder",pageId:"W_jdgwxcx_farm_signIn",eparam:{button_state:this.state.isPushRemind?"0":"1"}}),this.setState({isPushRemind:!this.state.isPushRemind})}},{key:"_createData",value:function(n,e,t){var o=this;this.__state=n||this.state||{},this.__props=e||this.props||{};var i=this.$prefix,a=(0,l.genCompid)(i+"$compid__8"),s=u(a,2),r=s[0],c=s[1],d=(0,l.genCompid)(i+"$compid__9"),g=u(d,2),m=g[0],_=g[1],y=(0,l.genCompid)(i+"$compid__10"),S=u(y,2),f=S[0],h=S[1],v=(0,l.genCompid)(i+"$compid__11"),w=u(v,2),k=w[0],R=w[1],b=this.__props,x=b.farmImgConfig,F=b.clockInConfig,j=b.signInList,M=b.todaySigned,A=b.totalSigned,B=b.gotClockInGift,W=b.showSurpriseModal,P=b.showAddSignModal,U=b.showSignSuccessModal,O=b.surpriseType,D=(b.surpriseAmount,b.signCard),T=b.signCardUseTimesLimit,$=(b.signDay,b.amount,(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"signInPartBg1")+")"})),L=(0,p.getImgUrl)(x,"signInViewTitle"),N=j&&0<j.length?(0,p.getImgUrl)(x,B||7!==A?"signInSurprizeIcon":"signInSurprizeGif"):null,q=(0,p.getImgUrl)(x,"signInProcessBg"),E=!(this.anonymousFunc0=function(){return o.handleAddSignBtnClick("0")})===M||0===D||!0===T||7===A&&!B?(0,p.getImgUrl)(x,"noAddSignBtn"):null;this.anonymousFunc1=function(){return o.handleAddSignBtnClick("1")};var G=(0,p.getImgUrl)(x,"addSignBtn"),X=M?null:(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"signInDoBtnBg")+")"});this.anonymousFunc2=function(){return o.handleSignInBtnClick(1)};var z=M?null:(0,p.getImgUrl)(x,"dutyIcon"),H=B||7!==A?null:(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"signInDoBtnBg")+")"});this.anonymousFunc3=function(){return o.handleSignInBtnClick(2)};var V=(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"signInDoneBtnBg")+")"});this.anonymousFunc4=function(){return o.handleSignInBtnClick(0)},this.anonymousFunc5=function(){return o.__props.closeModal()};var K=W&&"bean"===O?(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"awardBeanTipBg")+")"}):null,J=W&&"bean"===O?(0,p.getImgUrl)(x,"exchangeBeanIcon"):null,Q=W?(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"awardWaterTipBg")+")"}):null,Y=W?(0,p.getImgUrl)(x,"friendWaterIcon"):null;this.anonymousFunc6=function(){return o.handleBtnClick()},this.anonymousFunc7=function(){return o.closeAddSignModalFunc("0")};var Z=P?function(){(0,C.universalExpose)({eid:"W_jdgwxcx_farm_SigninAddPopupExpo",pageId:"W_jdgwxcx_farm_signIn",eparam:{num:D}})}:null,nn=P?(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"awardWaterTipBg")+")"}):null,en=P?(0,p.getImgUrl)(x,"friendWaterIcon"):null;this.anonymousFunc8=function(){return o.closeAddSignModalFunc("1")},this.anonymousFunc9=function(){return o.closeSignSuccessModalFunc("0")};var tn=U?function(){(0,C.universalExpose)({eid:"W_jdgwxcx_farm_SigninPopupExpo",pageId:"W_jdgwxcx_farm_signIn"})}:null,on=U?(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"awardWaterTipBg")+")"}):null,an=U?(0,p.getImgUrl)(x,"friendWaterIcon"):null;this.anonymousFunc10=function(){return o.closeSignSuccessModalFunc("1")},this.anonymousFunc11=function(){o.handleBtnRemind()};var sn=I.isWeChat?(0,l.internal_inline_style)({backgroundImage:"url("+(0,p.getImgUrl)(x,"remindCicleIcon")+")"}):null,rn=j.map(function(n,e){return n={$original:(0,l.internal_get_original)(n)},{$loopState__temp4:(0,p.getImgUrl)(x,n.$original?"signInFinishCircleIcon":"signInNoCircleIcon"),$original:n.$original}});return l.propsManager.set({remindType:1},c,r),W&&l.propsManager.set({onClose:this.anonymousFunc5},_,m),P&&l.propsManager.set({onClose:this.anonymousFunc7,expoFunc:Z},h,f),U&&l.propsManager.set({onClose:this.anonymousFunc9,expoFunc:tn},R,k),Object.assign(this.__state,{anonymousState__temp:$,anonymousState__temp2:L,anonymousState__temp5:N,anonymousState__temp6:q,anonymousState__temp7:E,anonymousState__temp8:G,anonymousState__temp9:X,anonymousState__temp10:z,anonymousState__temp11:H,anonymousState__temp12:V,anonymousState__temp13:K,anonymousState__temp14:J,anonymousState__temp15:Q,anonymousState__temp16:Y,anonymousState__temp17:Z,anonymousState__temp18:nn,anonymousState__temp19:en,anonymousState__temp20:tn,anonymousState__temp21:on,anonymousState__temp22:an,anonymousState__temp23:sn,loopArray0:rn,$compid__8:c,$compid__9:_,$compid__10:h,$compid__11:R,signInList:j,todaySigned:M,signCard:D,signCardUseTimesLimit:T,totalSigned:A,gotClockInGift:B,showSurpriseModal:W,surpriseType:O,showAddSignModal:P,showSignSuccessModal:U,isWeChat:I.isWeChat,clockInConfig:F}),this.__state}},{key:"anonymousFunc0",value:function(n){}},{key:"anonymousFunc1",value:function(n){}},{key:"anonymousFunc2",value:function(n){}},{key:"anonymousFunc3",value:function(n){}},{key:"anonymousFunc4",value:function(n){}},{key:"anonymousFunc5",value:function(n){}},{key:"anonymousFunc6",value:function(n){}},{key:"anonymousFunc7",value:function(n){}},{key:"anonymousFunc8",value:function(n){}},{key:"anonymousFunc9",value:function(n){}},{key:"anonymousFunc10",value:function(n){}},{key:"anonymousFunc11",value:function(n){}}]),o}(),s.$$events=["anonymousFunc0","anonymousFunc1","anonymousFunc2","anonymousFunc3","anonymousFunc4","anonymousFunc6","anonymousFunc8","anonymousFunc10","anonymousFunc11"],s.$$componentPath="pages/signIn/signInView",a=r))||a;exports.default=w,Component(require("../../npm/@tarojs/taro-weapp/index.js").default.createComponent(w));
},{isPage:false,isComponent:true,currentFile:'pages/farm/pages/signIn/signInView.js'});require("pages/farm/pages/signIn/signInView.js");