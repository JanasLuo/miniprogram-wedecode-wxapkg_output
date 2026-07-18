$gwx83_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_12 || [];
function gz$gwx83_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showControl']])
Z([3,'seekPlayTime'])
Z([3,'togglePlaying'])
Z([3,'video-progress'])
Z([[7],[3,'currentTime']])
Z([[7],[3,'duration']])
Z([[7],[3,'isPaused']])
Z([3,'left'])
Z(z[7])
Z([3,'right'])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_12=true;
var x=['./pages/jd_live/components/common/player/video-player.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_12_1()
var lAD=_v()
_(r,lAD)
if(_oz(z,0,e,s,gg)){lAD.wxVkey=1
var aBD=_mz(z,'progress-bar',['bind:timeChange',1,'bind:togglePlaying',1,'class',2,'currentTime',3,'duration',4,'paused',5],[],e,s,gg)
var tCD=_n('view')
_rz(z,tCD,'slot',7,e,s,gg)
var eDD=_n('slot')
_rz(z,eDD,'name',8,e,s,gg)
_(tCD,eDD)
_(aBD,tCD)
var bED=_n('view')
_rz(z,bED,'slot',9,e,s,gg)
var oFD=_n('slot')
_rz(z,oFD,'name',10,e,s,gg)
_(bED,oFD)
_(aBD,bED)
_(lAD,aBD)
}
lAD.wxXCkey=1
lAD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/common/player/video-player.wxml'] = [$gwx83_XC_12, './pages/jd_live/components/common/player/video-player.wxml'];else __wxAppCode__['pages/jd_live/components/common/player/video-player.wxml'] = $gwx83_XC_12( './pages/jd_live/components/common/player/video-player.wxml' );
	;__wxRoute = "pages/jd_live/components/common/player/video-player";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/common/player/video-player.js";define("pages/jd_live/components/common/player/video-player.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){return t&&t.__esModule?t:{default:t}}var e=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var i in t)Object.prototype.hasOwnProperty.call(t,i)&&(e[i]=t[i]);return e.default=t,e}(require("../../../../../common/localStorage")),i=require("../../../../../bases/component"),n=t(require("../../../self_npm/miniprogram-computed/index")),o=require("../../../utils/common"),a=t(require("./player-behavior")),s={bubbles:!0,composed:!0};new i.JDComponent({options:{multipleSlots:!0,styleIsolation:"apply-shared",pureDataPattern:/^_/},behaviors:[n.default,a.default],properties:{showControl:{type:Boolean,value:!0},initialTime:{type:Number,value:0}},data:{currentTime:0,duration:0,isPaused:!0,playBtnAnimation:null},watch:{"_videoWidth, _videoHeight, _contairHeight":function(){this.changeVideoHeight()},src:function(){this.setData({canPlay:!1})}},methods:{onLoadMetaData:function(t){this.hiddenPoster();var e=t.detail.width||1920,i=t.detail.height||1080;this.setData({canPlay:!0,waiting:!1,_videoWidth:e,_videoHeight:i}),this.updateMiniInfo({screen:e>i?"1":"0"})},onTimeUpdate:function(t){var e={currentTime:t.detail.currentTime,duration:t.detail.duration};this.data.waiting&&e.currentTime>this._seekTime&&(e.waiting=!1),this.updateMiniInfo({current:e.currentTime}),this.setData(e)},onPlay:function(){this.setData({isPaused:!1,waiting:!1}),console.log("play"),this.playBtnHide(),this.initMini(),this.triggerEvent("play",null,s)},onPause:function(){this.playBtnShow(),this.setData({isPaused:!0,waiting:!1}),this.removeMini(),this.triggerEvent("paused",null,s)},onWaiting:function(){this.setData({waiting:!0})},onSeekComplete:function(){this.setData({waiting:!1})},onPlayEnd:function(){console.log("video c playend"),this.context.seek(0),this.removeMini(),this.triggerEvent("playend",null,s)},requestFullScreen:function(){console.log("requestFullScreen"),this.context.requestFullScreen()},togglePlaying:function(){this.data.isPaused?this.play():this.pause()},seekPlayTime:function(t){this._seekTime=t.detail.value,this.context.seek(t.detail.value)},videoErrorCallback:function(t){this.triggerEvent("error",t.detail,s)},hiddenPoster:function(){this.posterAnimation.opacity(0).step(),this.setData({posterAnimation:this.posterAnimation.export()})},playBtnShow:function(){this.playBtnAnimation.scale(1).opacity(1).step(),this.setData({playBtnAnimation:this.playBtnAnimation.export()})},playBtnHide:function(){this.playBtnAnimation.scale(1.5).opacity(0).step(),this.setData({playBtnAnimation:this.playBtnAnimation.export()})},onEventTest:function(t,e){console.log(t,e)},initMini:function(){if(this.properties.showMini){var t=this.properties,i=t.src,n=t.poster,a=this.data,s=a._videoHeight,r=a._videoWidth,l=(0,o.getPagesList)(),c=l[l.length-1],u=c?c.route:"";this.miniInfo={src:i,poster:n,route:u,screen:r>s?"1":"0",type:"video"},e.set("jd-live-mini-player-info",this.miniInfo)}}},lifetimes:{ready:function(){console.log("video ready",this.properties.src),this.context=wx.createVideoContext("myVideo",this),this.playBtnAnimation=wx.createAnimation({duration:500,timingFunction:"ease"}),this.posterAnimation=wx.createAnimation({duration:500,timingFunction:"ease"}),this._seekTime=0,this.setData({isPaused:!this.properties.autoPlay,waiting:this.properties.autoPlay}),this.properties.autoPlay||this.playBtnShow(),this.getContairSize(),this.triggerEvent("contextCreate",{context:this.context})},detached:function(){console.log("video detached")},created:function(){console.log("video created")},attached:function(){console.log("video attached")},moved:function(){console.log("video moved")}},pageLifetimes:{show:function(){var t=e.getSync("jd-live-mini-player-info");if(t){var i=this.properties.src,n=this.properties.currentTime,o=t.src,a=t.current;i===o&&n<a&&0!==n&&this.context.seek(a)}}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/common/player/video-player.js'});require("pages/jd_live/components/common/player/video-player.js");