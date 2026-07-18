$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hand-bind-phone'])
Z([[7],[3,'logo']])
Z([[7],[3,'showClearBtn']])
Z([[7],[3,'backLinkEnabled']])
Z([3,'customCaptcha'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./modules/account/components/hand-bind-phone/hand-bind-phone.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
var oJ=_n('view')
_rz(z,oJ,'class',0,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,1,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,2,e,s,gg)){aL.wxVkey=1
}
var tM=_v()
_(oJ,tM)
if(_oz(z,3,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(r,oJ)
var eN=_n('custom-captcha')
_rz(z,eN,'id',4,e,s,gg)
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/account/components/hand-bind-phone/hand-bind-phone.wxml'] = [$gwx0_XC_2, './modules/account/components/hand-bind-phone/hand-bind-phone.wxml'];else __wxAppCode__['modules/account/components/hand-bind-phone/hand-bind-phone.wxml'] = $gwx0_XC_2( './modules/account/components/hand-bind-phone/hand-bind-phone.wxml' );
	;__wxRoute = "modules/account/components/hand-bind-phone/hand-bind-phone";__wxRouteBegin = true;__wxAppCurrentFile__="modules/account/components/hand-bind-phone/hand-bind-phone.js";define("modules/account/components/hand-bind-phone/hand-bind-phone.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../logic/UserPhone")),e=n(require("../bind-phone/BindPhoneReporter"));function n(t){return t&&t.__esModule?t:{default:t}}var a=getApp({allowDefault:!0});Component({properties:{backLinkEnabled:{type:Boolean},backLinkText:{type:String,value:"返回"},logo:{type:String,value:""}},data:{phoneInput:"",codeInput:"",showClearBtn:!1,gainCodeBtn:!1,submitBtn:!1,gainCodeBtnText:"获取验证码",submitFlag:!1,userInputObj:{phoneno:"",authcode:""}},methods:{submitInfo:function(){var n=this,a=this.data;if(a.submitBtn){if(a.submitFlag)return;this.setData({submitFlag:!0,submitBtn:!1});var i=this.data.userInputObj,s=i.phoneno,o=i.authcode;t.default.registerPhone(s,!1,"",o).then((function(){e.default.report(e.default.actionEvents.user),n.bindSuccess()})).catch((function(t){wx.showToast({title:t&&t.errMsg||"绑定失败",icon:"none"}),n.setData({submitFlag:!1,submitBtn:!0})}))}},bindSuccess:function(){this.triggerEvent("bind-phone-success")},onBackLinkPressed:function(){this.triggerEvent("back-pressed")},userInputCheck:function(){var t=this.data.userInputObj,e=t.phoneno,n=t.authcode;this.setData({submitBtn:a.tms.isValidPhone(e)&&a.tms.isValidAuthCode(n)})},bindPhoneInput:function(t){var e=t.detail.value,n=e.length,i=this.data.showClearBtn;if(this.setData({"userInputObj.phoneno":e}),this.userInputCheck(),n>0&&n<11)i||this.setData({showClearBtn:!0}),this.data.gainCodeBtn&&this.setData({gainCodeBtn:!1});else if(11===n){a.tms.isValidPhone(e)&&this.setData({phoneInput:e,gainCodeBtn:!0})}else i&&this.setData({showClearBtn:!1})},bindCodeInput:function(t){var e=t.detail.value;this.setData({"userInputObj.authcode":e}),this.userInputCheck()},clearInput:function(){this.setData({phoneInput:"",codeInput:"",gainCodeBtn:!1,submitBtn:!1,showClearBtn:!1}),this.setData({userInputObj:{phoneno:"",authcode:""}})},getCodeTap:function(){var e=this;if(this.data.gainCodeBtn){if(this.timer)return;this.selectComponent("#customCaptcha").getCaptcha((function(n){e.timer=!0,t.default.getVerifyCode(e.data.userInputObj.phoneno,n).then((function(){wx.showToast({title:"验证码已发送",mask:!0});var t=60;e.setData({gainCodeBtnText:"".concat(t," s")}),e.timer=setInterval((function(){(t-=1)?e.setData({gainCodeBtnText:"".concat(t," s")}):e.clearTimer()}),1e3)})).catch((function(t){var n=t&&t.errMsg||"获取验证码失败";wx.showToast({title:n,icon:"none"}),e.timer=null}))}))}},clearTimer:function(){this.setData({gainCodeBtnText:"重新获取"}),clearInterval(this.timer),this.timer=null}},tmsAutoReport:!0,tmsReportEvents:[{name:"bindPhoneInput",type:"bind:input"},{name:"clearInput",type:"bind:tap"},{name:"bindCodeInput",type:"bind:input"},{name:"getCodeTap",type:"bind:tap"},{name:"onBackLinkPressed",type:"bind:tap"},{name:"submitInfo",type:"bind:tap"}],tmsComponentName:"hand-bind-phone"});
},{isPage:false,isComponent:true,currentFile:'modules/account/components/hand-bind-phone/hand-bind-phone.js'});require("modules/account/components/hand-bind-phone/hand-bind-phone.js");