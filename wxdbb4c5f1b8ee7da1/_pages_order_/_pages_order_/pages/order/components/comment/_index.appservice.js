$gwx8_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_2 || [];
function gz$gwx8_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'!'],[[7],[3,'id']]],[[7],[3,'onlyScore']]])
Z([a,[3,'comment '],[[2,'?:'],[[7],[3,'isShowAll']],[1,'comment-bottom'],[1,'']]])
Z([[7],[3,'score']])
Z([[7],[3,'isShowAll']])
Z([[2,'&&'],[[7],[3,'topicList']],[[6],[[7],[3,'topicList']],[3,'length']]])
Z([3,'comment-done scroll-view-stats'])
Z([3,'b_movie_byzj5wxu_mv'])
Z([[8],'status',[[2,'?:'],[[2,'&&'],[[7],[3,'content']],[[7],[3,'score']]],[1,1],[[2,'?:'],[[7],[3,'content']],[1,2],[1,3]]]])
Z([3,'editComment'])
Z([3,'title'])
Z([3,'b_movie_jmgqc3gq_mc'])
Z([[8],'custom',[[8],'click_type',[[2,'?:'],[[7],[3,'content']],[1,'comment'],[1,'score']]]])
Z(z[2])
Z([[6],[[7],[3,'content']],[3,'length']])
Z([3,'openCommentModal'])
Z(z[10])
Z([[8],'custom',[[8],'click_type',[1,'comment']]])
Z([[2,'&&'],[[7],[3,'topicName']],[[7],[3,'content']]])
Z([3,'11'])
Z([[7],[3,'chooseCommentCid']])
Z([[7],[3,'commentUserId']])
Z([3,'commentBottomModal'])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isNeedScroll']])
Z([3,'-1'])
Z([[7],[3,'topicId']])
Z([3,'内容详情'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_2=true;
var x=['./pages/order/components/comment/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_2_1()
var c0F=_v()
_(r,c0F)
if(_oz(z,0,e,s,gg)){c0F.wxVkey=1
var hAG=_n('view')
_rz(z,hAG,'class',1,e,s,gg)
var oBG=_v()
_(hAG,oBG)
if(_oz(z,2,e,s,gg)){oBG.wxVkey=1
}
var cCG=_v()
_(hAG,cCG)
if(_oz(z,3,e,s,gg)){cCG.wxVkey=1
var oDG=_v()
_(cCG,oDG)
if(_oz(z,4,e,s,gg)){oDG.wxVkey=1
}
oDG.wxXCkey=1
}
oBG.wxXCkey=1
cCG.wxXCkey=1
_(c0F,hAG)
}
else{c0F.wxVkey=2
var lEG=_mz(z,'view',['class',5,'data-view_bid',1,'data-view_lab',2],[],e,s,gg)
var tGG=_mz(z,'view',['catchtap',8,'class',1,'data-val_bid',2,'data-val_lab',3],[],e,s,gg)
var eHG=_v()
_(tGG,eHG)
if(_oz(z,12,e,s,gg)){eHG.wxVkey=1
}
eHG.wxXCkey=1
_(lEG,tGG)
var aFG=_v()
_(lEG,aFG)
if(_oz(z,13,e,s,gg)){aFG.wxVkey=1
var bIG=_mz(z,'view',['catchtap',14,'data-val_bid',1,'data-val_lab',2],[],e,s,gg)
var oJG=_v()
_(bIG,oJG)
if(_oz(z,17,e,s,gg)){oJG.wxVkey=1
}
oJG.wxXCkey=1
_(aFG,bIG)
}
aFG.wxXCkey=1
_(c0F,lEG)
}
var xKG=_mz(z,'bottomModal',['chooseUgcType',18,'cid',1,'commentUserId',2,'id',3,'isComing',4,'isLogin',5,'isNeedScroll',6,'pointIndex',7,'tag',8,'title',9],[],e,s,gg)
_(r,xKG)
c0F.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/components/comment/_index.wxml'] = [$gwx8_XC_2, './pages/order/components/comment/_index.wxml'];else __wxAppCode__['pages/order/components/comment/_index.wxml'] = $gwx8_XC_2( './pages/order/components/comment/_index.wxml' );
	;__wxRoute = "pages/order/components/comment/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/components/comment/_index.js";define("pages/order/components/comment/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var i in o)Object.prototype.hasOwnProperty.call(o,i)&&(t[i]=o[i])}return t},e=getApp(),o=e.require("scripts/movie"),i=o.submitComment,a=o.commentv2,s=o.getSubtitles,n=o.getTopics,c=["可以拖动星星评分","超烂啊，太差了","超烂啊，太差了","很差，不推荐","很差，不推荐","一般般","一般般","还可以，看看也行","比较好，可以尝试","很不错，推荐看看","棒极了，极力推荐"];e.MovieComponent({data:{content:"",focus:!1,disabled:!0,topicActive:"",isShowAll:!1,onlyScore:!1,stars:[],chooseCommentCid:0,commentUserId:0,topicId:""},properties:{movieId:{type:String,value:""},isLogin:{type:Boolean,value:!1}},attached:function(){this.getUserAvatar(),this.getData(),this.bottomModal=this.selectComponent("#commentBottomModal")},methods:{getData:function(){var o=this,i=this.data.movieId,n=[a(i),s(i)];Promise.all(n).then((function(a){var s=a[0].icm||{},n=a[1].data||[],r=n.length&&n.map((function(t){return t.slice(0,10)}));o.getTopicsList(s.id),s.rate="可以拖动星星评分",s.score=s.score||0,s.stars=e.star(s.score),s.score*=2,s.rate=c[s.score],s.movieId=i,o.setData(t({},s,{subtitles:r||[]}),(function(){o.checkDisable()}))})).catch((function(t){o.handleError(t)}))},refreshComment:function(){this.data.chooseCommentCid&&this.bottomModal&&this.bottomModal.getComment(),this.setData({onlyScore:!1,isShowAll:!1}),this.getData()},scoreChange:function(t){var o=this.data.movieId,i=t.changedTouches[0],a=t.currentTarget;if(i&&a){var s=360*(e.$systemInfo.windowWidth/375),n=i.clientX-a.offsetLeft,r=Math.max(1,Math.min(10,Math.ceil(2*n/s*10)));this.stats("b_cggkjhly",{movie_id:o,status:!0,custom:{score:r}}),this.setData({stars:e.star(r/2),score:r,rate:c[r]})}},getUserAvatar:function(){var t=e.getUser(),o=e.getPropSafely("wxUserInfo.userInfo.avatarUrl",t,"//p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png");o=e.img(o,72,72),this.setData({avatar:o})},getTopicsList:function(t){var e=this;n(this.data.movieId,t).then((function(t){var o=t.data||[],i=o.length&&o.filter((function(t){return t.isBind}));e.setData({topicList:o,topicActive:i.length&&i[0].id||"",topicName:i.length&&i[0].name||""})})).catch((function(t){e.reportError(t)}))},starTouchEnd:function(){this.data.isShowAll||this.triggerEvent("scrollcomment"),this.checkDisable(),this.setInputShow()},setInputShow:function(){this.setData({isShowAll:!0})},onFocus:function(){this.setData({focus:!0})},onBlur:function(){var t=this.data.movieId;this.stats("moduleEdit","b_movie_g71jpcn1_me",{movie_id:t}),this.setData({focus:!1})},txtChange:function(t){var e=this,o=t.detail.value;this.setData({content:o},(function(){e.checkDisable()}))},formatWriteComment:function(t){return(t=t.replace(/(^\s*)|(\s*$)/g,"")).replace(/\s+/g," ")},checkDisable:function(){var t=this.data,e=t.score,o=t.content;o=this.formatWriteComment(o||"");var i=!0;return(e&&(!o||o&&o.length>=6)||!e&&o&&o.length>=6)&&(i=!1),this.setData({disabled:i}),i},selectTopic:function(t){var e=this.data,o=e.topicActive,i=e.movieId,a=t.currentTarget.dataset,s=a.id,n=a.title;o===s?(this.stats("b_movie_bpxxaqqy_mc",{movie_id:i,title:n}),this.setData({topicActive:""})):(this.stats("b_movie_km3f2hki_mc",{movie_id:i,title:n}),this.setData({topicActive:s}))},onSubmit:function(){var t=this;this.stats("b_movie_cnb13l4b_mc"),e.checkLogin((function(){var o=t.data,a=o.content,s=void 0===a?"":a,n=o.score,c=o.topicActive,r=o.id,h=o.movieId,m=t.formatWriteComment(s||"").length;m&&m<6?t.toast("至少输入6个字哦～"):t.checkDisable()||i(r?"put":"post",{movieId:h,content:s.replace(/(^\s*)|(\s*$)/g,""),score:n,topicId:c,commentId:r}).then((function(o){o.data&&!isNaN(parseInt(o.data.id,10))&&(t.toast("提交成功"),setTimeout((function(){e.goto("/pages/reviewsub/review-share?movieId="+h+"&update=1")}),2e3))})).catch((function(){t.setData({disabled:!1})}))}))},commentShare:function(){var t=this.data.movieId;e.goto("/pages/reviewsub/review-share?movieId="+t+"&update=1")},openCommentModal:function(){var t=this,e=this.data,o=e.id,i=e.userId;this.setData({chooseCommentCid:o,commentUserId:i,isNeedScroll:!1},(function(){t.bottomModal.handleBottomModalShow()}))},closeCommentModal:function(){this.bottomModal.closeBottomModal()},deleteCallback:function(){this.setData({id:"",content:"",chooseCommentCid:""}),this.closeCommentModal(),this.getData()},editComment:function(){this.data.content.length?this.openCommentModal():(this.setData({onlyScore:!0,isShowAll:!0}),this.triggerEvent("scrollcomment"))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/order/components/comment/_index.js'});require("pages/order/components/comment/_index.js");