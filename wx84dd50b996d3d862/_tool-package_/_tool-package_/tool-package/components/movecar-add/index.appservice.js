$gwx10_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_6 || [];
function gz$gwx10_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_6=true;
var x=['./tool-package/components/movecar-add/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_6_1()
var oV=_n('movecar-tips')
_(r,oV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/components/movecar-add/index.wxml'] = [$gwx10_XC_6, './tool-package/components/movecar-add/index.wxml'];else __wxAppCode__['tool-package/components/movecar-add/index.wxml'] = $gwx10_XC_6( './tool-package/components/movecar-add/index.wxml' );
	;__wxRoute = "tool-package/components/movecar-add/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/components/movecar-add/index.js";define("tool-package/components/movecar-add/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../../utils/debounce.js")),i=u(require("../../../service/user.js")),n=u(require("../../../utils/util.js")),s=require("../../../utils/verify");function u(e){return e&&e.__esModule?e:{default:e}}var o="";function c(e){wx.showToast({icon:"none",title:e})}function h(e){for(var t="",a=e.split(""),r=e.length,i=0;i<r;i++){var n=a[i];i>2&&i<7&&(n="*"),t+=n}return t}Component({properties:{carNumber:{type:String,value:""},seriesInfo:Object,isLogin:{type:Boolean,value:!1},keyboardShow:Boolean},data:{checkIcsEnd:!1,isCodeBoxShow:!0,isReadPolicyChecked:!1,isShowPhone:!1,submitName:"",submitPhone:"",hiddenPhone:"",submitCode:"",codeTimeCount:60,noPhoneInitStatus:!1},methods:{submitClick:(0,r.default)(a(t().mark((function e(){var a,r,u,o,h,d,l,b,f,m;return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,i.default.getUser();case 2:if((a=e.sent)&&a.session){e.next=6;break}return i.default.appLogin({statArgv:{source:0}}),e.abrupt("return");case 6:if(this.manualHideKeyboard(),r=this.data,u=r.isCodeBoxShow,o=r.submitName,h=r.submitPhone,d=r.submitCode,l=r.seriesInfo,b=r.carNumber,f=n.default.regExpName(o),m=n.default.regExpPhone(h),!f&&!m){e.next=13;break}return c(f||m),e.abrupt("return");case 13:if(l){e.next=16;break}return c("请选择车型"),e.abrupt("return");case 16:if(!(b.length<7)){e.next=19;break}return c("请输入正确车牌号"),e.abrupt("return");case 19:if(!u){e.next=32;break}return e.prev=20,e.next=23,(0,s.smsValidateCodeV2)(h,d);case 23:if(e.sent){e.next=27;break}return c("验证码不正确"),e.abrupt("return");case 27:e.next=32;break;case 29:return e.prev=29,e.t0=e.catch(20),e.abrupt("return");case 32:this.triggerEvent("clickAdd",h);case 33:case"end":return e.stop()}}),e,this,[[20,29]])}))),300),focusClick:function(e){i.default.isLogin()?(o&&clearTimeout(o),this.setData({focusStatusBottom:e.detail.height-(this.data.safeArea||this.data.tabbarHeight<=0?0:this.data.tabbarHeight)}),"submitPhone"!==e.currentTarget.dataset.value||this.data.isShowPhone||this.setData({isShowPhone:!0})):i.default.appLogin({statArgv:{source:0}})},blurClick:function(e){var t=this,a=e.currentTarget.dataset.value,r=e.detail.value;"submitPhone"===a&&11===r.length&&this.data.isShowPhone&&this.setData({isShowPhone:!1}),o&&clearTimeout(o),o=setTimeout((function(){t.setData({focusStatusBottom:0}),clearTimeout(o)}),1e3)},manualHideKeyboard:function(){this.setData({focusStatusBottom:0},(function(){wx.hideKeyboard()}))},cinSubmitInfo:function(t){var a=t.currentTarget.dataset.value,r=t.detail.value,i=r.trim();this.setData(e({},a,i)),"submitPhone"===a&&((0,s.clearCountDown)(this),this.setData({checkIcsEnd:!1,hiddenPhone:h(r.trim())},(function(){})))},clearSubmitInfo:function(t){var a=t.currentTarget.dataset.value;this.setData(e({},a,"")),"submitPhone"===a&&((0,s.clearCountDown)(this),this.setData({hiddenPhone:"",isShowPhone:!0}))},getCodeClick:(0,r.default)((function(){if(i.default.isLogin()){var e=this.data.submitPhone,t=n.default.regExpPhone(e);t?c(t):(0,s.smsSendCodeV2)(this,{keyName:"codeTimeCount",mobile:e},!0)}else i.default.appLogin({statArgv:{source:0}})}))}});
},{isPage:false,isComponent:true,currentFile:'tool-package/components/movecar-add/index.js'});require("tool-package/components/movecar-add/index.js");