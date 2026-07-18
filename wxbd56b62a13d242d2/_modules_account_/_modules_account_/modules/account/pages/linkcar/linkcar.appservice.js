$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'outer'])
Z([a,[3,'wrap '],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'confirmLink']],[1,'show']]])
Z([3,'handleUserProfileReady'])
Z([3,'user-icon'])
Z([3,'profile'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z([3,'package-name'])
Z(z[6])
Z([3,'userNickName'])
Z([a,z[2][1],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'linkSuccess']],[1,'show']]])
Z([[2,'==='],[[7],[3,'from']],[1,'bmwapp']])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([3,'handleConfirmtap'])
Z([3,'userMask'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./modules/account/pages/linkcar/linkcar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
var xIB=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var oJB=_n('view')
_rz(z,oJB,'class',2,e,s,gg)
var fKB=_mz(z,'tms-user-profile',['bind:ready',3,'class',1,'id',2,'readOnly',3,'type',4],[],e,s,gg)
_(oJB,fKB)
var cLB=_mz(z,'tms-user-profile',['class',8,'readOnly',1,'type',2],[],e,s,gg)
_(oJB,cLB)
_(xIB,oJB)
var hMB=_n('view')
_rz(z,hMB,'class',11,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,12,e,s,gg)){oNB.wxVkey=1
}
else{oNB.wxVkey=2
var cOB=_v()
_(oNB,cOB)
if(_oz(z,13,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(oNB,oPB)
if(_oz(z,14,e,s,gg)){oPB.wxVkey=1
}
cOB.wxXCkey=1
oPB.wxXCkey=1
}
oNB.wxXCkey=1
_(xIB,hMB)
_(r,xIB)
var lQB=_mz(z,'userinfo-mask',['bind:confirmTap',15,'id',1],[],e,s,gg)
_(r,lQB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/linkcar/linkcar.wxml'] = [$gwx0_XC_8, './modules/account/pages/linkcar/linkcar.wxml'];else __wxAppCode__['modules/account/pages/linkcar/linkcar.wxml'] = $gwx0_XC_8( './modules/account/pages/linkcar/linkcar.wxml' );
	;__wxRoute = "modules/account/pages/linkcar/linkcar";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/linkcar/linkcar.js";define("modules/account/pages/linkcar/linkcar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("./logic/Controller"));function n(e){return e&&e.__esModule?e:{default:e}}var a="https://thirdwx.qlogo.cn/mmopen/vi_32/POgEwh4mIHO4nibH0KlMECNjjGxQUq24ZEaGT4poC6icRiccVGKSyXwibcPq4BWmiaIGuG1icwxaQX6grC9VemZoJ8rg/132",o=getApp({allowDefault:!0}),s=o.user_ed,i=null;Page({data:{enableGetUserprofile:o.globalData.enableGetUserprofile,enableAgreePrivacyAuthorization:o.globalData.enableAgreePrivacyAuthorization,isPower:!0,errCode:"",pageType:"",code:"",countDown:"",wecarId:"",loginStatus:{},userInfo:{phone:"",userId:""},loginUserInfo:{userid:""},linkStatus:{isLinked:!1,isLoginVUser:!1},vUserInfo:{},errTitle:"",errMsg:"",showErrIcon:!0,phoneFlag:{flag:!0,linkCode:""},isLinkBmw:"notLink",channel:"1006767143"},onLoadOptions:{},onLoad:function(t){var n=this;return r(e.default.mark((function r(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.onLoadOptions=t,n.asyncSetData({from:t.from}),wx.showLoading({mask:!0}),a=[n.renderUserInfo()],"bmwapp"!==t.from?a.push(n.renderLoginStatus(),n.renderChannelConf(),n.renderPhoneCheck(),n.renderLinkStatus()):a.push(n.bmwLinkStatus()),e.next=7,Promise.all(a);case 7:return wx.hideLoading(),e.next=10,n.updatePageType();case 10:case"end":return e.stop()}}),r)})))()},launchAppError:function(e){console.log("launchAppError",e.detail.errMsg),wx.reportEvent("launch_app_error",{errmsg:e.detail.errMsg})},launchAppCb:function(e){console.log("launchAppCb",e.detail),wx.reportEvent("launch_app_error",{errmsg:e.detail})},updatePageType:function(){var t=this;return r(e.default.mark((function r(){var n,a,o,s,i,u,c,d,l,f,p,h,v;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.data,a=n.pageType,o=n.userInfo.phone,s=n.linkStatus.isLinked,i=n.vUserInfo,c=(u=void 0===i?{}:i).vUserId,d=u.vPhone,l=n.phoneFlag,f=l.flag,p=l.linkCode,h=n.isLinkBmw,v=t.onLoadOptions.from,!a){e.next=4;break}return e.abrupt("return");case 4:if(!s&&"successLink"!==h){e.next=8;break}return e.next=7,t.asyncSetData({pageType:"linkSuccess"});case 7:return e.abrupt("return");case 8:if(c||"bmwapp"===v){e.next=12;break}return e.next=11,t.asyncSetData({pageType:"showError",errTitle:"车厂帐号未登录",errMsg:"请先登录车厂帐号,再进行关联操作"});case 11:return e.abrupt("return");case 12:if(f||!p){e.next=16;break}return e.next=15,t.asyncSetData({pageType:"confirmLink",code:p});case 15:return e.abrupt("return");case 16:if(d!==o&&("bmwapp"!==v||"notLink"!==h)){e.next=20;break}return e.next=19,t.asyncSetData({pageType:"confirmLink"});case 19:return e.abrupt("return");case 20:return e.next=22,t.asyncSetData({pageType:"verifyCodeLink"});case 22:case"end":return e.stop()}}),r)})))()},renderChannelConf:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,e.next=3,t.default.getChannelConf(a);case 3:return o=e.sent,s=o.brandConf,u=(i=void 0===s?{}:s).brand_name,c=void 0===u?"":u,d=i.model_name,l=void 0===d?"":d,f=i.logo_url,p=void 0===f?"":f,e.next=9,n.asyncSetData({accountTitle:"".concat(c).concat(l),accountLogoUrl:p});case 9:case"end":return e.stop()}}),r)})))()},renderPhoneCheck:function(){var n=this;return r(e.default.mark((function r(){var a,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,o={flag:!0,linkCode:""},e.prev=2,e.next=5,t.default.phoneCheck(a);case 5:o=e.sent,e.next=10;break;case 8:e.prev=8,e.t0=e.catch(2);case 10:return e.next=12,n.asyncSetData({phoneFlag:o});case 12:case"end":return e.stop()}}),r,null,[[2,8]])})))()},renderLoginStatus:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,e.next=3,t.default.getLoginUserInfo(a);case 3:return o=e.sent,s=o.loginStatus,i=o.userInfo,e.next=8,n.asyncSetData({wecarId:a,loginUserInfo:i,loginStatus:s});case 8:case"end":return e.stop()}}),r)})))()},renderLinkStatus:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f,p,h,v,w;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.wecarId,{flag:!0,linkCode:""},e.prev=2,e.next=5,t.default.getLinkStatus(a);case 5:return o=e.sent,s=o.linkStatus,i=o.vUserInfo,e.next=10,n.asyncSetData({linkStatus:s,vUserInfo:i});case 10:e.next=34;break;case 12:e.prev=12,e.t0=e.catch(2),u=e.t0.resData.vUserInfo,c=u.brandName,d=void 0===c?"":c,l=u.modelName,f=void 0===l?"":l,p=t.default.formatAccountName("".concat(d).concat(f)),h="关联失败",v=e.t0.errCode,w=e.t0.errMsg,e.t1=v,e.next=e.t1===v.NON_EXISTENT_UID||e.t1===v.NON_EXISTENT_CAR_MAKER_ACCOUNT?22:e.t1===v.LINK_UNUSABLE?25:e.t1===v.INVALID_PHONE?28:31;break;case 22:return h="该车辆目前没有".concat(p,"登录"),w="请先在车上登录".concat(p),e.abrupt("break",32);case 25:return h="当前链接已失效",w="请在车机上重新扫描二维码",e.abrupt("break",32);case 28:return h="".concat(p,"手机号不合法"),w="请修改".concat(p,"手机号后再进行关联"),e.abrupt("break",32);case 31:return e.abrupt("break",32);case 32:return e.next=34,n.asyncSetData({pageType:"showError",errTitle:h,errMsg:w});case 34:case"end":return e.stop()}}),r,null,[[2,12]])})))()},renderUserInfo:function(){var n=this;return r(e.default.mark((function r(){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.default.getUserInfo();case 2:return a=e.sent,e.next=5,n.asyncSetData({userInfo:a});case 5:case"end":return e.stop()}}),r)})))()},asyncSetData:function(e){var r=this;return new Promise((function(t){return r.setData(e,t)}))},handleCodeChange:function(e){this.setData({code:e.detail.value})},handleLinkBtnTap:function(n){var a=this;return r(e.default.mark((function r(){var o,s,i,u,c,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=n.detail,s=o.errMsg,i=o.userInfo,c=(u=void 0===i?{}:i).nickName,d=u.avatarUrl,!/fail/.test(s)){e.next=5;break}return e.abrupt("return");case 5:return t.default.setUserInfo(c,d),e.next=8,a.handleConfirmLink();case 8:case"end":return e.stop()}}),r)})))()},handleUserProfileReady:function(e){console.log("tms-ready",e),e.detail.userAvatarUrl&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==e.detail.userAvatarUrl&&e.detail.userAvatarUrl!==a?this.setData({isPower:!1}):this.setData({isPower:!0})},handleConfirmPower:function(){var t=this;return r(e.default.mark((function n(){return e.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:wx.getUserProfile({desc:"提供更好的出行服务",complete:function(){var n=r(e.default.mark((function r(n){var a;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(a=n.userInfo)){e.next=8;break}return e.next=4,o.tms.createRequest().post("user/info",a);case 4:s.dispatch({type:"userInfoUpdate",detail:{userNickName:a.nickName,userAvatarUrl:a.avatarUrl}}),t.setData({isPower:fasle}),e.next=9;break;case 8:t.setData({isPower:!0});case 9:case"end":return e.stop()}}),r)})));return function(e){return n.apply(this,arguments)}}()});case 1:case"end":return n.stop()}}),n)})))()},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(t){var n=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.detail.userAvatarUrl&&"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png"!==t.detail.userAvatarUrl&&t.detail.userAvatarUrl!==a?(s.dispatch({type:"userInfoUpdate",detail:{userNickName:t.detail.userNickName,userAvatarUrl:t.detail.userAvatarUrl}}),n.setData({isPower:!1})):n.setData({isPower:!0});case 1:case"end":return e.stop()}}),r)})))()},handleConfirmLink:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f,p,h,v,w,m,k,x,g,b,y,L,I;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.onLoadOptions,o=a.wecarId,s=void 0===o?"":o,i=a.sceneId,u=void 0===i?"":i,c=a.vuserid,d=void 0===c?"":c,l=a.from,f=n.data,p=f.code,h=f.userInfo,v=h.userId,w=h.phone,m=f.loginUserInfo,k=f.vUserInfo,x=f.channel,e.prev=2,!m.userid||m.userid===v){e.next=10;break}return e.next=6,new Promise((function(e){return wx.showModal({title:"温馨提示",content:"关联成功后,已登陆的腾讯车联帐号".concat(m.nickname,",将切换为当前扫码微信帐号"),success:e,confirmText:"好的",cancelText:"取消关联",confirmColor:"#337efe",cancelColor:"#fe3333"})}));case 6:if(g=e.sent,g.confirm){e.next=10;break}return e.abrupt("return");case 10:if(wx.showLoading({mask:!0}),"bmwapp"!==l){e.next=16;break}return e.next=14,t.default.linkBmwAcct(x,d,v);case 14:e.next=19;break;case 16:return b=w!==k.vPhone,e.next=19,t.default.linkTspAcct(s,p,b,u);case 19:if(m.userid===v||"bmwapp"===l){e.next=25;break}if(!m.userid){e.next=23;break}return e.next=23,t.default.logoutCar(s);case 23:return e.next=25,t.default.loginCar(s,u);case 25:return e.next=27,n.asyncSetData({pageType:"linkSuccess"});case 27:wx.hideLoading(),e.next=40;break;case 30:if(e.prev=30,e.t0=e.catch(2),wx.hideLoading(),y=e.t0||{},L=y.errMsg,151!==(I=y.errCode)){e.next=37;break}return wx.showToast({title:L,icon:"none",duration:1e3}),e.abrupt("return");case 37:return n.setData({errCode:I}),e.next=40,n.asyncSetData({pageType:"showError",errTitle:"关联失败",errMsg:I?L:"网络异常"});case 40:case"end":return e.stop()}}),r,null,[[2,30]])})))()},handleGetCode:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,u,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.data.vUserInfo.vUserId,o=n.onLoadOptions.wecarId,s=void 0===o?"":o,e.prev=2,wx.showLoading({mask:!0}),e.next=6,t.default.getVerifyCode(s,a);case 6:return wx.hideLoading(),wx.showToast({title:"验证码发送成功",icon:"success",duration:1e3}),u=60,e.next=11,n.asyncSetData({countDown:u});case 11:i=setInterval((function(){(u-=1)>=0?n.setData({countDown:u}):(clearInterval(i),i=null)}),1e3),e.next=21;break;case 14:e.prev=14,e.t0=e.catch(2),wx.hideLoading(),c=(null===e.t0||void 0===e.t0?void 0:e.t0.errMsg)||"获取验证码失败",wx.showToast({title:c,icon:"none",duration:1e3}),clearInterval(i),i=null;case 21:case"end":return e.stop()}}),r,null,[[2,14]])})))()},handleFinish:function(){var t=this;return r(e.default.mark((function r(){var n,a,o,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=t.onLoadOptions,a=n.wecarId,o=void 0===a?"":a,s=n.from,i=void 0===s?"":s,wx.reLaunch({url:"/modules/car/index/index?wecarId=".concat(o,"&from=").concat(i)});case 2:case"end":return e.stop()}}),r)})))()},bmwLinkStatus:function(){var n=this;return r(e.default.mark((function r(){var a,o,s,i,u,c,d,l,f;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=n.onLoadOptions.vuserid,o=void 0===a?"":a,s=n.data,i=s.channel,u=s.userInfo.userId,c=void 0===u?"":u,e.prev=2,e.next=5,t.default.getBmwLinkStatus(i,c);case 5:if(d=e.sent,l=d.linked,f=d.vuserid,l){e.next=12;break}return e.next=10,n.asyncSetData({isLinkBmw:"notLink"});case 10:e.next=19;break;case 12:if(!l||o===f){e.next=17;break}return e.next=15,n.asyncSetData({isLinkBmw:"otherLink",pageType:"showError",errTitle:"关联失败"});case 15:e.next=19;break;case 17:return e.next=19,n.asyncSetData({isLinkBmw:"successLink"});case 19:e.next=25;break;case 21:return e.prev=21,e.t0=e.catch(2),e.next=25,n.asyncSetData({pageType:"showError",errTitle:"发生错误",errMsg:"请稍后重试！"});case 25:case"end":return e.stop()}}),r,null,[[2,21]])})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"handleUserProfileReady",type:"bind:ready"},{name:"handleConfirmPower",type:"bind:tap"},{name:"showUserinfoMask",type:"bind:tap"},{name:"handleConfirmLink",type:"bind:tap"},{name:"handleCodeChange",type:"bind:input"},{name:"handleGetCode",type:"bind:tap"},{name:"handleLinkBtnTap",type:"bind:getuserinfo"},{name:"launchAppError",type:"bind:error"},{name:"launchAppCb",type:"bind:launchapp"},{name:"handleFinish",type:"bind:agreeprivacyauthorization"},{name:"handleConfirmtap",type:"bind:confirmTap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/linkcar/linkcar.js'});require("modules/account/pages/linkcar/linkcar.js");