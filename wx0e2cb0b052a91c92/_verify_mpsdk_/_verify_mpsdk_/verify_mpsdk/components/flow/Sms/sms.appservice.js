$gwx0_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_16 || [];
function gz$gwx0_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_16=true;
var x=['./verify_mpsdk/components/flow/Sms/sms.wxml','../../../templates/riskTip/riskTip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_16_1()
var bYE=e_[x[0]].i
_ai(bYE,x[1],e_,x[0],1,1)
var oZE=_n('slot')
_(r,oZE)
bYE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['verify_mpsdk/components/flow/Sms/sms.wxml'] = [$gwx0_XC_16, './verify_mpsdk/components/flow/Sms/sms.wxml'];else __wxAppCode__['verify_mpsdk/components/flow/Sms/sms.wxml'] = $gwx0_XC_16( './verify_mpsdk/components/flow/Sms/sms.wxml' );
	;__wxRoute = "verify_mpsdk/components/flow/Sms/sms";__wxRouteBegin = true;__wxAppCurrentFile__="verify_mpsdk/components/flow/Sms/sms.js";define("verify_mpsdk/components/flow/Sms/sms.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../utils/util"),t=e.reportError,s=e.reportStat,a=e.request,i=e.throttle,o=require("../../../utils/validate").validate,n=require("../../../utils/constant").tokenExceptionArr,r=require("../../../utils/log");Component({options:{pureDataPattern:/^_/},properties:{theme:{type:String,value:"theme-blue"},cmsConfig:{type:Object,value:null},token:{type:String,value:""}},lifetimes:{attached:function(){console.log("sms attached"),s({module:"Sms",action:"enter"})},detached:function(){console.log("detached"),s({module:"Sms",action:"leave"})},ready:function(){this.verifyCode=""}},data:{isForbiddenSmsBtn:!0,hintError:"",isEnableSendSms:!1,is60sGap:!1,sendSmsTtitle:"获取验证码",gapSec:60,phoneNum:""},methods:{phoneNumChanged:function(e){this.setData({hintError:"",isKeyboardClose:!1});e=e.detail.value;var t=((e=(this.data.phoneNum=e,o(e,"sms_phone")))&&!this.data.is60sGap&&this.setData({isEnableSendSms:!0}),e||this.setData({isEnableSendSms:!1}),o(this.data.verifyCode,"sms_verifyCode"));e&&t?this.setData({isForbiddenSmsBtn:!1}):this.setData({isForbiddenSmsBtn:!0}),console.log("isEnableSendSms: "+this.data.isEnableSendSms)},sendVerifyCodeReq:i((function(){var e=this;console.log("dd");var s={url:"/api/common/sendSmsCode?BizToken="+this.data.token,data:{PhoneNum:this.data.phoneNum},reTry:{tryCount:3}};wx.showLoading({title:"短信发送中...",mask:!0}),a(s,(function(s){var a;wx.hideLoading(),0===s.ErrorCode?(e.setData({is60sGap:!0,isEnableSendSms:!1,sendSmsTtitle:"重新发送"}),a=setInterval((function(){e.data.gapSec<=1&&(clearInterval(a),e.setData({is60sGap:!1,gapSec:60}),o(e.data.phoneNum,"sms_phone"))&&e.setData({isEnableSendSms:!0}),e.setData({gapSec:e.data.gapSec-1})}),1e3)):n.includes(s.ErrorCode)?e.triggerEvent("next",{flow:"exit",status:"fail",data:s}):(e.setData({hintError:s.ErrorMsg}),t(r.sendSmsCodeErr,s))}))})),verifyCodeChanged:function(e){this.setData({hintError:""}),this.verifyCode=e.detail.value,e=o(this.verifyCode,"sms_verifyCode"),o(this.data.phoneNum,"sms_phone")&&e?this.setData({isForbiddenSmsBtn:!1}):this.setData({isForbiddenSmsBtn:!0})},smsToNext:i((function(){var e=this;console.log("smsToNext"),console.log(this.data.phoneNum+" | "+this.verifyCode);var s={url:"/api/common/verifySmsCode?BizToken="+this.data.token,data:{PhoneNum:this.data.phoneNum,VerifyCode:this.verifyCode},reTry:{tryCount:3}};wx.showLoading({title:"加载中...",mask:!0}),a(s,(function(s){wx.hideLoading(),0===s.ErrorCode?e.triggerEvent("next",{flow:"Sms"}):n.includes(s.ErrorCode)?e.triggerEvent("next",{flow:"exit",status:"fail",data:s}):(e.setData({hintError:s.ErrorMsg}),t(r.verifySmsCodeErr,s))}))}))}});
},{isPage:false,isComponent:true,currentFile:'verify_mpsdk/components/flow/Sms/sms.js'});require("verify_mpsdk/components/flow/Sms/sms.js");