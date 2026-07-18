$gwx64_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_7 || [];
function gz$gwx64_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'slideWarp'])
Z([[7],[3,'showVideoId']])
Z([[2,'?:'],[[7],[3,'videoId']],[[2,'+'],[1,'video_'],[[7],[3,'videoId']]],[1,'']])
Z([[6],[[7],[3,'masterVideo']],[3,'show']])
Z([[2,'&&'],[[2,'&&'],[[2,'||'],[[2,'=='],[[7],[3,'showVideoId']],[[7],[3,'videoId']]],[[7],[3,'autoPlay']]],[[6],[[7],[3,'masterVideo']],[3,'show']]],[[2,'!'],[[7],[3,'offVideo']]]])
Z([[7],[3,'videoToastShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_7=true;
var x=['./pages/mini_video/components/main-video/main-video.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_7_1()
var o6=_mz(z,'view',['class',0,'data-l',1,'id',1],[],e,s,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,3,e,s,gg)){f7.wxVkey=1
}
var c8=_v()
_(o6,c8)
if(_oz(z,4,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(o6,h9)
if(_oz(z,5,e,s,gg)){h9.wxVkey=1
}
f7.wxXCkey=1
c8.wxXCkey=1
h9.wxXCkey=1
_(r,o6)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/components/main-video/main-video.wxml'] = [$gwx64_XC_7, './pages/mini_video/components/main-video/main-video.wxml'];else __wxAppCode__['pages/mini_video/components/main-video/main-video.wxml'] = $gwx64_XC_7( './pages/mini_video/components/main-video/main-video.wxml' );
	;__wxRoute = "pages/mini_video/components/main-video/main-video";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/components/main-video/main-video.js";define("pages/mini_video/components/main-video/main-video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../bases/component.js"),e=function(t){return t&&t.__esModule?t:{default:t}}(require("../../../../common/wxcontext.js")),i=require("../../../../common/utils.js"),o=require("../../common/js/util/util");new t.JDComponent({options:{pureDataPattern:/^_/},properties:{masterVideo:Object,wareImages:Array,videoId:String,showVideoId:String,itemData:Object,itemIndex:String,isActiveSwiper:Boolean,networkType:String,videoRightIcon:Number},data:{videoToastShow:!1,videoToastText:"",defaultImg:"https://img11.360buyimg.com/jdphoto/s200x164_jfs/t15445/293/1935232823/3508/1cbf2bb8/5a65899bN06385d8b.png",_firstPlay:!0,_videolastTime:0,_videoSwipering:!1,mainVideo:{playUrl:"",play:!1,playing:!1,isFullScreen:!1},mainImagePreload:"",hasMainVideo:!1,offVideo:!1,isFail:!1},observers:{"masterVideo.**":function(t){var e=t&&t.show||!1,i=this.properties.wareImages||[],o=t.coverUrl||i[0].big||defaultImg;this.setData({hasMainVideo:e,imageUrl:o}),this._initFoucsSlide()}},created:function(){this.onShowMainVideo=(0,i.throttle)(this.onShowMainVideo,500)},ready:function(){this.data.videoId&&this.setViewportListener()},methods:{setViewportListener:function(t){var e=this,i=this,o=wx.createIntersectionObserver(this),a=wx.getSystemInfoSync().windowHeight;this.observe=o.relativeToViewport({top:-a/3,bottom:-a/2}),this.observe.observe("#video_"+this.data.videoId,function(t){if(t.intersectionRatio>0){if(console.log("进入"),i.onShowMainVideo(),e.properties.videoRightIcon){var o=e.data,a=o.networkType,s=o.videoId;e.triggerEvent("rightIcon",{networkType:a,videoId:s},{bubbles:!0,composed:!0})}}else e.setData({offVideo:!0}),console.log("离开")})},_initFoucsSlide:function(){this.setData({_videolastTime:0,"mainVideo.playUrl":""}),!(0,o.getProp)(this.data,"mainVideo.playUrl")&&(0,o.getProp)(this.data,"masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,o.getProp)(this.data,"masterVideo.playUrl")});var t=this.data.wareImages;t.length&&this.setData({mainImagePreload:t[0].big}),!this._mainVideoCtx&&(this._mainVideoCtx=e.default.createVideoContext("mainVideo",this)),this.videoCtx=this._mainVideoCtx,this._checkoutPauseStatus()},_handleImagePreload:function(t){var e=this.properties.wareImages,i=void 0===e?[]:e,o=this.properties.masterVideo;this.setData({mainImagePreload:""});var a=this.data.defaultImg;a=t?o.coverUrl?i[0].big||this.data.defaultImg:i.splice(0,1)||this.data.defaultImg:o.coverUrl||i[0].big||this.data.defaultImg,this.setData({imageUrl:a})},_switchVideoStatus:function(){1==(arguments.length>0&&void 0!==arguments[0]?arguments[0]:1)?(this.setData({"mainVideo.play":!0}),this.videoCtx&&this.videoCtx.play()):(this.setData({"mainVideo.play":!1}),this.videoCtx&&this.videoCtx.pause())},_checkoutPauseStatus:function(){this.data.mainVideo.play||this._switchVideoStatus(0)},onImagePreload:function(){this.data.isFail||this._handleImagePreload()},onImagePreloadError:function(t){this.setData({isFail:!0}),this._handleImagePreload(!0)},onShowMainVideo:function(t){var e=this;this.data.hasMainVideo&&(!(0,o.getProp)(this.data,"mainVideo.playUrl")&&(0,o.getProp)(this.data,"masterVideo.playUrl")&&this.setData({"mainVideo.playUrl":(0,o.getProp)(this.data,"masterVideo.playUrl")}),this.properties.networkType?this.setVideo(this.properties.networkType,t):this.getNetWork().then(function(i){e.setVideo(i.networkType,t)}).catch(function(){e.setVideo("none",t)}))},getNetWork:function(){return new Promise(function(t,e){wx.getNetworkType({success:function(e){t(e)},fail:function(){e()}})})},setVideo:function(t,e){var i=this;if(console.log("networkType--------\x3e",t,this.data.networkType),"none"==t&&this.data._firstPlay)return this.setData({videoToastShow:!0,videoToastText:"网络异常，请检查网络后播放"}),this.$clearTimeout(this._videoTimeoutId),void(this._videoTimeoutId=this.$setTimeout(function(){i.setData({videoToastShow:!1})},2e3));if("wifi"!=t){if(!this.properties.showVideoId&&!e)return;this.data._firstPlay&&e&&(this.setData({videoToastShow:!0,videoToastText:"当前为非WiFi网络，请注意流量消耗"}),this.$clearTimeout(this._videoTimeoutId),this._videoTimeoutId=this.$setTimeout(function(){i.setData({videoToastShow:!1})},2e3))}this._switchVideoStatus(1),this.setData({_firstPlay:!1,offVideo:!1}),e?this.triggerEvent("changeVideoId",{e:e,item:this.properties.itemData,index:this.properties.itemIndex}):this.setData({autoPlay:!0})},videoClick:(0,i.throttle)(function(t){this.triggerEvent("videoClick",t)},500),onShowCover:function(){this.data.mainVideo.isFullScreen&&this.videoCtx.exitFullScreen(),this.triggerEvent("videoIsPlay",{isPlay:!1,item:this.properties.itemData,index:this.properties.itemIndex},{bubbles:!0,composed:!0}),this._switchVideoStatus(0),this.triggerEvent("videoFinish",{},{bubbles:!0,composed:!0})},onHandleVideoPause:function(){this.setData({"mainVideo.playing":!1}),this.triggerEvent("videoPause",{},{bubbles:!0,composed:!0})},onHandleVideoPlay:function(){this.setData({"mainVideo.playing":!0}),this.triggerEvent("videoIsPlay",{isPlay:!0,item:this.properties.itemData,index:this.properties.itemIndex}),this.triggerEvent("startPlay",{},{bubbles:!0,composed:!0})},loadedmetadata:function(t){this.triggerEvent("loadedmetadata",{e:t,item:this.properties.itemData,index:this.properties.itemIndex})}}});
},{isPage:false,isComponent:true,currentFile:'pages/mini_video/components/main-video/main-video.js'});require("pages/mini_video/components/main-video/main-video.js");