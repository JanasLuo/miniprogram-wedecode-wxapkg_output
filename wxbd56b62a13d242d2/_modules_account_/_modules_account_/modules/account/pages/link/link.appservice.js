$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'phoneFlag']],[3,'flag']]],[[6],[[7],[3,'phoneFlag']],[3,'linkCode']]])
Z([[7],[3,'showSkip']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./modules/account/pages/link/link.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var tEB=_v()
_(r,tEB)
if(_oz(z,0,e,s,gg)){tEB.wxVkey=1
var eFB=_v()
_(tEB,eFB)
if(_oz(z,1,e,s,gg)){eFB.wxVkey=1
}
else{eFB.wxVkey=2
var bGB=_v()
_(eFB,bGB)
if(_oz(z,2,e,s,gg)){bGB.wxVkey=1
}
bGB.wxXCkey=1
}
eFB.wxXCkey=1
}
tEB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/link/link.wxml'] = [$gwx0_XC_7, './modules/account/pages/link/link.wxml'];else __wxAppCode__['modules/account/pages/link/link.wxml'] = $gwx0_XC_7( './modules/account/pages/link/link.wxml' );
	;__wxRoute = "modules/account/pages/link/link";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/link/link.js";define("modules/account/pages/link/link.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),n=o(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var c=getApp({allowDefault:!0}),i=c.tms.getLogManager(),s=r.default.hidePhoneCenter,u=r.default.ErrCodes,d=r.default.LinkAccountReporter.actionEvents,l="监测到当前车辆已登录车厂账号，通过短信验证后即可关联成功";Page({data:{loading:!0,homePage:"/modules/car/index/index",isIpx:c.tms.isIPX(),phone:"",code:"",codeBtnText:"获取验证码",getCodeEnabled:!1,linkAccountEnabled:!1,showSkip:!0,title:"账号关联",tip:l,btnText:"确认关联"},onLoadOptions:{},getCodeTimer:null,vAccountId:"",isLinking:!1,onLoad:function(e){var t=this;return a(n.default.mark((function a(){var o,c,i,s,u,d,f,h;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(wx.showLoading({mask:!0}),o=e.from,c=e.wecarId,i=e.vUserId,s=e.sceneType,u=e.vPhone,t.onLoadOptions=e,t.vAccountId=i,d="templateMsg"===o,f="login"===o,h="3"===s,t.setData({showSkip:d||f&&"3"!==s,title:h?"账号登录":"账号关联",tip:h?"监测到当前车辆已登录车厂账号，通过短信验证后即可登录腾讯车联账号并关联成功":l,btnText:h?"确认登录":"确认关联"}),"acctInfo"!==o||!u||!t.isValidPhoneNumber(u)){n.next=12;break}t.setData({phone:u,getCodeEnabled:!0,loading:!1}),n.next=14;break;case 12:return n.next=14,t.renderLinkStatusWithWecarId();case 14:wx.hideLoading(),"templateMsg"===o&&r.default.report(r.default.ClickTmplMsgReporter.actionEvents.linkAccount,c,r.default.ClickTmplMsgReporter.actionCategory);case 16:case"end":return n.stop()}}),a)})))()},isValidPhoneNumber:function(e){return/^1[3456789]\d{9}$/.test(e)},getCarAccountTitle:function(e,t){return"".concat(e||"").concat(t||"")},renderLinkStatusWithWecarId:function(){var e=this;return a(n.default.mark((function a(){var o,c,i,s,u,d,l,f,h,p,g,k,v,m,w,x,b,C,I;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=e.onLoadOptions,c=o.wecarId,i=o.linkCode,s=o.sceneType,u={},d={flag:!0,linkCode:""},n.prev=3,n.next=6,Promise.all([r.default.getLinkStatus(c,e.vAccountId,i),r.default.phoneCheck(c)]);case 6:if(l=n.sent,f=t(l,2),u=f[0],d=f[1],p=(h=u).linkStatus,g=p.isLoginVUser,k=p.isLinked,v=h.vUserInfo,m=v.vPhone,w=v.vUserId,x=v.brandName,b=v.modelName,C=e.getCarAccountTitle(x,b),!k||"3"===s){n.next=15;break}return e.handleLinkSuccess(),n.abrupt("return");case 15:I=e.formatAccountName(C),e.updateLinkInfo(g,d,I,m,w),n.next=22;break;case 19:n.prev=19,n.t0=n.catch(3),e.handleLinkStatusErr(n.t0);case 22:case"end":return n.stop()}}),a,null,[[3,19]])})))()},updateLinkInfo:function(e,t,n,a,r){if(this.vAccountId||e){var o=this.data.tip;!t.flag&&t.linkCode&&(o="监测到当前车辆已登录车厂账号，点击按钮即可关联成功"),this.setData({phone:s(a),getCodeEnabled:!0,tip:o,phoneFlag:t,code:t.linkCode,linkAccountEnabled:!0,loading:!1})}else{var c="3"===this.sceneType?"账号登录":"账号关联";this.showErrResult(c,"该车辆目前没有".concat(n,"登录"),"请先在车机登录".concat(n))}this.vAccountId||(this.vAccountId=r)},handleLinkStatusErr:function(e){i.error(JSON.stringify(e));var n=e||{},a=n.errCode,r=n.resData.vUserInfo,o=void 0===r?{}:r,c=n.errMsg,s=o.brandName,u=o.modelName,d=this.formatAccountName("".concat(s||"").concat(u||"")),l="3"===this.sceneType?"登录":"关联",f=this.formatLinkStatusError(a,c,l,d),h=t(f,2),p=h[0],g=h[1];this.showErrResult("账号".concat(l),p,g)},formatLinkStatusError:function(t){var n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2?arguments[2]:void 0,r=arguments.length>3?arguments[3]:void 0,o=e(e(e(e({},u.NON_EXISTENT_UID,["该车辆目前没有".concat(r,"登录"),"请先在车上登录".concat(r)]),u.NON_EXISTENT_CAR_MAKER_ACCOUNT,["该车辆目前没有".concat(r,"登录"),"请先在车上登录".concat(r)]),u.LINK_UNUSABLE,["当前链接已失效","请在车机上重新扫描二维码"]),u.INVALID_PHONE,["".concat(r,"手机号不合法"),"请修改".concat(r,"手机号后再进行").concat(a)]);return o[t]||["".concat(a,"失败"),n]},handleLinkSuccess:function(){var e=this;return a(n.default.mark((function t(){var a,r;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.onLoadOptions.from,r="3"===e.sceneType?"登录成功":"关联成功",wx.showToast({title:r}),t.next=5,new Promise((function(e){return setTimeout(e,1500)}));case 5:"setting"===a||"acctInfo"===a?wx.navigateBack():wx.redirectTo({url:"/modules/car/index/index"});case 6:case"end":return t.stop()}}),t)})))()},onInputCode:function(e){var t=e.detail.value.replace(/[^0-9]/g,"");this.setData({code:t,linkAccountEnabled:6===t.length})},getCode:function(){var e=this;return a(n.default.mark((function t(){var a,o,c,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.onLoadOptions,o=a.wecarId,c=a.from,!e.getCodeTimer&&e.data.getCodeEnabled){t.next=3;break}return t.abrupt("return");case 3:if(e.getCodeTimer=!0,e.setData({getCodeEnabled:!1,codeBtnText:"发送中"}),e.vAccountId){t.next=9;break}return wx.showToast({title:"参数不完整",icon:"none"}),e.resetGetCodeStatus(),t.abrupt("return");case 9:if(wx.showLoading({mask:!0}),t.prev=10,"acctInfo"!==c){t.next=16;break}return t.next=14,r.default.sendSmsCode(o,e.vAccountId);case 14:t.next=18;break;case 16:return t.next=18,r.default.getLinkCode(o,e.vAccountId);case 18:wx.showToast({title:"发送成功"}),e.getCodeCountdown(),t.next=27;break;case 22:t.prev=22,t.t0=t.catch(10),i=(null===t.t0||void 0===t.t0?void 0:t.t0.errMsg)||"发送失败",wx.showToast({title:i,icon:"none"}),e.resetGetCodeStatus();case 27:wx.hideLoading();case 28:case"end":return t.stop()}}),t,null,[[10,22]])})))()},getCodeCountdown:function(){var e=this,t=60;this.setData({codeBtnText:"".concat(t,"s")}),this.getCodeTimer=setInterval((function(){0!==t?(t-=1,e.setData({codeBtnText:"".concat(t,"s")})):e.resetGetCodeStatus()}),1e3)},resetGetCodeStatus:function(){clearInterval(this.getCodeTimer),this.getCodeTimer=null,this.setData({getCodeEnabled:!0,codeBtnText:"获取验证码"})},linkOrLogin:function(){var e=this;return a(n.default.mark((function t(){var a,o,c,i,s,d,l,f,h,p,g,k,v,m;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.onLoadOptions,o=a.wecarId,c=a.sceneType,i=a.linkCode,s=a.loginCode,e.failParamLinkOrLogin()){t.next=4;break}return t.abrupt("return");case 4:if(e.isLinking=!0,d="关联中",l=!1,f="账号关联",h="未关联成功","3"===c&&(d="登录中",l=!0,f="账号登录",h="未登录成功"),wx.showLoading({title:d,mask:!0}),t.prev=11,p=e.getFromStatus(),g=p.src,!p.ifAcctInfo){t.next=18;break}return t.next=16,r.default.linkTspAcct(o,e.data.code);case 16:t.next=20;break;case 18:return t.next=20,r.default.linkAccount(o,e.vAccountId,e.data.code,i,l,s);case 20:e.isLinking=!1,g&&r.default.report(g,{wecarId:e.wecarId},r.default.LinkAccountReporter.actionCategory),e.handleLinkSuccess(),t.next=33;break;case 25:if(t.prev=25,t.t0=t.catch(11),e.isLinking=!1,k=t.t0||{},v=k.errCode,m=k.errMsg,v!==u.ERR_MSG_CODE){t.next=32;break}return wx.showToast({title:"验证码错误",icon:"none"}),t.abrupt("return");case 32:e.showErrResult(f,h,m);case 33:case"end":return t.stop()}}),t,null,[[11,25]])})))()},failParamLinkOrLogin:function(){var e=this.onLoadOptions.wecarId;return!this.data.linkAccountEnabled||this.isLinking?0:this.vAccountId&&e?1:(wx.showToast({title:"参数不完整",icon:"none"}),i.error("参数不完整，关联失败，vAccountId: ".concat(this.vAccountId,"， wecarId: ").concat(e)),0)},getFromStatus:function(){var e,t=!1;switch(this.onLoadOptions.from){case"acctInfo":t=!0;break;case"templateMsg":e=d.car;break;case"setting":e=d.miniPro;break;case"login":e=d.login}return{src:e,ifAcctInfo:t}},showErrResult:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"";r.default.showResult({text:t,content:n,title:e,redirect:!0})},formatAccountName:function(e){var t=e;return t?t.endsWith("账号")||(t="".concat(t,"账号")):t="车主账号",t},tmsAutoReport:!0,tmsReportEvents:[{name:"linkOrLogin",type:"bind:tap"},{name:"onInputCode",type:"bind:input"},{name:"getCode",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/link/link.js'});require("modules/account/pages/link/link.js");