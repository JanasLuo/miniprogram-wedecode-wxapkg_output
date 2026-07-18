$gwx20_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx20_XC_3 || [];
function gz$gwx20_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'pages-container record-container'])
Z([3,'footer-btngroup'])
Z([[2,'==='],[[7],[3,'recordStatus']],[[2,'-'],[1,2]]])
Z([[2,'!'],[[7],[3,'isRecording']]])
Z([[7],[3,'isRecording']])
Z(z[3])
Z([3,'toast'])
Z([[7],[3,'toastHeight']])
Z([[7],[3,'showToast']])
Z([[7],[3,'toastTitle']])
Z([[7],[3,'toastType']])
Z([[7],[3,'toastWidth']])
})(__WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx20_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx20_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx20_XC_3=true;
var x=['./modules/tts/pages/record/record.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx20_XC_3_1()
var oR=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var fS=_n('view')
_rz(z,fS,'class',2,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,3,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(fS,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,5,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,6,e,s,gg)){cW.wxVkey=1
}
cT.wxXCkey=1
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
_(oR,fS)
var oX=_mz(z,'ui-toast',['class',7,'height',1,'show',2,'title',3,'type',4,'width',5],[],e,s,gg)
_(oR,oX)
_(r,oR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx20_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx20_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/tts/pages/record/record.wxml'] = [$gwx20_XC_3, './modules/tts/pages/record/record.wxml'];else __wxAppCode__['modules/tts/pages/record/record.wxml'] = $gwx20_XC_3( './modules/tts/pages/record/record.wxml' );
	;__wxRoute = "modules/tts/pages/record/record";__wxRouteBegin = true;__wxAppCurrentFile__="modules/tts/pages/record/record.js";define("modules/tts/pages/record/record.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=n(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=n(require("../../logic/Controller"));function n(t){return t&&t.__esModule?t:{default:t}}var r=wx.getRecorderManager(),i=wx.createInnerAudioContext();Page({data:{showToast:!1,toastType:"",toastTitle:"",toastWidth:"428rpx;",toastHeight:"252rpx;",text:"",taskId:"",textId:"",currCount:1,totalSize:20,toneValue:"",recordUrl:"",recordAnimData:null,playInfoAudioBg:"icon-voice_h.png",audioUrl:"",recordLoadDone:!1,isAutoRead:!1,isRecording:!1,recordErrMsg:"",recordErrIndex:[],recordStatus:"",enableGoNext:!1,recordEnded:!1,audioLock:!1},customData:{buttonLock:!1,TalkTimer:null,recordingTimer:null},onLoad:function(t){var n=this;return a(e.default.mark((function a(){var r,i,s,c,d,u;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.setData({taskId:t.taskId,toneValue:t.toneValue}),n.innerAudioContextListener(),n.recordEventListener(),e.next=5,o.default.getInfo(n.data.taskId).then((function(t){return t.payload.response}));case 5:r=e.sent,i=r.text,s=r.textid,c=r.text_status,d=r.audio_url,n.setData({text:i,audioUrl:d,textId:s,textStatus:c}),n.autoPlayAudio(),(u=wx.getStorageSync("ttsRecording"))&&n.setData({currCount:u});case 11:case"end":return e.stop()}}),a)})))()},onShow:function(){this.setData({recordEnded:!1})},handleAudio:function(t){var e=this;try{if(this.customData.buttonLock)return;switch(this.customData.buttonLock=!0,t.currentTarget.dataset.type){case"start":this.setData({isRecording:!0},(function(){e.recordAudio(),e.creatCycleAnimation(!0),e.customData.buttonLock=!1}));break;case"stop":this.setData({isRecording:!1},(function(){e.stopRecord(),e.creatCycleAnimation(!1),e.customData.buttonLock=!1})),clearInterval(this.customData.recordingTimer);break;default:throw this.customData.buttonLock=!1,this.setData({isRecording:!1}),new Error("type不能为空！")}}catch(t){throw new Error(t)}},entryNextAudio:function(){var t=this;return a(e.default.mark((function a(){var n,r,i,s,c,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.currCount!==t.data.totalSize){e.next=3;break}return wx.navigateTo({url:"/modules/tts/pages/fillform/fillform?type=add&taskId=".concat(t.data.taskId,"&toneValue=").concat(t.data.toneValue)}),e.abrupt("return",!1);case 3:return n=t.data.currCount,n+=1,e.next=7,o.default.getInfo(t.data.taskId).then((function(t){return t.payload.response}));case 7:r=e.sent,i=r.text,s=r.textid,c=r.text_status,d=r.audio_url,t.setData({currCount:n,text:i,audioUrl:d,textId:s,textStatus:c},(function(){t.autoPlayAudio()})),wx.setStorageSync("ttsRecording",n);case 11:case"end":return e.stop()}}),a)})))()},switchAutoRead:function(){var t=this;this.setData({isAutoRead:!this.data.isAutoRead},(function(){wx.setStorageSync("ifAutoRead",t.data.isAutoRead)}))},creatCycleAnimation:function(){var t=this,e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=wx.createAnimation({duration:600,timingFunction:"ease-in-out"}),o=!0;this.customData.recordingTimer=setInterval((function(){e||clearInterval(t.customData.recordingTimer),o?(a.backgroundColor("#ff3400").step(),o=!o):(a.backgroundColor("#c42901").step(),o=!o),t.setData({recordAnimData:a.export()})}),600)},creatAnimationTalk:function(){var t=this,e=!(arguments.length>0&&void 0!==arguments[0])||arguments[0],a=["icon-voice_h.png","icon-voice_m.png","icon-voice_l.png"],o=a.length;e?this.customData.TalkTimer=setInterval((function(){o<=3&&(t.setData({playInfoAudioBg:a[o-1]}),o-=1),0===o&&(o=3)}),300):this.customData.TalkTimer&&(this.setData({playInfoAudioBg:a[0]}),clearInterval(this.customData.TalkTimer))},autoPlayAudio:function(){var t=this,e=wx.getStorageSync("ifAutoRead"),a=!!Boolean(e)&&Boolean(e);this.setData({isAutoRead:a},(function(){if(t.data.isAutoRead){if(t.data.audioLock)return void wx.showToast({icon:"none",title:"音频播放中"});t.creatAnimationTalk(!0),i.src=t.data.audioUrl,i.autoplay=!0,t.setData({audioLock:!0})}}))},playInfoAudio:function(){if(this.data.isRecording)return wx.showToast({icon:"none",title:"音频录制中，稍后再试"}),!1;this.data.audioLock?wx.showToast({icon:"none",title:"音频播放中"}):(this.creatAnimationTalk(!0),i.src=this.data.audioUrl,i.play(),this.setData({audioLock:!0}))},loadDone:function(){this.setData({recordLoadDone:!0})},listenAudio:function(){if(this.data.isRecording)return wx.showToast({icon:"none",title:"音频录制中，稍后再试"}),!1;this.data.audioLock?wx.showToast({icon:"none",title:"音频播放中"}):(this.creatAnimationTalk(!0),i.src=this.data.recordUrl,i.play(),this.setData({audioLock:!0}))},innerAudioContextListener:function(){var t=this;i.onStop((function(){t.creatAnimationTalk(!1),t.setData({audioLock:!1})})),i.onEnded((function(){t.creatAnimationTalk(!1),t.setData({audioLock:!1})})),i.onError((function(e){throw t.creatAnimationTalk(!1),t.setData({audioLock:!1}),new Error(e.errMsg)}))},recordAudio:function(){i.stop();r.start({duration:15e3,format:"mp3",sampleRate:16e3,encodeBitRate:64e3,numberOfChannels:1})},stopRecord:function(){r.stop()},recordEventListener:function(){var e=this;r.onStop((function(a){if(!e.data.recordEnded){wx.showLoading({title:"正在检测录音..."}),e.resetRecordStatus();var n=a.tempFilePath;o.default.getBase64(n).then((function(a){var n={data:a.data,taskId:e.data.taskId,textId:e.data.textId};e.setData({recordUrl:a.local}),o.default.checkAudio(n).then((function(a){var o=a.payload;e.customData.buttonLock=!1,e.setData({isRecording:!1}),wx.hideLoading(),e.dealRecordError(t({},o.response))}))})).catch((function(){wx.hideLoading(),wx.showToast({title:"录制没成功，请点击按钮重新试试哦",icon:"none",duration:2e3})}))}})),r.onError((function(t){if(!(t.errMsg.indexOf("fail auth deny")>-1))throw new Error(t);e.setData({isRecording:!1},(function(){e.creatCycleAnimation(!1),e.customData.buttonLock=!1})),clearInterval(e.customData.recordingTimer),o.default.authRecord()}))},dealRecordError:function(t){var e=t.error_code,a=t.record_status,o=t.error_positions,n=Number(a),r=Number(e);if(0!==n)switch(n){case-2:this.setErrorMsg(r);break;case-1:wx.showToast({title:"系统异常,稍后重试",icon:"none"})}else wx.showToast({title:"录制效果不错哦",icon:"none"}),this.entryNextAudio();this.setData({recordErrIndex:this.formmatErrorIndex(o),recordStatus:n,recordErrMsg:this.setErrorMsg(r,o),enableGoNext:this.setEnableGoNext(r,o)})},setEnableGoNext:function(t,e){if(e.length>0){var a=!1;switch(t){case 0:a=!0;break;case 4:a=!1;break;case 6:case 7:case 8:case 9:a=!0}return a}return!1},formmatErrorIndex:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=t.length;if(e>0){for(var a=[];e>0;){var o=t[e-1].word_length,n=t[e-1].start_index;for(a.push(n);o>0;)a.push(n+o),o-=1;e-=1}return a}return[]},setErrorMsg:function(t,e){var a="";if(e&&e.length>0)a="标注的字读错了，点击下一个或重录";else switch(t){case 0:wx.showToast({title:"录制效果不错哦!",icon:"none"}),a="";break;case 4:a="录制环境嘈杂，建议您在安静的环境下录制!";break;case 6:a="朗读过快，点击下一个或重录!";break;case 7:a="朗读过慢，点击下一个或重录！";break;case 8:a="朗读声音过大，点击下一个或重录！";break;case 9:a="朗读声音过小，点击下一个或重录！"}return a},resetRecordStatus:function(){this.setData({isRecording:!1})},nextRecord:function(){var t=this;this.data.enableGoNext?this.entryNextAudio():(this.setData({showToast:!0,toastType:"fail",toastTitle:"录制不合格,请重新录制!"}),setTimeout((function(){t.setData({showToast:!1})}),1e3))},onUnload:function(){i.stop(),this.stopRecord(),this.setData({recordEnded:!0})},onHide:function(){i.stop(),this.stopRecord(),this.setData({recordEnded:!0})},tmsAutoReport:!0,tmsReportEvents:[{name:"switchAutoRead",type:"bind:tap"},{name:"playInfoAudio",type:"bind:tap"},{name:"listenAudio",type:"bind:tap"},{name:"handleAudio",type:"bind:tap"},{name:"loadDone",type:"bind:load"},{name:"nextRecord",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/tts/pages/record/record.js'});require("modules/tts/pages/record/record.js");