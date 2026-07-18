$gwx_XC_192=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_192 || [];
function gz$gwx_XC_192_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_192_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_192_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_192_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'handleChangeLocation'])
Z([3,'onSearchTap'])
Z([3,'search-bar'])
Z([[7],[3,'keyword']])
Z([3,'list-container'])
Z([[2,'&&'],[[7],[3,'posts']],[[2,'>'],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
Z([[7],[3,'posts']])
Z([3,'index'])
Z([3,'onPostTap'])
Z([3,'node-item'])
Z([[7],[3,'index']])
Z([3,'node-item__image'])
Z([3,'aspectFill'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'surfaceImage']],[1,'/miniprogram/post-default-poster.png']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([3,'/miniprogram/icon-play.png'])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'headImg']])
Z([[7],[3,'loading']])
Z([[2,'&&'],[[7],[3,'finished']],[[2,'>'],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
Z([3,'empty-wrap'])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'posts']],[3,'length']],[1,0]],[[7],[3,'noList']]])
Z([[2,'&&'],[[7],[3,'resultList']],[[2,'>'],[[6],[[7],[3,'resultList']],[3,'length']],[1,0]]])
Z([[7],[3,'resultList']])
Z(z[8])
Z([3,'onResultTap'])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[13])
Z(z[18])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_192_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_192_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_192=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_192=true;
var x=['./pages/videoArticleSearch/videoArticleSearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_192_1()
var tC5B=_n('view')
_rz(z,tC5B,'class',0,e,s,gg)
var eD5B=_mz(z,'search-bar',['bind:changelocation',1,'bind:search',1,'class',2,'keyword',3],[],e,s,gg)
eD5B.rawAttr={"model:keyword":"{{keyword}}",};_(tC5B,eD5B)
var bE5B=_n('view')
_rz(z,bE5B,'class',5,e,s,gg)
var oF5B=_v()
_(bE5B,oF5B)
if(_oz(z,6,e,s,gg)){oF5B.wxVkey=1
var cJ5B=_v()
_(oF5B,cJ5B)
var hK5B=function(cM5B,oL5B,oN5B,gg){
var aP5B=_mz(z,'view',['bind:tap',9,'class',1,'data-index',2],[],cM5B,oL5B,gg)
var tQ5B=_n('view')
_rz(z,tQ5B,'class',12,cM5B,oL5B,gg)
var bS5B=_mz(z,'oss-image',['mode',13,'url',1],[],cM5B,oL5B,gg)
_(tQ5B,bS5B)
var eR5B=_v()
_(tQ5B,eR5B)
if(_oz(z,15,cM5B,oL5B,gg)){eR5B.wxVkey=1
var oT5B=_n('oss-image')
_rz(z,oT5B,'url',16,cM5B,oL5B,gg)
_(eR5B,oT5B)
}
eR5B.wxXCkey=1
eR5B.wxXCkey=3
_(aP5B,tQ5B)
var xU5B=_mz(z,'oss-image',['mode',17,'url',1],[],cM5B,oL5B,gg)
_(aP5B,xU5B)
_(oN5B,aP5B)
return oN5B
}
cJ5B.wxXCkey=4
_2z(z,7,hK5B,e,s,gg,cJ5B,'item','index','index')
var oH5B=_v()
_(oF5B,oH5B)
if(_oz(z,19,e,s,gg)){oH5B.wxVkey=1
}
var fI5B=_v()
_(oF5B,fI5B)
if(_oz(z,20,e,s,gg)){fI5B.wxVkey=1
}
oH5B.wxXCkey=1
fI5B.wxXCkey=1
}
var xG5B=_v()
_(bE5B,xG5B)
if(_oz(z,22,e,s,gg)){xG5B.wxVkey=1
var oV5B=_v()
_(xG5B,oV5B)
if(_oz(z,23,e,s,gg)){oV5B.wxVkey=1
var fW5B=_v()
_(oV5B,fW5B)
var cX5B=function(oZ5B,hY5B,c15B,gg){
var l35B=_mz(z,'view',['bind:tap',26,'class',1,'data-index',2],[],oZ5B,hY5B,gg)
var a45B=_n('view')
_rz(z,a45B,'class',29,oZ5B,hY5B,gg)
var e65B=_mz(z,'oss-image',['mode',30,'url',1],[],oZ5B,hY5B,gg)
_(a45B,e65B)
var t55B=_v()
_(a45B,t55B)
if(_oz(z,32,oZ5B,hY5B,gg)){t55B.wxVkey=1
var b75B=_n('oss-image')
_rz(z,b75B,'url',33,oZ5B,hY5B,gg)
_(t55B,b75B)
}
t55B.wxXCkey=1
t55B.wxXCkey=3
_(l35B,a45B)
var o85B=_mz(z,'oss-image',['mode',34,'url',1],[],oZ5B,hY5B,gg)
_(l35B,o85B)
_(c15B,l35B)
return c15B
}
fW5B.wxXCkey=4
_2z(z,24,cX5B,e,s,gg,fW5B,'item','index','index')
}
oV5B.wxXCkey=1
oV5B.wxXCkey=3
}
oF5B.wxXCkey=1
oF5B.wxXCkey=3
xG5B.wxXCkey=1
xG5B.wxXCkey=3
_(tC5B,bE5B)
_(r,tC5B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_192";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_192();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/videoArticleSearch/videoArticleSearch.wxml'] = [$gwx_XC_192, './pages/videoArticleSearch/videoArticleSearch.wxml'];else __wxAppCode__['pages/videoArticleSearch/videoArticleSearch.wxml'] = $gwx_XC_192( './pages/videoArticleSearch/videoArticleSearch.wxml' );
	;__wxRoute = "pages/videoArticleSearch/videoArticleSearch";__wxRouteBegin = true;__wxAppCurrentFile__="pages/videoArticleSearch/videoArticleSearch.js";define("pages/videoArticleSearch/videoArticleSearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/toConsumableArray"),e=require("../../@babel/runtime/helpers/objectSpread2"),a=require("@/common/openCustomerServiceChat"),i=require("@/request/generic-server"),n=[{width:3,height:4,imageRatio:3/4},{width:4,height:3,imageRatio:4/3}];Page({data:{keyword:"",resultList:[],posts:[],pageNum:0,pageSize:10,loading:!1,noList:!1,finished:!1,cityCode:"",longitude:"",latitude:"",coachTitle:"最新热门视频"},onLoad:function(t){var e=t.keyword,a=wx.getStorageSync("SELECTED_CITY_KEY")||{};this.setData({cityCode:a.adcode,keyword:e||""}),this.getLocation(),this.getHotArticle(),this.loadNextPage()},onPostTap:function(t){var e=t.currentTarget.dataset.index,a=this.data.posts[e];this.navTap(a)},onResultTap:function(t){var e=t.currentTarget.dataset.index,a=this.data.resultList[e];this.navTap(a)},navTap:function(t){1===t.type&&wx.navigateTo({url:"/pages/article/article?id="+t.teachingId}),2===t.type&&wx.navigateTo({url:"/pages/video/video?id="+t.teachingId})},getHotArticle:function(){var t=this;(0,i.reqGetGroupList)({groupType:"default"}).then((function(a){if(0===a.code){t.setData({coachTitle:a.data.groupName});for(var i=a.data.teachingContentListDTOS||[],o=0;o<i.length;o++){var r=Math.floor(Math.random()*n.length),s=n[r];i[o]=e(e({},i[o]),s)}t.setData({resultList:i})}}))},getLocation:function(){var t=this,e=wx.getLocation("LOCATION")||{};this.setData({longitude:e.longitude,latitude:e.latitude}),wx.getLocation({type:"wgs84",success:function(e){var a=e.longitude,i=e.latitude;t.setData({longitude:a,latitude:i})},fail:function(){}})},onSearchTap:function(){console.log(this.data.keyword);var t=this.data.keyword;t&&this.search(t)},search:function(){this.initListData(),this.loadNextPage()},handleChangeLocation:function(t){var e=t.detail.adcode;this.setData({cityCode:e}),this.initListData(),this.loadNextPage()},initListData:function(){this.setData({posts:[],pageNum:0,noList:!1,loading:!1,finished:!1})},getQueryParams:function(){return{paging:{page:this.data.pageNum,pageSize:this.data.pageSize},query:{keyword:this.data.keyword,teachingWay:[],categoryId1:null,categoryId2:null,categoryId3:null,maxPrice:null,minPrice:null,lon:this.data.longitude,lat:this.data.latitude,distance:null,province:null,city:this.data.cityCode||null,teachingDistricts:[],sex:null,jobTimeType:null},sort:[]}},requestWithLoading:function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:400,n=function(t){return new Promise((function(e){return setTimeout(e,t)}))},o=function(t){return new Promise((function(e,a){return setTimeout((function(){return a("timeout")}),t)}))};return new Promise((function(r){Promise.race([o(a),t]).then(r).catch((function(a){throw"timeout"===a&&(e.setData({loading:!0}),Promise.all([n(i),t]).then((function(t){r(t[1])})).finally((function(){e.setData({loading:!1})}))),a}))}))},loadNextPage:function(){var a=this;if(!this.data.loading&&!this.data.finished){var o=this.data,r=o.pageNum,s=o.pageSize,u=o.cityCode,d=o.keyword;this.setData({loading:!0});var c={city:u||null,searchName:d||null,pageNum:r+=1,pageSize:s};this.setData({pageNum:r}),this.requestWithLoading((0,i.reqGetPostSearchList)(c)).then((function(i){if(!i.data)return a.setData({noList:!0}),0;var o=i.data.records,r=0===o.length||o.length<s;console.log(r,"finished");for(var u=0;u<o.length;u++){var d=Math.floor(Math.random()*n.length),c=n[d];o[u]=e(e({},o[u]),c)}a.setData({posts:[].concat(t(a.data.posts),t(o)),loading:!1,finished:r})}))}},goToCoachDetail:function(t){var e=t.currentTarget.dataset.index,a=this.data.resultList[e];wx.navigateTo({url:"/pages/coach/details/details?id="+a.id})},onOpenCustomerServiceChat:function(){(0,a.openCustomerServiceChat)()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.loadNextPage()}});
},{isPage:true,isComponent:true,currentFile:'pages/videoArticleSearch/videoArticleSearch.js'});require("pages/videoArticleSearch/videoArticleSearch.js");