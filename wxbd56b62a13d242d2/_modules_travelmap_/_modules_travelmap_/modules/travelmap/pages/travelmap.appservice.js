$gwx18_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_7 || [];
function gz$gwx18_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'option']])
Z([[7],[3,'showStatus']])
Z([3,'modal'])
Z([3,'onAuthChanged'])
Z([3,'showUserinfoMask'])
Z([3,'设置你的头像昵称，方便位置共享时好友查询你的位置'])
Z([[7],[3,'showUserInfoModal']])
Z([3,'加入集结'])
Z([[7],[3,'showActionModal']])
Z([3,'handleConfirmtap'])
Z([3,'设置你的头像昵称，方便好友查看你的位置'])
Z([3,'./images/rally.png'])
Z([3,'userMask'])
Z([3,'集结'])
Z([3,'onAgree'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_7=true;
var x=['./modules/travelmap/pages/travelmap.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_7_1()
var fKB=_mz(z,'travel-app',['option',0,'showStatus',1],[],e,s,gg)
_(r,fKB)
var cLB=_n('modal')
_rz(z,cLB,'id',2,e,s,gg)
_(r,cLB)
var hMB=_mz(z,'tms-auth-userinfo',['bind:auth-changed',3,'bind:showMask',1,'desc',2,'showUserInfoModal',3,'title',4],[],e,s,gg)
_(r,hMB)
var oJB=_v()
_(r,oJB)
if(_oz(z,8,e,s,gg)){oJB.wxVkey=1
}
var oNB=_mz(z,'userinfo-mask',['bind:confirmTap',9,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,oNB)
var cOB=_n('protocol-modal')
_rz(z,cOB,'bindagree',14,e,s,gg)
_(r,cOB)
oJB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/pages/travelmap.wxml'] = [$gwx18_XC_7, './modules/travelmap/pages/travelmap.wxml'];else __wxAppCode__['modules/travelmap/pages/travelmap.wxml'] = $gwx18_XC_7( './modules/travelmap/pages/travelmap.wxml' );
	;__wxRoute = "modules/travelmap/pages/travelmap";__wxRouteBegin = true;__wxAppCurrentFile__="modules/travelmap/pages/travelmap.js";define("modules/travelmap/pages/travelmap.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/slicedToArray"),a=u(require("../../../@babel/runtime/regenerator")),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../logic/TravelAPI")),o=u(require("../../../dry/authManager/index")),i=u(require("../logic/TravelVendor")),s=u(require("../logic/TravelStatus"));function u(e){return e&&e.__esModule?e:{default:e}}var c="https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",d=i.default.APPINDEX,l=i.default.confirmColor,h=getApp(),f=["向你发来集结邀请，约你共同前往目的地！","邀请你加入Ta的集结，赶快约起来！","与你共享了Ta的位置，邀你共同前往集结点！"];Page({data:{showActionModal:!1,enableGetUserprofile:h.globalData.enableGetUserprofile},hasCheckAuth:!1,loaded:!1,onLoad:function(e){var t=this;return n(a.default.mark((function n(){return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:wx.showLoading({title:"加载中",mask:!0}),t.option=e,t.authList=[{authName:"userInfo"},{authName:"userLocation",param:{type:"gcj02"}}];case 3:case"end":return a.stop()}}),n)})))()},init:function(){var e=this;return n(a.default.mark((function t(){var n,o,i,s,u,d;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.default.setTravelPending(!0),!e.data.enableGetUserprofile){t.next=5;break}e.requireAuth(e.authList,(function(){wx.hideLoading(),e.loaded=!0,e.startTravel(option)}),e.unAuthdHandler),t.next=24;break;case 5:return t.next=7,h.tms.createRequest().post("user/getinfo");case 7:if(n=t.sent,o=n.errCode,i=n.resData,s=void 0===i?{}:i,0!==o){t.next=23;break}if(wx.hideLoading(),e.loaded=!0,(u=s.headImgUrl)&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==u&&u!==c){t.next=18;break}return e.setData({showUserInfoModal:!0}),t.abrupt("return");case 18:d={nickName:s.nickname,avatarUrl:s.headImgUrl},wx.setStorageSync("travelmap.userinfo",d),e.startTravel(e.option),t.next=24;break;case 23:e.unAuthdHandler();case 24:r.default.addEventListener(r.default.Event.TRAVEL_ERROR,e.goBack),r.default.addOnceEventListener("show_action_modal",e.showActionModal);case 26:case"end":return t.stop()}}),t)})))()},showActionModal:function(){this.setData({showActionModal:!0})},onShow:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.default.uploadRemoteLog("F010"),e.loaded){t.next=3;break}return t.abrupt("return");case 3:e.checkAuthWhenPageShow();case 4:case"end":return t.stop()}}),t)})))()},onUnload:function(){r.default.removeEventListener(r.default.Event.TRAVEL_ERROR,this.goBack),r.default.removeEventListener("show_action_modal",this.showActionModal),r.default.removeOnceEventListener("action_choosed")},updateData:function(e){this.setData(e)},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(e){var t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:e.detail&&(r={nickName:e.detail.userNickName,avatarUrl:e.detail.userAvatarUrl},wx.setStorageSync("travelmap.userinfo",r)),t.setData({showUserInfoModal:!1}),t.startTravel(t.option);case 3:case"end":return a.stop()}}),n)})))()},onAuthChanged:function(e){var t;null!=e&&null!==(t=e.detail)&&void 0!==t&&t.userInfo&&wx.setStorageSync("travelmap.userinfo",e.detail.userInfo),this.setData({showUserInfoModal:!1}),this.startTravel(this.option)},requireAuth:function(e,t,a){var n=this;return o.default.requireAuth(e,{showUserInfoAuthModal:function(){wx.hideLoading(),n.setData({showUserInfoModal:!0})},before:wx.hideLoading}).then(t).catch((function(e){a(e)}))},startTravel:function(a){return Promise.all([r.default.getUserInfo(),r.default.getUidAndKey()]).then((function(a){var n=t(a,2),r=n[0],o=n[1];return e(e({},r),o)})).then((function(t){var n=e(e({},a),{},{userInfo:t}),o=function(e){wx.hideLoading();var t=e.stravelid,a=e.wecarid,o=e.passwd;s.default.dispatch({type:"show_action_modal"}),s.default.addOnceEventListener("action_choosed",(function(e){"create"!==e.action?(n.travelid=t,n.wecarId=a,n.passwd=o):r.default.stopReporter(),r.default.start(n)}))};"index"!==n.from||n.travelid?r.default.start(n):r.default.getTravelService().queryUserTravel(n.wecarId||"").then((function(e){return o(e)})).catch((function(e){0!==e.err?r.default.start(n):o(e)}))}))},checkAuthWhenPageShow:function(){var o=this;return n(a.default.mark((function n(){var i,s,u,d,l,f;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(wx.showLoading({title:"加载中",mask:!0}),!o.data.enableGetUserprofile){a.next=5;break}o.requireAuth(o.authList,(function(){Promise.all([r.default.getUserInfo(),r.default.getUidAndKey()]).then((function(a){var n=t(a,2),r=n[0],o=n[1];return e(e({},r),o)})).then((function(t){wx.hideLoading(),r.default.checkAuth(e(e({},o.option),{},{userInfo:t}))}))}),o.unAuthdHandler),a.next=22;break;case 5:return a.next=7,h.tms.createRequest().post("user/getinfo");case 7:if(i=a.sent,s=i.errCode,u=i.resData,d=void 0===u?{}:u,0!==s){a.next=21;break}if((l=d.headImgUrl)&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==l&&l!==c){a.next=16;break}return o.setData({showUserInfoModal:!0}),a.abrupt("return");case 16:f={nickName:d.nickname,avatarUrl:d.headImgUrl},wx.setStorageSync("travelmap.userinfo",f),Promise.all([r.default.getUserInfo(),r.default.getUidAndKey()]).then((function(a){var n=t(a,2),r=n[0],o=n[1];return e(e({},r),o)})).then((function(t){wx.hideLoading(),r.default.checkAuth(e(e({},o.option),{},{userInfo:t}))})),a.next=22;break;case 21:o.unAuthdHandler();case 22:case"end":return a.stop()}}),n)})))()},unAuthdHandler:function(e){r.default.setTravelPending(!1),wx.hideLoading(),e&&(/cancel/.test(e.message)||e.cancel?this.showTip():(this.hasCheckAuth||this.checkAuthWhenPageShow(),this.hasCheckAuth=!0))},goBack:function(e){var t=e.errData,a=void 0===t?{}:t,n=e.errMsg,r=void 0===n?"":n;r&&wx.showModal({confirmColor:l,title:"提示",content:r,showCancel:!1,success:function(){-1!==a.err&&s.default.dispatch({type:"travelerror_done"})}}),wx.reLaunch({url:d})},showTip:function(){var e=r.default.getBasicInfo().travelId,t="您没有打开授权，将跳转到首页。";e&&(t="您没有打开授权，将退出集结并跳转到首页。"),wx.showModal({content:t,title:"提示",showCancel:!1,confirmColor:"#1569f3",success:function(){e&&r.default.exit(e),wx.reLaunch({url:d})}})},getShareTitle:function(){var e=r.default.getSelfInfo().nickName,t=Math.floor(3*Math.random());return"".concat(e).concat(f[t])},onShareAppMessage:function(){var e=r.default.getBasicInfo(),t=e.travelId,a=e.travelPasswd,n=e.carId,o="from=share&travelid=".concat(t,"&passwd=").concat(a||0,"&carid=").concat(n);return{title:this.getShareTitle(),path:"modules/travelmap/pages/travelmap?".concat(o),imageUrl:r.default.getImageUrl("share")}},onAction:function(e){this.setData({showActionModal:!1});var t=e.currentTarget.dataset.action;r.default.dispatch({action:t,type:"action_choosed"})},onAgree:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("~~~onAgree",e),e.detail&&this.init()},tmsAutoReport:!0,tmsReportEvents:[{name:"onAuthChanged",type:"bind:auth-changed"},{name:"showUserinfoMask",type:"bind:showMask"},{name:"onAction",type:"catch:tap"},{name:"handleConfirmtap",type:"bind:confirmTap"},{name:"onAgree",type:"bind:agree"}]});
},{isPage:true,isComponent:true,currentFile:'modules/travelmap/pages/travelmap.js'});require("modules/travelmap/pages/travelmap.js");