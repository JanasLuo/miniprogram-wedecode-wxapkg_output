$gwx78_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_13 || [];
function gz$gwx78_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_13=true;
var x=['./ticket/components/hfe-video/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_13_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/hfe-video/index.wxml'] = [$gwx78_XC_13, './ticket/components/hfe-video/index.wxml'];else __wxAppCode__['ticket/components/hfe-video/index.wxml'] = $gwx78_XC_13( './ticket/components/hfe-video/index.wxml' );
	;__wxRoute = "ticket/components/hfe-video/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/hfe-video/index.js";define("ticket/components/hfe-video/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0});function e(){return(e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t}).apply(this,arguments)}var i=function(){function t(t,e){this.asyncFlag=!0,this.actionsQueue=[],this.maxWaitTimeForSdk=1e3,this.context=t,this.maxWaitTimeForSdk=e,this.initTime=Date.now()}var e=t.prototype;return e.getActionQueue=function(){return this.actionsQueue},e.add=function(t){if("function"==typeof t)if(this.asyncFlag){if(Date.now()-this.initTime>this.maxWaitTimeForSdk)return;this.actionsQueue.push(t)}else this.execute(t)},e.execute=function(t){if(t)return t.call(this.context)},e.setAsyncFlag=function(t){!1===t&&this.actionsQueue.length>0?console.log("setAsyncFlag:False Failed: actionsQueue is not empty"):this.asyncFlag=t},e.executeAll=function(){try{console.log("this.actionsQueue.length: ",this.actionsQueue.length);for(var t=this.actionsQueue.length,e=0;e<t;++e){var i=this.actionsQueue.shift();this.execute(i)}}catch(t){console.error("excuteAll Error: ",t)}},t}(),a=null;Component({properties:{src:{type:String,value:""},muted:{type:Boolean,value:!0},loop:{type:Boolean,value:!1},cid:{type:String,value:""},bid:{type:String,value:""},monitorExtraParams:{type:Object,value:{}},errorExtraData:{type:Object,value:{}},controls:{type:Boolean,value:!0},videoStyle:{type:String,value:""},direction:{type:Number,value:0},showCenterPlayBtn:{type:Boolean,value:!0},playBtnPosition:{type:String,value:"bottom"},enableAutoRotation:{type:Boolean,value:!1},enablePlayGesture:{type:Boolean,value:!1},showMuteBtn:{type:Boolean,value:!1},customCache:{type:Boolean,value:!1},videoSize:{type:Number,value:0},autoPlay:{type:Boolean,value:!1}},observers:{src:function(t){t&&this._prevSrc&&this._prevSrc!==t&&(this._reportPlayEnd(),this._init(),this._actionHandler.add((function(){this._statisticsUtil.handleVideoStartPrepare(Date.now())}))),this._prevSrc=t}},lifetimes:{attached:function(){this._init()},ready:function(){this._actionHandler.add((function(){this._statisticsUtil.handleVideoStartPrepare(Date.now()),a.preloadUtil.getInstance().terminatePreload()}))},detached:function(){this._reportPlayEnd()}},methods:{_init:function(){var e=this;this._videoContext=t.createVideoContext(this.data.bid,this),this._actionHandler=new i(this,3e3),this._actionHandler.add((function(){var t=this;this._statisticsUtil=new a.statisticsUtil,this._reportUtil=new a.WxmpReportUtil({getMonitorExtraParams:function(){return t._getMonitorExtraParams()},getErrorExtraData:function(){return t._getMonitorExtraParams()}})}));var n=Date.now();(null==a?void 0:a.statisticsUtil)?(this._actionHandler.executeAll(),this._actionHandler.setAsyncFlag(!1)):getApp().loadSubPackage&&getApp().loadSubPackage("video-sdk").then((function(t){a=t.videoSdk,console.log("异步分包加载成功",a),Date.now()-n<3e3&&(e._actionHandler.executeAll(),e._actionHandler.setAsyncFlag(!1))})).catch((function(t){console.log("异步分包加载失败",t)}))},_reportPlayEnd:function(){this._actionHandler.add((function(){this._reportUtil.reportWatchInfo(this._statisticsUtil)}))},_getMonitorExtraParams:function(){var t=this.data,i=t.bid,a=t.cid,n=t.moduleName;return e({bid:i||n||"",cid:a},t.monitorExtraParams)},_getErrorExtraData:function(){return this.data.errorExtraData},_e:function(t){var e,i=t.type,n=this.data,r=n.src,o=n.videoSize,s=Date.now(),l=this._actionHandler.add.bind(this._actionHandler);switch(i){case"play":l((function(){}));break;case"pause":l((function(){this._statisticsUtil.handlePause(s)}));break;case"ended":l((function(){this._statisticsUtil.handleEnd(s),this._reportUtil.reportWatchInfo(this._statisticsUtil)}));break;case"timeupdate":l((function(){var e,i=null!==(e=t.detail.currentTime)&&void 0!==e?e:0;this._statisticsUtil.handlePlayProgressChange(s,{progress:1e3*i}),this._reportUtil.reportPrepareLoad(this._statisticsUtil),this._reportUtil.reportPlayWait(this._statisticsUtil,{videoSdk:a}),this._reportUtil.reportSeekWait(this._statisticsUtil)}));break;case"error":var c=null!==(e=t.detail.errMsg)&&void 0!==e?e:"";l((function(){this._statisticsUtil.handleError(),this._reportUtil.reportError(this._statisticsUtil,{tags:{errMsg:c}})}));break;case"waiting":l((function(){this._statisticsUtil.handleWait(s)}));break;case"progress":l((function(){var e,i,n=null!==(i=null===(e=t.detail)||void 0===e?void 0:e.buffered)&&void 0!==i?i:0,s=this._statisticsUtil.data.videoState;a.VideoBufferAnalyse.getInstance().handleBufferChange({videoUrl:r,videoSize:o,bufferProgress:n,videoState:s})}))}this.triggerEvent(i,t.detail)},getContext:function(){return this._videoContext}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/hfe-video/index.js'});require("ticket/components/hfe-video/index.js");