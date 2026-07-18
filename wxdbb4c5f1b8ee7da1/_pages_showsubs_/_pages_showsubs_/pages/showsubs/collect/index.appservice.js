$gwx14_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_24 || [];
function gz$gwx14_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onShow'])
Z([3,'抱歉，好像迷路了'])
Z([[6],[[7],[3,'exception']],[3,'type']])
Z(z[2])
Z([3,'collect'])
Z([[2,'!'],[[7],[3,'title']]])
Z([3,'3'])
Z([3,'selectTabEvent'])
Z([[7],[3,'tabs']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'performances']],[3,'length']]]])
Z([3,'performance'])
Z([[7],[3,'performances']])
Z([[6],[[7],[3,'performance']],[3,'performanceId']])
Z([3,'touchM'])
Z([3,'touchS'])
Z([3,'collect-list-item-content'])
Z([[7],[3,'index']])
Z([3,'showItemClickStats'])
Z(z[16])
Z([[7],[3,'performance']])
Z([[7],[3,'emptyShow']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'recommends']],[3,'length']]]])
Z([3,'recommend'])
Z([[7],[3,'recommends']])
Z([[6],[[7],[3,'recommends']],[3,'performanceId']])
Z([3,'showItemRecommendsClickStats'])
Z(z[16])
Z([[7],[3,'recommend']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_24=true;
var x=['./pages/showsubs/collect/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_24_1()
var hSJ=e_[x[0]].j
var oTJ=_mz(z,'exception',['bindrefresh',0,'errMsg',1,'type',1,'visible',2],[],e,s,gg)
_(r,oTJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',4,e,s,gg)
var oVJ=_v()
_(cUJ,oVJ)
if(_oz(z,5,e,s,gg)){oVJ.wxVkey=1
var tYJ=_mz(z,'tab',['activeIndex',6,'bind:selectTabEvent',1,'tabs',2],[],e,s,gg)
_(oVJ,tYJ)
}
var lWJ=_v()
_(cUJ,lWJ)
if(_oz(z,9,e,s,gg)){lWJ.wxVkey=1
var eZJ=_v()
_(lWJ,eZJ)
var b1J=function(x3J,o2J,o4J,gg){
var c6J=_mz(z,'view',['bindtouchmove',13,'bindtouchstart',1,'class',2,'data-index',3],[],x3J,o2J,gg)
var h7J=_mz(z,'show-item',['bind:showItemClick',17,'index',1,'show',2],[],x3J,o2J,gg)
_(c6J,h7J)
_(o4J,c6J)
return o4J
}
eZJ.wxXCkey=4
_2z(z,11,b1J,e,s,gg,eZJ,'performance','index','{{performance.performanceId}}')
}
var aXJ=_v()
_(cUJ,aXJ)
if(_oz(z,20,e,s,gg)){aXJ.wxVkey=1
var o8J=_v()
_(aXJ,o8J)
if(_oz(z,21,e,s,gg)){o8J.wxVkey=1
var c9J=_v()
_(o8J,c9J)
var o0J=function(aBK,lAK,tCK,gg){
var bEK=_mz(z,'show-item',['bind:showItemClick',25,'index',1,'show',2],[],aBK,lAK,gg)
_(tCK,bEK)
return tCK
}
c9J.wxXCkey=4
_2z(z,23,o0J,e,s,gg,c9J,'recommend','index','{{recommends.performanceId}}')
}
o8J.wxXCkey=1
o8J.wxXCkey=3
}
oVJ.wxXCkey=1
oVJ.wxXCkey=3
lWJ.wxXCkey=1
lWJ.wxXCkey=3
aXJ.wxXCkey=1
aXJ.wxXCkey=3
_(r,cUJ)
_ic(x[1],e_,x[0],e,s,r,gg);
hSJ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/collect/index.wxml'] = [$gwx14_XC_24, './pages/showsubs/collect/index.wxml'];else __wxAppCode__['pages/showsubs/collect/index.wxml'] = $gwx14_XC_24( './pages/showsubs/collect/index.wxml' );
	;__wxRoute = "pages/showsubs/collect/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/collect/index.js";define("pages/showsubs/collect/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_i8ewtwpq",data:{total:"",performances:[],paging:{pageNo:1,pageSize:10,hasMore:!1},pageNum:1,isTouchMove:"",recommends:[],emptyShow:!1,tabs:[{name:"电影",url:"/pages/moviesub/wish"},{name:"电视剧",url:"/pages/moviesub/wish"},{name:"综艺",url:"/pages/moviesub/wish"},{name:"演出",url:"/pages/showsubs/collect/index"}],exception:{type:0},index:0},onLoad:function(t){this.setData({title:t.title})},onShow:function(){this.setData({exception:{type:0}}),this.city=t.$location.city||t.$location.locationCity,this.pageNum=1,this.getColletList(this.pageNum),this.getRecommendList()},onHide:function(){this.setData({isTouchMove:""})},onReachBottom:function(){this.data.paging.hasMore&&this.pageNum++&&this.getColletList(this.pageNum)},onPullDownRefresh:function(){this.pageNum=1,this.getColletList(this.pageNum),this.getRecommendList(),wx.stopPullDownRefresh()},getColletList:function(e){var a=this;t.request().get("/maoyansh/myshow/ajax/newFavor/favors").query({favorType:1,pageNo:e,pageSize:10,sellChannel:7,token:t.$user.token}).end().then((function(t){return t.body})).then((function(t){if(200===t.code){1===e&&t.data.length>0?a.stats("b_4k9uq6c0"):a.stats("b_93hfvvrs");var n=1===e?t.data:a.data.performances.concat(t.data);a.setData({performances:n,paging:t.paging||a.data.paging,total:t.paging&&t.paging.totalHits,emptyShow:!n.length})}})).catch((function(t){t&&"networkError"===t.errType&&a.setData({exception:{type:2}})}))},getRecommendList:function(){var e=this;t.request().get("/maoyansh/myshow/ajax/performances/0;st=4;p=1;s=10;tft=0").query({pageNo:1,pageSize:10,sellChannel:7,token:t.$user.token,cityId:this.city&&this.city.id||0}).end().then((function(t){return t.body})).then((function(t){e.setData({recommends:t.data})}))},touchS:function(t){this.startX=t.changedTouches[0].clientX,this.startY=t.changedTouches[0].clientY},touchM:function(t){var e=t.currentTarget.dataset.index,a=t.changedTouches[0].clientX,n=t.changedTouches[0].clientY,s=this.angle({X:this.startX,Y:this.startY},{X:a,Y:n});Math.abs(s)>30||this.setData({isTouchMove:a<this.startX?e:""})},angle:function(t,e){var a=e.X-t.X,n=e.Y-t.Y;return 360*Math.atan(n/a)/(2*Math.PI)},delCollect:function(e){var a=this,n=e.currentTarget.dataset,s=n.performanceid,o=n.index;t.request().post("/maoyansh/myshow/ajax/newFavor/cancelFavor").header("content-type","application/json").query({token:t.$user.token,sellChannel:7}).send({favorType:1,favorId:s,avatarUrl:t.getPropSafely("wxUserInfo.avatarUrl",t.$user,"")}).end().then((function(t){return t.body})).then((function(t){200===t.code&&t.data?(a.data.performances.splice(o,1),a.setData({isTouchMove:"",performances:a.data.performances,total:a.data.total-1,emptyShow:!a.data.performances.length}),0===a.data.performances&&a.stats("b_93hfvvrs")):a.toast(t.msg||"删除失败，请稍后再试~")}))},selectTabEvent:function(t){var e=t.detail,a=e.item,n=e.index;wx.redirectTo({url:a.url.concat("?index=",n)})},statsHandler:function(t,e){var a=this,n={showItemClickStats:function(t){a.stats("b_zu53qhgn",t)},showItemRecommendsClickStats:function(t){a.stats("b_4z7sol2p",t)}}[t];if(n)try{n(e)}catch(t){}},showItemClickStats:function(t){this.statsHandler("showItemClickStats",t.detail)},showItemRecommendsClickStats:function(t){this.statsHandler("showItemRecommendsClickStats",t.detail)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/showsubs/collect/index.js'});require("pages/showsubs/collect/index.js");