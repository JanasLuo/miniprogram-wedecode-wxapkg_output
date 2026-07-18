$gwx_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_8 || [];
function gz$gwx_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'commentData']],[[7],[3,'commentList']]],[[6],[[7],[3,'commentList']],[3,'length']]])
Z([3,'comment-wrap'])
Z([[9],[[9],[[8],'titleImage',[[6],[[7],[3,'commentData']],[3,'commentImage']]],[[8],'title',[[6],[[7],[3,'commentData']],[3,'commentTitle']]]],[[8],'titleIcon',[[6],[[7],[3,'commentData']],[3,'commentTitleIcon']]]])
Z([3,'module-title'])
Z([3,'viewReport'])
Z([3,'swiper'])
Z([3,'1.116'])
Z([3,'30rpx'])
Z(z[7])
Z([[7],[3,'commentList']])
Z([3,'index'])
Z([3,'toComment'])
Z([3,'comment-item scroll-view-stats'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([3,'b_movie_lerqxmxv_mv'])
Z([[8],'custom',[[8],'id',[[6],[[7],[3,'item']],[3,'id']]]])
Z([a,[3,'background-color: '],[[6],[[7],[3,'marketData']],[3,'commentBgColor']]])
Z([3,'user-info'])
Z([[6],[[7],[3,'item']],[3,'certify_icon']])
Z([[6],[[7],[3,'item']],[3,'score']])
Z([3,'star'])
Z([[6],[[7],[3,'item']],[3,'starArr']])
Z([3,'idx'])
Z(z[22])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_8=true;
var x=['./components/market/comment/index.wxml','../_module-title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_8_1()
var aZH=e_[x[0]].i
_ai(aZH,x[1],e_,x[0],1,1)
var t1H=_v()
_(r,t1H)
if(_oz(z,0,e,s,gg)){t1H.wxVkey=1
var e2H=_n('view')
_rz(z,e2H,'class',1,e,s,gg)
var b3H=_v()
_(e2H,b3H)
var o4H=_oz(z,3,e,s,gg)
var x5H=_gd(x[0],o4H,e_,d_)
if(x5H){
var o6H=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
b3H.wxXCkey=3
x5H(o6H,o6H,b3H,gg)
gg.f=cur_globalf
}
else _w(o4H,x[0],1,139)
var f7H=_mz(z,'swiper',['bindchange',4,'class',1,'displayMultipleItems',2,'nextMargin',3,'previousMargin',4],[],e,s,gg)
var c8H=_v()
_(f7H,c8H)
var h9H=function(cAI,o0H,oBI,gg){
var aDI=_mz(z,'view',['bindtap',11,'class',1,'data-comment_info',2,'data-index',3,'data-view_bid',4,'data-view_lab',5,'style',6],[],cAI,o0H,gg)
var tEI=_n('view')
_rz(z,tEI,'class',18,cAI,o0H,gg)
var eFI=_v()
_(tEI,eFI)
if(_oz(z,19,cAI,o0H,gg)){eFI.wxVkey=1
}
var bGI=_v()
_(tEI,bGI)
if(_oz(z,20,cAI,o0H,gg)){bGI.wxVkey=1
var oHI=_v()
_(bGI,oHI)
var xII=function(fKI,oJI,cLI,gg){
var oNI=_v()
_(cLI,oNI)
if(_oz(z,24,fKI,oJI,gg)){oNI.wxVkey=1
}
oNI.wxXCkey=1
return cLI
}
oHI.wxXCkey=2
_2z(z,22,xII,cAI,o0H,gg,oHI,'star','index','idx')
}
eFI.wxXCkey=1
bGI.wxXCkey=1
_(aDI,tEI)
_(oBI,aDI)
return oBI
}
c8H.wxXCkey=2
_2z(z,9,h9H,e,s,gg,c8H,'item','index','index')
_(e2H,f7H)
_(t1H,e2H)
}
t1H.wxXCkey=1
aZH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/market/comment/index.wxml'] = [$gwx_XC_8, './components/market/comment/index.wxml'];else __wxAppCode__['components/market/comment/index.wxml'] = $gwx_XC_8( './components/market/comment/index.wxml' );
	;__wxRoute = "components/market/comment/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/market/comment/index.js";define("components/market/comment/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../_constant"),t=getApp();t.MovieComponent({properties:{marketData:{type:Object,value:{}},commentData:{type:Object,value:null}},lifetimes:{attached:function(){this.getCommentList()}},methods:{getCommentList:function(){var n=this,o=this.data.commentData.commentIds,r=void 0===o?[]:o;r.length&&t.request().get("/review/v2/comments/batch.json").host("api").header({token:t.getPropSafely("$user.token",t,"")}).query({ids:r.toString()}).end().then((function(e){return e.body.data})).then((function(t){if(t&&t.length){var o=t.slice(0,10).map((function(t){if(t.score){for(var n=[],o=parseInt(t.score/2),r=t.score%2,i=0;i<5;++i)o>i?n.push(e.COMMENT_IMG.ALL_STAR):o===i&&r?n.push(e.COMMENT_IMG.HALF_STAR):n.push(e.COMMENT_IMG.EMPTY_STAR);t.starArr=n}return t.comment_approve_icon=t.likedByCurrentUser?e.COMMENT_APPROVE_ICONS[1]:e.COMMENT_APPROVE_ICONS[0],t.certify_icon=t.vipType===e.VIP_TYPE.FILMCRITIC||t.vipType===e.VIP_TYPE.MAOYAN_CERTIFICATION?e.COMMENT_IMG.CERTIFY_ICON:"",t}));n.setData({commentList:o})}})).catch((function(e){n.reportError(e)}))},commentPrize:function(n){var o=this;this.loading||(this.loading=!0,t.checkLogin({success:function(){var r=n.currentTarget.dataset,i=r.commentinfo,a=r.index,s=i.likedByCurrentUser,c=i.id,m=o.data.commentList,u=s?"delete":"post";t.request(u,"/review/v1/comments/approve.json").query({commentId:c}).header({token:t.getPropSafely("$user.token",t,"")}).host("api").end().then((function(e){return e.body.data})).then((function(t){if(o.loading=!1,t){var n=m[a];s?(n.likedByCurrentUser=0,n.upCount-=1,n.comment_approve_icon=e.COMMENT_APPROVE_ICONS[0]):(n.likedByCurrentUser=1,n.upCount+=1,n.comment_approve_icon=e.COMMENT_APPROVE_ICONS[1],o.stats("b_fb4li6os",{index:a,type:"like",custom:{region:4,id:c}})),m[a]=n,o.setData({commentList:m})}})).catch((function(e){o.loading=!1,o.reportError(e)}))}}))},toComment:function(e){var n=e.currentTarget.dataset.comment_info,o=n.movieId,r=n.id,i=n.ugcType,a=n.userId,s=n.index,c="/pages/movie/movie?movieId="+o+"&cid="+r+"&ugcType="+i+"&user="+a+"&market=market";this.stats("b_fb4li6os",{index:s,custom:{region:4,id:r}}),t.goto(c)}}})}();
},{isPage:false,isComponent:true,currentFile:'components/market/comment/index.js'});require("components/market/comment/index.js");