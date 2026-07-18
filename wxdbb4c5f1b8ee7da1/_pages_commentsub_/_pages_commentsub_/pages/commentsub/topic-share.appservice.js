$gwx25_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_7 || [];
function gz$gwx25_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imageHeight']])
Z([[7],[3,'shareImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_7=true;
var x=['./pages/commentsub/topic-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_7_1()
var lUE=e_[x[0]].j
var aVE=_v()
_(r,aVE)
if(_oz(z,0,e,s,gg)){aVE.wxVkey=1
var tWE=_v()
_(aVE,tWE)
if(_oz(z,1,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
aVE.wxXCkey=1
lUE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/topic-share.wxml'] = [$gwx25_XC_7, './pages/commentsub/topic-share.wxml'];else __wxAppCode__['pages/commentsub/topic-share.wxml'] = $gwx25_XC_7( './pages/commentsub/topic-share.wxml' );
	;__wxRoute = "pages/commentsub/topic-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/topic-share.js";define("pages/commentsub/topic-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function n(i,r){try{var a=e[i](r),s=a.value}catch(t){return void o(t)}if(!a.done)return Promise.resolve(s).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var n in o)Object.prototype.hasOwnProperty.call(o,n)&&(t[n]=o[n])}return t},o=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var o=[],n=!0,i=!1,r=void 0;try{for(var a,s=t[Symbol.iterator]();!(n=(a=s.next()).done)&&(o.push(a.value),!e||o.length!==e);n=!0);}catch(t){i=!0,r=t}finally{try{!n&&s.return&&s.return()}finally{if(i)throw r}}return o}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},n=require("../../scripts/wxacode-unlimit"),i=function(t){if(t&&t.__esModule)return t;var e={};if(null!=t)for(var o in t)Object.prototype.hasOwnProperty.call(t,o)&&(e[o]=t[o]);return e.default=t,e}(require("../movie/scripts/comment")),r=getApp(),a=require("../movie/scripts/comment"),s=a.formatTagNumber,c=a.numberFormat,m=require("../movie/_comment").formatComments,u=require("../../scripts/movie").topic_layered,d=require("../../scripts/icons"),p=require("./static/_constant"),h=p.DRAW_TYPE,v=p.MOVIE_PHOTO,f=p.UGC_TYPE,l=require("./static/_common"),g=l.cutstr,I=l.get2RowsList,w=l.getContentTextList,y=require("./static/_layout").getTopicShare,x=require("./scripts/topic").movieInfo;r.MoviePage({val_cid:"c_movie_a5j1b3ih",data:{hasAuth:!1},initData:function(){var t=this.options.type,e=void 0===t?h.Info:t;parseInt(e)==h.Info?this.getCommentInfo(this.options):this.getCommentList(this.options)},getTopic:function(t){var e=this,o=t.movieId,n=t.topicId;return r.request().get("/review/topic/topic.json").header({token:r.$user.token}).query({topicId:n,movieId:o}).host("api").end().then((function(t){var o=t.body.data,n=void 0===o?{}:o,i=e.options.type,a=void 0===i?h.Info:i,m=n.topicName,u=n.viewcount,d=n.count,p=n.vote,f=n.showVote,l=void 0!==f&&f,I=n.moviePhoto;m=g(m,28),d=s(d),u=u&&u>0?c(u)+"次浏览":"",p&&p.title&&(p.title=g(p.title,33)),p&&p.number&&(p.number=c(p.number)),p&&(p.showVote=l),I||(I=v);var w=r.img(I,{w:690,h:358}),y=r.img(I,{w:750,h:1200});return{vote:p,moviePhoto:r.img(n.moviePhoto),topicName:m,total:d,viewcount:u,type:parseInt(a),topicBg:w,topicBlurBg:y}}))},getCommentsList:function(t){var e=this,o=t.movieId,n=t.topicId;return u({movieId:o,userId:r.$user.userId,topicId:n,ts:0,offset:0,limit:10,truncatedText:!0}).then((function(t){var e=t.data,o=e.hotComments,n=void 0===o?[]:o,i=e.myComment,r=void 0===i?null:i;return n=m(n),r&&(r=m(r)),{hotComments:n,myComment:r}})).catch((function(t){e.data&&e.data.comments&&e.data.comments.length?e.handleError(t):e.handleError(t,"page")}))},getCommentInfo:function(t){var n=this,r=t.movieId,a=t.topicId,s=t.commentId,c=t.ugcType;r&&a&&Promise.all([this.getTopic({movieId:r,topicId:a}),this.getQrcode({movieId:r,topicId:a,commentId:s,ugcType:c}),this.getMovie(r),i.getComment(s,a,c)]).then((function(t){var i=o(t,4),r=i[0],a=i[1],s=i[2],c=i[3].data||{};c=m(c),c=n.fixComment(c,!0);var u=e({qrCode:a},s,r,c);n.setData(u),n.drawImage(u)}))},fixComment:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},e=arguments.length>1&&void 0!==arguments[1]&&arguments[1],o=t.nick,n=t.content,i=t.avatarUrl,a=t.userId,c=void 0===a?"":a,m=t.userLevel,u=t.replyCount,p=void 0===u?"":u,h=t.upCount,v=t.showVote,f=void 0!==v&&v,l=t.commentVoteInfo,y=t.imax,x=t.extInfo,C=d.levelNums["lv"+m+"-blackfont"];p<=0&&(p=""),h<=0&&(h=""),p&&p>0&&(p=s(p)),h&&h>0&&(h=s(h)),o&&(o=g(o,13)),n=n.replace(new RegExp("&ensp;","g")," ");var b=e?w(n):I(n),P=b.length,_=f&&l&&l.id>0,T=202;return 1===P?T=_?216:164:2===P&&_&&(T=252),{nick:o,content:n,avatarUrl:i,userLevel:m,levelUrl:C,replyCount:p,upCount:h,isMyComment:c===r.getPropSafely("$user.userId",r,""),showMyVote:_,commentVoteInfo:l,textList:b,location:{splitHeihgt:24,itemHeight:T},imaxUrl:y&&x&&x.imaxUrl?x.imaxUrl:""}},getCommentList:function(t){var n=this,i=t.movieId,r=t.topicId,a=t.ugcType;i&&r&&Promise.all([this.getTopic({movieId:i,topicId:r}),this.getQrcode({movieId:i,topicId:r,ugcType:a}),this.getMovie(i),this.getCommentsList({movieId:i,topicId:r})]).then((function(t){var i=o(t,4),a=i[0],s=i[1],c=i[2],m=i[3],u=m.hotComments,d=m.myComment,p=n.mergeCommentList({topic:a,hotComments:u,topicId:r,myComment:d}),h=e({qrCode:s,list:p},c,a);n.setData(h),n.drawImage(h)}))},mergeCommentList:function(t){var e=this,o=t.hotComments,n=t.myComment,i=[],r=(n||{}).id,a=void 0===r?0:r;return n&&a&&n.content&&i.push(this.fixComment(n)),o.map((function(t){if(t.content&&a!==t.id){var o=e.fixComment(t);i.push(o)}})),i},onShareAppMessage:function(t){var e=this.options,o=e.movieId,n=e.topicId,i=e.topicName,a=e.type,s=e.commentId,c=void 0===s?-1:s,m=e.ugcType,u=void 0===m?11:m,d="嘿～我发现个话题很有意思，分享给你看看";parseInt(a)==h.Info&&(d="#"+i+"#"+this.data.content);var p={movie_id:o,topic_id:n,type:f[u],custom:{commentId:c,type:"system"}};this.stats("b_u4f6iixo",p);var v="/pages/commentsub/topic-share?"+r.shareParams(this.options);return{title:d,path:"pages/movie/index?redirect="+(v=encodeURIComponent(v))}},onLoad:function(t){wx.showLoading({title:"正在生成评论"}),this.options=t,this.initData()},getMovie:function(t){return x(t).then((function(t){var o=t.data,n=o.img,i=o.wish,a=o.sc,s=o.nm,c=(o.seecount,function(t,e){var o={};for(var n in t)e.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(t,n)&&(o[n]=t[n]);return o}(o,["img","wish","sc","nm","seecount"])),m=r.img(n,{w:96,h:134});return a&&(a=Number(a).toFixed(1)),e({},c,{wish:i,sc:a,posterUrl:m,movieName:s})}))},getQrcode:function(t){var e=t.movieId,o=t.topicId,i=t.commentId,r=void 0===i?"":i,a=t.ugcType,s=void 0===a?"":a;return(0,n.getWxcode)({pageurl:"/pages/commentsub/topic",scene:{movieId:e,topicId:o,commentId:r,ugcType:s,lstype:"qr"},width:130}).then((function(t){return t}))},drawImage:function(e){var o=this;return t(regeneratorRuntime.mark((function n(){var i,a,s;return regeneratorRuntime.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:i=y(e),a=i.drawData,s=a.height,r.generateImage(i).then(function(){var e=t(regeneratorRuntime.mark((function t(e){var n;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.downloadPromise(e);case 2:if(!(n=t.sent)){t.next=8;break}o.setData({shareImage:n,imageHeight:s}),wx.hideLoading(),t.next=9;break;case 8:throw new Error("评论页图生成失败");case 9:case"end":return t.stop()}}),t,o)})));return function(t){return e.apply(this,arguments)}}()).catch((function(t){o.reportError(t)}));case 4:case"end":return n.stop()}}),n,o)})))()},downloadPromise:function(t){return new Promise((function(e,o){/^((http|wxfile):\/\/tmp)/.test(t)?e(t):wx.downloadFile({url:t.replace(/^(http:\/\/)/,"https://"),success:function(t){e(t.tempFilePath)},fail:function(t){o(t)}})}))},saveShareImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var o,n,i,a,s,c,m,u,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(o=e).data.needCheckAuth){t.next=4;break}return o.toast("您未授权保存到相册，请开启授权～"),t.abrupt("return");case 4:return wx.showLoading({title:"分享图生成中..."}),n=y(o.data,!0),t.next=8,r.generateImage(n);case 8:return i=t.sent,t.next=11,e.downloadPromise(i);case 11:a=t.sent,r.saveImageToPhotosAlbum({filePath:a,reportParams:o.getReportShareParams(),success:function(t){o.toast("已保存到你的相册，快去分享吧!")},fail:function(t){o.toast("保存分享图失败，请稍后重试")},complete:function(){wx.hideLoading()}}),s=e.options,c=s.movieId,m=s.topicId,u=s.commentId,d=void 0===u?"":u,e.stats("b_movie_n24lhrao_mc",{movie_id:c,topic_id:m,custom:{commentId:d}});case 15:case"end":return t.stop()}}),t,e)})))()},getReportShareParams:function(){return this.options},openSettingCallback:function(){var t=void 0;wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?t.setData({needCheckAuth:!1}):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({needCheckAuth:!1})},fail:function(){t.toast("需手动打开保存到相册授权才可生成朋友圈分享图～"),t.setData({needCheckAuth:!0})}})}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/topic-share.js'});require("pages/commentsub/topic-share.js");