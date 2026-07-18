$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,'点歌台'])
Z([3,'home-tab'])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'checkCurrentTab'])
Z([3,'tab-singer'])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([[2,'==='],[[7],[3,'state']],[[6],[[7],[3,'item']],[3,'index']]])
Z([[2,'==='],[[7],[3,'state']],[1,'singer']])
Z([[6],[[7],[3,'singerList']],[3,'length']])
Z([[7],[3,'singerList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'network']]],[[2,'!'],[[7],[3,'loading']]]])
Z([[2,'==='],[[7],[3,'state']],[1,'list']])
Z([3,'hotItem'])
Z([[7],[3,'hotCitySliceData']])
Z(z[7])
Z([[2,'==='],[[7],[3,'rankType']],[1,'CITY']])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z(z[15])
Z([[2,'==='],[[7],[3,'state']],[1,'surge']])
Z(z[22])
Z([3,'true'])
Z([[7],[3,'surgeSongList']])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./modules/songrequest/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var h1B=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,h1B)
var o2B=_n('searchbtn')
_(r,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',5,e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'view',['catchtap',8,'class',1,'data-state',2],[],t7B,a6B,gg)
var xAC=_v()
_(o0B,xAC)
if(_oz(z,11,t7B,a6B,gg)){xAC.wxVkey=1
}
xAC.wxXCkey=1
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=2
_2z(z,6,l5B,e,s,gg,o4B,'item','index','index')
var oBC=_n('scroll-view')
var fCC=_v()
_(oBC,fCC)
if(_oz(z,12,e,s,gg)){fCC.wxVkey=1
var oFC=_n('view')
var cGC=_v()
_(oFC,cGC)
if(_oz(z,13,e,s,gg)){cGC.wxVkey=1
var oHC=_n('singerlist')
_rz(z,oHC,'singerList',14,e,s,gg)
_(cGC,oHC)
}
else if(_oz(z,15,e,s,gg)){cGC.wxVkey=2
var lIC=_n('network')
_(cGC,lIC)
}
cGC.wxXCkey=1
cGC.wxXCkey=3
cGC.wxXCkey=3
_(fCC,oFC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,16,e,s,gg)){cDC.wxVkey=1
var aJC=_n('view')
var eLC=_v()
_(aJC,eLC)
var bMC=function(xOC,oNC,oPC,gg){
var cRC=_v()
_(oPC,cRC)
if(_oz(z,20,xOC,oNC,gg)){cRC.wxVkey=1
}
cRC.wxXCkey=1
return oPC
}
eLC.wxXCkey=2
_2z(z,18,bMC,e,s,gg,eLC,'hotItem','index','index')
var tKC=_v()
_(aJC,tKC)
if(_oz(z,21,e,s,gg)){tKC.wxVkey=1
var hSC=_mz(z,'songlist',['bind:uploadList',22,'songs',1],[],e,s,gg)
_(tKC,hSC)
}
else if(_oz(z,24,e,s,gg)){tKC.wxVkey=2
var oTC=_n('network')
_(tKC,oTC)
}
tKC.wxXCkey=1
tKC.wxXCkey=3
tKC.wxXCkey=3
_(cDC,aJC)
}
var hEC=_v()
_(oBC,hEC)
if(_oz(z,25,e,s,gg)){hEC.wxVkey=1
var cUC=_mz(z,'songlist',['bind:uploadList',26,'showSurge',1,'songs',2],[],e,s,gg)
_(hEC,cUC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
_(c3B,oBC)
_(r,c3B)
var oVC=_n('note')
_rz(z,oVC,'bind:syncSongList',29,e,s,gg)
_(r,oVC)
var lWC=_n('protocol-modal')
_(r,lWC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = [$gwx16_XC_8, './modules/songrequest/pages/index/index.wxml'];else __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = $gwx16_XC_8( './modules/songrequest/pages/index/index.wxml' );
	;__wxRoute = "modules/songrequest/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/index/index.js";define("modules/songrequest/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray");require("../../../../@babel/runtime/helpers/Arrayincludes");var n=i(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=i(require("../../logic/Controller"));function i(e){return e&&e.__esModule?e:{default:e}}var s=["none","offline"],o=getApp().tms;Page({data:{navFixedHeight:o.rpxToPx(176),useNativeComponent:!0,sourceInfo:"",wecarId:"",frontColor:"#fff",scrollTop:0,backgroundColor:"linear-gradient(180deg, rgba(255, 56, 53, 0.1015) 0%, rgba(253, 26, 24, 0) 100%);",heightNav:"",searchMsg:"",placeholderStyle:"color: #aeaeae;font-size: 14px;font-weight: bold;line-height: 20px;text-align: left; ",singers:[],singerList:[],state:"singer",tabList:[{name:"歌手",index:"singer"},{name:"点唱榜",index:"list"},{name:"飙升榜",index:"surge"}],singerRanksData:[{singerType:100,name:"全部"},{singerType:0,name:"男"},{singerType:1,name:"女"},{singerType:2,name:"组合"}],pageSize:20,pageIndex:1,singerAreaData:[{singerArea:100,name:"全部"},{singerArea:0,name:"港台"},{singerArea:1,name:"内地"},{singerArea:2,name:"日韩"},{singerArea:3,name:"欧美"}],singerType:"",singerArea:"",hotSingers:[],singerTotal:0,currentPage:1,limit:20,ranksSubTypes:[],rankId:"",subType:"",rankType:"",songs:[],hotCityData:[],hotCitySliceData:[],code:"",city:{},listTotal:0,surgeSongList:[],surgePageSize:20,surgePageIndex:1,surgeTotal:0,network:!1,loading:!0},ranks:[],target:{},nowNetworkType:"",ifLoad:!1,lastNetwork:"",options:{},onLoad:function(e){var t=this;return a(n.default.mark((function i(){var o,u,c,g,d,f;return n.default.wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return o=e.wecarId,u=e.sourceInfo,t.options=e,r.default.setWecarId(o),i.next=5,r.default.getWecarStatAppverInfo();case 5:return r.default.setSourceInfo(u),t.setData({sourceInfo:u,wecarId:o}),wx.onNetworkStatusChange((function(e){var r=e.networkType,i=void 0===r?"":r,o=!s.includes(i);t.setData({network:o});var u=t.nowNetworkType,c=void 0===u?"":u,g=t.target,d=void 0===g?{}:g;o&&c?a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t[c]({target:d});case 2:case"end":return e.stop()}}),e)})))():o&&a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.getInitData();case 2:case"end":return e.stop()}}),e)})))(),t.lastNetwork=i})),i.next=10,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 10:if(c=i.sent,g=c.networkType,d=void 0===g?"":g,f=!s.includes(d),t.setData({network:f}),!f){i.next=18;break}return i.next=18,t.getInitData();case 18:t.setData({loading:!1});case 19:case"end":return i.stop()}}),i)})))()},onShow:function(){return a(n.default.mark((function e(){return n.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)})))()},getInitData:function(){var e=this;return a(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.ifLoad){t.next=11;break}return t.next=3,e.getSingerArea();case 3:return t.next=5,e.getSingerType();case 5:return t.next=7,e.getRank();case 7:return t.next=9,e.getHotCity();case 9:return t.next=11,e.getSubtypes();case 11:return t.next=13,e.getSearchSinger();case 13:return t.next=15,e.getSurgeSongList();case 15:e.ifLoad=!0;case 16:case"end":return t.stop()}}),t)})))()},navBarAttached:function(e){var t=e.detail,n=t.statusBarHeight,a=void 0===n?0:n,r=t.navBarHeight,i=a+(void 0===r?0:r);this.setData({navFixedHeight:i})},checkCurrentTab:function(e){var t=e.currentTarget,n=(void 0===t?{}:t).dataset,a=(void 0===n?{}:n).state,r=void 0===a?"":a;return this.data.state!==r&&this.setData({state:r}),!1},singerAreaClick:function(e){var t=e.target,n=void 0===t?{}:t,a=n.dataset,r=(void 0===a?{}:a).singerarea;if(this.setData({singerArea:r,currentPage:1,singerList:[]}),!this.data.network)return this.nowNetworkType="singerAreaClick",void(this.target=n);this.getSearchSinger()},getSingerArea:function(){var e=this.data,t=e.singerAreaData,n=void 0===t?[]:t,a=e.singerArea,r=100;r=a||0===a?a:n[0].singerArea||r,this.setData({singerArea:r,currentPage:1,singerList:[]}),this.getRecommendSingerList()},singerRanksClick:function(e){var t=e.target,n=void 0===t?{}:t,a=n.dataset,r=(void 0===a?{}:a).singertype;if(this.setData({singerType:r,currentPage:1,singerList:[]}),!this.data.network)return this.nowNetworkType="singerRanksClick",void(this.target=n);this.getSearchSinger()},getSingerType:function(){var e=this.data,t=e.singerRanksData,n=void 0===t?[]:t,a=e.singerType,r=100;r=a||0===a?a:n[0].singerType||r,this.setData({singerType:r}),this.getRecommendSingerList()},getRecommendSingerList:function(){var e=this;return a(n.default.mark((function t(){var a,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={num:10},t.next=3,r.default.getHotSingers(a);case 3:i=t.sent,e.setData({singers:i});case 5:case"end":return t.stop()}}),t)})))()},getSearchSinger:function(){var e=this;return a(n.default.mark((function a(){var i,s,o,u,c,g,d,f,p,l,h;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(wx.showLoading({title:"加载中..."}),i=e.data,s=i.limit,o=i.currentPage,u=i.singerType,c=i.singerArea,g=i.singerList,d={singerType:u,singerArea:c,pageSize:s,pageIndex:o},!(e.data.singerTotal&&g.length>=e.data.singerTotal)){n.next=6;break}return wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 6:return n.next=8,r.default.searchsinger(d);case 8:f=n.sent,p=f.singers,l=void 0===p?[]:p,h=f.total,e.setData({singerList:[].concat(t(g),t(l)),singerTotal:h}),wx.hideLoading();case 14:case"end":return n.stop()}}),a)})))()},getRank:function(){var e=this;return a(n.default.mark((function t(){var a,i,s,o,u,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={},t.next=3,r.default.getrank(a);case 3:i=t.sent,s=i[0]||{},o=s.id,u=void 0===o?"":o,c=e.data.rankId||u,e.ranks=i,e.setData({rankId:c});case 8:case"end":return t.stop()}}),t)})))()},getSubtypes:function(){var e=arguments,t=this;return a(n.default.mark((function a(){var r,i,s,o,u,c,g,d,f,p,l,h,v,k,x;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.length>0&&void 0!==e[0]?e[0]:"",i=t.ranks,s=void 0===i?[]:i,o=t.data,u=o.rankId,c=void 0===u?"":u,g=o.city.code,d=void 0===g?"":g,f=r||c,p=s.find((function(e){return e.id===f}))||s[0]||{},l=p.subTypes,h=void 0===l?[]:l,v=p.rankType,k=void 0===v?"DEFAULT":v,x=h[0]||"","DEFAULT"!==k&&d&&(x=d),t.setData({ranksSubTypes:h,subType:x,rankType:k,pageIndex:1,songs:[]}),t.getRankSong();case 9:case"end":return n.stop()}}),a)})))()},ranksItemClick:function(e){var t=e.target,n=(void 0===t?{}:t).dataset,a=(void 0===n?{}:n).id,r=void 0===a?"":a;this.getSubtypes(r),this.setData({rankId:r}),"CITY"===this.data.rankType&&this.getCode(),this.setData({pageIndex:1,songs:[]}),this.getRankSong()},ranksSubItemClick:function(e){var t=e.target,n=void 0===t?{}:t,a=n.dataset,r=(void 0===a?{}:a).name,i=void 0===r?"":r;if(this.setData({subType:i}),this.setData({pageIndex:1,songs:[]}),!this.data.network)return this.nowNetworkType="ranksSubItemClick",void(this.target=n);this.getRankSong()},uploadList:function(e){var t=this;return a(n.default.mark((function a(){var r,i,s;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:r=e.detail,i=(void 0===r?{}:r).songList,s=void 0===i?[]:i,t.setData({songs:s});case 3:case"end":return n.stop()}}),a)})))()},getRankSong:function(){var e=this;return a(n.default.mark((function a(){var i,s,o,u,c,g,d,f,p,l,h,v,k,x,y;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(i=e.data,s=i.pageSize,o=i.pageIndex,u=e.data.subType,c=e.data,g=c.rankType,d=c.code,f=c.rankId,p=c.songs,!(e.data.listTotal&&p.length>=e.data.listTotal)){n.next=6;break}return wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 6:return"CITY"===g&&(u=d),l={rankId:f,subType:u,pageSize:s,pageIndex:o},n.next=10,r.default.getranksong(l);case 10:if(h=n.sent,v=h.songs,k=h.total,x=h.errCode,y=void 0===x?0:x,v.length||y){n.next=18;break}return wx.showToast({icon:"none",title:"已经到底啦"}),n.abrupt("return");case 18:e.setData({songs:[].concat(t(p),t(v)),listTotal:k});case 19:case"end":return n.stop()}}),a)})))()},onReachBottom:function(){var e=this;return a(n.default.mark((function t(){var a,r,i,s,o,u,c,g,d;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=e.data,r=a.state,i=void 0===r?"":r,s=a.pageIndex,o=void 0===s?0:s,u=a.currentPage,c=void 0===u?0:u,g=a.surgePageIndex,d=void 0===g?0:g,a.network){t.next=4;break}return wx.showToast({icon:"none",title:"网络状态不佳，加载失败"}),t.abrupt("return");case 4:if("list"!==i){t.next=9;break}return t.next=7,e.asyncSetData({pageIndex:o+1});case 7:return t.next=9,e.getRankSong();case 9:if("singer"!==i){t.next=14;break}return t.next=12,e.asyncSetData({currentPage:c+1});case 12:return t.next=14,e.getSearchSinger();case 14:if("surge"!==i){t.next=19;break}return t.next=17,e.asyncSetData({surgePageIndex:d+1});case 17:return t.next=19,e.getSurgeSongList();case 19:case"end":return t.stop()}}),t)})))()},getHotCity:function(){var e=this;return a(n.default.mark((function t(){var a,i;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a={},t.next=3,r.default.gethotcity(a);case 3:i=t.sent,e.setData({hotCityData:i}),e.getHotCitySlice();case 6:case"end":return t.stop()}}),t)})))()},getHotCitySlice:function(){var t=this.data.hotCityData,n=void 0===t?[]:t,a={};try{var r=wx.getStorageSync("songCity")||{},i=r.code,s=void 0===i?0:i;s&&(a=e({},r),(n=n.filter((function(e){return e.code!==s}))).unshift(a))}catch(e){}var o=n.slice(0,4);o.push({name:"更多",code:"00000"}),this.setData({hotCitySliceData:o,city:a}),this.getCode()},hotCitySlice:function(e){var t=e.target,n=(void 0===t?{}:t).dataset,a=(void 0===n?{}:n).code,r=void 0===a?"":a;this.setData({code:r}),"00000"!==r?(this.setData({pageIndex:1,songs:[]}),this.getRankSong()):wx.navigateTo({url:"/modules/songrequest/pages/morecity/morecity"})},getCode:function(){var e=this.data.hotCitySliceData,t=(void 0===e?[]:e)[0].code||"";this.setData({code:t})},getSurgeSongList:function(){var e=this;return a(n.default.mark((function a(){var i,s,o,u,c,g,d,f,p,l,h,v,k,x,y,w,S;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return i=e.ranks.find((function(e){return"飙升榜"===e.name}))||{},s=i.id,o=void 0===s?"2":s,u=e.data,c=u.surgePageSize,g=void 0===c?0:c,d=u.surgeSongList,f=u.surgePageIndex,l={pageSize:g,pageIndex:p=void 0===f?0:f,subType:"",rankId:o},n.next=5,r.default.getranksong(l);case 5:if(h=n.sent,v=h.songs,k=h.total,x=h.errCode,y=void 0===x?0:x,w=k>999?999:k,v.length||y||!(d.length>=0)){n.next=15;break}return wx.showToast({icon:"none",title:"已经到底啦"}),e.setData({surgePageIndex:p-1}),n.abrupt("return");case 15:S=[].concat(t(d),t(v)).slice(0,999),e.setData({surgeSongList:S,surgeTotal:w});case 17:case"end":return n.stop()}}),a)})))()},syncSongList:function(t){var n=t.detail,a=(void 0===n?{}:n).songs,r=void 0===a?[]:a,i=this.data,s=i.surgeSongList,o=void 0===s?[]:s,u=i.songs;o=o.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),u=u.map((function(t){var n=t.id,a=r.some((function(e){return e.id===n}));return e(e({},t),{},{ordered:a})})),this.setData({surgeSongList:o,songs:u})},asyncSetData:function(e){var t=this;return a(n.default.mark((function a(){return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,new Promise((function(n){return t.setData(e,n)}));case 2:case"end":return n.stop()}}),a)})))()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"checkCurrentTab",type:"catch:tap"},{name:"singerAreaClick",type:"catch:tap"},{name:"singerRanksClick",type:"catch:tap"},{name:"ranksSubItemClick",type:"catch:tap"},{name:"hotCitySlice",type:"catch:tap"},{name:"uploadList",type:"bind:uploadList"},{name:"syncSongList",type:"bind:syncSongList"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/index/index.js'});require("modules/songrequest/pages/index/index.js");