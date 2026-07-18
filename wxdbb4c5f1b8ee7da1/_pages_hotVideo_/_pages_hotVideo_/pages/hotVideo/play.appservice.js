$gwx41_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx41_XC_4 || [];
function gz$gwx41_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'border-left-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']],[3,';border-bottom-color:'],[[6],[[7],[3,'navigation']],[3,'navigationTextStyle']]])
Z([3,'customNavigtaion'])
Z([[6],[[7],[3,'navigation']],[3,'navigationBgColor']])
Z([1,false])
Z([[6],[[7],[3,'navigation']],[3,'navigationText']])
Z([a,[3,'color: '],z[0][2],[3,';']])
Z([3,'swipeFinish'])
Z([3,'bindSwipe'])
Z([3,'doubleTap'])
Z([3,'video-swiper'])
Z([[7],[3,'curVideoIndex']])
Z([3,'300'])
Z([[7],[3,'hotVideos']])
Z([3,'id_index'])
Z([[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'index']],[[7],[3,'curVideoIndex']]],[[2,'=='],[[7],[3,'index']],[[2,'-'],[[7],[3,'curVideoIndex']],[1,1]]]],[[2,'=='],[[7],[3,'index']],[[2,'+'],[[7],[3,'curVideoIndex']],[1,1]]]])
Z([[2,'=='],[[7],[3,'curVideoIndex']],[[7],[3,'index']]])
Z([3,'onTimeUpdate'])
Z([3,'video'])
Z(z[3])
Z([[2,'+'],[1,'video_'],[[7],[3,'index']]])
Z([[7],[3,'isMuted']])
Z(z[3])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'url']],[[6],[[7],[3,'item']],[3,'videoUrl']]])
Z([3,'info-wrapper'])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'movie']])
Z(z[25])
Z([[2,'!'],[[7],[3,'isPlaying']]])
Z([3,'commentBottomModal'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNeedScroll']])
Z([[7],[3,'movieId']])
Z([[7],[3,'curVideoId']])
})(__WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx41_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx41_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx41_XC_4=true;
var x=['./pages/hotVideo/play.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx41_XC_4_1()
var oHB=e_[x[0]].j
var xIB=_mz(z,'customnavigation',['showBackImage',-1,'backImageStyle',0,'id',1,'navBgColor',1,'navBgImage',2,'navigationText',3,'navigationTextStyle',4],[],e,s,gg)
_(r,xIB)
var oJB=_mz(z,'swiper',['vertical',-1,'bindanimationfinish',6,'bindchange',1,'bindtap',2,'class',3,'current',4,'duration',5],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
if(_oz(z,14,oNB,hMB,gg)){lQB.wxVkey=1
var aRB=_mz(z,'video',['loop',-1,'autoplay',15,'bindtimeupdate',1,'class',2,'controls',3,'id',4,'muted',5,'showCenterPlayBtn',6,'src',7],[],oNB,hMB,gg)
var eTB=_n('view')
_rz(z,eTB,'class',23,oNB,hMB,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,24,oNB,hMB,gg)){bUB.wxVkey=1
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,25,oNB,hMB,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,26,oNB,hMB,gg)){xWB.wxVkey=1
}
bUB.wxXCkey=1
oVB.wxXCkey=1
xWB.wxXCkey=1
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,27,oNB,hMB,gg)){tSB.wxVkey=1
}
tSB.wxXCkey=1
_(lQB,aRB)
}
lQB.wxXCkey=1
return cOB
}
fKB.wxXCkey=2
_2z(z,12,cLB,e,s,gg,fKB,'item','index','id_index')
_(r,oJB)
var oXB=_mz(z,'comment-modal',['id',28,'isLogin',1,'isNeedScroll',2,'movieId',3,'videoId',4],[],e,s,gg)
_(r,oXB)
_ic(x[1],e_,x[0],e,s,r,gg);
oHB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx41_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx41_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/hotVideo/play.wxml'] = [$gwx41_XC_4, './pages/hotVideo/play.wxml'];else __wxAppCode__['pages/hotVideo/play.wxml'] = $gwx41_XC_4( './pages/hotVideo/play.wxml' );
	;__wxRoute = "pages/hotVideo/play";__wxRouteBegin = true;__wxAppCurrentFile__="pages/hotVideo/play.js";define("pages/hotVideo/play.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function i(n,a){try{var r=e[n](a),s=r.value}catch(t){return void o(t)}if(!r.done)return Promise.resolve(s).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(s)}("next")}))}}function e(t,e,o){return e in t?Object.defineProperty(t,e,{value:o,enumerable:!0,configurable:!0,writable:!0}):t[e]=o,t}var o,i=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},n=require("../../scripts/movie"),a=require("../../scripts/utils"),r=(o=a)&&o.__esModule?o:{default:o},s=getApp();s.MoviePage({val_cid:"c_movie_zhx1ys4s",data:{theme:s.$theme,navigation:{navigationText:"",navigationTextStyle:"#ffffff",navigationBgColor:"transparent"},hotVideos:[],curVideoIndex:0,curVideoId:null,isMuted:!0,animation:!1,isPlaying:!0,progress:0,DEFAULT_AVATAR:"https://p1.meituan.net/movie/657a4f30793555753aeb1fdda660d3c62409.png",toBottom:!1},onLoad:function(t){var e=this;wx.setNavigationBarColor({fontColor:"#ffff",backgroundColor:"transparent"}),this.setData({navigation:{navigationText:"",navigationTextStyle:"#ffffff",navigationBgColor:"transparent"},movieId:t.movieId});var o=t.videoId,i=void 0===o?0:o;if("share"===t.from)this.isShare=!0,this.setData({hotVideos:[{id:i}],curVideoIndex:0,curVideoId:i,toBottom:!0},(function(){e.getVideoInfo(i,0)}));else{this.isShare=!1;var n=s.hotVideosList;if(n&&n.length>0){for(var a=n.findIndex((function(t){return t.id==i})),r=0;r<n.length;r++)n[r].id_index=n[r].id+"_"+r;this.setData({hotVideos:n,curVideoIndex:a>0?a:0,curVideoId:i,toBottom:a===n.length-1},(function(){e.getVideoInfo(i,a>0?a:0)}))}else this.toast("“喵~好像哪里出错了唉...")}this.options=t},onShow:function(){var t=this,e=this.options,o=e.videoId,i=void 0===o?0:o;"share"!==e.from||this.data.hotVideos[0]&&this.data.hotVideos[0].id===i||(this.isShare=!0,this.setData({hotVideos:[{id:i}],curVideoIndex:0,curVideoId:i,toBottom:!0},(function(){t.getVideoInfo(i,0)}))),wx.createVideoContext("video_"+this.data.curVideoIndex).play(),this.setData({isPlaying:!0})},onUnload:function(){this.timer&&clearTimeout(this.timer)},disableClick:function(){},onShareAppMessage:function(){var t=this.data,e=t.hotVideos,o=t.curVideoIndex,i=t.curVideoId;return{title:e[o].smallShareTitle,imageUrl:e[o].smallShareIcon,path:r.default.forwardShareURL("pages/hotVideo/play?videoId="+i+"&from=share")}},formatCount:function(t){return t>9999999?"999.9万":t>9999?(parseInt(10*t/1e4)/10).toFixed(1)+"万":String(t>0?t:"")},getVideoInfo:function(t,o){var a=this,r=t||this.options.videoId;(0,n.getVideoDetail)(r).then((function(t){if(t&&t.success){var n,s=t.data,d=s.approve,u=s.comment,c=s.wxShareCount;t.data.approveCount=a.formatCount(d),t.data.comment=a.formatCount(u),t.data.wxShareCount=a.formatCount(c),a.setData((e(n={},"hotVideos["+o+"]",i({},t.data,{id_index:t.data.id+"_"+o})),e(n,"curVideoId",r),n))}else a.toast("“喵~好像哪里出错了唉...")})).catch((function(){a.toast("“喵~好像哪里出错了唉...")}))},swipeFinish:function(t){var e=t.detail.current;if(!this.isShare)return this.data.toBottom&&e===this.data.hotVideos.length-1?void this.toast("已经到底啦~"):void(e===this.data.hotVideos.length-1?this.setData({toBottom:!0}):this.setData({toBottom:!1}))},bindSwipe:function(t){var e=t.detail,o=e.current,i=e.currentItemId,n=wx.createVideoContext("video_"+o);wx.createVideoContext("video_"+this.data.curVideoIndex).pause(),n.seek(0),n.play(),this.setData({curVideoIndex:o,curVideoId:this.data.hotVideos[o].id,isPlaying:!0}),this.getVideoInfo(i,o)},doubleTap:function(t){var e=this;this.now=t.timeStamp,this.delta=this.now-(this.last||this.now),this.last=this.now,this.timer||(this.timer=setTimeout((function(){if(clearTimeout(e.timer),e.timer=null,e.isDoubleTap=e.delta>0&&e.delta<=250,e.isDoubleTap){var t=e.data;t.hotVideos[t.curVideoIndex].isApprove||e.bindApprove()}else e.data.isPlaying?(wx.createVideoContext("video_"+e.data.curVideoIndex).pause(),e.setData({isPlaying:!1})):(wx.createVideoContext("video_"+e.data.curVideoIndex).play(),e.setData({isPlaying:!0}))}),280))},bindApprove:function(){var o=this;return t(regeneratorRuntime.mark((function n(){var a,d,u,c,h,f,p,v,l,m;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:a=o.data,d=a.hotVideos,u=a.curVideoIndex,c=d[u],h=c.id,f=c.feedType,p=c.isApprove,v=c.approve,l=s.page(),m=l?"/"+l.route+(l.options?"?"+s.queryStringify(l.options):""):"",s.checkLogin({success:function(){var n=t(regeneratorRuntime.mark((function t(){var n,a,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.prepareCommonParam();case 2:n=t.sent,a=i({},n,{videoId:h,feedType:f,approved:p?0:1}),d=p?v-1:v+1,p?s.request().delete("/review/pgc/video/approve.json").query(a).host("api").end().then((function(){var t;o.setData((e(t={},"hotVideos["+u+"].isApprove",!1),e(t,"hotVideos["+u+"].approve",d),e(t,"hotVideos["+u+"].approveCount",o.formatCount(d)),t))})).catch((function(t){o.toast("“喵~好像哪里出错了唉..."),o.reportError(t)})):s.request().post("/review/pgc/video/approve.json").header({"content-type":"application/x-www-form-urlencoded"}).send(a).host("api").end().then((function(){var t;o.setData((e(t={animation:!0},"hotVideos["+u+"].isApprove",!0),e(t,"hotVideos["+u+"].approve",d),e(t,"hotVideos["+u+"].approveCount",o.formatCount(d)),t),(function(){setTimeout((function(){o.setData({animation:!1})}),800)}))})).catch((function(t){o.toast("“喵~好像哪里出错了唉..."),o.reportError(t)}));case 6:case"end":return t.stop()}}),t,o)})));return function(){return n.apply(this,arguments)}}(),fail:function(){m?s.goto(m,!0):s.goto(-1)}});case 5:case"end":return n.stop()}}),n,o)})))()},bindComment:function(t){this.selectComponent("#commentBottomModal").handleBottomModalShow()},openSound:function(){this.setData({isMuted:!1})},onTimeUpdate:function(t){var e=t.detail,o=e.currentTime/e.duration*100;this.setData({progress:o})},viewMovieDetail:function(t){var e=t.currentTarget.dataset.movieId;s.goto("/pages/movie/movie?movieId="+e)},buyTicket:function(t){var e=t.currentTarget.dataset.movieId;s.goto("/pages/cinemasub/movie?movieId="+e)},wantToWatch:function(t){var o=this,i=this.data,a=i.hotVideos,r=i.curVideoIndex,d=a[r].movie,u=void 0===d?{}:d,c=u.movieId,h=u.showst,f=u.wishst,p="post";1==f&&(p="delete"),s.checkLogin({success:function(){(0,n.movieWish)({method:p,movieId:c,type:1==f?0:1,showst:h}).then((function(t){t&&(o.setData(e({},"hotVideos["+r+"].movie.wishst",1==f?0:1)),wx.showToast({title:"delete"===p?"已取消想看":"已想看",icon:"none"}))})).catch((function(t){o.reportError(t)}))}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/hotVideo/play.js'});require("pages/hotVideo/play.js");