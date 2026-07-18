$gwx23_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_3 || [];
function gz$gwx23_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'previews']])
Z([3,'pageScroll'])
Z([1,false])
Z([3,'page'])
Z([1,true])
Z([[7],[3,'scrollTop']])
Z(z[2])
Z([a,[3,'scroll-view-container '],[[2,'?:'],[[7],[3,'isSinglePage']],[1,''],[1,'scroll-view-container-bottom']]])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'videoInfo']],[3,'fixedHeight']],[3,'rpx']])
Z([3,'video-info'])
Z([[7],[3,'movieId']])
Z([3,'external-card-movie'])
Z(z[10])
Z([3,'deleteStar'])
Z([3,'postStar'])
Z([[6],[[6],[[7],[3,'previews']],[[7],[3,'current']]],[3,'isApprove']])
Z(z[0])
Z([3,'id'])
Z([3,'changeVideo'])
Z([a,[3,'preview one-px-border-bottom '],[[2,'?:'],[[2,'=='],[[7],[3,'current']],[[7],[3,'index']]],[1,'active'],[1,'']]])
Z([[7],[3,'index']])
Z([[2,'!=='],[[7],[3,'current']],[[7],[3,'index']]])
Z([3,'preview-info'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'type']],[[2,'!='],[[6],[[7],[3,'item']],[3,'type']],[1,'预告片']]])
Z(z[23])
Z(z[13])
Z(z[14])
Z(z[15])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
Z([[7],[3,'isShowTaskCountDown']])
Z([[7],[3,'activityId']])
Z([3,'task-countdown'])
Z(z[32])
Z([[7],[3,'isStartCountDown']])
Z([3,'preview'])
Z([[7],[3,'taskCountDown']])
Z([[7],[3,'taskScore']])
Z([[7],[3,'videoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_3=true;
var x=['./pages/moviesub/preview.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_3_1()
var bUB=e_[x[0]].j
var oVB=_v()
_(r,oVB)
if(_oz(z,0,e,s,gg)){oVB.wxVkey=1
var fYB=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',1,'bounces',1,'class',2,'enhanced',3,'scrollTop',4,'throttle',5],[],e,s,gg)
var cZB=_mz(z,'view',['class',7,'style',1],[],e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',9,e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,10,e,s,gg)){o2B.wxVkey=1
var c3B=_mz(z,'movie-card',['isLogin',-1,'externalCardMovie',11,'movieId',1],[],e,s,gg)
_(o2B,c3B)
}
var o4B=_mz(z,'star',['bind:deleteStar',13,'bind:postStar',1,'starSt',2],[],e,s,gg)
_(h1B,o4B)
o2B.wxXCkey=1
o2B.wxXCkey=3
_(cZB,h1B)
var l5B=_v()
_(cZB,l5B)
var a6B=function(e8B,t7B,b9B,gg){
var xAC=_mz(z,'view',['bindtap',18,'class',1,'data-index',2],[],e8B,t7B,gg)
var oBC=_v()
_(xAC,oBC)
if(_oz(z,21,e8B,t7B,gg)){oBC.wxVkey=1
}
var fCC=_n('view')
_rz(z,fCC,'class',22,e8B,t7B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,23,e8B,t7B,gg)){cDC.wxVkey=1
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,24,e8B,t7B,gg)){hEC.wxVkey=1
}
cDC.wxXCkey=1
hEC.wxXCkey=1
_(xAC,fCC)
oBC.wxXCkey=1
_(b9B,xAC)
return b9B
}
l5B.wxXCkey=2
_2z(z,16,a6B,e,s,gg,l5B,'item','index','id')
_(fYB,cZB)
var oFC=_mz(z,'star',['bind:deleteStar',25,'bind:postStar',1,'starSt',2],[],e,s,gg)
_(fYB,oFC)
_(oVB,fYB)
}
var xWB=_v()
_(r,xWB)
if(_oz(z,28,e,s,gg)){xWB.wxVkey=1
var cGC=_mz(z,'yoda-slider',['bind:sliderEvent',29,'id',1,'title',2],[],e,s,gg)
_(xWB,cGC)
}
var oXB=_v()
_(r,oXB)
if(_oz(z,32,e,s,gg)){oXB.wxVkey=1
var oHC=_mz(z,'task-countdown',['activityId',33,'id',1,'isShowTaskCountDown',2,'isStart',3,'pageSource',4,'taskCountDown',5,'taskScore',6,'videoId',7],[],e,s,gg)
_(oXB,oHC)
}
_ic(x[1],e_,x[0],e,s,r,gg);
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
bUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviesub/preview.wxml'] = [$gwx23_XC_3, './pages/moviesub/preview.wxml'];else __wxAppCode__['pages/moviesub/preview.wxml'] = $gwx23_XC_3( './pages/moviesub/preview.wxml' );
	;__wxRoute = "pages/moviesub/preview";__wxRouteBegin = true;__wxAppCurrentFile__="pages/moviesub/preview.js";define("pages/moviesub/preview.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},e=require("../../scripts/yao"),i=require("./scripts/video-util"),a=require("../../scripts/md5"),r=require("../../scripts/videoCount").videoCount,o=require("../../scripts/user-task/utils").userTask,n=getApp(),s={1:"预告片",2:"制作特辑",3:"MV",4:"片段/彩蛋"};n.MoviePage({val_cid:"c_mini_previewpage",data:{hadAlertNetworkType:void 0,isShowTaskCountDown:!1,taskCountDown:0,taskScore:0,activityId:0,isStartCountDown:!1,isSinglePage:n.isSinglePage,scrollTop:-1},onLoad:function(a){var r=this;this.options=a,a.from&&(this.val_val={custom:{from:a.from}}),a.utm_source&&(n._forceMovieCinemaLocate=!0),a.support&&this.stats("view","b_movie_3jwpx9ph_mv",{custom:{type:"friends",support:a.support,source:"card"}}),this.showShareTimeline(),this.options.taskCountDown&&this.setData({isShowTaskCountDown:!0}),this.setData(a),this.getVideoMaxHeight(),n.request().get("/mmdb/movie/"+this.data.movieId+"/videos.json").header({"content-type":"application/json",uuid:n.$uuidV2,channelId:n.channelId}).query({videoId:this.data.videoId,token:n.$user.token}).host("api").decrawler().then((function(a){var o=a.body,d=0;o.vlist=o.vlist.map((function(t,e){if(t.isVertical=!!(t.height&&t.width&&t.height>t.width),t.du=t.tm,t.tm=r.secondsToTime(t.tm),t.count=i.playFromt(t.count),t.type=s[t.type],t.approveShow=i.numFormat(t.approve),t.pubTime=r.createTimeFormat(t.createdTime),t.normalImg=n.img(t.img,{w:220,h:136}),t.isVertical){var a=136*(t.width/t.height);t.verticalImg=n.img(t.img,{w:a,h:136})}return r.data.videoId&&t.id==r.data.videoId&&(d=e),t})),r.data.videoId||(d=0);var h=o.vlist.length>d?o.vlist[d]:{};r.refreshVideoInfo(h),r.setData({movieVO:o.movieVO,previews:o.vlist,current:d,videoId:o.vlist[d].id},(function(){e.setDone(t({},r._yao,{path:r.route})),r.countPlus()})),r.setTitle()})).catch(this.handleError.bind(this,"page")),n.systemInfo().then((function(t){r.setData({height:t.windowHeight-225})})).catch((function(t){r.reportError(t)}))},getVideoMaxHeight:function(){var t=n.systemInfoSync(),e=(t.windowWidth,n.px2rpx(t.statusBarHeight)+86),i=n.px2rpx(t.screenHeight),a=Math.floor(2*(i-e)/3);this.VideoMaxHeight=a},onUnload:function(){if(this.isPlaying){this.isPlaying=!1;var t=this.data.videoId;o.pauseMovie(3,t)}this.clearPlayTimer(),this.canCommitStats&&this.commitStats()},onShow:function(){this.canCommitStats=!0},onHide:function(){this.pauseVideo(),this.noListenNetwork(),this.commitStats(),this.canCommitStats=!1},refreshVideoInfo:function(t){var e,i=n.px2rpx(t.width),a=n.px2rpx(t.height),r=t.height>t.width,o={width:i,isVertical:r,height:e=r?a>this.VideoMaxHeight?this.VideoMaxHeight:a:n.px2rpx(225),fixedHeight:e};this.setData({videoInfo:o,scrollTop:0})},secondsToTime:function(t){var e=function(t){return t<10?"0"+t:t.toString()};return e(parseInt(t/60,10))+":"+e(parseInt(t%60,10))},commitStats:function(){var t=this.data,e=t.current,i=t.previews;if(i){var a=i[e],r=a.currentTime,o=a.duration,s=a.du,d=a.playTime,h=a.id,u=r?Math.round(r):0,c=o?Math.round(o):s,p=d?Math.round(d):0,v=Math.floor(100*(p/c).toFixed(2)),l=v>90;if(p>0){var m={user_id:n.$user.userId,trailer_id:h,trailer_play_time:u,trailer_time:c,custom:{channel:n.channelId,id:h,elapsed:p,percent:v,finished:l,autoplay:"",trailer_time:c}};this.stats("view","b_movie_8cskscyn_mv",m)}}},changeVideo:function(t){var e=this.data.videoId;o.pauseMovie(3,e),this.changeCurrent(t.currentTarget.dataset.index)},changeCurrent:function(t){var e=this;this.clearPlayTimer(),this.commitStats(),t!==this.data.current&&this.refreshVideoInfo(this.data.previews[t],t),this.setData({current:t,videoId:this.data.previews[t].id},(function(){e.countPlus();var i=e.data.previews[t].id;e.stats("b_fb4li6os",{type:"",productid:i,index:t,custom:{channel:n.channelId,style:"preview",id:i}})})),this.setTitle()},setTitle:function(){wx.setNavigationBarTitle({title:this.data.movieVO.name})},playEvent:function(){this.isPlaying=!0;var t=this.data.videoId;this.stats("b_movie_ddm07nt2_mc",{custom:{video_id:this.data.videoId}});var e=this.data.isStartCountDown,i=this.options.taskCountDown;!e&&i&&this.setData({isStartCountDown:!0}),this.listenNetwork(),o.playMovie(t),this.initPlayTimer()},endedEvent:function(){this.isPlaying=!1;var t=1+parseInt(this.data.current,10);t<this.data.previews.length&&this.changeCurrent(t),this.clearPlayTimer()},timeupdate:function(t){var e=t.detail,i=e.currentTime,a=e.duration,r=this.data,o=r.current,n=r.previews;n[o].currentTime=i,n[o].duration=a},initPlayTimer:function(){var t=this.data,e=t.current,i=t.previews,a=i[e].playTime,r=void 0===a?0:a;this.data.playTimer=setInterval((function(){r++,i[e].playTime=r}),1e3)},clearPlayTimer:function(){clearTimeout(this.data.playTimer)},pauseEvent:function(){this.isPlaying=!1,this.clearPlayTimer();var t=this.data.videoId;o.pauseMovie(3,t)},errorEvent:function(){},playVideo:function(){wx.createVideoContext("previewVideo").play()},pauseVideo:function(){wx.createVideoContext("previewVideo").pause()},listenNetwork:function(){var t=this;this.data.hadAlertNetworkType||this.getNetworkType(),this.data.interval||(this.data.interval=setInterval((function(){t.data.hadAlertNetworkType?t.noListenNetwork():t.getNetworkType()}),3e3))},noListenNetwork:function(){clearInterval(this.data.interval)},getNetworkType:function(){var t=this;wx.getNetworkType({success:function(e){var i=e.networkType;t.data&&t.data.networkType&&"wifi"!=t.data.networkType.toLowerCase()||"wifi"==i.toLowerCase()||(t.pauseVideo(),t.noListenNetwork(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==n.$theme?"#333":"#02BB00",success:function(e){e.confirm&&t.playVideo()},complete:function(){t.setData({hadAlertNetworkType:!0})}})),t.setData({networkType:i})}})},postStar:function(){this.starRequest(1)},deleteStar:function(){this.starRequest(0)},starRequest:function(e){var a=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,i){return function a(r,o){try{var n=e[r](o),s=n.value}catch(t){return void i(t)}if(!n.done)return Promise.resolve(s).then((function(t){a("next",t)}),(function(t){a("throw",t)}));t(s)}("next")}))}}(regeneratorRuntime.mark((function r(){var o,s,d,h,u,c;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=a.data,s=o.previews,d=o.current,h=s[d].approve,a.stats("b_movie_itzcwz48_mc",{type:e?1:0,custom:{type:"like",id:s[d].id}}),s[d].approve=e?h+1:h>1?h-1:0,s[d].approveShow=i.numFormat(s[d].approve),s[d].isApprove=!s[d].isApprove,a.setData({previews:s}),r.next=9,a.prepareCommonParam();case 9:return u=r.sent,c=t({},u,{videoId:s[d].id,feedType:3,approved:e}),r.abrupt("return",n.request().post("/review/common/feed/approve.json").header({"content-type":"application/x-www-form-urlencoded"}).send(c).host("api").risk().then().catch((function(t){a.reportError(t)})));case 12:case"end":return r.stop()}}),r,a)})))()},prepareCommonParam:function(){var t=Date.now(),e=Math.floor(96*Math.random()+5),i="method=GET&token="+n.$user.token+"&timestamp="+t+"&User-Agent=wxapp&index="+e+"&channelId="+n.channelId+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA",r=a(i);return{token:n.$user.token,sign:r}},onShareAppMessage:function(t){var e=this.data,i=e.movieId,a=e.videoId,r=this.data.previews[this.data.current].img,o="/pages/moviesub/preview?movieId="+i+"&videoId="+a+"&share=1&"+n.shareParams()+"&support=2",s="pages/movie/index?redirect="+encodeURIComponent(o),d=this.getShareTitle();if("button"===t.from){var h=t.target.dataset,u=h.val_bid,c=h.val_lab;u&&this.stats(u,c)}else this.stats("b_movie_08k8zefo_mc");return{title:d,path:s,imageUrl:n.img(r,{w:430,h:336,l:void 0}),reportParams:{movieId:i,shareType:2,contentId:a}}},onShareTimeline:function(){var t=this.data,e=t.movieId,i=t.videoId,a=this.data.previews[this.data.current],r=a.tl,o=a.img,s="movieId="+e+"&videoId="+i+"&share=1&"+n.shareParams()+"&support=2";return{title:r||this.getShareTitle(),query:s,imageUrl:n.img(o,{w:200,h:200})}},getShareTitle:function(){var t=this.data.movieVO,e=t.name,i=t.wish;return["《"+e+"》预告片",i?i+"人想看":"",t.pubdesc].filter((function(t){return!!t})).join("，")},createTimeFormat:function(t){if(!t)return"";var e=(new Date).getFullYear(),i=t.split("-");return e===parseInt(i[0],10)?i[1]&&i[2]?i[1]+"-"+i[2]:"":i.join("-")},countPlus:function(){var t=this,e=this.data,i=e.videoId,a=e.movieId;i&&r({videoId:i,movieId:a,typeof:3}).then().catch((function(e){return t.reportError(e)}))},pageScroll:function(t){var e=t.detail.scrollTop,i=this.data.videoInfo,a=i.isVertical,r=i.height,o=i.fixedHeight,s=n.px2rpx(225);if(a){var d=s;r>=s&&r<=this.VideoMaxHeight&&(d=o-n.px2rpx(e)),d<=s&&(d=s),d>this.VideoMaxHeight&&(d=this.VideoMaxHeight),d!==r&&d<=this.VideoMaxHeight&&this.setData(function(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}({},"videoInfo.height",d))}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/moviesub/preview.js'});require("pages/moviesub/preview.js");