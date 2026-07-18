$gwx24_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_0 || [];
function gz$gwx24_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pageTap'])
Z([3,'write-comment'])
Z([a,[3,'height: '],[[7],[3,'viewHeight']],[3,'rpx']])
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'score-star'])
Z([3,'star'])
Z([[7],[3,'stars']])
Z([3,'index'])
Z([3,'score-star-view'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'starPopupNumber']],[1,1]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[7],[3,'halfScore']],[1,1]]]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'starPopupNumber']],[1,2]],[[2,'==='],[[7],[3,'index']],[[2,'-'],[[7],[3,'halfScore']],[1,1]]]])
Z([3,'doNothing'])
Z([3,'score-popup popup-double'])
Z([3,'popupTap'])
Z([a,[3,'score-popup_view '],[[2,'?:'],[[2,'==='],[[7],[3,'score']],[[2,'-'],[[2,'*'],[[7],[3,'halfScore']],[1,2]],[1,1]]],[1,'popup-double-active'],[1,'']]])
Z([[2,'-'],[[2,'*'],[[7],[3,'halfScore']],[1,2]],[1,1]])
Z([[2,'==='],[[7],[3,'score']],[[2,'-'],[[2,'*'],[[7],[3,'halfScore']],[1,2]],[1,1]]])
Z(z[15])
Z([a,[3,'score-popup_view popup-double_view '],[[2,'?:'],[[2,'==='],[[7],[3,'score']],[[2,'*'],[[7],[3,'halfScore']],[1,2]]],[1,'popup-double-active'],[1,'']]])
Z([[2,'*'],[[7],[3,'halfScore']],[1,2]])
Z([[2,'==='],[[7],[3,'score']],[[2,'*'],[[7],[3,'halfScore']],[1,2]]])
Z([[7],[3,'content']])
Z([[6],[[7],[3,'topicList']],[3,'length']])
Z([[7],[3,'isShowTopicTip']])
Z([[6],[[7],[3,'subtitles']],[3,'length']])
Z([[7],[3,'isSubmitButtonShow']])
Z([3,'quick'])
Z([[7],[3,'isIphone']])
Z([[7],[3,'isShowTip']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'external-pop-slider'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_0=true;
var x=['./pages/reviewsub/review.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_0_1()
var oB=e_[x[0]].j
var oD=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hG=_n('view')
_rz(z,hG,'style',2,e,s,gg)
var oJ=_mz(z,'view',['bindtouchend',3,'bindtouchmove',1,'bindtouchstart',2,'class',3],[],e,s,gg)
var lK=_v()
_(oJ,lK)
var aL=function(eN,tM,bO,gg){
var xQ=_n('view')
_rz(z,xQ,'class',10,eN,tM,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,11,eN,tM,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,12,eN,tM,gg)){fS.wxVkey=1
var cT=_mz(z,'view',['catchtouchend',13,'class',1],[],eN,tM,gg)
var hU=_mz(z,'view',['catchtouchstart',15,'class',1,'data-score',2],[],eN,tM,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,18,eN,tM,gg)){oV.wxVkey=1
}
oV.wxXCkey=1
_(cT,hU)
var cW=_mz(z,'view',['catchtouchstart',19,'class',1,'data-score',2],[],eN,tM,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,22,eN,tM,gg)){oX.wxVkey=1
}
oX.wxXCkey=1
_(cT,cW)
_(fS,cT)
}
oR.wxXCkey=1
fS.wxXCkey=1
_(bO,xQ)
return bO
}
lK.wxXCkey=2
_2z(z,8,aL,e,s,gg,lK,'star','index','index')
_(hG,oJ)
var oH=_v()
_(hG,oH)
if(_oz(z,23,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(hG,cI)
if(_oz(z,24,e,s,gg)){cI.wxVkey=1
var lY=_v()
_(cI,lY)
if(_oz(z,25,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
}
oH.wxXCkey=1
cI.wxXCkey=1
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,26,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,27,e,s,gg)){cF.wxVkey=1
}
else{cF.wxVkey=2
var aZ=_n('view')
_rz(z,aZ,'class',28,e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,29,e,s,gg)){t1.wxVkey=1
}
var e2=_v()
_(aZ,e2)
if(_oz(z,30,e,s,gg)){e2.wxVkey=1
}
t1.wxXCkey=1
e2.wxXCkey=1
_(cF,aZ)
}
fE.wxXCkey=1
cF.wxXCkey=1
_(r,oD)
var xC=_v()
_(r,xC)
if(_oz(z,31,e,s,gg)){xC.wxVkey=1
var b3=_mz(z,'yoda-slider',['bind:sliderEvent',32,'externalPopSlider',1,'id',2,'title',3],[],e,s,gg)
_(xC,b3)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
xC.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/reviewsub/review.wxml'] = [$gwx24_XC_0, './pages/reviewsub/review.wxml'];else __wxAppCode__['pages/reviewsub/review.wxml'] = $gwx24_XC_0( './pages/reviewsub/review.wxml' );
	;__wxRoute = "pages/reviewsub/review";__wxRouteBegin = true;__wxAppCurrentFile__="pages/reviewsub/review.js";define("pages/reviewsub/review.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,i,e){return i in t?Object.defineProperty(t,i,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[i]=e,t}var i,e=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var a in e)Object.prototype.hasOwnProperty.call(e,a)&&(t[a]=e[a])}return t},a=require("../../scripts/utils"),o=(i=a)&&i.__esModule?i:{default:i},n=getApp(),s=n.require("scripts/movie"),r=s.submitComment,c=s.commentv2,h=s.movie,u=s.commentTip,p=s.getSubtitles,m=s.getTopics,d=s.userMarkedMovieCount,l=s.markedCountType,T=require("../movie/scripts/comment").formatWriteComment,v=["可以拖动星星评分","超烂啊，太差了","超烂啊，太差了","很差，不推荐","很差，不推荐","一般般","一般般","还可以，看看也行","比较好，可以尝试","很不错，推荐看看","棒极了，极力推荐"],f={TITLE_BLOCK:604,FLOAT_BAR:100,MOVIE_CARD:102,SCORE:134,TEXTAREA_TOP:308,TEXTAREA:523,WORD_SUM:42,FIXED_BOTTOM:240},g=wx.getSystemInfoSync(),_=g.windowHeight,b=g.windowWidth;n.MoviePage({data:{stars:[],content:"",disabled:!0,tipStart:"加油，再写",tipNum:0,tipEnd:"个字就能发布啦",starPopupNumber:1,isShowTip:!1,subtitles:[],focus:!1,textareaH:f.TEXTAREA,topicActive:"",isTitleBlockShow:!1,isSubmitButtonShow:!0,HEIGHT:f,isShowTopicTip:!1,pageScroll:0,scrollH:0,viewHeight:0,topicList:[],isIphone:!!n.isIphone,lineWidth:0},val_cid:"c_movie_wsb6jd8r",info:null,lastKeyboardHeight:0,first_position:-n.rpx2px(f.FLOAT_BAR),onLoad:function(t){var i=this;this.options=t,n.checkLogin((function(){i.refresh(),i.pix=750/b,i.onTouch=o.default.throttle(i.onTouch,20),i.listenKeyboardHeight(),i.setData({movieId:t.movieId||"",nm:t.movieName||""})}),(function(){n.goto(-1)}))},calcPageHeight:function(){var t=this;wx.createSelectorQuery().in(this).select(".topic").boundingClientRect((function(i){var e=t.px2rpx(_)+f.TEXTAREA_TOP;if(i&&i.height){var a=t.px2rpx(i.height),o=f.TEXTAREA_TOP+f.TEXTAREA+f.WORD_SUM+a+f.FIXED_BOTTOM;t.setData({viewHeight:Math.max(o,e)})}else t.setData({viewHeight:e})})).exec()},px2rpx:function(t){return t*(750/b)},onHide:function(){this.finishWrite()},onUnload:function(){this.tipTimer&&clearTimeout(this.tipTimer),this.topicTimer&&clearTimeout(this.topicTimer),wx.onKeyboardHeightChange((function(){}))},listenKeyboardHeight:function(){var t=this,i=this.data.isIphone;wx.onKeyboardHeightChange((function(e){t.keyboardTimer&&clearTimeout(t.keyboardTimer),t.keyboardTimer=setTimeout((function(){e.height||t.isBarNeedBounce?wx.pageScrollTo({scrollTop:n.rpx2px(f.TEXTAREA_TOP),duration:200,complete:function(){t.barMove(e)}}):t.barMove(e)}),i?20:300)}))},barMove:function(t){var i=t.height;if(this.lastKeyboardHeight!==i){var e;e=t.height?this.first_position-i:0,this.createAnimationY("handleAnimationData",e),this.lastKeyboardHeight=i;var a=!t.height&&!this.isBarNeedBounce;this.setData({isSubmitButtonShow:a}),this.isBarNeedBounce&&(this.createAnimationY("handleAnimationData",n.rpx2px(-f.TITLE_BLOCK-f.FLOAT_BAR)),this.isBarNeedBounce=!1)}},createAnimationY:function(i,e){var a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:300,o=wx.createAnimation({duration:a,timingFunction:"ease",delay:0});o.translateY(e).step(),this.setData(t({},i,o.export()))},selectTopic:function(t){var i=this.data,e=i.topicActive,a=i.movieId,o=t.currentTarget.dataset,n=o.id,s=o.title;e===n?(this.stats("b_movie_bpxxaqqy_mc",{movie_id:a,title:s}),this.setData({topicActive:""})):(this.stats("b_movie_km3f2hki_mc",{movie_id:a,title:s}),this.setData({topicActive:n}))},finishWrite:function(){var t=this,i=this.data,e=i.isTitleBlockShow,a=i.isIphone;e&&this.createAnimationY("penelAnimationData",n.rpx2px(f.TITLE_BLOCK),0),this.createAnimationY("handleAnimationData",n.rpx2px(0)),a?setTimeout((function(){t.setData({focus:!1,isSubmitButtonShow:!0})}),50):this.setData({focus:!1,isSubmitButtonShow:!0}),wx.pageScrollTo({scrollTop:0,duration:200})},createTipTimer:function(){var t=this;this.tipTimer=setTimeout((function(){t.setData({isShowTip:!1})}),3e3)},createTopicTimer:function(){var t=this;this.topicTimer=setTimeout((function(){t.setData({isShowTopicTip:!1})}),3e3)},checkDisable:function(){var t=this.data,i=t.score,e=t.content;e=T(e||"");var a=!0;return(i&&(!e||e&&e.length>=6)||!i&&e&&e.length>=6)&&(a=!1),this.setData({disabled:a}),a},getTopicsList:function(t){var i=this;m(this.data.movieId,t).then((function(t){var e=t.data||[],a=e.length&&e.filter((function(t){return t.isBind}));!n.get("_cache_topic_tip")&&e.length&&(n.set("_cache_topic_tip",!0,{expires:2592e3}),i.setData({isShowTopicTip:!0},(function(){i.createTopicTimer()}))),i.setData({topicList:e,topicActive:a.length&&a[0].id||""},(function(){i.calcPageHeight()}))})).catch((function(t){i.reportError(t)}))},refresh:function(){var t=this;this.loading(!0);var i=this.options,a=i.movieId,o=i.movieName,s=[c(a),u(a),d(a,l.seen).catch((function(i){return t.reportError(i)})),p(a)];o||s.push(h(a)),Promise.all(s).then((function(i){var a=i[0].icm||{},s=(i[1]||{}).desc,r=n.getPropSafely("data.markedCount",i[2],0),c=n.getPropSafely("data.content",i[2],"").replace(/{}/,""+r),h=i[3].data||[],u=h.length&&h.map((function(t){return t.slice(0,6)}));t.getTopicsList(a.id);var p=o||i[4]&&i[4].nm||"";a.rate="可以拖动星星评分",a.score=a.score||0,a.stars=n.star(a.score),a.score*=2,a.rate=v[a.score],a.movieId=t.options.movieId;var m=t.initTip(a.content);t.setData(e({},a,m,{desc:s,nm:p,markedText:c,subtitles:u||[]}),(function(){t.checkDisable(),t.setLineWidth()})),t.loading(!1)})).catch((function(){t.handleError(),t.loading(!1)}))},onSubmit:function(){var t=this;this.stats("b_movie_cnb13l4b_mc"),n.checkLogin((function(){if(!t.checkDisable()){var i=t.data,e=i.content,a=void 0===e?"":e,o=i.movieId,s=i.score,c=i.topicActive,h=i.id;r(h?"put":"post",{movieId:o,content:a.replace(/(^\s*)|(\s*$)/g,""),score:s,topicId:c,commentId:h}).then((function(i){i.data&&!isNaN(parseInt(i.data.id,10))&&(t.toast("提交成功"),setTimeout((function(){n.goto("/pages/reviewsub/review-share?movieId="+t.options.movieId+"&update=1",!0)}),2e3))})).catch((function(){t.setData({disabled:!1})}))}}))},onTouchStart:function(t){this.scoreChange(t),this.setData({starPopupNumber:0})},onTouchMove:function(t){this.scoreChange(t),this.setData({starPopupNumber:1})},scoreChange:function(t){var i=t.changedTouches[0],e=t.currentTarget;if(i&&e){var a=360*(n.$systemInfo.windowWidth/375),o=i.clientX-e.offsetLeft,s=Math.max(1,Math.min(10,Math.ceil(2*o/a*10))),r=Math.ceil(s/2);this.setData({stars:n.star(s/2),score:s,halfScore:r,rate:v[s],disabled:!1})}},onTouchEnd:function(t){var i=this.data,e=i.movieId,a=i.score;this.setData({starPopupNumber:0}),this.stats("view","b_movie_w7fxodtu_mv",{movie_id:e,custom:{score:a}})},onBlur:function(t){var i=t.detail.value;this.setData({content:i,focus:!1})},buttonToggle:function(t){var i=t.currentTarget.dataset.type,e=this.data.movieId;this.isBarNeedBounce=!1,"title"===i?(this.isBarNeedBounce=!0,this.setData({isTitleBlockShow:!0,focus:!1}),this.viewReport(),this.stats("view","b_movie_qy5tjjiz_mv",{movie_id:e}),this.stats("b_movie_1kfo48g7_mc",{movie_id:e}),this.createAnimationY("penelAnimationData",n.rpx2px(-f.TITLE_BLOCK))):"keyboard"===i&&(this.setData({isTitleBlockShow:!1,focus:!0}),this.stats("view","b_movie_1kfo48g7_mv",{movie_id:e}),this.stats("b_movie_qy5tjjiz_mc",{movie_id:e}),this.createAnimationY("penelAnimationData",n.rpx2px(f.TITLE_BLOCK),0))},onFocus:function(t){var i=this,e=t.detail.height,a=this.data,o=a.movieId,s=a.subtitles,r=e*this.pix;this.keyboardHeight=r,this.createAnimationY("penelAnimationData",n.rpx2px(f.TITLE_BLOCK),0),!n.get("_cache_comment_tip")&&s.length&&(n.set("_cache_comment_tip",!0,{expires:2592e3}),this.setData({isShowTip:!0},(function(){i.createTipTimer()}))),this.setData({focus:!0,isTitleBlockShow:!1}),this.stats("view","b_movie_1kfo48g7_mv",{movie_id:o}),this.stats("view","b_movie_gxmue1bq_mv")},txtChange:function(t){var i=this,a=t.detail.value,o=this.initTip(a);this.setData(e({content:a},o),(function(){i.checkDisable()}))},initTip:function(t){var i={};return(t=T(t||"")).length<6?(i.tipStart="加油，再写",i.tipNum=6-t.length,i.tipEnd="个字就能发布啦"):t.length<30?(i.tipStart="加油！再写",i.tipNum=30-t.length,i.tipEnd="个字，有机会被推荐"):t.length<120?(i.tipStart="厉害！再写",i.tipNum=120-t.length,i.tipEnd="个字，有机会被评为优质评价"):t.length<400?(i.tipStart="棒极了！已写",i.tipNum=t.length,i.tipEnd="个字"):t.length<=500?(i.tipStart="还可以写",i.tipNum=500-t.length,i.tipEnd="个字"):(i.tipStart="还可以写",i.tipNum=0,i.tipEnd="个字"),i},imgClick:function(t){wx.vibrateShort({}),this.handlePopup(t)},handlePopup:function(t){var i=this,e=this.data,a=e.movieId,o=e.score;this.setData({starPopupNumber:2},(function(){i.starTimer&&clearTimeout(i.starTimer),i.starTimer=setTimeout((function(){i.setData({starPopupNumber:0})}),3e3)})),this.stats("b_movie_w7fxodtu_mc",{movie_id:a,custom:{score:o}})},popupTap:function(t){var i=this,e=t.currentTarget.dataset.score,a=Math.ceil(e/2);this.setData({score:e,halfScore:a,stars:n.star(e/2),rate:v[e]}),this.starTimer&&clearTimeout(this.starTimer),this.starTimer=setTimeout((function(){i.setData({starPopupNumber:0})}),1e3)},pageTap:function(){this.setData({starPopupNumber:0,isShowTopicTip:!1,isShowTip:!1})},subtitleTap:function(t){var i=this,a=t.currentTarget.dataset.subtitle,o=this.data,n=o.content;if(!o.focus){n=n?n+"\n"+a+"\n":a+"\n";var s=this.initTip(n);this.setData(e({content:n},s),(function(){i.checkDisable()}))}},setLineWidth:function(){var t=this;wx.createSelectorQuery().in(this).select(".message-card_title").boundingClientRect((function(i){i&&i.width&&t.setData({lineWidth:t.px2rpx(i.width)})})).exec()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/reviewsub/review.js'});require("pages/reviewsub/review.js");