$gwx1_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_12 || [];
function gz$gwx1_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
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
Z(z[1])
Z(z[11])
Z([[7],[3,'searchValue']])
Z([[7],[3,'network']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'没有找到相关内容'])
Z([3,'scrollBottom'])
Z([3,'search-list'])
Z([1,true])
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'searchPick'])
Z([3,'toDetail'])
Z(z[14])
Z([[7],[3,'activeType']])
Z([[7],[3,'searchList']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_12=true;
var x=['./modules/aiquting/components/picksearch/picksearch.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_12_1()
var bMC=_n('view')
_rz(z,bMC,'class',0,e,s,gg)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,1,e,s,gg)){oNC.wxVkey=1
}
var xOC=_v()
_(bMC,xOC)
if(_oz(z,2,e,s,gg)){xOC.wxVkey=1
var cRC=_mz(z,'searchhistory',['bind:chooseKeyWord',3,'border',1,'searchHistoryList',2],[],e,s,gg)
_(xOC,cRC)
}
var oPC=_v()
_(bMC,oPC)
if(_oz(z,6,e,s,gg)){oPC.wxVkey=1
var hSC=_v()
_(oPC,hSC)
var oTC=function(oVC,cUC,lWC,gg){
var tYC=_mz(z,'view',['catchtap',9,'class',1,'data-word',2],[],oVC,cUC,gg)
var eZC=_mz(z,'highlight',['key',12,'text',1],[],oVC,cUC,gg)
_(tYC,eZC)
_(lWC,tYC)
return lWC
}
hSC.wxXCkey=4
_2z(z,7,oTC,e,s,gg,hSC,'item','index','index')
}
var fQC=_v()
_(bMC,fQC)
if(_oz(z,14,e,s,gg)){fQC.wxVkey=1
var b1C=_v()
_(fQC,b1C)
if(_oz(z,15,e,s,gg)){b1C.wxVkey=1
var o2C=_v()
_(b1C,o2C)
if(_oz(z,16,e,s,gg)){o2C.wxVkey=1
var x3C=_n('empty')
_rz(z,x3C,'tips',17,e,s,gg)
_(o2C,x3C)
}
else{o2C.wxVkey=2
var o4C=_mz(z,'scroll-view',['bindscrolltolower',18,'class',1,'scrollY',2],[],e,s,gg)
var f5C=_v()
_(o4C,f5C)
if(_oz(z,21,e,s,gg)){f5C.wxVkey=1
var c6C=_mz(z,'songlist',['bind:listItemClick',22,'bind:toDetail',1,'keyWord',2,'listType',3,'songs',4],[],e,s,gg)
_(f5C,c6C)
}
f5C.wxXCkey=1
f5C.wxXCkey=3
_(o2C,o4C)
}
o2C.wxXCkey=1
o2C.wxXCkey=3
o2C.wxXCkey=3
}
else{b1C.wxVkey=2
var h7C=_n('network')
_rz(z,h7C,'showBtn',27,e,s,gg)
_(b1C,h7C)
}
b1C.wxXCkey=1
b1C.wxXCkey=3
b1C.wxXCkey=3
}
oNC.wxXCkey=1
xOC.wxXCkey=1
xOC.wxXCkey=3
oPC.wxXCkey=1
oPC.wxXCkey=3
fQC.wxXCkey=1
fQC.wxXCkey=3
_(r,bMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/picksearch/picksearch.wxml'] = [$gwx1_XC_12, './modules/aiquting/components/picksearch/picksearch.wxml'];else __wxAppCode__['modules/aiquting/components/picksearch/picksearch.wxml'] = $gwx1_XC_12( './modules/aiquting/components/picksearch/picksearch.wxml' );
	;__wxRoute = "modules/aiquting/components/picksearch/picksearch";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/picksearch/picksearch.js";define("modules/aiquting/components/picksearch/picksearch.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),a=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var i,o=["none","offline","unknown"],c=0;getApp().tms;Component({behaviors:[],properties:{pickedSongs:{type:Array,value:[]}},data:{songList:[],singers:[],songs:[],searchList:[],searchValue:"",loading:!1,total:0,offset:0,pageSize:10,pageIndex:1,inputValue:"",network:!0,searchSingers:[],searchHistoryList:[],typeList:[{type:"Song",text:"歌曲"},{type:"SongList",text:"歌单"},{type:"Singer",text:"歌手"}],suggestList:[],activeType:"Song"},songList:[],singers:[],songs:[],lastNetwork:"",lifetimes:{created:function(){},attached:function(){var e=this;return n(a.default.mark((function t(){var r,s,i;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.initSearchHistoryList({}),wx.onNetworkStatusChange((function(t){var r=t.networkType,s=void 0===r?"":r,i=t.isConnected,c=void 0===i||i,u=!o.includes(s)||c;e.setData({network:u}),u&&n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getInitData();case 2:case"end":return t.stop()}}),t)})))(),e.lastNetwork=s})),t.next=4,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 4:r=t.sent,s=r.networkType,i=void 0===s?"":s,e.setData({network:"none"!==i});case 8:case"end":return t.stop()}}),t)})))()},moved:function(){},detached:function(){}},observers:{pickedSongs:function(e){console.log("observers pickedSongs",e);var t=this.data,a=t.searchList,n=t.activeType,r=(e.index,e.map((function(e){return e.songId})));"Song"===n&&(a.forEach((function(e){var t=r.includes(e.songId);console.log("observers isPick",t),e.isPick=t})),console.log("observers searchList, index",a),this.setData({searchList:a}))}},methods:{asyncSetData:function(e){var t=this;return new Promise((function(a){return t.setData(e,a)}))},initSearchHistoryList:function(e){var t=e.keyword,a=wx.getStorageSync("ordersong.searchHistory")||[];console.log("searchHistoryListCache",a),this.setData({searchHistoryList:a}),this.updateSearchHistory(t,a)},getInitData:function(){var e=this;return n(a.default.mark((function t(){return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(wx.showLoading({title:"加载中..."}),!e.data.searchValue){t.next=4;break}return t.next=4,e._getSearchList(e.data.searchValue);case 4:wx.hideLoading();case 5:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,a=t.statusBarHeight,n=void 0===a?0:a,r=t.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},uploadList:function(e){var t=this;return n(a.default.mark((function n(){var r,s,i;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:r=e.detail,s=(void 0===r?{}:r).songList,i=void 0===s?[]:s,t.setData({songs:i});case 3:case"end":return a.stop()}}),n)})))()},searchConfirm:function(e){var t=e.detail.value,a=void 0===t?"":t;console.log("searchConfirm",a),this.setData({searchValue:a,offset:0}),this._getSearchList(a),a.trim()&&this.updateSearchHistory(a)},searchInput:function(e){var t=this;console.log("searchInput",e);var r=e.detail.value,s=void 0===r?"":r;this.setData({searchValue:"",inputValue:s});var o=(new Date).valueOf();0!==c&&o-c<300&&(clearTimeout(i),i=null),c=o,i=setTimeout((function(){n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getSearchSuggest(s);case 2:i=null;case 3:case"end":return e.stop()}}),e)})))()}),500)},getSearchSuggest:function(e){var t=this;return n(a.default.mark((function n(){var s;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e){a.next=2;break}return a.abrupt("return");case 2:return t.setData({suggestList:[]}),a.next=5,r.default.getSearchSuggest({w:e.trim()});case 5:s=a.sent,console.log("getSearchSuggest",s),t.setData({suggestList:s});case 8:case"end":return a.stop()}}),n)})))()},_getSearchList:function(e){var t=arguments,s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=t.length>1&&void 0!==t[1]?t[1]:0,o=s.data,c=o.activeType,u=o.pageSize,console.log("offset",i),0===i&&s.setData({loading:!0}),wx.showLoading({title:"加载中..."}),l={w:e.trim(),t:c},"Singer"===s.data.activeType&&(l.offset=i,l.limit=u),a.next=9,r.default.getSearchList(l);case 9:d=a.sent,console.log("_getSearchList",d),s.updateSearchList(d);case 12:case"end":return a.stop()}}),n)})))()},updateSearchList:function(r){var s=this;return n(a.default.mark((function n(){var i,o,c,u,l,d,h,g,f,p,v,m,S,y;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return i=r.songs,o=void 0===i?[]:i,c=r.songLists,u=void 0===c?[]:c,l=r.singers,d=void 0===l?[]:l,h=r.total,g=void 0===h?0:h,f=r.offset,p=void 0===f?0:f,v=s.data.activeType,m=[],S=s.properties.pickedSongs,y=S.map((function(e){return e.songId})),"Song"===v?(s.songs=o,m=o.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic,isPick:y.includes(e.songId)},e)}))):"Singer"===v?(s.singers=d,m=d.map((function(e){return t({id:e.singerId,title:e.singerName,num:e.songNum,pic:e.singerPic},e)}))):(s.songLists=u,m=u.map((function(e){return t({id:e.dissId,title:e.dissTitle,num:e.songNum,pic:e.dissCover},e)}))),s.setData({total:g}),"Singer"===v&&0!==p&&(m=[].concat(e(s.data.searchList),e(m))),a.next=10,s.asyncSetData({searchList:m});case 10:return a.next=12,s.asyncSetData({loading:!1});case 12:wx.hideLoading();case 13:case"end":return a.stop()}}),n)})))()},onReachBottom:function(){return n(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:console.log("onReachBottom");case 1:case"end":return e.stop()}}),e)})))()},reachBottomHandle:function(){var e=this;return n(a.default.mark((function t(){var n,r,s,i,o,c;return a.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=e.data,r=n.offset,s=n.pageSize,i=n.total,n.network,o=n.searchValue,c=r+s,console.log("reachBottomHandle total",i),!(c>=i)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getSearchList(o,c);case 8:case"end":return t.stop()}}),t)})))()},cancel:function(){this.setData({inputValue:"",total:0,offset:0,searchValue:""})},handleSingerTap:function(e){var t=e.currentTarget,a=(void 0===t?{}:t).dataset.id,n=this.data.searchSingers.find((function(e){return a===e.id}))||{},r=n.name,s=void 0===r?"":r,i=n.imageUrl,o=void 0===i?"":i;wx.navigateTo({url:"/modules/songrequest/pages/singerdetail/singerdetail?singerId=".concat(a,"&title=").concat(s,"&singerUrl=").concat(o)})},searchKeyWord:function(e){var t=e.detail;this.setData({inputValue:t,searchValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},changeType:function(e){var t=this;return n(a.default.mark((function n(){var r;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:console.log("changeType",e),r=e.target.dataset.type,t.setData({activeType:r,offset:0,total:0}),t._getSearchList(t.data.searchValue);case 4:case"end":return a.stop()}}),n)})))()},chooseSuggest:function(e){var t=e.currentTarget.dataset.word;console.log("chooseSuggest word",t),this.setData({searchValue:t,inputValue:t,total:0}),this._getSearchList(t),this.updateSearchHistory(t)},updateSearchHistory:function(t,a){if(t){var n=t.trim(),r=a||e(this.data.searchHistoryList),s=r.findIndex((function(e){return e===n}));s>-1?(r.splice(s,1),r.unshift(n)):(r=[t].concat(e(r))).length>5&&(r=r.splice(0,5)),console.log("updateSearchHistory",r),this.setData({searchHistoryList:r}),wx.setStorageSync("ordersong.searchHistory",r)}},scrollBottom:function(e){"Singer"===this.data.activeType&&(console.log("scrollBottom",e),this.reachBottomHandle())},searchPick:function(e){console.log("~~~searchPick: e",e);var t=e.detail,a=t.isPick;t.index,this.data.searchList;a||this.triggerEvent("onSearchPick",t)},toDetail:function(e){console.log("~~~toDetail: e",e);var t=e.detail,a=t.id,n=t.listType;this.triggerEvent("toDetail",{id:a,listType:n})}},tmsAutoReport:!0,tmsReportEvents:[{name:"searchInput",type:"bind:input"},{name:"searchConfirm",type:"bind:confirm"},{name:"cancel",type:"catch:tap"},{name:"searchKeyWord",type:"bind:chooseKeyWord"},{name:"chooseSuggest",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"scrollBottom",type:"bind:scrolltolower"},{name:"searchPick",type:"bind:listItemClick"},{name:"toDetail",type:"bind:toDetail"}],tmsComponentName:"picksearch"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/picksearch/picksearch.js'});require("modules/aiquting/components/picksearch/picksearch.js");