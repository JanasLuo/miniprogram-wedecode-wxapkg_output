$gwx1_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_25 || [];
function gz$gwx1_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'注销'])
Z([3,'center'])
Z([[7],[3,'isPopup']])
Z([3,'appLogin'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_25=true;
var x=['./publicPackage/pages/set/logOff/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_25_1()
var xME=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xME)
var oNE=_mz(z,'pop-up',['position',3,'show',1],[],e,s,gg)
_(r,oNE)
var fOE=_n('app-user-login')
_rz(z,fOE,'id',5,e,s,gg)
_(r,fOE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/set/logOff/index.wxml'] = [$gwx1_XC_25, './publicPackage/pages/set/logOff/index.wxml'];else __wxAppCode__['publicPackage/pages/set/logOff/index.wxml'] = $gwx1_XC_25( './publicPackage/pages/set/logOff/index.wxml' );
	;__wxRoute = "publicPackage/pages/set/logOff/index";__wxRouteBegin = true;__wxAppCurrentFile__="publicPackage/pages/set/logOff/index.js";define("publicPackage/pages/set/logOff/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=r(require("../../../../utils/debounce.js")),o=r(require("../../../../utils/cache/cacheutil")),n=r(require("../../../../requests/request")),s=r(require("../../../../service/user.js")),i=r(require("../../../../utils/util.js"));function r(e){return e&&e.__esModule?e:{default:e}}Page({data:{isconfirmlogOff:!1,encodePhone:"",submitCode:"",focusStatusBottom:0,codeCountNumber:60,isPopup:!1,userInfo:{}},onLoad:function(){this.getBaseInfo()},onHide:function(){this.manualHideKeyboard()},getBaseInfo:function(){var a=this;return t(e().mark((function t(){var n,i,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n="",i=s.default.getUser(),e.prev=2,e.next=5,o.default.get(o.default.USERPHONE);case 5:(r=e.sent)&&(n=r.replace(/^(\d{3})\d{4}(\d{4})$/,"$1****$2")),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),console.error(e.t0);case 12:a.setData({encodePhone:n,userInfo:i});case 13:case"end":return e.stop()}}),t,null,[[2,9]])})))()},getCodeClick:(0,a.default)(t(e().mark((function t(){var a,o,s,i,r=this;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=this.data,o=a.codeCountNumber,s=a.userInfo,60===o){e.next=4;break}return console.error("codeCountNumber is not 60(正在倒计时中)"),e.abrupt("return");case 4:return e.prev=4,e.next=7,n.default.getWirteoffMobileCodenew({data:{_appid:"miniprogram",au:s?s.session:0}});case 7:0==(i=e.sent).returncode?this.setData({codeCountNumber:60},(function(){wx.showToast({icon:"none",title:"验证码已发送到手机"}),r.countDownFunc()})):wx.showToast({icon:"none",title:i.message}),e.next=15;break;case 11:e.prev=11,e.t0=e.catch(4),console.log(e.t0),wx.showToast({icon:"none",title:"获取验证码失败"});case 15:case"end":return e.stop()}}),t,this,[[4,11]])})))),countDownFunc:function(){var e=this,t=this.data.codeCountNumber;this.__countTimer&&clearTimeout(this.__countTimer),t?this.__countTimer=setTimeout((function(){e.setData({codeCountNumber:t-1},(function(){e.countDownFunc()}))}),1e3):this.setData({codeCountNumber:60})},cinSubmitInfo:function(e){6==e.detail.cursor?this.setData({isdisabled:!0}):this.setData({isdisabled:!1})},focusClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.height-(this.data.safeArea||this.data._tabbarHeight<=0?0:this.data._tabbarHeight);this.setData({focusStatusBottom:a,isFormCodeFocus:"submitCode"===t})},blurClick:function(e){var t=e.currentTarget.dataset.value,a=e.detail.value;"submitCode"===t&&(this.data.submitCode=a,this.setData({submitCode:a,isFormCodeFocus:!1,focusStatusBottom:0}))},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},handleStep:(0,a.default)((function(){this.setData({isconfirmlogOff:!0})}),300),confirmClick:(0,a.default)((function(){this.manualHideKeyboard(),this.setData({isPopup:!0})}),300),cancelPopup:(0,a.default)((function(){this.setData({isPopup:!1})}),300),handleConfirm:(0,a.default)(t(e().mark((function t(){var a,o,r,u,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=this.data,o=a.userInfo,r=a.submitCode,u=this.selectComponent("#appLogin"),e.prev=2,e.next=5,n.default.postWriteOffnew({data:{_appid:"miniprogram",au:o?o.session:0,validCode:r}});case 5:if(!(c=e.sent).returncode){e.next=9;break}throw this.setData({isPopup:!1},(function(){wx.showToast({title:c.message,icon:"none"})})),c;case 9:s.default.loginout(),i.default.bindUserInfo(),this.setData({isPopup:!1,userInfo:{userid:0,avatar:"",nickname:""},userScoreTotal:0},(function(){u.updateUserInfo(),wx.switchTab({url:"/pages/home/index"})})),e.next=17;break;case 14:e.prev=14,e.t0=e.catch(2),console.log(e.t0);case 17:case"end":return e.stop()}}),t,this,[[2,14]])}))),300)});
},{isPage:true,isComponent:true,currentFile:'publicPackage/pages/set/logOff/index.js'});require("publicPackage/pages/set/logOff/index.js");