$gwx83_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_10 || [];
function gz$gwx83_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'video-player '],[[7],[3,'fillMode']]])
Z([3,'video-player'])
Z([a,[3,'padding-top:'],[[6],[[7],[3,'safeArea']],[3,'top']],[3,'px;']])
Z([[7],[3,'poster']])
Z([[7],[3,'debugMode']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_10=true;
var x=['./pages/jd_live/components/common/player/live-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_10_1()
var x3C=_mz(z,'view',['class',0,'id',1,'style',1],[],e,s,gg)
var o4C=_v()
_(x3C,o4C)
if(_oz(z,3,e,s,gg)){o4C.wxVkey=1
}
var f5C=_v()
_(x3C,f5C)
if(_oz(z,4,e,s,gg)){f5C.wxVkey=1
}
o4C.wxXCkey=1
f5C.wxXCkey=1
_(r,x3C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/live-player.wxml'] = [$gwx83_XC_10, './pages/jd_live/components/common/player/live-player.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/live-player.wxml'] = $gwx83_XC_10( './pages/jd_live/components/common/player/live-player.wxml' );
	;__wxRoute = "pages/jd_live/components/common/player/live-player";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/player/live-player.js";define("pages/jd_live/components/common/player/live-player.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t.default=e,t}(require("../../../../../common/localStorage")),i=require("../../../../../bases/component"),o=e(require("../../../self_npm/miniprogram-computed/index")),r=require("../../../utils/common"),a=e(require("./player-behavior")),n={CONNECTED_SERVER:2001,CONNECTED_RTMP:2002,RECEIVE_FIRST_IDR:2003,PLAY_START:2004,PLAY_PROGRESS:2005,PLAY_END:2006,PLAY_LOADING:2007,DECODE_START:2008,VIDEO_RESOLUTION_CHANGE:2009,NET_CLOSE_RETRY_FAILED:-2301,FETCH_SPEED_UP_LINK_FAILED:-2302,VIDEO_DECODE_FAILED:2101,AUDIO_EDCODE_FAILED:2102,NET_CLOSE_RETRYING:2103,UNSTABLE_NET:2104,PLAY_STUCK:2105,HARD_DECODE_TO_SOFT_DECODE:2106,VIDEO_DISCONTINUITY:2107},s={bubbles:!0,composed:!0};new i.JDComponent({options:{pureDataPattern:/^_/},behaviors:[o.default,a.default],properties:{},data:{debugMode:!1,globalIndex:0,debugInfo:{videoBitrate:0,audioBitrate:0,videoFPS:0,videoGOP:0,netSpeed:0,netJitter:0,videoWidth:0,videoHeight:0},debugPlayCOT:0,debugFirstIdrCOT:0,debugVideoAspectRatio:"0:0",debugStatusCode:[]},watch:{"_videoWidth, _videoHeight, _contairHeight":function(){this.changeVideoHeight()},src:function(){this.setData({canPlay:!1})}},methods:{hiddenPoster:function(){this.posterAnimation.opacity(0).step(),this.setData({posterAnimation:this.posterAnimation.export()})},statechange:function(e){var t=this.data.debugStatusCode,i=e.detail,o=i.code,r=i.message;t.push({code:o,message:r});var a={debugStatusCode:t,globalIndex:t.length-1};switch(o){case n.PLAY_LOADING:a.waiting=!0,this.playStartTime=Date.now();break;case n.PLAY_START:a.waiting=!1,a.canPlay=!0,a.debugPlayCOT=Date.now()-this.playStartTime,this.triggerEvent("play",null,s),this.hiddenPoster(),this.initMini();break;case n.PLAY_END:this.triggerEvent("playend",null,s),this.removeMini();break;case n.RECEIVE_FIRST_IDR:a.debugFirstIdrCOT=Date.now()-this.playStartTime,this.triggerEvent("receivefirstidr",null,s);break;case n.NET_CLOSE_RETRY_FAILED:a.waiting=!1,this.removeMini(),this.triggerEvent("playererror",{code:o,errMsg:"哎呀网络开小差啦，刷新试试吧~"},s);break;case n.NET_CLOSE_RETRYING:this.triggerEvent("retry",{code:o,message:r},s);break;case n.VIDEO_DECODE_FAILED:case n.AUDIO_EDCODE_FAILED:this.removeMini(),this.triggerEvent("playererror",{code:o,errMsg:"视频好像播放不了呢，刷新试一下哦~"},s)}this.setData(a)},error:function(e){console.error("live-player error:",e.detail.errMsg),this.removeMini(),this.triggerEvent("playererror",{errMsg:"视频好像播放不了呢，刷新试试吧~"},s)},netstatus:function(e){var t=e.detail.info,i=t.videoWidth,o=t.videoHeight,r=this.data,a=r._videoWidth,n=r._videoHeight;if(i!==a||o!==n){var d=this.getVideoAspectRatio(i,o);this.setData({_videoWidth:i,_videoHeight:o,debugVideoAspectRatio:d}),this.updateMiniInfo({screen:i>o?"1":"0"}),this.triggerEvent("aspectratiochange",{width:i,height:o,aspectRatio:d},s)}this.setData({debugInfo:e.detail.info})},debugTouchStart:function(){this.debugTouchStartTime=Date.now()},debugTouchEnd:function(){var e=this;Date.now()-this.debugTouchStartTime>6e3&&(this.debugTimerStart=!0,this.$setTimeout(function(){e.debugTimerStart=!1},3e4))},debugCloseStart:function(){this.debugCloseStartTime=Date.now()},debugCloseEnd:function(){Date.now()-this.debugCloseStartTime>6e3&&(this.setData({debugMode:!1}),t.set("jd-live-debug-mode",!1))},debugTouch:function(){this.debugTimerStart&&this.debugTouchCount<6?this.debugTouchCount+=1:this.debugTimerStart?(this.setData({debugMode:!0}),t.set("jd-live-debug-mode",!0)):this.debugTouchCount=0},testChangeSrc:function(){this.context.pause(),this.setData({src:"https://jdpull.jd.com/live/2317506_fhd.flv"})},getVideoAspectRatio:function(e,t){var i=e===Math.round(e),o=t===Math.round(t),a=1;return i&&o&&(a=(0,r.getGCD)(e,t)),0===a?"0:0":e/a+":"+t/a},initMini:function(){if(this.properties.showMini){var e=this.properties,i=e.src,o=e.poster,a=this.data,n=a._videoHeight,s=a._videoWidth,d=(0,r.getPagesList)(),u=d[d.length-1],h=u?u.route:"";console.log("init mini",s,n),this.miniInfo={src:i,poster:o,route:h,screen:s>n?"1":"0",type:"live"},t.set("jd-live-mini-player-info",this.miniInfo)}}},lifetimes:{ready:function(){var e=this;console.log("live ready"),this.getContairSize(),this.context=wx.createLivePlayerContext("myLive",this),this.triggerEvent("contextCreate",{context:this.context}),this.posterAnimation=wx.createAnimation({duration:500,timingFunction:"ease"}),this.debugTouchCount=0,t.get("jd-live-debug-mode",!1).then(function(t){e.setData({debugMode:t})})}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/player/live-player.js'});require("pages/jd_live/components/common/player/live-player.js");