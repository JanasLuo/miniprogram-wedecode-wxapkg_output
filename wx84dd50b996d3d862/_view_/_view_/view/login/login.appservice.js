$gwx3_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_43 || [];
function gz$gwx3_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'登录'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_43=true;
var x=['./view/login/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_43_1()
var oZL=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oZL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/login.wxml'] = [$gwx3_XC_43, './view/login/login.wxml'];else __wxAppCode__['view/login/login.wxml'] = $gwx3_XC_43( './view/login/login.wxml' );
	;__wxRoute = "view/login/login";__wxRouteBegin = true;__wxAppCurrentFile__="view/login/login.js";define("view/login/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../@babel/runtime/helpers/asyncToGenerator"),a=s(require("../../requests/request.js")),r=s(require("../../utils/debounce.js")),o=s(require("../../utils/aes.js")),i=s(require("../../utils/util.js")),c=s(require("../../service/user"));function s(e){return e&&e.__esModule?e:{default:e}}function u(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return"che168"===e?"https://topicm.che168.com/TopicApp/2021/miniRedirect.html":"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html"}function d(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",n=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",a=u(e),r="_sessionFromMini",i=o.default.AES.encrypt(t,o.default.enc.Utf8.parse(r),{iv:o.default.enc.Utf8.parse("0000000000000000"),mode:o.default.mode.CBC,padding:o.default.pad.Pkcs7}).toString(),c=encodeURIComponent(i.trim().replace(/[\r\n]/g,""));return n?"".concat(a,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(c,"&returnUrl=").concat(n):"".concat(a,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&delta=1&sessionLogin=").concat(c)}function l(e){try{var t=getCurrentPages();if(t.length<2)return;var n=t[t.length-2];(n.data.needLoginBackReload||e)&&(n.loginBackReload(),e&&n.setData({reloadAction:!0}))}catch(e){}}Page({data:{isChecked:!1,phoneNumber:"",codeGeting:!1,codeCountNumber:60,codeInputFocus:!1,backReload:!1,openFrom:"",needSession:"",locationUrl:"",nativeUrl:"",statArgv:""},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_login_phone_pv"),this.data.openFrom=e.openFrom||"",this.data.locationUrl=e.locationUrl||"",this.data.nativeUrl=e.nativeUrl?decodeURIComponent(e.nativeUrl):"",this.data.statArgv=e.statArgv||"",this.data.needSession=e.needSession||"",this.data.backReload=e.backReload||!1;var t=e.agreementChecked?parseInt(e.agreementChecked):0;this.setData({isChecked:t>0})},cinPhoneNumber:function(e){this.data.phoneNumber=e.detail.value},getCodeClick:(0,r.default)(function(){var e=n(t().mark((function e(n){var r,o,c,s,u,d,l,p=this;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=n.currentTarget.dataset.name,o=this.data,c=o.codeGeting,s=o.phoneNumber,u=o.codeCountNumber,!("again"===r&&u>0)){e.next=5;break}return console.log("再一次，正在获取了"),e.abrupt("return");case 5:if("init"!==r||!c){e.next=8;break}return console.log("第一次，正在获取了"),e.abrupt("return");case 8:if(d=i.default.regExpPhone(s),!(s.length<11||d)){e.next=12;break}return wx.showToast({mask:!0,icon:"none",title:d||"手机号码不正确"}),e.abrupt("return");case 12:return e.prev=12,e.next=15,a.default.getCode({data:{mobile:i.default.encode64(s),validType:getApp().globalData.registerClientType,clienttype:getApp().globalData.registerClientType}});case 15:if(!(l=e.sent).returncode){e.next=18;break}throw l;case 18:this.setData({codeGeting:!0,codeCountNumber:60,codeInputFocus:!0},(function(){p.countDownFunc()})),e.next=25;break;case 21:e.prev=21,e.t0=e.catch(12),console.error(e.t0),wx.showToast({icon:"none",title:"获取失败，请重新获取"});case 25:case"end":return e.stop()}}),e,this,[[12,21]])})));return function(t){return e.apply(this,arguments)}}(),300),countDownFunc:function(){var e=this,t=this.data.codeCountNumber;this.__countTimer&&clearTimeout(this.__countTimer),t&&(this.__countTimer=setTimeout((function(){e.setData({codeCountNumber:t-1},(function(){e.countDownFunc()}))}),1e3))},loginClick:(0,r.default)((function(e){var t=this,n=e.detail.value,a=n.phone,r=n.code;this.data.isChecked?this.loginFunc(a,r):wx.showModal({title:"温馨提示",content:"阅读并同意《用户协议》及《隐私政策》可以继续登录",success:function(e){e.confirm&&t.setData({isChecked:!0},(function(){t.loginFunc(a,r)}))}})}),300),loginFunc:function(e,a){var r=this;return n(t().mark((function n(){var o,i,s,u,p,h,g,f,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=r.data,i=o.openFrom,s=o.backReload,u=o.needSession,p=o.locationUrl,h=o.nativeUrl,t.next=3,c.default.appCodeLogin(e,a);case 3:if(g=t.sent){t.next=6;break}return t.abrupt("return");case 6:if(r.loginSuccessStat(g.userid),!h){t.next=10;break}return wx.redirectTo({url:h}),t.abrupt("return");case 10:if(l(s),u){t.next=14;break}return wx.navigateBack(),t.abrupt("return");case 14:if(!i||"che168"!==i){t.next=19;break}return f=d(i,data.sessionLogin),p&&(f=d(i,data.sessionLogin,p)),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(f))}),t.abrupt("return");case 19:if(!p){t.next=22;break}return wx.redirectTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(p)}),t.abrupt("return");case 22:m=d(i,g.session),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(m))});case 24:case"end":return t.stop()}}),n)})))()},loginSuccessStat:function(t){var n=this.data,a=n.statArgv,r=n.locationUrl,o=getCurrentPages(),i={userid:t};o.length>1&&!r&&(i.page=o[o.length-2].route),a&&(i=e(e({},JSON.parse(a)),i)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",i)},checkReadClick:(0,r.default)((function(){this.setData({isChecked:!this.data.isChecked})})),navigatorToClick:(0,r.default)((function(e){var t=e.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(t)})}),300)});
},{isPage:true,isComponent:true,currentFile:'view/login/login.js'});require("view/login/login.js");