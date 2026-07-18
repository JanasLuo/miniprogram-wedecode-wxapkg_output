$gwx25_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_6 || [];
function gz$gwx25_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'imageHeight']])
Z([[7],[3,'shareImage']])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_6=true;
var x=['./pages/commentsub/topic-list-share.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_6_1()
var hQE=e_[x[0]].j
var oRE=_v()
_(r,oRE)
if(_oz(z,0,e,s,gg)){oRE.wxVkey=1
var cSE=_v()
_(oRE,cSE)
if(_oz(z,1,e,s,gg)){cSE.wxVkey=1
}
cSE.wxXCkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
oRE.wxXCkey=1
hQE.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/topic-list-share.wxml'] = [$gwx25_XC_6, './pages/commentsub/topic-list-share.wxml'];else __wxAppCode__['pages/commentsub/topic-list-share.wxml'] = $gwx25_XC_6( './pages/commentsub/topic-list-share.wxml' );
	;__wxRoute = "pages/commentsub/topic-list-share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/topic-list-share.js";define("pages/commentsub/topic-list-share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,n){return function r(o,i){try{var a=e[o](i),s=a.value}catch(t){return void n(t)}if(!a.done)return Promise.resolve(s).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(s)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},n=function(t,e){if(Array.isArray(t))return t;if(Symbol.iterator in Object(t))return function(t,e){var n=[],r=!0,o=!1,i=void 0;try{for(var a,s=t[Symbol.iterator]();!(r=(a=s.next()).done)&&(n.push(a.value),!e||n.length!==e);r=!0);}catch(t){o=!0,i=t}finally{try{!r&&s.return&&s.return()}finally{if(o)throw i}}return n}(t,e);throw new TypeError("Invalid attempt to destructure non-iterable instance")},r=require("../../scripts/wxacode-unlimit"),o=getApp(),i=require("../movie/scripts/comment").numberFormat,a=require("./static/_constant").MOVIE_PHOTO,s=require("./scripts/topic"),c=s.hotList,u=s.movieInfo,h=s.hotListFormat,m=require("./static/_topic_list").getShareImage;o.MoviePage({val_cid:"c_movie_ksw9ji99",data:{hasAuth:!1},initData:function(){var t=this,r=this.options.movieId;r&&Promise.all([this.getMovieInfo(r),this.getHotList(r),this.getQrcode(r)]).then((function(r){var i=n(r,3),a=i[0],s=i[1],c=i[2],u=a.img,h=o.img(u,{w:96,h:134}),m=e({},a,s,{posterUrl:h,qrCode:c});t.setData(m),t.drawImage(m)}))},onShareAppMessage:function(t){var e=this.data,n="有"+e.commentCount+"个话题正在【猫眼热议】讨论中",r={movie_id:e.id,custom:{type:"system"}};this.stats("b_u4f6iixo",r);var i="/pages/commentsub/topic-list-share?"+o.shareParams(this.options);return{title:n,path:"pages/movie/index?redirect="+(i=encodeURIComponent(i))}},onLoad:function(t){wx.showLoading({title:"正在生成评论"}),this.options=t,this.initData()},getMovieInfo:function(t){var e=this;return u(t).then((function(t){if(t.success)return t.data})).catch((function(t){e.handleError(t)}))},getHotList:function(t){var n=this;return c(t).then((function(t){var n=t.data,r=n.moviePhoto,s=n.topicList,c=void 0===s?[]:s,u=n.commentCount,m=h(c);u=i(u);var f=o.img(r,750,212)||a,p=o.img(r,750,1200);return e({},t.data,{topicList:m,topicBg:f,topicBlurBg:p,commentCount:u})})).catch((function(t){n.handleError(t)}))},getQrcode:function(t){return(0,r.getWxcode)({pageurl:"/pages/commentsub/topic-list",scene:{movieId:t,lstype:"qr"},width:130}).then((function(t){return t}))},drawImage:function(e){var n=this;return t(regeneratorRuntime.mark((function r(){var i,a,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:i=m(e),a=i.drawData,s=a.height,o.generateImage(i).then(function(){var e=t(regeneratorRuntime.mark((function t(e){var r;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.downloadPromise(e);case 2:if(!(r=t.sent)){t.next=8;break}n.setData({shareImage:r,imageHeight:s}),wx.hideLoading(),t.next=9;break;case 8:throw new Error("评论页图生成失败");case 9:case"end":return t.stop()}}),t,n)})));return function(t){return e.apply(this,arguments)}}()).catch((function(t){n.reportError(t)}));case 4:case"end":return r.stop()}}),r,n)})))()},downloadPromise:function(t){return new Promise((function(e,n){/^((http|wxfile):\/\/tmp)/.test(t)?e(t):wx.downloadFile({url:t.replace(/^(http:\/\/)/,"https://"),success:function(t){e(t.tempFilePath)},fail:function(t){n(t)}})}))},saveShareImg:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var n,r,i,a,s,c,u,h,f;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n=e).data.needCheckAuth){t.next=4;break}return n.toast("您未授权保存到相册，请开启授权～"),t.abrupt("return");case 4:return wx.showLoading({title:"分享图生成中..."}),r=m(n.data,!0),t.next=8,o.generateImage(r);case 8:return i=t.sent,t.next=11,e.downloadPromise(i);case 11:a=t.sent,o.saveImageToPhotosAlbum({filePath:a,reportParams:n.getReportShareParams(),success:function(t){n.toast("已保存到你的相册，快去分享吧!")},fail:function(t){n.toast("保存分享图失败，请稍后重试")},complete:function(){wx.hideLoading()}}),s=e.options,c=s.movieId,u=s.topicId,h=s.commentId,f=void 0===h?"":h,e.stats("b_movie_n24lhrao_mc",{movie_id:c,topic_id:u,custom:{commentId:f}});case 15:case"end":return t.stop()}}),t,e)})))()},getReportShareParams:function(){return this.options},openSettingCallback:function(){var t=void 0;wx.getSetting({success:function(e){e.authSetting["scope.writePhotosAlbum"]?t.setData({needCheckAuth:!1}):wx.authorize({scope:"scope.writePhotosAlbum",success:function(){t.setData({needCheckAuth:!1})},fail:function(){t.toast("需手动打开保存到相册授权才可生成朋友圈分享图～"),t.setData({needCheckAuth:!0})}})}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/commentsub/topic-list-share.js'});require("pages/commentsub/topic-list-share.js");