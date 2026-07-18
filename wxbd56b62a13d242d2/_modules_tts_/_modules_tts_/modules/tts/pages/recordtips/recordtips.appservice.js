$gwx19_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_4 || [];
function gz$gwx19_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-conta'])
Z([3,'container'])
Z([[7],[3,'isLoading']])
Z(z[3])
Z(z[3])
Z([[7],[3,'toastHeight']])
Z([[7],[3,'showToast']])
Z([[7],[3,'toastTitle']])
Z([[7],[3,'toastType']])
Z([[7],[3,'toastWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_4=true;
var x=['./modules/tts/pages/recordtips/recordtips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_4_1()
var aZ=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var t1=_n('view')
_rz(z,t1,'class',2,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,3,e,s,gg)){e2.wxVkey=1
}
var b3=_v()
_(t1,b3)
if(_oz(z,4,e,s,gg)){b3.wxVkey=1
}
var o4=_v()
_(t1,o4)
if(_oz(z,5,e,s,gg)){o4.wxVkey=1
}
e2.wxXCkey=1
b3.wxXCkey=1
o4.wxXCkey=1
_(aZ,t1)
_(r,aZ)
var x5=_mz(z,'ui-toast',['height',6,'show',1,'title',2,'type',3,'width',4],[],e,s,gg)
_(r,x5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/recordtips/recordtips.wxml'] = [$gwx19_XC_4, './modules/tts/pages/recordtips/recordtips.wxml'];else __wxAppCode__['modules/tts/pages/recordtips/recordtips.wxml'] = $gwx19_XC_4( './modules/tts/pages/recordtips/recordtips.wxml' );
	;__wxRoute = "modules/tts/pages/recordtips/recordtips";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/recordtips/recordtips.js";define("modules/tts/pages/recordtips/recordtips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=n(require("../../../../@babel/runtime/regenerator")),e=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}Page({data:{taskId:"",isAgreed:!1,toneValue:"",toastType:"",toastTitle:"",toastWidth:"428rpx;",toastHeight:"252rpx;",showToast:!1,isLoading:!1},customData:{recorderManager:wx.getRecorderManager()},onLoad:function(t){this.setData({taskId:t.taskId})},onShow:function(){var t=getCurrentPages(),e=t[t.length-1].options;this.setData({toneValue:e.toneValue})},setImageLoad:function(){this.setData({isLoading:!0})},handleAgree:function(){this.setData({isAgreed:!this.data.isAgreed})},gotoTTSRules:function(){wx.navigateTo({url:"/modules/tts/pages/ttsrules/ttsrules"})},handleSubmit:function(){var n=this;return e(t.default.mark((function e(){var o,s,r,u,i,c,d;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(t.prev=0,o=n,n.data.isAgreed){t.next=5;break}return wx.showToast({title:"请勾选下方规则",icon:"none"}),t.abrupt("return");case 5:return n.setData({showToast:!0,toastType:"loading",toastTitle:"正在检测你的环境噪音…"}),t.next=8,a.default.recordEnvAudio(n.customData.recorderManager,5e3).then((function(t){return t.tempFilePath}));case 8:return s=t.sent,t.next=11,a.default.getBase64(s).then((function(t){return t}));case 11:return r=t.sent,u=r.data,t.next=15,a.default.checkEnvAudio(n.data.taskId,u).then((function(t){return t}));case 15:i=t.sent,c=i.payload,d=c.response.check_status,n.setData({showToast:!1}),0===Number(d)?(n.setData({showToast:!0,toastType:"success",toastTitle:"噪声检测合格，即将进入定制"}),setTimeout((function(){n.setData({showToast:!1}),n.gotoNextStep(n.data.taskId)}),1e3)):wx.showModal({title:"",content:"检测到环境嘈杂，为保证录制效果，建议您在安静的环境下录制",showCancel:!0,cancelText:"稍后定制",cancelColor:"#333333",confirmText:"重新检测",confirmColor:"#4A89FF",success:function(t){if(t.confirm)return o.handleSubmit()}}),t.next=26;break;case 22:t.prev=22,t.t0=t.catch(0),n.setData({showToast:!1}),t.t0.errMsg.indexOf("fail auth deny")>-1&&a.default.authRecord().then((function(){})).catch((function(){}));case 26:case"end":return t.stop()}}),e,null,[[0,22]])})))()},gotoNextStep:function(t){wx.navigateTo({url:"/modules/tts/pages/record/record?taskId=".concat(t,"&toneValue=").concat(this.data.toneValue)})},tmsAutoReport:!0,tmsReportEvents:[{name:"setImageLoad",type:"bind:load"},{name:"handleAgree",type:"bind:tap"},{name:"gotoTTSRules",type:"catch:tap"},{name:"handleSubmit",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/recordtips/recordtips.js'});require("modules/tts/pages/recordtips/recordtips.js");