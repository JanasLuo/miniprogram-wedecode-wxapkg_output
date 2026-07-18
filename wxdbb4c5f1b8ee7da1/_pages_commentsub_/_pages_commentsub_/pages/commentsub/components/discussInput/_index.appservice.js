$gwx25_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_0 || [];
function gz$gwx25_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModalStatus']])
Z([3,'discuss-input'])
Z([a,[3,'padding-bottom: '],[[7],[3,'modalBottom']],[3,'rpx']])
Z([[6],[[7],[3,'vote']],[3,'voted']])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_0=true;
var x=['./pages/commentsub/components/discussInput/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,3,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,4,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/components/discussInput/_index.wxml'] = [$gwx25_XC_0, './pages/commentsub/components/discussInput/_index.wxml'];else __wxAppCode__['pages/commentsub/components/discussInput/_index.wxml'] = $gwx25_XC_0( './pages/commentsub/components/discussInput/_index.wxml' );
	;__wxRoute = "pages/commentsub/components/discussInput/_index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/commentsub/components/discussInput/_index.js";define("pages/commentsub/components/discussInput/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../../scripts/utils"),o=(t=e)&&t.__esModule?t:{default:t},i=getApp(),a=i.require("scripts/movie").submitComment,n=require("../../../movie/scripts/comment").formatWriteComment;i.MovieComponent({properties:{fromMarket:{type:Boolean,value:!1}},data:{isIphone:!!i.isIphone,focus:!1,wordsTip:"",isCanSend:!1,isShowMyVote:!1,content:"",isHeightVersion:!1,showModalStatus:!1},ready:function(){var t=i.$systemInfo.SDKVersion,e=o.default.compareVersion(t,"2.8.2")>=0;this.setData({isHeightVersion:e})},detached:function(){wx.onKeyboardHeightChange((function(){}))},methods:{handleModalShow:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},o=i.page(),a=o&&o.data.topicInfo||{},n=a.vote,s=void 0===n?{}:n;if(e.id){var r=e.content,c=e.commentVoteInfo,d=void 0===c?{}:c,u=e.showVote,h={};d.id?(h=d).voted=!0:s.voted&&(h=s),this.editData=e,this.refreshStatus(r),r&&(r=r.replace(new RegExp("&ensp;","g")," ")),this.setData({content:r,vote:h.id?this.formatVote(h):{},isShowMyVote:!!h.id&&u},(function(){t.openBottomModal()}))}else this.setData({vote:s.id?this.formatVote(s):{},isShowMyVote:!!s.voted},(function(){t.openBottomModal()}))},openBottomModal:function(){var t=this,e=i.page(),o=this.data,a=o.vote,n=void 0===a?{}:a,s=o.isShowMyVote,r=e&&e.data||{},c=r.movieId,d=r.topicId;e.stats("view","b_movie_f9ec40v4_mv",{movie_id:c,topic_id:d}),e.stats("view","b_movie_awujglk0_mv",{movie_id:c,topic_id:d}),n.voted&&e.stats("view","b_movie_mprhb0zw_mv",{movie_id:c,topic_id:d,custom:{vote_id:n.id,title:n.myVote&&n.myVote.choice||"",item_id:n.myVote&&n.myVote.id||"",status:s}}),this.setData({showModalStatus:!0},(function(){t.onFocus()}))},closeBottomModal:function(){var t=this,e=this.data.content,o=i.page(),a=o&&o.data||{},n=a.movieId,s=a.topicId;o.stats("b_movie_awujglk0_mc",{movie_id:n,topic_id:s}),this.editData&&this.editData.id||!e?(this.setData({content:"",isShowMyVote:!1}),this.editData=null,this.setData({showModalStatus:!1}),o.setInputModalStatus&&o.setInputModalStatus(!1),this.onBlur()):e.length&&wx.showModal({content:"关闭后编辑内容将清空",confirmText:"确定",cancelText:"取消",success:function(e){e.confirm&&(t.setData({content:"",isShowMyVote:!1,showModalStatus:!1,isCanSend:!1}),o.setInputModalStatus&&o.setInputModalStatus(!1),t.onBlur())}})},formatVote:function(t){var e=t.maoyanVoteOptionVOS,o=void 0===e?[]:e,i=t.voted,a=t.type,n=t.voteOptions,s=void 0===n?[]:n,r=t.count;if(!o.length&&!s.length||!i)return t;var c={},d=o.length?o:s;if(1==a){var u=d[0].voted,h=u?d[0]:d[1];h.ratio||(h.ratio=Math.floor(h.count/r*100)),c.color=u?"#F03D37":"#3B9FE6",c.img=u?"https://p0.meituan.net/scarlett/5b2b5f334dc71fe45e0e76cc2d9584a7917.png":"https://p0.meituan.net/scarlett/3c6750347656b78fa270a796c0aa211b919.png",c.choice=h.content,c.showNum=h.ratio+"%",c.id=h.id}else if(2==a){var m=d.filter((function(t){return t.voted}))||[];m.length&&(c.color="#333333",c.img="https://p0.meituan.net/scarlett/1c4d78340b1281cfda930b292474e4f9454.png",c.choice=m[0].content,c.showNum=m[0].count,c.id=m[0].id)}return t.myVote=c,t},listenKeyboardHeight:function(){var t=this;wx.onKeyboardHeightChange((function(e){if(e&&e.height!=t.lastHeight){t.lastHeight=e.height;var o=i.px2rpx(e.height);t.data.modalBottom!==o&&t.setData({modalBottom:o})}}))},onFocus:function(){this.setData({focus:!0})},onBlur:function(){this.setData({focus:!1})},handleShowMyVote:function(){var t=this,e=i.page(),o=this.data,a=o.vote,n=void 0===a?{}:a,s=o.isShowMyVote,r=e&&e.data||{},c=r.movieId,d=r.topicId,u=!s;e.stats("b_movie_mprhb0zw_mc",{movie_id:c,topic_id:d,custom:{vote_id:n.id,title:n.myVote&&n.myVote.choice||"",item_id:n.myVote&&n.myVote.id||"",status:u}}),this.setData({isShowMyVote:u}),setTimeout((function(){t.setData({focus:!0})}),0)},txtChange:function(t){var e=t.detail.value;this.refreshStatus(e),this.setData({content:e})},refreshStatus:function(t){var e=!!((t=n(t||""))&&t.length>=1);this.getWordsTip(t),this.setData({isCanSend:e})},getWordsTip:function(t){var e,o=t.length;e=o<30?"加油！再写"+(30-o)+"个字，有机会被推荐":o<120?"厉害！已写"+o+"个字":o<400?"棒极了！已写"+o+"个字":o<=500?"还可写"+(500-o)+"个字":"还可写0个字",this.setData({wordsTip:e})},sendDiscuss:function(){var t=this,e=this.data,o=e.isCanSend,n=e.content,s=e.isShowMyVote,r=i.page();if(o){var c=i.page(),d=c&&c.data||{},u=d.movieId,h=d.topicId,m=this.editData&&this.editData.id?"put":"post",f=n.replace(/(^\s*)|(\s*$)/g,""),p={movieId:u,content:f,topicId:h,ugcType:74,showVote:s};"put"===m&&(p.commentId=this.editData&&this.editData.id),a(m,p).then(function(){var e=function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,o){return function i(a,n){try{var s=e[a](n),r=s.value}catch(t){return void o(t)}if(!s.done)return Promise.resolve(r).then((function(t){i("next",t)}),(function(t){i("throw",t)}));t(r)}("next")}))}}(regeneratorRuntime.mark((function e(o){var a;return regeneratorRuntime.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t.data.fromMarket&&("https://p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png",a=i.getPropSafely("$user.wxUserInfo.userInfo.avatarUrl",i,"https://p1.meituan.net/scarlett/aa7c13375f8ca07c8efb45e25321008f8306.png"),i.store.set("_market_topic_comment",{content:f,avatarUrl:a,marketFlag:!0})),!o.data.id){e.next=11;break}return c.toast("发布成功"),t.setData({content:"",isShowMyVote:!1,isCanSend:!1}),c.refreshMyComments&&c.refreshMyComments(),c.stats("b_movie_mwvu68ft_mc",{movie_id:u,topic_id:h}),t.closeBottomModal(),e.next=9,i.page().requestSubscribeMessage({tplKey:"topic_discuss",scene:"discuss_"+o.data.id,biz:"media",isShowGuide:!0,isShowReOpenGuide:!0,subscribeMsgCustomNav:!0}).catch((function(t){return t}));case 9:e.next=12;break;case 11:o.error?c.toast(o.error.message):c.toast("发布失败，请重试");case 12:case"end":return e.stop()}}),e,t)})));return function(t){return e.apply(this,arguments)}}()).catch((function(t){c.toast("发布失败，请重试"),i.page().handleError(t)}))}else r.toast("请先输入文字")},resetKeyboardChange:function(){wx.onKeyboardHeightChange((function(){}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/commentsub/components/discussInput/_index.js'});require("pages/commentsub/components/discussInput/_index.js");