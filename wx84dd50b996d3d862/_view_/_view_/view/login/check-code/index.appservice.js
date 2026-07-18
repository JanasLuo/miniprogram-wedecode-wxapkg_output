$gwx3_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_42 || [];
function gz$gwx3_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'登录'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_42=true;
var x=['./view/login/check-code/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_42_1()
var eXL=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,eXL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/check-code/index.wxml'] = [$gwx3_XC_42, './view/login/check-code/index.wxml'];else __wxAppCode__['view/login/check-code/index.wxml'] = $gwx3_XC_42( './view/login/check-code/index.wxml' );
	;__wxRoute = "view/login/check-code/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/login/check-code/index.js";define("view/login/check-code/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e=r(require("../../../requests/request.js")),n=r(require("../../../utils/debounce.js")),a=r(require("../../../utils/aes.js")),o=r(require("../../../service/user.js")),i=r(require("../../../utils/util.js"));function r(t){return t&&t.__esModule?t:{default:t}}var c="";function s(t){for(var e="",n=t.split(""),a=t.length,o=0;o<a;o++){var i=n[o];o>2&&o<7&&(i="*"),e+=i}return e}Page({data:{noauth:!1,isTiming:!1,countDown:60,phoneNumber:"",phoneCode:"",isChecked:!1,backReload:!1},onLoad:function(t){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_login_code_pv");var e=t.phone,n=t.noauth,a=t.locationUrl,o=t.statArgv;this.setData({phoneNumber:e,phoneStr:s(e),noauth:!!n&&1===parseInt(n),locationUrl:a||"",statArgv:o||"",backReload:t.backReload||!1})},onReady:function(){c="",this.countDownStart()},onHide:function(){},onUnload:function(){this.countDownEnd()},cinPhoneCode:function(t){this.setData({phoneCode:t.detail.value||""})},checkRead:(0,n.default)((function(){var t=this.data.isChecked;this.setData({isChecked:!t})}),300),navigatorTo:(0,n.default)((function(t){var e=t.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(e)})}),300),countDownStart:function(){var t=this;this.setData({isTiming:!0}),c=setInterval((function(){var e=t.data.countDown||60;e<=1?t.countDownEnd():t.setData({countDown:"".concat(e-1)})}),1e3)},countDownEnd:function(){this.setData({isTiming:!1,countDown:60}),clearInterval(c)},getCode:(0,n.default)((function(){var t,n,a=this,o=this.data.phoneNumber;(t=o,n={data:{mobile:i.default.encode64(t.toString()),validType:13}},new Promise((function(t,a){e.default.getCode(n).then((function(e){0===e.returncode?t():a(e.message)})).catch((function(){a("获取失败，请重新获取")}))}))).then((function(){a.countDownStart()})).catch((function(t){console.warn(t),wx.showToast({icon:"none",title:t})}))}),300),getUserInfo:function(){var t=this;wx.getUserProfile({desc:"用于展示用户基本信息",success:function(e){o.default.getUserInfo(e).then((function(){t.tapLoginAction({target:{dataset:{status:"signIn"}}})}))},fail:function(e){o.default.getUserInfo().then((function(){t.tapLoginAction({target:{dataset:{status:"signIn"}}})}))}})},tapLoginAction:function(e){var n=this,r=this.data,c=r.statArgv,s=r.locationUrl,u=r.phoneNumber,d=r.phoneCode,l=r.noauth;if(!r.isChecked||d.length<6)return!1;if(/^\d{6}$/.test(d)){var f=getCurrentPages();o.default.login(u,d,l).then((function(e){i.default.bindUserInfo();var o={userid:e.userid};try{s||(o.page=f[f.length-2].route)}catch(t){}c&&(o=t(t({},JSON.parse(c)),o)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",o),function(t){var e=getCurrentPages();if(e.length>2){var n=e[e.length-3];(n.data.needLoginBackReload||t&&"false"!=t)&&n.loginBackReload()}}(n.data.backReload);var r=function(t,e){var n="_sessionFromMini",o=a.default.AES.encrypt(t,a.default.enc.Utf8.parse(n),{iv:a.default.enc.Utf8.parse("0000000000000000"),mode:a.default.mode.CBC,padding:a.default.pad.Pkcs7}).toString(),i=a.default.AES.decrypt(o,a.default.enc.Utf8.parse(n),{iv:a.default.enc.Utf8.parse("0000000000000000"),mode:a.default.mode.CBC,padding:a.default.pad.Pkcs7}).toString(a.default.enc.Utf8);console.log("加密",t,"解密",i);var r=encodeURIComponent(o.trim().replace(/[\r\n]/g,""));if(e)return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(r,"&returnUrl=").concat(e);return"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html?_r=".concat(Math.random().toFixed(8),"&type=wxMiniprogram&delta=2&sessionLogin=").concat(r)}(e.session);s?wx.redirectTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(s)}):wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(r))})})).catch((function(t){console.error(t),wx.showToast({icon:"none",title:t})}))}else wx.showToast({title:"验证码不正确",icon:"none",mask:!0})}});
},{isPage:true,isComponent:true,currentFile:'view/login/check-code/index.js'});require("view/login/check-code/index.js");