$gwx45_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_0 || [];
function gz$gwx45_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'market-container'])
Z([a,[3,'background-color: '],[[6],[[7],[3,'marketData']],[3,'bgColor']]])
Z([[10],[[7],[3,'marketData']]])
Z([3,'poster'])
Z([3,'onVideoPlay'])
Z([3,'90'])
Z([3,'marketvideo'])
Z([[7],[3,'marketData']])
Z([3,'1'])
Z([3,'true'])
Z(z[6])
Z([[9],[[8],'video',[[6],[[7],[3,'marketData']],[3,'video']]],[[8],'videoBg',[[6],[[7],[3,'marketData']],[3,'videoBgImg']]]])
Z([[9],[[10],[[7],[3,'marketData']]],[[8],'numArr',[[7],[3,'numArr']]]])
Z([3,'wishScroll'])
Z(z[4])
Z([[6],[[7],[3,'marketData']],[3,'showModules']])
Z([3,'contentModule'])
Z(z[7])
Z([[6],[[7],[3,'marketData']],[3,'gifUrl']])
Z([3,'onGifDone'])
Z(z[18])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_0=true;
var x=['./pages/marketing/index.wxml','./../../components/market/_poster.wxml','./../../components/market/_wish.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_0_1()
var oB=e_[x[0]].i
var xC=e_[x[0]].j
_ai(oB,x[1],e_,x[0],1,1)
_ai(oB,x[2],e_,x[0],1,55)
var oD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var cF=_v()
_(oD,cF)
var hG=_oz(z,3,e,s,gg)
var oH=_gd(x[0],hG,e_,d_)
if(oH){
var cI=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
cF.wxXCkey=3
oH(cI,cI,cF,gg)
gg.f=cur_globalf
}
else _w(hG,x[0],1,199)
var oJ=_mz(z,'playVideo',['bind:videoplay',4,'direction',1,'id',2,'marketData',3,'region',4,'showFullBtn',5,'type',6,'videoData',7],[],e,s,gg)
_(oD,oJ)
var lK=_v()
_(oD,lK)
var aL=_oz(z,13,e,s,gg)
var tM=_gd(x[0],aL,e_,d_)
if(tM){
var eN=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
lK.wxXCkey=3
tM(eN,eN,lK,gg)
gg.f=cur_globalf
}
else _w(aL,x[0],1,476)
var bO=_mz(z,'contentModule',['bind:videoplay',14,'contentModule',1,'id',2,'marketData',3],[],e,s,gg)
_(oD,bO)
var fE=_v()
_(oD,fE)
if(_oz(z,18,e,s,gg)){fE.wxVkey=1
var oP=_mz(z,'preGif',['bind:gifdone',19,'gifUrl',1],[],e,s,gg)
_(fE,oP)
}
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oD)
var xQ=_n('loading')
_rz(z,xQ,'visible',21,e,s,gg)
_(r,xQ)
var oR=_mz(z,'exception',['bindrefresh',22,'type',1,'visible',2],[],e,s,gg)
_(r,oR)
_ic(x[3],e_,x[0],e,s,r,gg);
oB.pop()
oB.pop()
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/index.wxml'] = [$gwx45_XC_0, './pages/marketing/index.wxml'];else __wxAppCode__['pages/marketing/index.wxml'] = $gwx45_XC_0( './pages/marketing/index.wxml' );
	;__wxRoute = "pages/marketing/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/index.js";define("pages/marketing/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,i){return e in t?Object.defineProperty(t,e,{value:i,enumerable:!0,configurable:!0,writable:!0}):t[e]=i,t}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var a in i)Object.prototype.hasOwnProperty.call(i,a)&&(t[a]=i[a])}return t},i=require("./../../scripts/moviemarket"),a=require("../../components/market/_constant"),o=require("../../scripts/movie"),r=getApp();r.MoviePage({val_cid:"c_movie_ds4eqk3u",data:{status:a.PAGE_STATUS.loading,numArr:[0,1,2,3,4,5,6,7,8,9],marketData:null},onLoad:function(t){var e=this,i=t.movieMarketId;this.marketVideo=this.selectComponent("#marketvideo"),this.contentModule=this.selectComponent("#contentModule"),this.from_ad=t.gdt_vid,r.checkLogin((function(){e.initData(i),e.initTimer()}),(function(){r.goto("/pages/movie/index")}))},onShow:function(){this.data.marketData&&this.initTimer()},onHide:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},initTimer:function(){var t=this;this.timer||(this.timer=setInterval((function(){t.refreshWish()}),6e4))},refreshWish:function(){var e=this,i=this.data.marketData;i&&r.request().get("/review/realtime/data.json").query({movieId:r.getPropSafely("movie.movieId",i,"")}).host("api").end().then((function(t){return t.body})).then((function(a){var o=a.data;if(a.success&&o&&o.wish&&o.wish!==i.wishNum){var r,n=o.wish.toString().split("");i.wishNum=o.wish,i.wishArr=n,e.setData((t(r={},"marketData.wishNum",o.wish),t(r,"marketData.wishArr",n),r))}})).catch((function(t){e.reportError(t)}))},changeStatus:function(t){this.setData({status:t})},initData:function(t){var o=this;i.Api.getMarketData(t).then((function(n){var s=n.success,m=n.data,h=e({},m);s?(h.headImg=i.Util.formatImg(h.headImg),h.gifImgUrl=i.Util.formatImg(h.gifImgUrl||""),h.wishNum=h.movie.wishNum,h.wishArr=h.movie.wishNum.toString().split(""),h.wishImg=0===r.getPropSafely("movie.myWishStatus",h,0)?a.WISH_IMGS[2]:a.WISH_IMGS[3],h.labInfo={activity_id:t,movie_id:r.getPropSafely("movie.movieId",h,""),activity_name:r.getPropSafely("movie.movieName",h,""),channelName:""},h.from_ad=o.from_ad,h.marketType="external",wx.setNavigationBarTitle({title:h.title||"电影营销活动"}),h.showModules=r.getPropSafely("showModules.length",h,0)&&h.showModules.filter((function(t){if(3!==t.type||3===t.type&&!o.firstContentPreivew)return 3===t.type&&(o.firstContentPreivew=!0),t})),o.setData({movieMarketId:t,marketData:h},(function(){o.changeStatus(a.PAGE_STATUS.success),o.initVideoPlay()}))):o.changeStatus(a.PAGE_STATUS.page_err)})).catch((function(t){var e="networkError"===t.errType?a.PAGE_STATUS.net_err:a.PAGE_STATUS.page_err;o.changeStatus(e),o.reportError(t)}))},toBuy:function(){var e=this.data,i=e.marketData,a=e.movieMarketId,o=i.movie.movieId;this.reportAd(),this.stats("b_movie_l8sfq92x_mc",{type:"buy",movie_id:o});var n=r.page().val_cid;this.setTag("movie",t({},n,{bid:"b_movie_l8sfq92x_mc",utm_source:"txggyx",movie_id:o,movieMarketId:a})),r.goto("/pages/cinemasub/movie?movieId="+o)},wish:function(){var t=this,e=this.data.marketData,i=e.movie,n=(e.labInfo,e.from_ad),s=e.wishNum,m=i.myWishStatus?"delete":"post",h="delete"===m?1:0;r.checkLogin({success:function(){(0,o.movieWish)({method:m,movieId:i.movieId,bid:"b_movie_l8sfq92x_mc"}).then((function(o){o&&(s=h?--s:++s,e.movie.myWishStatus=h?0:1,e.wishNum=s,e.wishArr=s.toString().split(""),e.wishImg=h?a.WISH_IMGS[2]:a.WISH_IMGS[0],t.setData({marketData:e},(function(){h||setTimeout((function(){t.setData({"marketData.wishImg":a.WISH_IMGS[1]},(function(){t.setData({"marketData.wishImg":a.WISH_IMGS[3]})}),600)}),2e3)})),wx.showToast({title:"delete"===m?"已取消想看":"已想看",icon:"none"}),h||(n&&t.reportAd(),t.stats("b_movie_l8sfq92x_mc",{type:"want",movie_id:i.movieId,custom:{region:1}})))})).catch((function(e){t.reportError(e)}))}})},toAdUrl:function(){var t=this.data.marketData.cusButtonUrl;r.goto(t)},reportAd:function(){var t=this;r.request().get("/wechat/wxapp/reportAd").end().catch((function(e){t.reportError(e.message)}))},onGifDone:function(){this.initVideoPlay(!0)},initVideoPlay:function(t){this.data.marketData.gifUrl&&!t||this.marketVideo.handlerPlay()},onVideoPlay:function(t){var e=t.detail.type;"contentvideo"===e?this.marketVideo&&this.marketVideo.handlerPause():"marketvideo"===e&&this.contentModule&&this.contentModule.handlerPause()},onShareAppMessage:function(){var t=this.data.marketData.share,e=void 0===t?{}:t,i=e.image,a=void 0===i?"":i,o=e.title;return{title:void 0===o?"":o,path:"/pages/marketing/index?movieMarketId="+this.data.movieMarketId,imageUrl:a}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/marketing/index.js'});require("pages/marketing/index.js");