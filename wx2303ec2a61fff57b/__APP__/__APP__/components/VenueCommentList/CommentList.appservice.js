$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'onCommentChange'])
Z([3,'onOpenCommentDrawer'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'finished']]]])
Z([3,'loadNextPageComment'])
Z([3,'list__more-btn'])
Z([3,'arrow-down'])
Z([[7],[3,'loading']])
Z([[2,'&&'],[[7],[3,'finished']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([[2,'||'],[[7],[3,'empty']],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'暂无评论'])
Z([3,'onPostComment'])
Z([3,'comment-input'])
Z([[7],[3,'commentInputShow']])
Z([3,'onCommentDrawerChange'])
Z([[7],[3,'currentViewComment']])
Z([[7],[3,'commentDrawerShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./components/VenueCommentList/CommentList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
var lKH=_mz(z,'scroll-view',['scrollY',-1,'showScrollbar',0],[],e,s,gg)
var oPH=_v()
_(lKH,oPH)
var xQH=function(fSH,oRH,cTH,gg){
var oVH=_mz(z,'comment',['bind:change',3,'bind:viewAllReply',1,'comment',2,'data-index',3],[],fSH,oRH,gg)
_(cTH,oVH)
return cTH
}
oPH.wxXCkey=4
_2z(z,1,xQH,e,s,gg,oPH,'item','index','index')
var aLH=_v()
_(lKH,aLH)
if(_oz(z,7,e,s,gg)){aLH.wxVkey=1
var cWH=_mz(z,'view',['bind:tap',8,'class',1],[],e,s,gg)
var oXH=_n('van-icon')
_rz(z,oXH,'name',10,e,s,gg)
_(cWH,oXH)
_(aLH,cWH)
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,11,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(lKH,eNH)
if(_oz(z,12,e,s,gg)){eNH.wxVkey=1
}
var bOH=_v()
_(lKH,bOH)
if(_oz(z,13,e,s,gg)){bOH.wxVkey=1
var lYH=_n('empty')
_rz(z,lYH,'description',14,e,s,gg)
_(bOH,lYH)
}
aLH.wxXCkey=1
aLH.wxXCkey=3
tMH.wxXCkey=1
eNH.wxXCkey=1
bOH.wxXCkey=1
bOH.wxXCkey=3
_(r,lKH)
var aZH=_mz(z,'comment-reply',['bind:submit',15,'id',1,'show',2],[],e,s,gg)
_(r,aZH)
var t1H=_mz(z,'comment-drawer',['bind:change',18,'comment',1,'show',2],[],e,s,gg)
_(r,t1H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/VenueCommentList/CommentList.wxml'] = [$gwx_XC_32, './components/VenueCommentList/CommentList.wxml'];else __wxAppCode__['components/VenueCommentList/CommentList.wxml'] = $gwx_XC_32( './components/VenueCommentList/CommentList.wxml' );
	;__wxRoute = "components/VenueCommentList/CommentList";__wxRouteBegin = true;__wxAppCurrentFile__="components/VenueCommentList/CommentList.js";define("components/VenueCommentList/CommentList.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/toConsumableArray"),e=require("@/request/user-server"),n=require("@/utils/common"),a=require("@/common/index");Component({properties:{type:String,mappingId:{type:String,default:null},coachId:{type:String,default:null},pageSize:{type:Number,default:10},currentPage:{type:Number,default:0,observer:function(t){this.setData({pageNum:t})}},loadingText:{type:String,value:"加载中..."},finishedText:{type:String,value:"已经到底了"}},data:{loading:!1,finished:!1,empty:!1,list:[],pageNum:0,commentInputShow:!1,commentDrawerShow:!1,currentViewComment:{},currentViewCommentIndex:null,commentCount:0},lifetimes:{ready:function(){this.loadNextPageComment()}},methods:{refresh:function(){this.setData({list:[],empty:!1,loading:!1,finished:!1,pageNum:0}),this.loadNextPageComment(),this.triggerEvent("totalChange")},loadNextPageComment:function(){var a=this;if(!this.data.loading&&!this.data.finished){var i=this.data,o=i.pageNum,r=i.pageSize,m=i.type,s=void 0===m?null:m,u=i.mappingId,l={pageNum:o+=1,pageSize:r,type:s,mappingId:void 0===u?null:u};this.setData({loading:!0,pageNum:o}),(0,e.reqGetCommentList)(l).then((function(e){var i=e.data,o="image/resize,m_fill,h_100,w_100";i.forEach((function(t){t.anonymousState&&(t.authorUserInfo.headImg="/user/default_man_3x.png",t.authorUserInfo.userName="匿名用户"),t.authorUserInfo.headImg=(0,n.ossImageUrl)(t.authorUserInfo.headImg,o),Array.isArray(t.replyListVO)&&t.replyListVO.forEach((function(t){t.authorUserInfo.headImg=(0,n.ossImageUrl)(t.authorUserInfo.headImg,o)}))}));var r=[].concat(t(a.data.list),t(i)),m=0===r.length,s=0===i.length||i.length<a.data.pageSize;a.setData({list:r,empty:m,finished:s,loading:!1})}))}},showCommentInput:(0,a.loginRequired)((function(){this.setData({commentInputShow:!0})})),onPostComment:function(t){var n=this,a=t.detail.content,i=this.data,o={type:i.type,mappingId:i.mappingId,content:a};(0,e.reqUserPostComment)(o).then((function(t){var e=t.data,a=n.data.list;a.unshift(e),n.setData({list:a,commentInputShow:!1,empty:0===a.length}),n.clearCommentInputValue(),n.triggerEvent("totalChange"),wx.showToast({title:"发布成功",icon:"success"})}))},onOpenCommentDrawer:function(t){var e=t.currentTarget.dataset.index;this.setData({commentDrawerShow:!0,currentViewComment:this.data.list[e],currentViewCommentIndex:e})},onCommentChange:function(t){var e=t.currentTarget.dataset.index,n=t.detail.comment,a=this.data.list;a[e]=n,this.setData({list:a})},onCommentDrawerChange:function(t){var e=this.data,n=e.currentViewCommentIndex,a=e.list,i=t.detail.comment;a[n]=i,this.setData({list:a,currentViewComment:i})},clearCommentInputValue:function(){this.selectComponent("#comment-input").clearInputValue()}}});
},{isPage:false,isComponent:true,currentFile:'components/VenueCommentList/CommentList.js'});require("components/VenueCommentList/CommentList.js");