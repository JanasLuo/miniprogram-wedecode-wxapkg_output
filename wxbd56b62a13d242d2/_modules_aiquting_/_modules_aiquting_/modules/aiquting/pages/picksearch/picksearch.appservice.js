$gwx1_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_40 || [];
function gz$gwx1_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'home-wrap'])
Z([[7],[3,'inputValue']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[2,'!'],[[7],[3,'inputValue']]]])
Z([3,'searchKeyWord'])
Z([3,'border'])
Z([[7],[3,'searchHistoryList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[7],[3,'inputValue']]])
Z([[7],[3,'suggestList']])
Z([3,'index'])
Z([3,'chooseSuggest'])
Z([3,'suggest-item'])
Z([[7],[3,'item']])
Z(z[6])
Z(z[16])
Z([[7],[3,'searchValue']])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z([3,'scrollBottom'])
Z([3,'search-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'onPick'])
Z(z[19])
Z([[7],[3,'activeType']])
Z([[7],[3,'searchList']])
Z([1,false])
Z([3,'showPickList'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_40=true;
var x=['./modules/aiquting/pages/picksearch/picksearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_40_1()
var t7I=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,t7I)
var e8I=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var b9I=_v()
_(e8I,b9I)
if(_oz(z,6,e,s,gg)){b9I.wxVkey=1
}
var o0I=_v()
_(e8I,o0I)
if(_oz(z,7,e,s,gg)){o0I.wxVkey=1
var fCJ=_mz(z,'searchhistory',['bind:chooseKeyWord',8,'border',1,'searchHistoryList',2],[],e,s,gg)
_(o0I,fCJ)
}
var xAJ=_v()
_(e8I,xAJ)
if(_oz(z,11,e,s,gg)){xAJ.wxVkey=1
var cDJ=_v()
_(xAJ,cDJ)
var hEJ=function(cGJ,oFJ,oHJ,gg){
var aJJ=_mz(z,'view',['catchtap',14,'class',1,'data-word',2],[],cGJ,oFJ,gg)
var tKJ=_mz(z,'highlight',['key',17,'text',1],[],cGJ,oFJ,gg)
_(aJJ,tKJ)
_(oHJ,aJJ)
return oHJ
}
cDJ.wxXCkey=4
_2z(z,12,hEJ,e,s,gg,cDJ,'item','index','index')
}
var oBJ=_v()
_(e8I,oBJ)
if(_oz(z,19,e,s,gg)){oBJ.wxVkey=1
var eLJ=_v()
_(oBJ,eLJ)
if(_oz(z,20,e,s,gg)){eLJ.wxVkey=1
var bMJ=_v()
_(eLJ,bMJ)
if(_oz(z,21,e,s,gg)){bMJ.wxVkey=1
var oNJ=_n('empty')
_rz(z,oNJ,'tips',22,e,s,gg)
_(bMJ,oNJ)
}
else{bMJ.wxVkey=2
var xOJ=_mz(z,'scroll-view',['bindscrolltolower',23,'class',1,'scrollY',2],[],e,s,gg)
var oPJ=_v()
_(xOJ,oPJ)
if(_oz(z,26,e,s,gg)){oPJ.wxVkey=1
var fQJ=_mz(z,'songlist',['bind:listItemClick',27,'keyWord',1,'listType',2,'songs',3],[],e,s,gg)
_(oPJ,fQJ)
}
oPJ.wxXCkey=1
oPJ.wxXCkey=3
_(bMJ,xOJ)
}
bMJ.wxXCkey=1
bMJ.wxXCkey=3
bMJ.wxXCkey=3
}
else{eLJ.wxVkey=2
var cRJ=_n('network')
_rz(z,cRJ,'showBtn',31,e,s,gg)
_(eLJ,cRJ)
}
eLJ.wxXCkey=1
eLJ.wxXCkey=3
eLJ.wxXCkey=3
}
b9I.wxXCkey=1
o0I.wxXCkey=1
o0I.wxXCkey=3
xAJ.wxXCkey=1
xAJ.wxXCkey=3
oBJ.wxXCkey=1
oBJ.wxXCkey=3
_(r,e8I)
var hSJ=_n('pickupload')
_rz(z,hSJ,'bind:showPickList',32,e,s,gg)
_(r,hSJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/picksearch/picksearch.wxml'] = [$gwx1_XC_40, './modules/aiquting/pages/picksearch/picksearch.wxml'];else __wxAppCode__['modules/aiquting/pages/picksearch/picksearch.wxml'] = $gwx1_XC_40( './modules/aiquting/pages/picksearch/picksearch.wxml' );
	;__wxRoute = "modules/aiquting/pages/picksearch/picksearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/picksearch/picksearch.js";define("modules/aiquting/pages/picksearch/picksearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var a=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var i,o=["none","offline","unknown"],c=0,u=getApp().tms;Page({data:{navFixedHeight:u.rpxToPx(176),songList:[],singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,offset:0,pageSize:10,pageIndex:1,inputValue:"",network:!0,searchSingers:[],searchHistoryList:[],typeList:[{type:"Song",text:"歌曲"},{type:"SongList",text:"歌单"},{type:"Singer",text:"歌手"}],suggestList:[],activeType:"Song"},songList:[],singers:[],songs:[],lastNetwork:"",asyncSetData:function(e){var t=this;return new Promise((function(a){return t.setData(e,a)}))},onLoad:function(e){var t=this;return n(a.default.mark((function r(){var s,i,c;return a.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return t.initSearchHistoryList(e),t.initInputValue(e),wx.onNetworkStatusChange((function(e){var r=e.networkType,s=void 0===r?"":r,i=e.isConnected,c=void 0===i||i,u=!o.includes(s)||c;t.setData({network:u}),u&&n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInitData();case 2:case"end":return e.stop()}}),e)})))(),t.lastNetwork=s})),r.next=5,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 5:s=r.sent,i=s.networkType,c=void 0===i?"":i,t.setData({network:"none"!==c});case 9:case"end":return r.stop()}}),r)})))()},initInputValue:function(e){var t=e.keyword;t&&(this.setData({searchValue:t,inputValue:t}),this._getSearchList(t))},initSearchHistoryList:function(e){var t=e.keyword,a=wx.getStorageSync("ordersong.searchHistory")||[];console.log("searchHistoryListCache",a),this.setData({searchHistoryList:a}),this.updateSearchHistory(t,a)},getInitData:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.searchValue){t.next=4;break}return t.next=4,e._getSearchList(e.data.searchValue);case 4:wx.hideLoading();case 5:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return n(a.default.mark((function n(){var r,s,i;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.detail,s=(void 0===r?{}:r).songList,i=void 0===s?[]:s,t.setData({songs:i});case 3:case"end":return a.stop()}}),n)})))()},searchConfirm:function(e){var t=e.detail.value,a=void 0===t?"":t;console.log("searchConfirm",a),this.setData({searchValue:a,offset:0}),this._getSearchList(a),a.trim()&&this.updateSearchHistory(a)},searchInput:function(e){var t=this;console.log("searchInput",e);var r=e.detail.value,s=void 0===r?"":r;this.setData({searchValue:"",inputValue:s});var o=(new Date).valueOf();0!==c&&o-c<300&&(clearTimeout(i),i=null),c=o,i=setTimeout((function(){n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchSuggest(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),500)},getSearchSuggest:function(e){var t=this;return n(a.default.mark((function n(){var s;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=2;break}return a.abrupt("return");case 2:return t.setData({suggestList:[]}),a.next=5,r.default.getSearchSuggest({w:e.trim()});case 5:s=a.sent,console.log("getSearchSuggest",s),t.setData({suggestList:s});case 8:case"end":return a.stop()}}),n)})))()},_getSearchList:function(e){var t=arguments,s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.length>1&&void 0!==t[1]?t[1]:0,o=s.data,c=o.activeType,u=o.pageSize,console.log("offset",i),0===i&&s.setData({loading:!0}),wx.showLoading({title:"加载中..."}),l={w:e.trim(),t:c},"Singer"===s.data.activeType&&(l.offset=i,l.limit=u),a.next=9,r.default.getSearchList(l);case 9:d=a.sent,console.log("_getSearchList",d),s.updateSearchList(d);case 12:case"end":return a.stop()}}),n)})))()},updateSearchList:function(r){var s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d,h,g,f,p,v,m;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=r.songs,o=void 0===i?[]:i,c=r.songLists,u=void 0===c?[]:c,l=r.singers,d=void 0===l?[]:l,h=r.total,g=void 0===h?0:h,f=r.offset,p=void 0===f?0:f,v=s.data.activeType,m=[],"Song"===v?(s.songs=o,m=o.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic},e)}))):"Singer"===v?(s.singers=d,m=d.map((function(e){return t({id:e.singerId,title:e.singerName,num:e.songNum,pic:e.singerPic},e)}))):(s.songLists=u,m=u.map((function(e){return t({id:e.dissId,title:e.dissTitle,num:e.songNum,pic:e.dissCover},e)}))),s.setData({total:g}),"Singer"===v&&0!==p&&(m=[].concat(e(s.data.searchList),e(m))),a.next=8,s.asyncSetData({searchList:m});case 8:return a.next=10,s.asyncSetData({loading:!1});case 10:wx.hideLoading();case 11:case"end":return a.stop()}}),n)})))()},onReachBottom:function(){return n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("onReachBottom");case 1:case"end":return e.stop()}}),e)})))()},reachBottomHandle:function(){var e=this;return n(a.default.mark((function t(){var n,r,s,i,o,c;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,r=n.offset,s=n.pageSize,i=n.total,n.network,o=n.searchValue,c=r+s,console.log("reachBottomHandle total",i),!(c>=i)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getSearchList(o,c);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({inputValue:"",total:0,offset:0,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset.id,n=this.data.searchSingers.find((function(e){return a===e.id}))||{},r=n.name,s=void 0===r?"":r,i=n.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(a,"&title=").concat(s,"&singerUrl=").concat(o)})},searchKeyWord:function(e){var t=e.detail;this.setData({inputValue:t,searchValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},changeType:function(e){var t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:console.log("changeType",e),r=e.target.dataset.type,t.setData({activeType:r,offset:0,total:0}),t._getSearchList(t.data.searchValue);case 4:case"end":return a.stop()}}),n)})))()},chooseSuggest:function(e){var t=e.currentTarget.dataset.word;console.log("chooseSuggest word",t),this.setData({searchValue:t,inputValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},updateSearchHistory:function(t,a){if(t){var n=t.trim(),r=a||e(this.data.searchHistoryList),s=r.findIndex((function(e){return e===n}));s>-1?(r.splice(s,1),r.unshift(n)):(r=[t].concat(e(r))).length>5&&(r=r.splice(0,5)),console.log("updateSearchHistory",r),this.setData({searchHistoryList:r}),wx.setStorageSync("ordersong.searchHistory",r)}},scrollBottom:function(e){"Singer"===this.data.activeType&&(console.log("scrollBottom",e),this.reachBottomHandle())},onPick:function(e){console.log("~~~onPick",e);var t=e.detail,a=t.id;t.index;console.log("~~~onPic: id",a)},showPickList:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"searchInput",type:"bind:input"},{name:"searchConfirm",type:"bind:confirm"},{name:"cancel",type:"catch:tap"},{name:"searchKeyWord",type:"bind:chooseKeyWord"},{name:"chooseSuggest",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"scrollBottom",type:"bind:scrolltolower"},{name:"onPick",type:"bind:listItemClick"},{name:"showPickList",type:"bind:showPickList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/picksearch/picksearch.js'});require("modules/aiquting/pages/picksearch/picksearch.js");