$gwx_XC_113=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_113 || [];
function gz$gwx_XC_113_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_113_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_113_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_113_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'文章详情'])
Z([3,'page'])
Z([3,'likes'])
Z([[2,'=='],[[6],[[6],[[7],[3,'articleDetails']],[3,'likeList']],[3,'totalNum']],[1,0]])
Z([[6],[[6],[[7],[3,'articleDetails']],[3,'likeList']],[3,'records']])
Z([3,'index'])
Z([3,'user-avatar'])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'headImg']],[1,'?x-oss-process\x3dimage/interlace,1/format,jpg/quality,q_50']])
Z([[2,'>'],[[6],[[6],[[7],[3,'articleDetails']],[3,'likeList']],[3,'totalNum']],[1,4]])
Z([3,'/miniprogram/omit.png'])
Z([[6],[[7],[3,'articleDetails']],[3,'coachList']])
Z(z[5])
Z([3,'goToCoachDetails'])
Z([3,'involve-list__item'])
Z([[7],[3,'index']])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'coachImage']])
Z([3,'arrow'])
Z([3,'plate'])
Z([[2,'>'],[[7],[3,'commentCount']],[1,0]])
Z([3,'getCommentCount'])
Z([3,'comment-list'])
Z([[7],[3,'articleId']])
Z([1,6])
Z([3,'TEACHING_CONTENT'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_113_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_113_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_113=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_113=true;
var x=['./pages/article/article.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_113_1()
var o06=_mz(z,'nav-bar',['fixed',-1,'leftArrow',-1,'title',0],[],e,s,gg)
_(r,o06)
var fA7=_n('view')
_rz(z,fA7,'class',1,e,s,gg)
var cB7=_n('view')
_rz(z,cB7,'class',2,e,s,gg)
var hC7=_v()
_(cB7,hC7)
if(_oz(z,3,e,s,gg)){hC7.wxVkey=1
}
else{hC7.wxVkey=2
var oD7=_v()
_(hC7,oD7)
var cE7=function(lG7,oF7,aH7,gg){
var eJ7=_n('view')
_rz(z,eJ7,'class',6,lG7,oF7,gg)
var oL7=_n('oss-image')
_rz(z,oL7,'url',7,lG7,oF7,gg)
_(eJ7,oL7)
var bK7=_v()
_(eJ7,bK7)
if(_oz(z,8,lG7,oF7,gg)){bK7.wxVkey=1
var xM7=_n('oss-image')
_rz(z,xM7,'url',9,lG7,oF7,gg)
_(bK7,xM7)
}
bK7.wxXCkey=1
bK7.wxXCkey=3
_(aH7,eJ7)
return aH7
}
oD7.wxXCkey=4
_2z(z,4,cE7,e,s,gg,oD7,'item','index','index')
}
hC7.wxXCkey=1
hC7.wxXCkey=3
_(fA7,cB7)
var oN7=_v()
_(fA7,oN7)
var fO7=function(hQ7,cP7,oR7,gg){
var oT7=_mz(z,'view',['bind:tap',12,'class',1,'data-index',2],[],hQ7,cP7,gg)
var lU7=_mz(z,'oss-image',['mode',15,'url',1],[],hQ7,cP7,gg)
_(oT7,lU7)
var aV7=_n('van-icon')
_rz(z,aV7,'name',17,hQ7,cP7,gg)
_(oT7,aV7)
_(oR7,oT7)
return oR7
}
oN7.wxXCkey=4
_2z(z,10,fO7,e,s,gg,oN7,'item','index','index')
var tW7=_n('view')
_rz(z,tW7,'class',18,e,s,gg)
var eX7=_v()
_(tW7,eX7)
if(_oz(z,19,e,s,gg)){eX7.wxVkey=1
}
var bY7=_mz(z,'comment-list',['bind:totalChange',20,'id',1,'mappingId',2,'pageSize',3,'type',4],[],e,s,gg)
_(tW7,bY7)
eX7.wxXCkey=1
_(fA7,tW7)
_(r,fA7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_113";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_113();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/article/article.wxml'] = [$gwx_XC_113, './pages/article/article.wxml'];else __wxAppCode__['pages/article/article.wxml'] = $gwx_XC_113( './pages/article/article.wxml' );
	;__wxRoute = "pages/article/article";__wxRouteBegin = true;__wxAppCurrentFile__="pages/article/article.js";define("pages/article/article.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("@/utils/validators"),e=require("@/request/generic-server"),i=require("@/utils/common"),a=require("@/common/openCustomerServiceChat"),s=require("@/request/user-server"),r=require("@/common/index.js"),n=require("@/utils/util");Page({timer:null,timerFinished:!1,data:{articleId:"",articleDetails:{},swiperCurrent:1,photos:[],commentCount:0},onLoad:function(e){(0,t.validateParameters)(e,["id"])&&(this.setData({articleId:e.id}),this.getPostDetails(),this.getCommentCount())},assignTagsToUsers:function(){var t=this;this.timer=setTimeout((function(){t.timerFinished=!0;var i=t.data.articleDetails;(0,e.reqAssignTagsToUsers)({bindTagEvent:"classifyTagEvent",eventName:i.categoryName3})}),1e4)},onHide:function(){this.timerFinished||(clearTimeout(this.timer),this.timer=null)},goBack:r.goBack,onLikeTap:(0,r.loginRequired)((function(){this.toggleLike(!this.data.articleDetails.like)})),goToCoachDetails:function(t){var e=t.currentTarget.dataset.index,i=this.data.articleDetails.coachList[e];wx.navigateTo({url:"/pages/coach/details/details?id="+i.coachId})},toggleLike:function(t){var i=this;(t?e.reqPostLike:e.reqPostCancelLike)({teachingId:this.data.articleId}).then((function(){var e=i.data.articleDetails;e.like=t,t?e.likeList.totalNum+=1:e.likeList.totalNum-=1,i.setData({articleDetails:e})}))},getCommentCount:function(){var t=this,e={type:"TEACHING_CONTENT",mappingId:this.data.articleId};(0,s.reqGetCoachCommentCount)(e).then((function(e){t.setData({commentCount:e.data})}))},onSwiperChange:function(t){var e=t.detail.current;this.setData({swiperCurrent:e})},onPreviewMedia:function(t){var e=t.currentTarget.dataset.index,i=void 0===e?0:e,a=this.data.photos.map((function(t){return{url:"".concat(t,"?x-oss-process=image/watermark,text_5LuF6ZmQ54ix5pWZ57uD5bmz5Y-w5pWZ57uD5YWl6am755Sz6K-35L2_55So,color_666666,size_22,rotate_325,g_center,fill_1,x_20,y_20,t_16"),type:"image"}}));wx.previewMedia({current:i,sources:a})},getPostDetails:function(){var t=this,a={teachingId:this.data.articleId};(0,e.reqGetPostDetails)(a).then((function(e){var a=e.data;a.content&&(a.content=n.formatRichText(a.content));var s=a.image.map((function(t){return(0,i.ossImageUrl)(t)}));a.likeList.totalNum=Number(a.likeList.totalNum),t.setData({articleDetails:e.data,photos:s}),t.assignTagsToUsers()}))},onAddComment:(0,r.loginRequired)((function(){this.selectComponent("#comment-list").showCommentInput()})),handleOpenCustomerServiceChat:function(){(0,a.openCustomerServiceChat)({showMessageCard:!0,sendMessageTitle:this.data.articleDetails.title,sendMessagePath:"/pages/article/article.html?id="+this.data.articleId,sendMessageImg:this.data.photos[0]})},onShareAppMessage:function(){var t=this.data,e=t.articleId,i=t.articleDetails,a=t.photos,s=wx.getStorageSync("userInfo"),r="/pages/article/article?id="+e;return s&&(r+="&shareId="+s.shareId),{title:i.title+"  "+i.description,path:r,imageUrl:a[0]}}});
},{isPage:true,isComponent:true,currentFile:'pages/article/article.js'});require("pages/article/article.js");