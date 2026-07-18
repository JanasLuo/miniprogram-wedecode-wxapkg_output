$gwx1_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_38 || [];
function gz$gwx1_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'home-wrap'])
Z([[7],[3,'inputValue']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[2,'!'],[[7],[3,'inputValue']]]])
Z([[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]])
Z([3,'searchKeyWord'])
Z([3,'border'])
Z([[7],[3,'searchHistoryList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'searchValue']]],[[7],[3,'inputValue']]])
Z([[7],[3,'suggestList']])
Z([3,'index'])
Z([3,'chooseSuggest'])
Z([3,'suggest-item'])
Z([[7],[3,'item']])
Z([3,'hightlight'])
Z(z[6])
Z(z[17])
Z([[7],[3,'searchValue']])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z([3,'scrollBottom'])
Z([3,'search-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'orderedCountChange'])
Z(z[21])
Z([[7],[3,'activeType']])
Z([[7],[3,'orderedSongIdList']])
Z([[7],[3,'searchList']])
Z([1,false])
Z(z[34])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z(z[38])
Z([3,'getOrderedSongListVersion'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_38=true;
var x=['./modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_38_1()
var lKH=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,lKH)
var aLH=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,6,e,s,gg)){tMH.wxVkey=1
}
var eNH=_v()
_(aLH,eNH)
if(_oz(z,7,e,s,gg)){eNH.wxVkey=1
var xQH=_v()
_(eNH,xQH)
if(_oz(z,8,e,s,gg)){xQH.wxVkey=1
}
var oRH=_mz(z,'searchhistory',['bind:chooseKeyWord',9,'border',1,'searchHistoryList',2],[],e,s,gg)
_(eNH,oRH)
xQH.wxXCkey=1
}
var bOH=_v()
_(aLH,bOH)
if(_oz(z,12,e,s,gg)){bOH.wxVkey=1
var fSH=_v()
_(bOH,fSH)
var cTH=function(oVH,hUH,cWH,gg){
var lYH=_mz(z,'view',['catchtap',15,'class',1,'data-word',2],[],oVH,hUH,gg)
var aZH=_mz(z,'highlight',['class',18,'key',1,'text',2],[],oVH,hUH,gg)
_(lYH,aZH)
_(cWH,lYH)
return cWH
}
fSH.wxXCkey=4
_2z(z,13,cTH,e,s,gg,fSH,'item','index','index')
}
var oPH=_v()
_(aLH,oPH)
if(_oz(z,21,e,s,gg)){oPH.wxVkey=1
var t1H=_v()
_(oPH,t1H)
if(_oz(z,22,e,s,gg)){t1H.wxVkey=1
var e2H=_v()
_(t1H,e2H)
if(_oz(z,23,e,s,gg)){e2H.wxVkey=1
var b3H=_n('empty')
_rz(z,b3H,'tips',24,e,s,gg)
_(e2H,b3H)
}
else{e2H.wxVkey=2
var o4H=_mz(z,'scroll-view',['bindscrolltolower',25,'class',1,'scrollY',2],[],e,s,gg)
var x5H=_v()
_(o4H,x5H)
if(_oz(z,28,e,s,gg)){x5H.wxVkey=1
var o6H=_mz(z,'songlist',['bindOrderedCountChange',29,'keyWord',1,'listType',2,'orderedSongIdList',3,'songs',4],[],e,s,gg)
_(x5H,o6H)
}
x5H.wxXCkey=1
x5H.wxXCkey=3
_(e2H,o4H)
}
e2H.wxXCkey=1
e2H.wxXCkey=3
e2H.wxXCkey=3
}
else{t1H.wxVkey=2
var f7H=_n('network')
_rz(z,f7H,'showBtn',34,e,s,gg)
_(t1H,f7H)
}
t1H.wxXCkey=1
t1H.wxXCkey=3
t1H.wxXCkey=3
}
var c8H=_mz(z,'tms-overlay',['hideOnTap',35,'lockScroll',1,'show',2],[],e,s,gg)
var h9H=_n('orderedbtn-tip')
_rz(z,h9H,'orderedCount',38,e,s,gg)
_(c8H,h9H)
_(aLH,c8H)
tMH.wxXCkey=1
eNH.wxXCkey=1
eNH.wxXCkey=3
bOH.wxXCkey=1
bOH.wxXCkey=3
oPH.wxXCkey=1
oPH.wxXCkey=3
_(r,aLH)
var o0H=_n('orderedbtn')
_rz(z,o0H,'orderedCount',39,e,s,gg)
_(r,o0H)
var cAI=_n('orderlimitdialog')
_rz(z,cAI,'bind:updateVersion',40,e,s,gg)
_(r,cAI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'] = [$gwx1_XC_38, './modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml'] = $gwx1_XC_38( './modules/aiquting/pages/ordersongsearch/ordersongsearch.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersongsearch/ordersongsearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersongsearch/ordersongsearch.js";define("modules/aiquting/pages/ordersongsearch/ordersongsearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=o(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=o(require("../../logic/Controller")),s=o(require("../../utils/eventBus"));function o(e){return e&&e.__esModule?e:{default:e}}var i,c=["none","offline","unknown"],u=0,d=getApp().tms;Page({data:{navFixedHeight:d.rpxToPx(176),songList:[],singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,offset:0,pageSize:10,pageIndex:1,inputValue:"",network:!0,searchSingers:[],searchHistoryList:[],orderedCount:0,typeList:[{type:"Song",text:"歌曲"},{type:"SongList",text:"歌单"},{type:"Singer",text:"歌手"}],suggestList:[],activeType:"Song",hotSearchList:[],orderedSongIdList:[],orderedSongList:[],overlayIsShow:!1},curOrderedSongListVersion:"",songList:[],singers:[],songs:[],lastNetwork:"",asyncSetData:function(e){var t=this;return new Promise((function(r){return t.setData(e,r)}))},onLoad:function(e){var t=this;return n(r.default.mark((function a(){var o,i,u,d;return r.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return s.default.subscribeOverlayStatus("search",(function(e){t.setData({overlayIsShow:e})})),o=t.options.orderedCount,t.setData({orderedCount:o}),t.initSearchHistoryList(e),t.initInputValue(e),wx.onNetworkStatusChange((function(e){var a=e.networkType,s=void 0===a?"":a,o=e.isConnected,i=void 0===o||o,u=!c.includes(s)||i;t.setData({network:u}),u&&n(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInitData();case 2:case"end":return e.stop()}}),e)})))(),t.lastNetwork=s})),a.next=8,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 8:i=a.sent,u=i.networkType,d=void 0===u?"":u,t.setData({network:"none"!==d}),t.getHotSearchList();case 13:case"end":return a.stop()}}),a)})))()},onShow:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.getLocalCacheOrderedSongList(),e.getOrderedSongList();case 2:case"end":return t.stop()}}),t)})))()},onUnload:function(){s.default.unsubscribeOverlayStatus("search")},getLocalCacheOrderedSongList:function(){var e=wx.getStorageSync("ordersong.orderedSongs"),t=[];e.forEach((function(e){t.push(e.songId)})),this.setData({orderedSongIdList:t,orderedCount:t.length})},initInputValue:function(e){var t=e.keyword;t&&(this.setData({searchValue:t,inputValue:t}),this._getSearchList(t))},orderedCountChange:function(e){this.setData({orderedCount:e.detail}),s.default.startCountDown()},initSearchHistoryList:function(e){var t=e.keyword,r=wx.getStorageSync("ordersong.searchHistory")||[];console.log("searchHistoryListCache",r),this.setData({searchHistoryList:r}),this.updateSearchHistory(t,r)},getInitData:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.searchValue){t.next=4;break}return t.next=4,e._getSearchList(e.data.searchValue);case 4:wx.hideLoading();case 5:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,r=t.statusBarHeight,n=void 0===r?0:r,a=t.navBarHeight,s=n+(void 0===a?0:a);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return n(r.default.mark((function n(){var a,s,o;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:a=e.detail,s=(void 0===a?{}:a).songList,o=void 0===s?[]:s,t.setData({songs:o});case 3:case"end":return r.stop()}}),n)})))()},searchConfirm:function(e){var t=e.detail.value,r=void 0===t?"":t;console.log("searchConfirm",r),this.setData({searchValue:r,offset:0}),this._getSearchList(r),r.trim()&&this.updateSearchHistory(r)},searchInput:function(e){var t=this;console.log("searchInput",e);var a=e.detail.value,s=void 0===a?"":a;this.setData({searchValue:"",inputValue:s});var o=(new Date).valueOf();0!==u&&o-u<300&&(clearTimeout(i),i=null),u=o,i=setTimeout((function(){n(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchSuggest(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),500)},getSearchSuggest:function(e){var t=this;return n(r.default.mark((function n(){var s;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e){r.next=2;break}return r.abrupt("return");case 2:return t.setData({suggestList:[]}),r.next=5,a.default.getSearchSuggest({w:e.trim()});case 5:s=r.sent,console.log("getSearchSuggest",s),t.setData({suggestList:s});case 8:case"end":return r.stop()}}),n)})))()},_getSearchList:function(e){var t=arguments,s=this;return n(r.default.mark((function n(){var o,i,c,u,d,l;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=t.length>1&&void 0!==t[1]?t[1]:0,i=s.data,c=i.activeType,u=i.pageSize,console.log("offset",o),0===o&&s.setData({loading:!0}),wx.showLoading({title:"加载中..."}),d={w:e.trim(),t:c},"Singer"===s.data.activeType&&(d.offset=o,d.limit=u),r.next=9,a.default.getSearchList(d);case 9:l=r.sent,console.log("_getSearchList",l),s.updateSearchList(l);case 12:case"end":return r.stop()}}),n)})))()},updateSearchList:function(a){var s=this;return n(r.default.mark((function n(){var o,i,c,u,d,l,g,h,f,p,S,v;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return o=a.songs,i=void 0===o?[]:o,c=a.songLists,u=void 0===c?[]:c,d=a.singers,l=void 0===d?[]:d,g=a.total,h=void 0===g?0:g,f=a.offset,p=void 0===f?0:f,S=s.data.activeType,v=[],"Song"===S?(s.songs=i,v=i.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic},e)}))):"Singer"===S?(s.singers=l,v=l.map((function(e){return t({id:e.singerId,title:e.singerName,num:e.songNum,pic:e.singerPic},e)}))):(s.songLists=u,v=u.map((function(e){return t({id:e.dissId,title:e.dissTitle,num:e.songNum,pic:e.dissCover},e)}))),s.setData({total:h}),"Singer"===S&&0!==p&&(v=[].concat(e(s.data.searchList),e(v))),r.next=8,s.asyncSetData({searchList:v});case 8:return r.next=10,s.asyncSetData({loading:!1});case 10:wx.hideLoading();case 11:case"end":return r.stop()}}),n)})))()},onReachBottom:function(){return n(r.default.mark((function e(){return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("onReachBottom");case 1:case"end":return e.stop()}}),e)})))()},reachBottomHandle:function(){var e=this;return n(r.default.mark((function t(){var n,a,s,o,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,a=n.offset,s=n.pageSize,o=n.total,n.network,i=n.searchValue,c=a+s,console.log("reachBottomHandle total",o),!(c>=o)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getSearchList(i,c);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({inputValue:"",total:0,offset:0,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,r=(void 0===t?{}:t).dataset.id,n=this.data.searchSingers.find((function(e){return r===e.id}))||{},a=n.name,s=void 0===a?"":a,o=n.imageUrl,i=void 0===o?"":o;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(r,"&title=").concat(s,"&singerUrl=").concat(i)})},searchKeyWord:function(e){var t=e.detail;this.setData({inputValue:t,searchValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},changeType:function(e){var t=this;return n(r.default.mark((function n(){var a;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:console.log("changeType",e),a=e.target.dataset.type,t.setData({activeType:a,offset:0,total:0}),t._getSearchList(t.data.searchValue);case 4:case"end":return r.stop()}}),n)})))()},chooseSuggest:function(e){var t=e.currentTarget.dataset.word;console.log("chooseSuggest word",t),this.setData({searchValue:t,inputValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},updateSearchHistory:function(t,r){if(t){var n=t.trim(),a=r||e(this.data.searchHistoryList),s=a.findIndex((function(e){return e===n}));s>-1?(a.splice(s,1),a.unshift(n)):(a=[t].concat(e(a))).length>5&&(a=a.splice(0,5)),console.log("updateSearchHistory",a),this.setData({searchHistoryList:a}),wx.setStorageSync("ordersong.searchHistory",a)}},scrollBottom:function(e){"Singer"===this.data.activeType?(console.log("scrollBottom",e),this.reachBottomHandle()):wx.showToast({icon:"none",title:"已经到底了",duration:1500})},getHotSearchList:function(){var e=this;return n(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getHotsearch({});case 2:n=t.sent,console.log("hotSearchList",n),e.setData({hotSearchList:n.items||[]});case 5:case"end":return t.stop()}}),t)})))()},onHotSearch:function(e){var t=e.currentTarget.dataset.word;this.searchKeyWord({detail:t})},getOrderedSongListVersion:function(e){var t=e.detail;console.log("search getOrderedSongListVersion",t,"currentVersion = ",this.curOrderedSongListVersion);var r=t||{},n=r.orderedSongListVersion,a=r.leaseTime;wx.setStorageSync("ordersong.leaseTime",a),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==n&&this.getOrderedSongList()},getOrderedSongList:function(){var e=this;return n(r.default.mark((function t(){var n,s,o,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),t.next=3,a.default.getOrderedSongList();case 3:n=t.sent,s=n.orderedSongListVersion,n.carOrderedSongListVersion,o=n.songs,c=[],(i=void 0===o?[]:o).forEach((function(e){c.push(e.songId)})),e.setData({orderedSongList:i,orderedSongIdList:c,orderedCount:c.length}),e.curOrderedSongListVersion=s,wx.setStorageSync("ordersong.orderedSongs",i);case 13:case"end":return t.stop()}}),t)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"searchInput",type:"bind:input"},{name:"searchConfirm",type:"bind:confirm"},{name:"cancel",type:"catch:tap"},{name:"searchKeyWord",type:"bind:chooseKeyWord"},{name:"onHotSearch",type:"catch:tap"},{name:"chooseSuggest",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"scrollBottom",type:"bind:scrolltolower"},{name:"orderedCountChange",type:"bind:OrderedCountChange"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersongsearch/ordersongsearch.js'});require("modules/aiquting/pages/ordersongsearch/ordersongsearch.js");