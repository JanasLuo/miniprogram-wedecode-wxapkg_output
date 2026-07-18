$gwx_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];
function gz$gwx_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'multi']],[1,'timer-multi'],[1,'timer-single']])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleVideo']])
Z([[7],[3,'isCountdown']])
Z([[7],[3,'isPartnerJoined']])
Z([[2,'==='],[[7],[3,'mode']],[1,'singleAudio']])
Z([3,'otoaudio-container'])
Z([[2,'||'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'joining']],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'inviting']]],[[2,'==='],[[6],[[7],[3,'partner']],[3,'peerState']],[1,'answer']]])
Z([3,'_tapMicrophone'])
Z([3,'otoauido-op-container'])
Z([[7],[3,'micOn']])
Z([[2,'!'],[[7],[3,'micOn']]])
Z(z[2])
Z([3,'otovideo-container'])
Z([[2,'!'],[[7],[3,'playerPause']]])
Z(z[7])
Z(z[8])
Z([3,'otovideo-op-container'])
Z(z[10])
Z(z[11])
Z([[2,'==='],[[7],[3,'mode']],[1,'multi']])
Z([3,'multi'])
Z([3,'key'])
Z([3,'value'])
Z([[7],[3,'peersArray']])
Z([3,'id'])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'playerZooming']],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'view-fullsize'],[[2,'?:'],[[2,'&&'],[[2,'>='],[[7],[3,'peersNum']],[1,0]],[[2,'<='],[[7],[3,'peersNum']],[1,3]]],[1,'view-size-175'],[[2,'?:'],[[2,'&&'],[[2,'>'],[[7],[3,'peersNum']],[1,3]],[[2,'<='],[[7],[3,'peersNum']],[1,8]]],[1,'view-size-115'],[1,'view-size-85']]]])
Z([a,[3,'position: '],[[2,'?:'],[[2,'&&'],[[7],[3,'playerZooming']],[[6],[[7],[3,'value']],[3,'videoState']]],[1,'absolute'],[1,'relative']],[3,'; margin: 5rpx;']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'peerState']],[1,'inviting']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'appid']],[1,'pstn']])
Z([[2,'==='],[[6],[[7],[3,'value']],[3,'appid']],[1,'jdh.jiayi_dyf']])
Z([3,'multi-ops'])
Z(z[8])
Z([3,'muti-op-container'])
Z(z[10])
Z(z[11])
Z([3,'_tapCamera'])
Z(z[33])
Z([[7],[3,'camOn']])
Z([[2,'!'],[[7],[3,'camOn']]])
Z([[6],[[7],[3,'options']],[3,'addMember']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_5=true;
var x=['./components/rtcview/Call.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_5_1()
var bGB=_n('view')
_rz(z,bGB,'class',0,e,s,gg)
var fKB=_n('view')
_rz(z,fKB,'class',1,e,s,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,2,e,s,gg)){cLB.wxVkey=1
var hMB=_n('view')
var oNB=_v()
_(hMB,oNB)
if(_oz(z,3,e,s,gg)){oNB.wxVkey=1
var cOB=_v()
_(oNB,cOB)
if(_oz(z,4,e,s,gg)){cOB.wxVkey=1
}
cOB.wxXCkey=1
}
else{oNB.wxVkey=2
}
oNB.wxXCkey=1
_(cLB,hMB)
}
else{cLB.wxVkey=2
}
cLB.wxXCkey=1
_(bGB,fKB)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,5,e,s,gg)){oHB.wxVkey=1
var oPB=_n('view')
_rz(z,oPB,'class',6,e,s,gg)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
}
var aRB=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,10,e,s,gg)){tSB.wxVkey=1
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,11,e,s,gg)){eTB.wxVkey=1
}
tSB.wxXCkey=1
eTB.wxXCkey=1
_(oPB,aRB)
lQB.wxXCkey=1
_(oHB,oPB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,12,e,s,gg)){xIB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',13,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,14,e,s,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(bUB,xWB)
if(_oz(z,15,e,s,gg)){xWB.wxVkey=1
}
var oXB=_mz(z,'view',['catchtap',16,'class',1],[],e,s,gg)
var fYB=_v()
_(oXB,fYB)
if(_oz(z,18,e,s,gg)){fYB.wxVkey=1
}
var cZB=_v()
_(oXB,cZB)
if(_oz(z,19,e,s,gg)){cZB.wxVkey=1
}
fYB.wxXCkey=1
cZB.wxXCkey=1
_(bUB,oXB)
oVB.wxXCkey=1
xWB.wxXCkey=1
_(xIB,bUB)
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,20,e,s,gg)){oJB.wxVkey=1
var h1B=_n('view')
_rz(z,h1B,'class',21,e,s,gg)
var o2B=_v()
_(h1B,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_mz(z,'view',['class',26,'style',1],[],l5B,o4B,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,28,l5B,o4B,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,29,l5B,o4B,gg)){o0B.wxVkey=1
}
var xAC=_v()
_(e8B,xAC)
if(_oz(z,30,l5B,o4B,gg)){xAC.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=2
_2z(z,24,c3B,e,s,gg,o2B,'value','key','id')
var oBC=_n('view')
_rz(z,oBC,'class',31,e,s,gg)
var cDC=_mz(z,'view',['catchtap',32,'class',1],[],e,s,gg)
var hEC=_v()
_(cDC,hEC)
if(_oz(z,34,e,s,gg)){hEC.wxVkey=1
}
var oFC=_v()
_(cDC,oFC)
if(_oz(z,35,e,s,gg)){oFC.wxVkey=1
}
hEC.wxXCkey=1
oFC.wxXCkey=1
_(oBC,cDC)
var cGC=_mz(z,'view',['catchtap',36,'class',1],[],e,s,gg)
var oHC=_v()
_(cGC,oHC)
if(_oz(z,38,e,s,gg)){oHC.wxVkey=1
}
var lIC=_v()
_(cGC,lIC)
if(_oz(z,39,e,s,gg)){lIC.wxVkey=1
}
oHC.wxXCkey=1
lIC.wxXCkey=1
_(oBC,cGC)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,40,e,s,gg)){fCC.wxVkey=1
}
fCC.wxXCkey=1
_(h1B,oBC)
_(oJB,h1B)
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(r,bGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/rtcview/Call.wxml'] = [$gwx_XC_5, './components/rtcview/Call.wxml'];else __wxAppCode__['components/rtcview/Call.wxml'] = $gwx_XC_5( './components/rtcview/Call.wxml' );
	;__wxRoute = "components/rtcview/Call";__wxRouteBegin = true;__wxAppCurrentFile__="components/rtcview/Call.js";define("components/rtcview/Call.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/defineProperty"),i=require("./_constants"),s=e(require("./_pusher")),o=require("./_util"),u=require("./async-mutex.js");Component({properties:{mode:{type:String,value:""},clientid:{type:String,value:""},peersArray:{type:null|Array,value:[]},peersNum:{type:Number,value:0},partner:{type:Object,optionalTypes:null},options:{type:Object,optionalTypes:null},isPartnerJoined:{type:Boolean,value:!1}},data:{currentRoom:null,pusher:null,micOn:!0,camOn:!1,selfVideoFullscreen:!1,peerVideoFullscreen:!1,minimized:!1,isCountdown:!1,callTimer:null,callTimerCount:0,callTimerCountFormat:"00:00",countDownCallTimer:null,countDownCallTimerCount:0,countDownCallTimerCountFormat:"00:00",endTimer:null,pusherZooming:!1,playerZooming:!1,playerZoomingId:"",selfWindowFullscreen:!1,pusherFloat:!0,playerFloat:!1,playerPause:!1,defaultAvatar:"./svgs/default-avatar.svg",enableAgc:!0,enableAns:!0,enableEarMonitor:!1,enableAutoFocus:!0,minBitrate:550,maxBitrate:900,videoWidth:360,videoHeight:640,fps:15,frontCamera:"front",localMirror:"auto",audioVolumeType:"auto"},observers:{isPartnerJoined:function(e){1==e&&(e=getApp().globalData.callKit.data.countdown,e=Number(e),this.setData({countDownCallTimerCount:e,countDownCallTimerCountFormat:(0,o.formatCallTime)(e)},(function(){})),this._startCallCountDownTimer())}},lifetimes:{attached:function(){var e=this,t=getApp().globalData.callKit,a=t.data.countdown,r=(a=(Number(a),this.setData({isCountdown:!!a},(function(){e.data.isCountdown||e._startCallTimer()})),wx.getSystemInfoSync()),a=(this._isAndroid=/Android/i.test(a.system),t.setCallPageContext(this),t.data.currentRoom),t.data.pushurl);this._startLivePusher(a,r),this.setData({currentRoom:a}),setTimeout((function(){t.data.bubbleDisplayed=!0,e.setData({bubbleDisplayed:t.data.bubbleDisplayed})}),2e3),this._reconnecting=!1,this._streamPlayStateOn=!1,this._mutex=new u.Mutex},detached:function(){this.data.callTimer&&clearInterval(this.data.callTimer),this.data.countDownCallTimer&&clearInterval(this.data.countDownCallTimer),this.setData({callTimer:null,callTimerCount:0,callTimerCountFormat:"00:00",countDownCallTimer:null,countDownCallTimerCount:"00:00"}),this.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.CALLING_PAGE_DETACHED,{},{bubbles:!0})}},methods:{datasetter:function(e,t){this.setData(n({},e,t))},_setPusherConfig:function(e){var t=this;return new Promise((function(a){t.data.pusher?Object.assign(t.data.pusher,e):t.data.pusher=new s.default(e),t.setData({pusher:t.data.pusher},(function(){a(e)}))}))},_startLivePusher:function(e,t){var n=this;return r(a().mark((function s(){var o,u,l,c,p,h,d,m;return a().wrap((function(s){for(;;)switch(s.prev=s.next){case 0:return o=getApp().globalData.callKit,s.prev=1,u=n.properties.mode,l={url:t,mode:"RTC",enableCamera:"singleVideo"===u,enableMic:!0,enableAgc:n.data.enableAgc,enableAns:n.data.enableAns,enableEarMonitor:n.data.enableEarMonitor,enableAutoFocus:n.data.enableAutoFocus,enableZoom:!1,minBitrate:n.data.minBitrate,maxBitrate:n.data.maxBitrate,videoWidth:n.data.videoWidth,videoHeight:n.data.videoHeight,fps:n.data.fps,frontCamera:n.data.frontCamera,localMirror:n.data.localMirror,audioQuality:"high",audioVolumeType:n.data.audioVolumeType},d=e.profile,m=o.getProfiles(),Array.isArray(m)&&m.length&&m.forEach((function(e){var t=e,a=(e=t.name,t.width),r=t.height,n=t.fps;"DEFAULT"==e&&(l.videoWidth=a,l.videoHeight=r,l.fps=n)})),d&&(c=d.width,p=d.height,h=d.fps,l.videoWidth=c,l.videoHeight=p,l.fps=h),s.next=10,n._setPusherConfig(l);case 10:if(n._livePusherContext=n.data.pusher.getPusherContext(),o.emit(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.PUSHER_CONTEXT_PLAY_ENTER,config:l}),n._livePusherContext){s.next=14;break}throw new Error("pusher ctx is null");case 14:n._livePusherContext.start({success:function(){var t=r(a().mark((function t(r){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.unmuteAudio();case 3:if(t.t0="singleVideo"===u,!t.t0){t.next=7;break}return t.next=7,e.unmuteVideo();case 7:o.emit(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.PUSHER_CONTEXT_PLAY_SUCCESS,res:r}),t.next=13;break;case 10:throw t.prev=10,t.t1=t.catch(0),t.t1;case 13:case"end":return t.stop()}}),t,null,[[0,10]])})));return function(e){return t.apply(this,arguments)}}(),fail:function(e){throw o.emit(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.PUSHER_CONTEXT_PLAY_FAILED,err:e}),e}}),s.next=20;break;case 17:throw s.prev=17,s.t0=s.catch(1),s.t0;case 20:case"end":return s.stop()}}),s,null,[[1,17]])})))()},_pusherStateChangeHandler:function(e){getApp().globalData.callKit;var t=e.detail.code;switch(e.detail.message,t){case 1001:case 1002:case 1003:this._reportPusherEvent(e);break;case 1004:break;case 1005:case 1006:case 1007:case 1008:this._reportPusherEvent(e);break;case 1018:case 1019:case 1020:case 1031:case 1032:case 1033:case 1034:break;case 1101:case 1102:case 1103:case 1104:case 3001:case 3002:case 3003:case 3004:case 3005:this._reportPusherEvent(e);break;case 4998:case 4999:break;case 5001:this._reportPusherEvent(e),this._tapHungup();break;case-1301:case-1302:case-1303:case-1304:case-1305:case-1306:case-1307:case-1311:this._reportPusherEvent(e)}},_pusherNetStatusHandler:function(e){var t,a,r;this.data.currentRoom&&(this.data.currentRoom.pusherNetInfo=null==e||null===(t=e.detail)||void 0===t?void 0:t.info),4<=(null===(a=e.detail)||void 0===a||null===(r=a.info)||void 0===r?void 0:r.netQualityLevel)&&wx.showToast({icon:"none",title:"当前网络状态不佳",duration:2e3})},_pusherErrorHandler:function(e){var t=this,a=e.detail.errCode;e.detail.errMsg;try{switch(getApp().globalData.callKit.emit(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.LIVE_PUSHER_ERROR,error:e.detail}),a){case 10001:wx.showModal({title:"提示",content:"检测您没有打开摄像头权限，请前往小程序设置打开",showCancel:!1,complete:function(e){e.confirm&&t._tapHungup({reason:"no_camera"})}});break;case 10002:wx.showModal({title:"提示",content:"检测您没有打开麦克风权限，请前往小程序设置打开",showCancel:!1,complete:function(e){e.confirm&&t._tapHungup({reason:"no_mic"})}})}}catch(e){}},_pusherAudioVolumeNotify:function(e){(e=e.detail.volume)&&this._setPusherConfig({volume:e})},_playerStateChange:function(e){getApp().globalData.callKit;var t=e.detail.code;switch(e.detail.message,t){case 2001:case 2002:case 2003:case 2004:this._reportPlayerEvent(e);break;case 2005:case 2006:case 2007:break;case 2008:case 2009:case 2030:case 2026:this._reportPlayerEvent(e);break;case 2032:case 2033:this._streamPlayStateOn=!0,this._stopStreamPlayCheck(),this._reportPlayerEvent(e);break;case 2101:case 2102:case 2103:case 2104:case 2105:case 2106:case 2107:case 2108:case 3001:case 3002:case 3003:case 3005:case-2301:case-2302:this._reportPlayerEvent(e)}},_playerErrorHandler:function(e){e.detail.errCode,e.detail.errMsg;try{getApp().globalData.callKit.emit(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.LIVE_PLAYER_ERROR,error:e.detail})}catch(e){}},_playerNetStatus:function(e){var t=this,n=e.detail.info.videoFPS,i=e.detail.info.videoCache;e.detail.info.videoBitrate;var s=e.detail.info.videoGOP,o=e.currentTarget.dataset.userID;0===n&&800<i&&setTimeout(r(a().mark((function e(){return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,t._reportPlayerEvent({detail:{reason:"开始重新拉流",livePlayerId:o,videoGOP:s,vFps:n,vCache:i}}),e.next=4,t._reconnect(o);case 4:t._startStreamPlayCheck(o),t._reportPlayerEvent({detail:{reason:"重新拉流成功",livePlayerId:o,videoGOP:s,vFps:n,vCache:i}}),e.next=11;break;case 8:e.prev=8,e.t0=e.catch(0),t._reportPlayerEvent({detail:{reason:"重新拉流失败"}});case 11:case"end":return e.stop()}}),e,null,[[0,8]])}))));var u=e.currentTarget.id;e=e.detail.info;this.data.currentRoom&&u&&this.data.currentRoom.updatePeerNetInfo(u,e)},_playerAudioVolumeNotify:function(e){},_toggleVideo:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.currentRoom){t.next=25;break}if(t.prev=1,!e.data.pusher.enableCamera){t.next=17;break}if(t.t0=e._isAndroid,!t.t0){t.next=7;break}return t.next=7,e._stopPush();case 7:return t.next=9,e._setPusherConfig({enableCamera:!1});case 9:return t.next=11,e.data.currentRoom.muteVideo();case 11:if(t.t1=e._isAndroid,!t.t1){t.next=15;break}return t.next=15,e._startPush();case 15:t.next=21;break;case 17:return t.next=19,e._setPusherConfig({enableCamera:!0});case 19:return t.next=21,e.data.currentRoom.unmuteVideo();case 21:t.next=25;break;case 23:t.prev=23,t.t2=t.catch(1);case 25:case"end":return t.stop()}}),t,null,[[1,23]])})))()},_toggleAudio:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.currentRoom){t.next=17;break}if(t.prev=1,!e.data.pusher.enableMic){t.next=9;break}return t.next=5,e._setPusherConfig({enableMic:!1});case 5:return t.next=7,e.data.currentRoom.muteAudio();case 7:t.next=13;break;case 9:return t.next=11,e._setPusherConfig({enableMic:!0});case 11:return t.next=13,e.data.currentRoom.unmuteAudio();case 13:t.next=17;break;case 15:t.prev=15,t.t0=t.catch(1);case 17:case"end":return t.stop()}}),t,null,[[1,15]])})))()},_switchFrontBackCamera:function(){this.data.pusher.getPusherContext().switchCamera()},_handlePusherZooming:function(e){this.setData({pusherZooming:!this.data.pusherZooming})},_handlePlayerZooming:function(e){this.setData({playerZoomingId:e.currentTarget.id,playerZooming:!this.data.playerZooming})},_handleSelfWindowFullscreen:function(){this.setData({selfWindowFullscreen:!this.data.selfWindowFullscreen})},_handlePusherFloat:function(){this.data.pusherFloat&&this.setData({pusherFloat:!this.data.pusherFloat,playerFloat:!this.data.playerFloat})},_handlePlayerFloat:function(){this.data.playerFloat&&this.setData({pusherFloat:!this.data.pusherFloat,playerFloat:!this.data.playerFloat})},_tapMicrophone:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.triggerEvent(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.TAP_MIC,status:!e.data.micOn},{bubbles:!0,composed:!0}),t.next=3,e._toggleAudio();case 3:e.setData({micOn:!e.data.micOn});case 4:case"end":return t.stop()}}),t)})))()},_tapCamera:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.triggerEvent(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.TAP_CAM,status:!e.data.camOn},{bubbles:!0,composed:!0}),t.next=3,e._toggleVideo();case 3:e.setData({camOn:!e.data.camOn}),"multi"===e.properties.mode&&e.data.pusherZooming&&e.setData({pusherZooming:!e.data.pusherZooming});case 5:case"end":return t.stop()}}),t)})))()},_tapAddMember:function(){this.triggerEvent(i.SEND_MESSAGE_TYPE.EVENT,{type:i.EVENT_TYPE.ADD_MEMBER_BTN_CLICKED},{bubbles:!0,composed:!0})},_tapHungup:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};this.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.CALL_PAGE_TAPHUNGUP,{reason:e.reason},{bubbles:!0})},_tapSwitchToAudio:function(){this.triggerEvent(i.RTCVIEW_COMPONENT_EVENT.SWITCHTO_AUDIO,{},{bubbles:!0})},_stopPush:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e._livePusherContext){t.next=2;break}return t.abrupt("return",new Promise((function(t,a){e._livePusherContext.stop({success:function(e){t(e)},fail:function(e){a(e)}})})));case 2:throw new Error("cur pusher ctx is null");case 3:case"end":return t.stop()}}),t)})))()},_startPush:function(){var e=this;return r(a().mark((function t(){return a().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e._livePusherContext){t.next=2;break}return t.abrupt("return",new Promise((function(t,a){e._livePusherContext.start({success:function(e){t(e)},fail:function(e){a(e)}})})));case 2:throw new Error("cur pusher ctx is null");case 3:case"end":return t.stop()}}),t)})))()},getCallingCtx:function(){return this},_getPlayerCtx:function(e){var t=this.properties.mode,a=e.currentTarget.dataset.userID,r=e.currentTarget.dataset.streamID;if("singleAudio"==t||"singleVideo"==t){if((e=this.properties.partner)&&e.stream)return e.stream.playerContext}else if("multi"==t&&this.properties.peersArray&&(e=this.properties.peersArray.find((function(e){return e.stream.userID==a&&e.stream.streamID==r})))&&e.stream)return e.stream.playerContext},_reportPusherEvent:function(e){getApp().globalData.callKit.emit(i.SEND_MESSAGE_TYPE.EVENT,t({type:i.EVENT_TYPE.LIVE_PUSHER_EVENT},e.detail&&e.detail))},_reportPlayerEvent:function(e){getApp().globalData.callKit.emit(i.SEND_MESSAGE_TYPE.EVENT,t({type:i.EVENT_TYPE.LIVE_PLAYER_EVENT},e.detail&&e.detail))},_startCallTimer:function(){var e=this;this._cleanupCallTimer(),this.data.callTimer=setInterval((function(){var t=e.data.callTimerCount+1,a=(0,o.formatCallTime)(t);e.setData({callTimerCount:t,callTimerCountFormat:a})}),1e3)},_cleanupCallTimer:function(){this.data.callTimer&&clearInterval(this.data.callTimer)},_startCallCountDownTimer:function(){var e=this;this._cleanupCallCountDownTimer(),this.data.countDownCallTimer=setInterval((function(){var t=e.data.countDownCallTimerCount-1,a=(0,o.formatCallTime)(t);e.setData({countDownCallTimerCount:t,countDownCallTimerCountFormat:a}),e.data.countDownCallTimerCount<0&&clearInterval(e.data.countDownCallTimer)}),1e3)},_cleanupCallCountDownTimer:function(){this.data.countDownCallTimer&&clearInterval(this.data.countDownCallTimer)},_reconnect:function(e){var t=this;return r(a().mark((function n(){return a().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",t._mutex.runExclusive(r(a().mark((function r(){return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(a.prev=0,a.t0=t._reconnecting,a.t0){a.next=9;break}return t._reconnecting=!0,a.next=6,t._stopPlayer(e);case 6:return a.next=8,t._restartPlayer(e);case 8:t._reconnecting=!1;case 9:a.next=14;break;case 11:throw a.prev=11,a.t1=a.catch(0),a.t1;case 14:case"end":return a.stop()}}),r,null,[[0,11]])})))));case 1:case"end":return n.stop()}}),n)})))()},_stopPlayer:function(e){var t=this;return new Promise((function(a,r){t.livePlayerContext=wx.createLivePlayerContext(e,t),t._streamPlayStateOn=!1,t.livePlayerContext.stop({success:function(){a()},fail:function(){r()}})}))},_restartPlayer:function(e){var t=this;return new Promise((function(a,r){var n=t;setTimeout((function(){n.setData({playerPause:!0},(function(){t.livePlayerContext=null,t.livePlayerContext=wx.createLivePlayerContext(e,t),n.setData({playerPause:!1},(function(){t.livePlayerContext.play({success:function(){a()},fail:function(){r()}})}))}))}),500)}))},_startStreamPlayCheck:function(e){var t=this;this._stopStreamPlayCheck(),this._streamPlayCheckTimer=setInterval(r(a().mark((function r(){return a().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(t._streamPlayStateOn){a.next=8;break}return a.prev=1,a.next=4,t._reconnect(e);case 4:a.next=8;break;case 6:a.prev=6,a.t0=a.catch(1);case 8:case"end":return a.stop()}}),r,null,[[1,6]])}))),3e3)},_stopStreamPlayCheck:function(){this._streamPlayCheckTimer&&(clearInterval(this._streamPlayCheckTimer),this._streamPlayCheckTimer=null)}}});
},{isPage:false,isComponent:true,currentFile:'components/rtcview/Call.js'});require("components/rtcview/Call.js");