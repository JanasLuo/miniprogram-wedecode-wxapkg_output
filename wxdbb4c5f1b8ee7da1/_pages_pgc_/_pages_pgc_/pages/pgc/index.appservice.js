$gwx35_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_0 || [];
function gz$gwx35_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([3,'initData'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z([[2,'!=='],[[6],[[7],[3,'exception']],[3,'type']],[1,0]])
Z([[6],[[7],[3,'video']],[3,'url']])
Z([3,'pageScroll'])
Z([1,false])
Z([3,'page'])
Z([1,true])
Z(z[7])
Z([3,'video-content'])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'videoInfo']],[3,'fixedHeight']],[3,'rpx']])
Z([a,[3,'video-info '],[[2,'?:'],[[2,'||'],[[6],[[7],[3,'userModel']],[3,'avatarUrl']],[[6],[[7],[3,'userModel']],[3,'nickName']]],[1,''],[1,'no-user']]])
Z([[2,'&&'],[[7],[3,'userModel']],[[6],[[7],[3,'userModel']],[3,'nickName']]])
Z([[2,'==='],[[6],[[7],[3,'userModel']],[3,'vipType']],[1,4]])
Z([[6],[[7],[3,'movie']],[3,'id']])
Z([3,'external-card-movie'])
Z(z[16])
Z([3,'pgc-list'])
Z([3,'pgcitem'])
Z([[7],[3,'pgcList']])
Z([3,'key'])
Z([[9],[[10],[[7],[3,'pgcitem']]],[[8],'index',[[7],[3,'index']]]])
Z([3,'news'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'totalPgcNum']],[1,5]],[[2,'==='],[[6],[[7],[3,'pgcList']],[3,'length']],[1,5]]])
Z([[2,'!'],[[7],[3,'totalPgcNum']]])
Z([[9],[[9],[[9],[[10],[[7],[3,'starDynamicsData']]],[[8],'starDynamics',[[7],[3,'starDynamics']]]],[[8],'ranNum',[[7],[3,'ranNum']]]],[[8],'simpleStar',[[7],[3,'simpleStar']]]])
Z([3,'stardynamics'])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_0=true;
var x=['./pages/pgc/index.wxml','_news.wxml','_stardynamics.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_0_1()
var oD=e_[x[0]].i
var fE=e_[x[0]].j
_ai(oD,x[1],e_,x[0],1,1)
_ai(oD,x[2],e_,x[0],1,27)
var oH=_n('loading')
_rz(z,oH,'visible',0,e,s,gg)
_(r,oH)
var cI=_mz(z,'exception',['bindrefresh',1,'errMsg',1,'type',2,'visible',3],[],e,s,gg)
_(r,cI)
var cF=_v()
_(r,cF)
if(_oz(z,5,e,s,gg)){cF.wxVkey=1
var oJ=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',6,'bounces',1,'class',2,'enhanced',3,'throttle',4],[],e,s,gg)
var lK=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',13,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,14,e,s,gg)){bO.wxVkey=1
var oP=_v()
_(bO,oP)
if(_oz(z,15,e,s,gg)){oP.wxVkey=1
}
oP.wxXCkey=1
}
else{bO.wxVkey=2
}
bO.wxXCkey=1
_(lK,eN)
var aL=_v()
_(lK,aL)
if(_oz(z,16,e,s,gg)){aL.wxVkey=1
var xQ=_mz(z,'movie-card',['isLogin',-1,'externalCardMovie',17,'movieId',1],[],e,s,gg)
_(aL,xQ)
}
var oR=_n('view')
_rz(z,oR,'class',19,e,s,gg)
var cT=_v()
_(oR,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
var t1=_oz(z,24,cW,oV,gg)
var e2=_gd(x[0],t1,e_,d_)
if(e2){
var b3=_1z(z,23,cW,oV,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[0],1,3950)
return oX
}
cT.wxXCkey=2
_2z(z,21,hU,e,s,gg,cT,'pgcitem','index','key')
var fS=_v()
_(oR,fS)
if(_oz(z,25,e,s,gg)){fS.wxVkey=1
}
fS.wxXCkey=1
_(lK,oR)
var tM=_v()
_(lK,tM)
if(_oz(z,26,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
_(oJ,lK)
var o4=_v()
_(oJ,o4)
var x5=_oz(z,28,e,s,gg)
var o6=_gd(x[0],x5,e_,d_)
if(o6){
var f7=_1z(z,27,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[0],1,5417)
_(cF,oJ)
}
var hG=_v()
_(r,hG)
if(_oz(z,29,e,s,gg)){hG.wxVkey=1
var c8=_mz(z,'yoda-slider',['bind:sliderEvent',30,'id',1,'title',2],[],e,s,gg)
_(hG,c8)
}
_ic(x[3],e_,x[0],e,s,r,gg);
cF.wxXCkey=1
cF.wxXCkey=3
hG.wxXCkey=1
hG.wxXCkey=3
oD.pop()
oD.pop()
fE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/pgc/index.wxml'] = [$gwx35_XC_0, './pages/pgc/index.wxml'];else __wxAppCode__['pages/pgc/index.wxml'] = $gwx35_XC_0( './pages/pgc/index.wxml' );
	;__wxRoute = "pages/pgc/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/pgc/index.js";define("pages/pgc/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function r(i,n){try{var o=e[i](n),s=o.value}catch(t){return void a(t)}if(!o.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},a=require("../../scripts/md5"),r=require("../../scripts/user-task/utils").userTask,i=require("../../scripts/videoCount").videoCount,n=getApp();n.MoviePage({data:{isLogin:!1,videoEnd:!1,videoId:null,video:{},movie:{},userModel:{},pgcList:[],totalPgcNum:0,starDynamics:!1,isWifi:!1,starDynamicsData:{startX:111,startY:457,num:0},isLongTab:!1,exception:{type:0},loading:!0,ranNum:["o1","red2","f1","g4","b5","y6","f4","g3","red5"],hasRelated:!1,simpleStar:!1,currentTime:0,playTimer:null,endHeight:0},val_cid:"c_movie_77cab80f",onLoad:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var r,i,n,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.videoId,i=e.currentTime,n=void 0===i?0:i,o=e.support,s=e.from,a.val_val={custom:{from:s}},t.next=4,require.async("../moviesub/scripts/video-util").catch((function(t){a.reportError(t)}));case 4:return a._util=t.sent,t.next=7,a.setData({videoId:r,currentTime:n});case 7:a.initData(),o&&a.stats("view","b_movie_3jwpx9ph_mv",{video_id:r,custom:{type:"friends",support:o,source:"card"}}),"pgc"!==s&&a.stats("view","b_c5o0hije",{productid:r,index:"",custom:{id:r,channel:"",style:"video"}}),a.getVideoMaxHeight();case 11:case"end":return t.stop()}}),t,a)})))()},onShow:function(){n.$user.token&&this.setData({isLogin:!0})},getVideoMaxHeight:function(){var t=n.systemInfoSync(),e=(t.windowWidth,n.px2rpx(t.statusBarHeight)+86),a=n.px2rpx(t.screenHeight),r=Math.floor(2*(a-e)/3);this.VideoMaxHeight=r},onPageScroll:function(t){t.scrollTop>200&&!this.data.hasRelated&&this.setData({hasRelated:!0})},playVideo:function(){var t=this.data.videoId;n.get("_pgc_hadAlertNetworkType")||this.getNetworkType(),this.initPlayTimer(),r.playMovie(t),this.stats("b_movie_ddm07nt2_mc",{video_id:t})},timeUpdate:function(t){var e=t.detail,a=e.currentTime,r=e.duration,i=this.data.video;i.currentTime=a,i.duration=r},initPlayTimer:function(){var t=this.data.video,e=t.playTime,a=void 0===e?0:e;this.data.playTimer=setInterval((function(){a++,t.playTime=a}),1e3)},clearPlayTimer:function(){clearTimeout(this.data.playTimer)},commitStats:function(){var t=this.data,e=t.video,a=t.videoId;if(e){var r=e.currentTime,i=e.duration,o=e.playTime,s=r?Math.round(r):0,c=i?Math.round(i):0,u=o?Math.round(o):0,d=Math.floor(100*(u/c).toFixed(2)),p=d>90;if(u>0){var h={user_id:n.$user.userId,trailer_play_time:s,trailer_time:c,custom:{id:a,elapsed:u,percent:d,finished:p,channel:n.channelId,autoplay:1,video_id:a}};this.stats("view","b_movie_8cskscyn_mv",h),this.stats("b_movie_klozqs7n_mc",h)}}},getNetworkType:function(){var t=this,e=this;wx.getNetworkType({success:function(a){"wifi"!=a.networkType.toLowerCase()&&(e.pauseVideo(),wx.showModal({title:"网络提示",content:"当前正在使用移动网络，继续播放将消耗流量。",confirmText:"继续播放",cancelText:"取消播放",confirmColor:"my"==n.$theme?"#333":"#02BB00",success:function(a){a.confirm&&(n.set("_pgc_hadAlertNetworkType","hadAlertNetworkType"),e.goonVideo(),t.setData({isWifi:!0},(function(){setTimeout((function(){t.setData({isWifi:!1})}),1e3)})))}}))}})},pauseVideo:function(){var t=this.data.videoId;r.pauseMovie(2,t),wx.createVideoContext("pgcVideo").pause(),this.clearPlayTimer()},goonVideo:function(){this.data.videoId,wx.createVideoContext("pgcVideo").play()},onRedirect:function(t){var e=this.data.videoId,a=t.currentTarget.dataset.url;this.setTag("movie",{c_movie_77cab80f:{bid:"b_fb4li6os",index:"",productid:e,type:"video",id:e,channel:"",style:""}}),this.stats("b_fb4li6os",{productid:e,index:"",type:"video",custom:{id:e,channel:"",style:""}}),n.goto(a,!0)},onUnload:function(){this.clearPlayTimer(),this.commitStats()},setVideoInfo:function(t){var e,a=n.px2rpx(t.width),r=n.px2rpx(t.height),i=t.height>t.width,o={width:a,isVertical:i,height:e=i?r>this.VideoMaxHeight?this.VideoMaxHeight:r:n.px2rpx(225),fixedHeight:e};this.setData({videoInfo:o})},initData:function(){var t=this,e=this.data.videoId;this.fetchData(e).then((function(e){e.id&&(t.setData({loading:!1,exception:{type:0}}),t.setVideoData(e),t.getRelate(e.id).then((function(e){var a=e.pgcList.length;if(0!==a){var r=e.pgcList.slice(0,5),i=t.formatPgcList(r);t.setData({pgcList:i,totalPgcNum:a})}else t.setData({totalPgcNum:a})})),t.plusPlayNum(t.data.videoId))})).catch((function(e){t.handleDataError(e)}))},handleDataError:function(t){this.setData({exception:{type:2}}),this.reportError(t)},setVideoData:function(a){var r=this;return t(regeneratorRuntime.mark((function t(){var i,o,s,c,u,d,p,h,v,l,m,f,g;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i=a.url,o=a.isApprove,s=a.approve,c=a.shareTitle,u=a.tl,d=a.count,p=a.created,h=a.img,a.id,p=r._util.createData(p),v=r._util.numFormat(s),d=r._util.playFromt(d),c=c.length<23?c:c.slice(0,23)+"...",l=n.img(h,{w:417,h:334}),m={url:i,isApprove:o,approve:s,shareTitle:c,shareIcon:l,tl:u,count:d,created:p,approveShow:v},f=a.userModel,a.userModel&&(f.avatarUrl=n.img(f.avatarUrl||"https://p1.meituan.net/movie/6b3fe8f3f33fd60748feac641671bb579696.png",68,68)),g={},a.movie&&(g=e({},a.movie,{id:a.movieId})),r.setVideoInfo(a),r.setData({video:m,movie:g,userModel:f});case 13:case"end":return t.stop()}}),t,r)})))()},getRelate:function(t){var e=this;return n.request().get("/mmdb/pgc/video/related.json").header({"content-type":"application/json;charset=utf-8",channelId:n.channelId}).query({videoId:t}).host("api").end().then((function(t){if(200===t.statusCode)return t.body.data})).catch((function(t){e.reportError(t)}))},fetchData:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",n.request().get("/mmdb/movie/video/feed/"+e+".json").header({"content-type":"application/json;charset=utf-8",token:n.$user.token,channelId:n.channelId}).query({}).host("api").end().then((function(t){if(200===t.statusCode)return t.body.data})).catch((function(t){a.reportError(t)})));case 1:case"end":return t.stop()}}),t,a)})))()},getpgcVideo:function(){return this.pgcVideo||(this.pgcVideo=wx.createVideoContext("pgcVideo")),this.pgcVideo},videoReplay:function(){var t=this.data.videoId;this.setTag("movie",{c_movie_77cab80f:{bid:"b_fb4li6os",index:"",productid:t,type:"video",id:t,channel:"",style:""}}),this.stats("b_fb4li6os",{productid:t,index:"",type:"video",custom:{id:t,channel:"",style:""}}),this.getpgcVideo().play(),this.setData({videoEnd:!1}),this.plusPlayNum(this.data.videoId)},plusPlayNum:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:i({videoId:e,type:2}).then().catch((function(t){a.reportError(t)}));case 2:case"end":return t.stop()}}),t,a)})))()},starVideo:function(a){var r=this;return t(regeneratorRuntime.mark((function i(){var o,s,c,u;return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return o=r.data.video.isApprove,s=a.touches[0].clientX,c=a.touches[0].clientY,u=e({},r.data.starDynamicsData,{startX:s,startY:c}),i.next=6,r.setData({starDynamicsData:u});case 6:n.checkLogin({warn:"点赞请先登录",ignoreLogin:!0,success:function(){var a=t(regeneratorRuntime.mark((function t(){var a;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r.setData({isLogin:!0}),!r.data.isLongTab){t.next=10;break}if(r.setData({isLongTab:!1}),!o){t.next=7;break}return t.abrupt("return");case 7:r.postStar();case 8:t.next=20;break;case 10:if(!o){t.next=17;break}return a=e({},r.data.starDynamicsData,{num:0}),r.setData({starDynamicsData:a}),r.deleteStar(),t.abrupt("return");case 17:r.createAni2(),wx.vibrateShort({}),r.postStar();case 20:case"end":return t.stop()}}),t,r)})));return function(){return a.apply(this,arguments)}}()});case 7:case"end":return i.stop()}}),i,r)})))()},postStar:function(){var a=this;return t(regeneratorRuntime.mark((function t(){var r,i,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data.video.isApprove,i=a.data.video.approve+1,o=a._util.numFormat(i),a.setData({video:Object.assign(a.data.video,{isApprove:!r,approve:i,approveShow:o})}),t.next=6,a.prepareCommonParam();case 6:return s=t.sent,c=e({},s,{videoId:parseInt(a.data.videoId)}),t.abrupt("return",n.request().post("/review/pgc/video/approve.json").header({"content-type":"application/x-www-form-urlencoded"}).send(c).host("api").end().then().catch((function(t){a.reportError(t)})));case 9:case"end":return t.stop()}}),t,a)})))()},deleteStar:function(){var a=this;return t(regeneratorRuntime.mark((function t(){var r,i,o,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=a.data.video.isApprove,i=(i=a.data.video.approve)>1?i-1:0,o=a._util.numFormat(i),a.setData({video:Object.assign(a.data.video,{isApprove:!r,approve:i,approveShow:o})}),t.next=7,a.prepareCommonParam();case 7:return s=t.sent,c=e({},s,{videoId:parseInt(a.data.videoId)}),t.abrupt("return",n.request().delete("/review/pgc/video/approve.json").query(c).host("api").end().then().catch((function(t){a.reportError(t)})));case 10:case"end":return t.stop()}}),t,a)})))()},touchEnd:function(){this.data.starDynamics&&this.setData({starDynamics:!1,isLongTab:!0})},longTabStar:function(a){var r=this;return t(regeneratorRuntime.mark((function i(){return regeneratorRuntime.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:n.checkLogin({warn:"添加想看前请先登录",ignoreLogin:!0,success:function(){var i=t(regeneratorRuntime.mark((function t(){var i,n,o,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=a.touches[0].clientX,n=a.touches[0].clientY,o=e({},r.data.starDynamicsData,{startX:i,startY:n}),t.next=5,r.setData({starDynamicsData:o,starDynamics:!0});case 5:s=setInterval((function(){wx.vibrateShort({}),r.data.starDynamics?(r.data.starDynamicsData.num<999?o=e({},r.data.starDynamicsData,{num:r.data.starDynamicsData.num+1}):(o=e({},r.data.starDynamicsData,{num:"999+"}),clearInterval(s)),r.setData({starDynamicsData:o})):clearInterval(s)}),100);case 6:case"end":return t.stop()}}),t,r)})));return function(){return i.apply(this,arguments)}}()});case 1:case"end":return i.stop()}}),i,r)})))()},formatPgcList:function(t){var e=this;return t.forEach((function(t){var a=t.images&&t.images[0]&&t.images[0].url;if(t.dur=0===t.dur?"":e._util.playDur(t.dur),t.isVertical=!!(t.height&&t.width&&t.height>t.width),t.posterUrl=e.cutPoster(a),t.isVertical){var r=156*(t.width/t.height);t.verticalImg=n.img(a,{w:r,h:156})}t.user&&t.user.avatarurl&&(t.userAvatar=n.img(t.user.avatarurl,28,28))})),t},toLoadMore:function(){var t=this;this.getRelate(this.data.videoId).then((function(e){var a=e.pgcList,r=t.formatPgcList(a);t.setData({pgcList:r})}))},onShareAppMessage:function(){var t=this.data,e=t.videoId,a=t.userModel.id,r="/pages/pgc/index?videoId="+e+"&support=3";r="pages/movie/index?"+n.shareParams({redirect:r});var i=this.data.video.shareTitle,o=this.data.video.shareIcon;return this.stats("b_movie_8sft1xlo_mc",{video_id:e}),{path:r,title:i,imageUrl:o,reportParams:{shareType:1,contentId:e,ownerUserId:a}}},endedVideo:function(){this.getpgcVideo().exitFullScreen(),this.setData({videoEnd:!0,endHeight:this.data.videoInfo.height})},doNoting:function(){},prepareCommonParam:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var r,i,n,o,s,c,u,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=getApp(),i=r.$user.token,n=Date.now(),o=r.channelId,s=Math.floor(96*Math.random()+5),c=a("method=GET&token="+i+"&timestamp="+n+"&User-Agent=wxapp&index="+s+"&channelId="+o+"&key=A01EF823D2BAD0C3ABBF72DCD9EA3DBA"),u=void 0,t.next=10,r.getFingerprint().then((function(t){u=t}));case 10:return d={token:i,sign:c,ci:r.$location.city?r.$location.city.id:1,clientType:"wechat_small_program",channelId:o,uuid:r.$uuidV2,wechatFingerprint:u,version_name:r.version||"wallet-v1.0.0"},t.abrupt("return",d);case 12:case"end":return t.stop()}}),t,e)})))()},createAni2:function(){for(var t=this,e=[],a=["red","b","f","g","y","o"],r=0;r<9;r++)e.push(""+a[Math.floor(6*Math.random())]+(Math.floor(6*Math.random())+1));this.setData({simpleStar:!0,ranNum:e},(function(){setTimeout((function(){t.setData({simpleStar:!1})}),500)}))},cutPoster:function(t){return t?n.img(t,204,156):""},pageScroll:function(t){var e=t.detail.scrollTop,a=this.data.videoInfo,r=a.isVertical,i=a.height,o=a.fixedHeight,s=n.px2rpx(225);if(r){var c=s;i>=s&&i<=this.VideoMaxHeight&&(c=o-n.px2rpx(e)),c<=s&&(c=s),c>this.VideoMaxHeight&&(c=this.VideoMaxHeight),c!==i&&c<=this.VideoMaxHeight&&this.setData(function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},"videoInfo.height",c))}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/pgc/index.js'});require("pages/pgc/index.js");