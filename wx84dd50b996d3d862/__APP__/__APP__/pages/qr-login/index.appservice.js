$gwx_XC_140=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_140 || [];
function gz$gwx_XC_140_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_140_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_140_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_140_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([1,true])
Z(z[1])
Z([3,'汽车之家'])
Z([3,'container__main'])
Z([[7],[3,'isTokenError']])
Z([[7],[3,'userPhoneMask']])
Z([3,'loginSuccess'])
Z([3,'appLogin'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_140_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_140_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_140=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_140=true;
var x=['./pages/qr-login/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_140_1()
var c8GB=_n('view')
_rz(z,c8GB,'class',0,e,s,gg)
var h9GB=_mz(z,'app-navigation',['back',1,'home',1,'title',2],[],e,s,gg)
_(c8GB,h9GB)
var o0GB=_n('view')
_rz(z,o0GB,'class',4,e,s,gg)
var cAHB=_v()
_(o0GB,cAHB)
if(_oz(z,5,e,s,gg)){cAHB.wxVkey=1
}
else{cAHB.wxVkey=2
var oBHB=_v()
_(cAHB,oBHB)
if(_oz(z,6,e,s,gg)){oBHB.wxVkey=1
}
oBHB.wxXCkey=1
}
cAHB.wxXCkey=1
_(c8GB,o0GB)
_(r,c8GB)
var lCHB=_mz(z,'app-user-login',['bind:success',7,'id',1],[],e,s,gg)
_(r,lCHB)
var aDHB=_n('app-privacy-setting')
_rz(z,aDHB,'id',9,e,s,gg)
_(r,aDHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_140";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_140();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/qr-login/index.wxml'] = [$gwx_XC_140, './pages/qr-login/index.wxml'];else __wxAppCode__['pages/qr-login/index.wxml'] = $gwx_XC_140( './pages/qr-login/index.wxml' );
	;__wxRoute = "pages/qr-login/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/qr-login/index.js";define("pages/qr-login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("../../requests/request.js")),a=n(require("../../utils/debounce.js")),s=n(require("../../service/user.js"));function n(e){return e&&e.__esModule?e:{default:e}}function i(e){for(var r="",t=e.split(""),a=e.length,s=0;s<a;s++){var n=t[s];s>2&&s<7&&(n="*"),r+=n}return r}Page({data:{isTokenError:!1,userPhoneMask:""},onLoad:function(e){getApp().AH_STAT.Event.stat("evt","pv","auto_mini_qr_login_pv");var r=e.securityKey;this.data.securitykey=r,this.wxQrCodeCallBack(),this.getUserPhone()},onShow:function(){this.data.pageWaitForLogin&&(this.getUserPhone(),this.loginSuccess(),this.data.pageWaitForLogin=!1)},getUserPhone:function(){var e=s.default.getUser();e&&e.userid&&this.setData({userPhoneMask:i(e.phone)})},loginSuccess:function(){var e=s.default.getUser();if(e&&e.userid){var r=e.session;this.wxQrCodeCallBack(r)}},wxQrCodeCallBack:function(){var a=arguments,s=this;return r(e().mark((function r(){var n,i,u,o;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=a.length>0&&void 0!==a[0]?a[0]:"",i=s.data.securitykey){e.next=4;break}return e.abrupt("return");case 4:return u={securitykey:i,qrcodestatus:2},n&&(u.token=n,u.qrcodestatus=3),e.prev=6,e.next=9,t.default.wxLightAppQrCodeCallBack({data:u});case 9:if(!(o=e.sent).returncode){e.next=12;break}throw o;case 12:n&&wx.redirectTo({url:"/package2/pages/carRanking/index?page=carSalesSort"}),e.next=21;break;case 15:if(e.prev=15,e.t0=e.catch(6),!n){e.next=20;break}return s.clickCancelLogin(),e.abrupt("return");case 20:e.t0.returncode&&2013024===e.t0.returncode?s.setData({isTokenError:!0}):e.t0.message;case 21:case"end":return e.stop()}}),r,null,[[6,15]])})))()},clickLogin:(0,a.default)((function(){if(this.data.userPhoneMask){var e=s.default.getUser().session;this.wxQrCodeCallBack(e)}else s.default.appLogin({statArgv:{source:0}})}),200),clickCancelLogin:(0,a.default)((function(){wx.switchTab({url:"/pages/home/index"})}),200)});
},{isPage:true,isComponent:true,currentFile:'pages/qr-login/index.js'});require("pages/qr-login/index.js");