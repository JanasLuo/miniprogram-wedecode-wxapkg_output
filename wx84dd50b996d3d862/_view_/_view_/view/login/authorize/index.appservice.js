$gwx3_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_41 || [];
function gz$gwx3_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'rgba(255,255,255,0)'])
Z(z[0])
Z([3,''])
Z([3,'wxLoginTap'])
Z([3,'btn-sty'])
Z([[7],[3,'isChecked']])
Z([1,'rgba(0, 0, 0, 0.5)'])
Z([1,false])
Z([3,'popup-login'])
Z([[7],[3,'showPop']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_41=true;
var x=['./view/login/authorize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_41_1()
var oRL=_mz(z,'app-navigation',['back',0,'background',1,'home',1,'title',2],[],e,s,gg)
_(r,oRL)
var cSL=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oTL=_v()
_(cSL,oTL)
if(_oz(z,6,e,s,gg)){oTL.wxVkey=1
}
oTL.wxXCkey=1
_(r,cSL)
var lUL=_mz(z,'pop-up',['background',7,'backgroundClick',1,'id',2,'show',3],[],e,s,gg)
_(r,lUL)
var aVL=_n('app-privacy-setting')
_rz(z,aVL,'id',11,e,s,gg)
_(r,aVL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/login/authorize/index.wxml'] = [$gwx3_XC_41, './view/login/authorize/index.wxml'];else __wxAppCode__['view/login/authorize/index.wxml'] = $gwx3_XC_41( './view/login/authorize/index.wxml' );
	;__wxRoute = "view/login/authorize/index";__wxRouteBegin = true;__wxAppCurrentFile__="view/login/authorize/index.js";define("view/login/authorize/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=d(require("../../../utils/debounce.js")),r=d(require("../../../utils/aes.js")),i=d(require("../../../service/user.js")),o=d(require("../../../utils/util.js")),s=d(require("../../../utils/cache/cacheutil.js")),c=d(require("../../../utils/dayjs.js")),u=require("../../../service/getWxOpenId");function d(e){return e&&e.__esModule?e:{default:e}}function l(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return"che168"===e?"https://topicm.che168.com/TopicApp/2021/miniRedirect.html":"https://quickapp-h5.autohome.com.cn/assets/miniRedirect.html"}function p(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"",a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:"",n=l(e),i="_sessionFromMini",o=r.default.AES.encrypt(t,r.default.enc.Utf8.parse(i),{iv:r.default.enc.Utf8.parse("0000000000000000"),mode:r.default.mode.CBC,padding:r.default.pad.Pkcs7}).toString(),s=encodeURIComponent(o.trim().replace(/[\r\n]/g,""));return a?"".concat(n,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&sessionLogin=").concat(s,"&returnUrl=").concat(a):"".concat(n,"?_r=").concat(Math.random().toFixed(8),"&type=wxMiniprogram&delta=1&sessionLogin=").concat(s)}function g(e){try{var t=getCurrentPages();if(t.length<2)return;var a=t[t.length-2];(a.data.needLoginBackReload||e)&&(a.loginBackReload(),e&&a.setData({reloadAction:!0}))}catch(e){}}Page({data:{isChecked:!1,sessionKey:0,openFrom:"",needSession:"",locationUrl:"",showPop:!1},onLoad:function(e){getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_mine_login_authorize_pv"),this.data.openFrom=e.openFrom||"",this.data.statArgv=e.statArgv||"",this.data.needSession=e.needSession||"",this.data.locationUrl=e.locationUrl||"",this.data.backReload=e.backReload?parseInt(e.backReload):"";var t=wx.getStorageSync(s.default.MineRedirectLogin),a=(0,c.default)().format("YYYYMMDD");(!t||t&&t.time!==(0,c.default)().format("YYYY-MM-DD"))&&s.default.put(s.default.MineRedirectLogin,a,-1),this.wxLogin()},checkRead:(0,n.default)((function(){var e=this.data.isChecked;this.setData({isChecked:!e})}),300),navigatorTo:(0,n.default)((function(e){var t=e.currentTarget.dataset.url;wx.navigateTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(t))})}),300),goLoginPage:(0,n.default)((function(){getApp().ah_stat().Event.stat("evt","click","wxapp_oauthpage_phonelogin_click");var e=this.data,t=e.openFrom,a=e.statArgv,n=e.isChecked,r=e.backReload,i=e.locationUrl,s=e.needSession,c=o.default.setQueryParam({openFrom:t,statArgv:a,locationUrl:i,needSession:s,backReload:r,agreementChecked:n?1:0});wx.redirectTo({url:"/view/login/login".concat(c)})}),300),wxLogin:function(){var e=this;return a(t().mark((function a(){var n;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,u.getSessionKey)();case 2:n=t.sent,e.data.sessionKey=n;case 4:case"end":return t.stop()}}),a)})))()},getPhoneNumber:function(e){e.detail.iv&&this.loginAuthorize(e)},loginAuthorize:function(e){var n=this;return a(t().mark((function a(){var r,o,s,c,u,d,l,h,f;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=n.data,o=r.openFrom,s=r.backReload,c=r.sessionKey,u=r.needSession,d=r.locationUrl,t.next=3,i.default.appAuthorize(e.detail,c);case 3:if(l=t.sent){t.next=8;break}return wx.showToast({icon:"none",title:"系统开了小差~再试一次吧"}),n.wxLogin(),t.abrupt("return");case 8:if(n.loginSuccessStat(l.userid),g(s),n.setData({showPop:!1}),u){t.next=14;break}return wx.navigateBack(),t.abrupt("return");case 14:if(!o||"che168"!==o){t.next=19;break}return h=p(o,data.sessionLogin),d&&(h=p(o,data.sessionLogin,d)),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(h))}),t.abrupt("return");case 19:if(!d){t.next=22;break}return wx.redirectTo({url:"/package/pages/h5/index/index?needlogin=1&url=".concat(d)}),t.abrupt("return");case 22:f=p(o,l.session),wx.redirectTo({url:"/package/pages/h5/index/index?url=".concat(encodeURIComponent(f))});case 24:case"end":return t.stop()}}),a)})))()},loginSuccessStat:function(t){var a=this.data,n=a.statArgv,r=a.locationUrl,i=getCurrentPages(),o={userid:t};i.length>1&&!r&&(o.page=i[i.length-2].route),n&&(o=e(e({},JSON.parse(n)),o)),getApp().AH_STAT.Event.stat("evt","click","auto_login_success_click",o)},closePop:function(){this.setData({showPop:!1})},wxLoginTap:function(){var e=this.data.isChecked;getApp().ah_stat().Event.stat("evt","click","wxapp_oauthpage_authorize_click"),e||this.setData({showPop:!0})}});
},{isPage:true,isComponent:true,currentFile:'view/login/authorize/index.js'});require("view/login/authorize/index.js");