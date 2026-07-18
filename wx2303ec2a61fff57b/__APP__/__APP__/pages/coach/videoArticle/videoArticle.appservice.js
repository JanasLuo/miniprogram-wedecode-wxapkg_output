$gwx_XC_133=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_133 || [];
function gz$gwx_XC_133_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_133_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_133_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_133_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChangeLocation'])
Z([3,'onSearchTap'])
Z([[7],[3,'keyword']])
Z([3,'搜索文章/视频/发布人/教练'])
Z([3,'toggleFilterPopup'])
Z([a,[3,'filter-right '],[[2,'?:'],[[2,'!='],[[7],[3,'cateName']],[1,'全部分类']],[1,'has'],[1,'']]])
Z([3,'arrow-down'])
Z([3,'20rpx'])
Z([3,'onCloseFilterPopup'])
Z([3,'position: absolute;'])
Z([3,'position: absolute;height: calc(100vh - 160rpx);'])
Z([3,'top'])
Z([[7],[3,'filterPopup']])
Z([[7],[3,'categoryId3']])
Z([3,'onClickItem'])
Z([3,'onClickNav'])
Z([3,'tree-select-right'])
Z([3,'tree-right'])
Z([3,'48vh'])
Z([[7],[3,'filterItem']])
Z([3,'tree-select-left'])
Z([[7],[3,'mainActiveIndex']])
Z([3,'tree-left'])
Z([3,'loadNextPage'])
Z([3,'scroll'])
Z([3,'list-container'])
Z([1,false])
Z([a,[3,'padding: '],[[7],[3,'padding']],[3,'px; padding-bottom: 0; padding-top: 0;']])
Z([3,'custom'])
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
Z(z[36])
Z([[6],[[7],[3,'item']],[3,'headImg']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'=='],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
Z([[7],[3,'loading']])
Z([[2,'&&'],[[7],[3,'finished']],[[2,'>'],[[6],[[7],[3,'posts']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_133_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_133_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_133=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_133=true;
var x=['./pages/coach/videoArticle/videoArticle.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_133_1()
var xCGB=_n('view')
var oDGB=_mz(z,'articleSearch',['bind:changelocation',0,'bind:search',1,'keyword',1,'placeholder',2],[],e,s,gg)
oDGB.rawAttr={"model:keyword":"{{keyword}}",};_(xCGB,oDGB)
var fEGB=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var cFGB=_mz(z,'van-icon',['name',6,'size',1],[],e,s,gg)
_(fEGB,cFGB)
_(xCGB,fEGB)
var hGGB=_mz(z,'van-popup',['bind:close',8,'customStyle',1,'overlayStyle',2,'position',3,'show',4],[],e,s,gg)
var oHGB=_mz(z,'van-tree-select',['activeId',13,'bind:click-item',1,'bind:click-nav',2,'contentActiveClass',3,'contentItemClass',4,'height',5,'items',6,'mainActiveClass',7,'mainActiveIndex',8,'mainItemClass',9],[],e,s,gg)
_(hGGB,oHGB)
_(xCGB,hGGB)
var cIGB=_mz(z,'scroll-view',['scrollY',-1,'bind:scrolltolower',23,'bindscroll',1,'class',2,'showScrollbar',3,'style',4,'type',5],[],e,s,gg)
var oJGB=_v()
_(cIGB,oJGB)
if(_oz(z,29,e,s,gg)){oJGB.wxVkey=1
var eNGB=_v()
_(oJGB,eNGB)
var bOGB=function(xQGB,oPGB,oRGB,gg){
var cTGB=_mz(z,'view',['bind:tap',32,'class',1,'data-index',2],[],xQGB,oPGB,gg)
var hUGB=_n('view')
_rz(z,hUGB,'class',35,xQGB,oPGB,gg)
var cWGB=_mz(z,'oss-image',['mode',36,'url',1],[],xQGB,oPGB,gg)
_(hUGB,cWGB)
var oVGB=_v()
_(hUGB,oVGB)
if(_oz(z,38,xQGB,oPGB,gg)){oVGB.wxVkey=1
var oXGB=_n('oss-image')
_rz(z,oXGB,'url',39,xQGB,oPGB,gg)
_(oVGB,oXGB)
}
oVGB.wxXCkey=1
oVGB.wxXCkey=3
_(cTGB,hUGB)
var lYGB=_mz(z,'oss-image',['mode',40,'url',1],[],xQGB,oPGB,gg)
_(cTGB,lYGB)
_(oRGB,cTGB)
return oRGB
}
eNGB.wxXCkey=4
_2z(z,30,bOGB,e,s,gg,eNGB,'item','index','index')
}
var lKGB=_v()
_(cIGB,lKGB)
if(_oz(z,42,e,s,gg)){lKGB.wxVkey=1
}
var aLGB=_v()
_(cIGB,aLGB)
if(_oz(z,43,e,s,gg)){aLGB.wxVkey=1
}
var tMGB=_v()
_(cIGB,tMGB)
if(_oz(z,44,e,s,gg)){tMGB.wxVkey=1
}
oJGB.wxXCkey=1
oJGB.wxXCkey=3
lKGB.wxXCkey=1
aLGB.wxXCkey=1
tMGB.wxXCkey=1
_(xCGB,cIGB)
_(r,xCGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_133";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_133();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/coach/videoArticle/videoArticle.wxml'] = [$gwx_XC_133, './pages/coach/videoArticle/videoArticle.wxml'];else __wxAppCode__['pages/coach/videoArticle/videoArticle.wxml'] = $gwx_XC_133( './pages/coach/videoArticle/videoArticle.wxml' );
	;__wxRoute = "pages/coach/videoArticle/videoArticle";__wxRouteBegin = true;__wxAppCurrentFile__="pages/coach/videoArticle/videoArticle.js";define("pages/coach/videoArticle/videoArticle.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/toConsumableArray"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("@/request/generic-server"),i=(require("@/utils/validators"),[{width:3,height:4,imageRatio:3/4},{width:4,height:3,imageRatio:4/3}]),n=wx.getSystemInfoSync().screenWidth;Page({data:{pageNum:0,pageSize:6,loading:!1,finished:!1,padding:10,nodeItemWidth:(n-20-10)/2,navBackground:"rgba(255, 255, 255, 0)",navInputBackground:"rgba(255, 255, 255, 0.25)",posts:[],keyword:"",filterPopup:!1,filterItem:[],mainActiveIndex:0,categoryId2:null,categoryId3:null,cateName:"全部分类",searType:2,cityCode:""},onLoad:function(){var t={adcode:"",city:"全国"};wx.setStorageSync("SELECTED_CITY_KEY",t),this.setData({cityCode:t.adcode}),this.getSportClass(),this.loadNextPage();var e=Math.floor(Math.random()*i.length),a=i[e];console.log(a,"ratio")},onSearchType:function(t){this.setData({searType:t.target.dataset.type,posts:[],loading:!1,finished:!1,pageNum:0}),this.loadNextPage()},handleChangeLocation:function(t){var e=t.detail.adcode;this.setData({cityCode:e,posts:[],loading:!1,finished:!1,pageNum:0}),this.loadNextPage()},getSportClass:function(){var t=this;(0,a.reqSportsClassify)().then((function(e){var a=t.data.filterItem;e.data.forEach((function(t,e){var i=t.id,n=t.parentId,o=t.name,r=t.subCategoriesListVOS,d={id:i,parentId:n,text:o,children:[]};(void 0===r?[]:r).forEach((function(t){d.children.push({id:t.id,parentId:i,parentName:o,text:t.name})})),d.children.unshift({id:null,text:"全部",parentId:i,parentName:o}),a.unshift(d)})),a.unshift({id:null,text:"全部分类",children:[{id:null,text:"全部分类",parentId:null,parentName:"全部分类"}]}),t.setData({filterItem:a})}))},onClickNav:function(t){var e=t.detail,a=void 0===e?{}:e,i=this.data.filterItem;this.setData({mainActiveIndex:a.index||0,categoryId2:i[a.index].id})},onClickItem:function(t){var e=t.detail,a=void 0===e?{}:e,i=a.id,n=a.text,o=a.parentName,r=i,d=a.parentId,s=n;"全部"===n&&(s=o),this.setData({categoryId2:d,categoryId3:r,cateName:s,filterPopup:!1,posts:[],loading:!1,finished:!1,pageNum:0}),this.loadNextPage()},toggleFilterPopup:function(){this.setData({filterPopup:!this.data.filterPopup})},onCloseFilterPopup:function(){this.setData({filterPopup:!1})},onSearchTap:function(){var t=this.data.keyword;t&&(this.addToHistory(t),this.search(t))},onPostTap:function(t){var e=t.currentTarget.dataset.index,a=this.data.posts[e];1===a.type&&wx.navigateTo({url:"/pages/article/article?id="+a.teachingId}),2===a.type&&wx.navigateTo({url:"/pages/video/video?id="+a.teachingId})},loadNextPage:function(){var n=this;if(!this.data.loading&&!this.data.finished){var o=this.data,r=o.pageNum,d=o.pageSize,s=o.cityCode,c={sortCollation:o.searType,categoryId2:o.categoryId2,categoryId3:o.categoryId3,city:s||null,pageNum:r+=1,pageSize:d};this.setData({pageNum:r}),this.requestWithLoading((0,a.reqGetPostSearchList)(c)).then((function(a){if(0===a.code){var o=[];a.data&&a.data.records&&(o=a.data.records);var r=0===o.length||o.length<d;console.log(r,"finished");for(var s=0;s<o.length;s++){var c=Math.floor(Math.random()*i.length),u=i[c];o[s]=e(e({},o[s]),u)}n.setData({posts:[].concat(t(n.data.posts),t(o)),loading:!1,finished:r})}}))}},requestWithLoading:function(t){var e=this,a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:100,i=arguments.length>2&&void 0!==arguments[2]?arguments[2]:400,n=function(t){return new Promise((function(e){return setTimeout(e,t)}))},o=function(t){return new Promise((function(e,a){return setTimeout((function(){return a("timeout")}),t)}))};return new Promise((function(r){Promise.race([o(a),t]).then(r).catch((function(a){throw"timeout"===a&&(e.setData({loading:!0}),Promise.all([n(i),t]).then((function(t){r(t[1])})).finally((function(){e.setData({loading:!1})}))),a}))}))},scroll:function(t){var e=t.detail.scrollTop,a=Math.min(e/282,1);e>=282?this.setData({navBackground:"#fff",navInputBackground:"#f7f7f7"}):this.setData({navBackground:"rgba(255, 255, 255, ".concat(a,")"),navInputBackground:"rgba(255, 255, 255, 0.25)"})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/coach/videoArticle/videoArticle.js'});require("pages/coach/videoArticle/videoArticle.js");