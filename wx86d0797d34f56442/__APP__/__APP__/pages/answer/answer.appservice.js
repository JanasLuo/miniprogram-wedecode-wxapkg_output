$gwx_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_31 || [];
function gz$gwx_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_31=true;
var x=['./pages/answer/answer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_31_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/answer/answer.wxml'] = [$gwx_XC_31, './pages/answer/answer.wxml'];else __wxAppCode__['pages/answer/answer.wxml'] = $gwx_XC_31( './pages/answer/answer.wxml' );
	;__wxRoute = "pages/answer/answer";__wxRouteBegin = true;__wxAppCurrentFile__="pages/answer/answer.js";define("pages/answer/answer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../util/util"),t=getApp(),a=wx.createInnerAudioContext(),o=require("../../api/index.js"),i=requirePlugin("loginPlugin");Page({data:{roomID:"",template:"1v1",debugMode:!1,cloudenv:"PRO",evnArray:[{value:"PRO",title:"PRO"},{value:"CCC",title:"CCC"},{value:"DEV",title:"DEV"},{value:"UAT",title:"UAT"}],statusBarHeight:t.globalData.statusBarHeight,diagId:"",userSig:"",doctorHeaderImage:"",doctorId:"",patientId:"",doctorName:"",rqTimer:null,sec:60,audioSrc:"http://storage.jd.com/healthy-smart-medical-public/audio/avsdk_call_dd_wait.mp3"},onLoad:function(a){var o=this;console.log(a),22===a.businessType&&2===a.serviceType?t.globalData.limitTime=1800:0===a.businessType&&2===a.serviceType&&(t.globalData.limitTime=900),this._getOrderInfo(a.diagId),this.data.rqTimer=setInterval((function(){o.data.sec--,o._getMeetingStatus(a.roomId),console.log(o.data.sec),0===o.data.sec&&(clearInterval(o.data.rqTimer),wx.showToast({title:"对方已取消"}),(0,e._updateMeetingStatus)(t.globalData.meetingStatus.CANCLE,o.data.roomID,o.data.diagId),wx.navigateBack({delta:1}),o.setData({sec:60}))}),1e3),this.setData({roomID:Number(a.roomId),diagId:a.diagId})},onUnload:function(){clearInterval(this.data.rqTimer),a.stop()},onReady:function(){a.loop=!0,a.src=this.data.audioSrc,a.play()},selectTemplate:function(e){console.log("index selectTemplate",e),this.setData({template:e.detail.value})},switchDebugMode:function(e){console.log("index switchDebugMode",e),this.setData({debugMode:e.detail.value})},selectEnv:function(e){console.log("index switchDebugMode",e),this.setData({cloudenv:e.detail.value})},_getOrderInfo:function(e){var t=this,a={diagId:e,venderId:"8888"};o.requestApi("haveDiagIdGetDetail",a,"POST").then((function(a){if(console.log(a,"问诊单详情 ===="),a&&a.data){var o=a.data,i=o.doctor,n=o.patient;t.setData({doctorHeaderImage:i.avatar,doctorId:i.doctorId,doctorName:i.name,patientId:n.patientId}),t._getUserSig(e,n.patientId)}else console.log("获取问诊单详情失败")}))},_getUserSig:function(e,t){var a=this,n=(i.getPtPin(),{generateUserSig:[null,"JD8888",e,"p_".concat(t)]}),r={genericId:"4",genericParam:JSON.stringify(n)};o.requestApi("genericInvokeGW",r,"POST").then((function(e){a.setData({userSig:e.data.userSigInfo})}))},_getMeetingStatus:function(e){var a=this,i={queryLatestCallRecord:[null,this.data.diagId]},n={genericId:"7",genericParam:JSON.stringify(i)};o.requestApi("genericInvokeGW",n,"POST").then((function(e){if("0000"===e.code&&e.data){var o=e.data.queryLatestCallRecord,i=o.doctorCallStartStatus,n=o.doctorCallEndStatus;t.globalData.meetingStatus.USER_JOIN===i&&(wx.showToast({title:"对方已接听"}),a.answer()),t.globalData.meetingStatus.REFUSED===n&&(wx.showToast({title:"对方已拒绝"}),setTimeout((function(){wx.navigateBack({delta:1},1e3)}))),t.globalData.meetingStatus.CANCLE===n&&(wx.showToast({title:"对方已取消"}),setTimeout((function(){wx.navigateBack({delta:1},1e3)})))}else console.log("获取会议状态失败：",e.msg)}))},answer:function(){clearInterval(this.data.rqTimer);var e=Number(this.data.roomID),t=this.data.userSig,a=(i.getPtPin(),new Date);if(!(a-this.tapTime<1e3)){var o="../room/room?roomID=".concat(e,"&template=").concat(this.data.template,"&debugMode=").concat(this.data.debugMode,"&cloudenv=").concat(this.data.cloudenv,"&userSig=").concat(t,"&userId=","p_".concat(this.data.patientId),"&diagId=").concat(this.data.diagId);this.tapTime=a,this.checkDeviceAuthorize().then((function(e){console.log("授权成功",e),wx.redirectTo({url:o})})).catch((function(e){console.log("没有授权",e)}))}},refuse:function(){clearInterval(this.data.rqTimer),wx.showToast({title:"已拒绝"}),(0,e._updateMeetingStatus)(t.globalData.meetingStatus.REFUSED,this.data.roomID,this.data.diagId),setTimeout((function(){wx.navigateBack({delta:1})}),1e3)},checkDeviceAuthorize:function(){var e=this;return this.hasOpenDeviceAuthorizeModal=!1,new Promise((function(t,a){wx.getSetting&&wx.getSetting()||t(),wx.getSetting().then((function(o){console.log("getSetting",o),e.authorizeMic=o.authSetting["scope.record"],e.authorizeCamera=o.authSetting["scope.camera"],o.authSetting["scope.camera"]&&o.authSetting["scope.record"]?t():(console.log("getSetting 没有授权，弹出授权窗口",o),wx.authorize({scope:"scope.record"}).then((function(a){console.log("authorize mic",a),e.authorizeMic=!0,e.authorizeCamera&&t()})).catch((function(t){console.log("authorize mic error",t),e.authorizeMic=!1})),wx.authorize({scope:"scope.camera"}).then((function(o){console.log("authorize camera",o),e.authorizeCamera=!0,e.authorizeMic?t():(e.openConfirm(),a(new Error("authorize fail")))})).catch((function(t){console.log("authorize camera error",t),e.authorizeCamera=!1,e.openConfirm(),a(new Error("authorize fail"))})))}))}))},openConfirm:function(){var e=this;if(!this.hasOpenDeviceAuthorizeModal)return this.hasOpenDeviceAuthorizeModal=!0,wx.showModal({content:"您没有打开麦克风和摄像头的权限，是否去设置打开？",confirmText:"确认",cancelText:"取消",success:function(t){e.hasOpenDeviceAuthorizeModal=!1,console.log(t),t.confirm?(console.log("用户点击确认"),wx.openSetting({success:function(e){}})):console.log("用户点击取消")}})},onBack:function(){clearInterval(this.data.rqTimer),wx.navigateBack({delta:1})}});
},{isPage:true,isComponent:true,currentFile:'pages/answer/answer.js'});require("pages/answer/answer.js");