$gwx0_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_14 || [];
function gz$gwx0_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'outer'])
Z([a,[3,'wrap '],[[2,'&&'],[[2,'==='],[[7],[3,'pageType']],[1,'phoneAuth']],[1,'show']]])
Z([[7],[3,'enableAgreePrivacyAuthorization']])
Z([[2,'!'],[[7],[3,'enableAgreePrivacyAuthorization']]])
Z([3,'customCaptcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_14=true;
var x=['./modules/account/pages/phoneauth/phoneauth.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_14_1()
var o2C=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var x3C=_n('view')
_rz(z,x3C,'class',2,e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,4,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(o2C,x3C)
_(r,o2C)
var c6C=_n('custom-captcha')
_rz(z,c6C,'id',5,e,s,gg)
_(r,c6C)
var h7C=_n('protocol-modal')
_(r,h7C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/pages/phoneauth/phoneauth.wxml'] = [$gwx0_XC_14, './modules/account/pages/phoneauth/phoneauth.wxml'];else __wxAppCode__['modules/account/pages/phoneauth/phoneauth.wxml'] = $gwx0_XC_14( './modules/account/pages/phoneauth/phoneauth.wxml' );
	;__wxRoute = "modules/account/pages/phoneauth/phoneauth";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/pages/phoneauth/phoneauth.js";define("modules/account/pages/phoneauth/phoneauth.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=a(require("./logic/Controller"));function a(e){return e&&e.__esModule?e:{default:e}}var r=getApp({allowDefault:!0}),o=null;Page({data:{enableAgreePrivacyAuthorization:r.globalData.enableAgreePrivacyAuthorization,pageType:"",code:"",countDown:"",wecarId:"",packageName:"",loginStatus:{},userInfo:{},loginUserInfo:{},errMsg:"授权失败",phoneUsed:""},onLoadOptions:{},onLoad:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r.onLoadOptions=a,o=r.onLoadOptions,u=o.wecarId,s=o.scene,i=o.packageName,c=void 0===i?"":i,wx.showLoading({mask:!0}),e.next=5,Promise.all([r.renderUserInfo(),r.renderLoginStatus()]);case 5:return wx.hideLoading(),e.next=8,r.updatePageType();case 8:n.default.report({4:u,26:"1",27:"1160",31:c,32:s,37:r.onLoadOptions});case 9:case"end":return e.stop()}}),t)})))()},updatePageType:function(){var n=this;return t(e.default.mark((function t(){var a,r,o,u,s,i,c,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=n.data,r=a.userInfo,o=r.phone,u=r.userId,s=a.loginStatus,i=void 0===s?{}:s,c=a.loginUserInfo,d=void 0===c?{}:c,null!=i&&i.isLoginUser){e.next=5;break}return e.next=4,n.asyncSetData({pageType:"showError",errMsg:"当前车辆未登录，请先登录"});case 4:return e.abrupt("return",e.sent);case 5:if((null==d?void 0:d.userid)!==u){e.next=13;break}if(!o){e.next=10;break}return e.next=9,n.asyncSetData({pageType:"authSuccess"});case 9:return e.abrupt("return",e.sent);case 10:return e.next=12,n.asyncSetData({pageType:"phoneAuth"});case 12:return e.abrupt("return",e.sent);case 13:return e.next=15,n.asyncSetData({pageType:"wrongUser"});case 15:case"end":return e.stop()}}),t)})))()},renderLoginStatus:function(){var a=this;return t(e.default.mark((function t(){var r,o,u,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.onLoadOptions,o=r.wecarId,u=r.packageName,e.next=3,n.default.getLoginUserInfo(o);case 3:return s=e.sent,i=s.loginStatus,c=s.userInfo,e.next=8,a.asyncSetData({wecarId:o,packageName:u,loginUserInfo:c,loginStatus:i});case 8:case"end":return e.stop()}}),t)})))()},renderUserInfo:function(){var a=this;return t(e.default.mark((function t(){var r;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getUserInfo();case 2:return r=e.sent,e.next=5,a.asyncSetData({userInfo:r});case 5:case"end":return e.stop()}}),t)})))()},asyncSetData:function(e){var t=this;return new Promise((function(n){return t.setData(e,n)}))},handleCodeChange:function(e){this.setData({code:e.detail.value})},handlePhoneChange:function(e){this.setData({"userInfo.phone":e.detail.value})},handleGetCode:function(a){var r=this;return t(e.default.mark((function u(){return e.default.wrap((function(u){for(;;)switch(u.prev=u.next){case 0:if(a.currentTarget.dataset.valid){u.next=3;break}return u.abrupt("return");case 3:r.selectComponent("#customCaptcha").getCaptcha(function(){var a=t(e.default.mark((function t(a){var u,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({mask:!0}),u=r.data.userInfo.phone,e.prev=2,e.next=5,n.default.getVerifyCode(u,a);case 5:return wx.showToast({title:"验证码发送成功",icon:"success",duration:1e3}),s=60,wx.hideLoading(),e.next=10,r.asyncSetData({countDown:s});case 10:o=setInterval((function(){if((s-=1)>=0)return r.setData({countDown:s});clearInterval(o)}),1e3),e.next=19;break;case 13:e.prev=13,e.t0=e.catch(2),wx.hideLoading(),i=(null===e.t0||void 0===e.t0?void 0:e.t0.errMsg)||"获取验证码失败",wx.showToast({title:i,icon:"none",duration:1e3}),clearInterval(o);case 19:case"end":return e.stop()}}),t,null,[[2,13]])})));return function(e){return a.apply(this,arguments)}}());case 5:case"end":return u.stop()}}),u)})))()},handleSetPhone:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c,d,p,l,f,h,g,v,w,x;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.onLoadOptions,u=o.wecarId,s=void 0===u?"":u,i=o.scene,c=o.packageName,d=void 0===c?"":c,p=a.currentTarget.dataset,l=p.codevalid,f=p.phonevalid,h=r.data,g=h.userInfo.phone,v=h.code,g&&v){e.next=5;break}return e.abrupt("return",wx.showToast({title:g?"请输入验证码":"请输入手机号码",icon:"none",duration:1e3}));case 5:if(l&&f){e.next=7;break}return e.abrupt("return",wx.showToast({title:f?"请输入正确的验证码":"请输入正确的手机号码",icon:"none",duration:1e3}));case 7:return e.prev=7,wx.showLoading({mask:!0}),e.next=11,n.default.setPhone(g,v);case 11:return e.next=13,n.default.notifyPhoneChange(i,s,d,1);case 13:return wx.hideLoading(),e.next=16,r.asyncSetData({pageType:"authSuccess"});case 16:n.default.report({4:s,26:"1",27:"1161",31:d,32:i,37:r.onLoadOptions}),e.next=23;break;case 19:e.prev=19,e.t0=e.catch(7),w=e.t0||{},x=w.errMsg,wx.showToast({title:x||"绑定手机号失败",icon:"none",duration:1e3});case 23:case"end":return e.stop()}}),t,null,[[7,19]])})))()},handleGetPhone:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c,d,p,l,f,h,g,v,w,x;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.onLoadOptions,u=o.wecarId,s=void 0===u?"":u,i=o.scene,c=o.packageName,d=void 0===c?"":c,(p=a.detail).encryptedData){e.next=4;break}return e.abrupt("return");case 4:return l=p.encryptedData,f=p.iv,e.prev=5,wx.showLoading({mask:!0}),e.next=9,n.default.registerPhone(l,f,r.data.code);case 9:return e.next=11,n.default.notifyPhoneChange(i,s,d,1);case 11:return wx.hideLoading(),e.next=14,r.asyncSetData({pageType:"authSuccess"});case 14:n.default.report({4:s,26:"1",27:"1161",31:d,32:i,37:r.onLoadOptions}),e.next=26;break;case 17:if(e.prev=17,e.t0=e.catch(5),wx.hideLoading(),h=e.t0||{},g=h.errCode,v=h.resData,w=void 0===v?{}:v,100!==g){e.next=23;break}return e.abrupt("return",r.setData({pageType:"phoneEdit",phoneUsed:w.phone}));case 23:x="绑定手机号失败",50===g&&(x="您已绑定该手机号"),wx.showToast({title:x,icon:"none",duration:1e3});case 26:case"end":return e.stop()}}),t,null,[[5,17]])})))()},handleFinish:function(a){var r=this;return t(e.default.mark((function t(){var o,u,s,i,c,d,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:o=a.currentTarget.dataset.type,u=r.onLoadOptions,s=u.wecarId,i=void 0===s?"":s,c=u.packageName,d=void 0===c?"":c,p=u.scene,"fail"===o&&n.default.notifyPhoneChange(p,i,d,0),wx.reLaunch({url:"/modules/car/index/index"});case 4:case"end":return e.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"handleGetPhone",type:"bind:getphonenumber"},{name:"handleFinish",type:"catch:tap"},{name:"handlePhoneChange",type:"bind:input"},{name:"handleCodeChange",type:"bind:input"},{name:"handleGetCode",type:"bind:tap"},{name:"handleSetPhone",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/account/pages/phoneauth/phoneauth.js'});require("modules/account/pages/phoneauth/phoneauth.js");