$gwx1_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_36 || [];
function gz$gwx1_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#7360EF'])
Z([3,'navBarAttached'])
Z([3,'#fff'])
Z([3,'position:fixed;z-index:1;'])
Z([3,'light'])
Z([[7],[3,'homeTitle']])
Z([3,'onReportPageTouch'])
Z([3,'ordersong-home'])
Z([3,'home-content'])
Z([3,'homeContent'])
Z([[7],[3,'network']])
Z([3,'groupScroll'])
Z([[7],[3,'navFixedHeight']])
Z([3,'top-song-list'])
Z([3,'topSongList'])
Z([3,'orderedCountChange'])
Z([[7],[3,'activeType']])
Z([[7],[3,'orderedSongIdList']])
Z([1,true])
Z([[7],[3,'topSongList']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'topSongList']],[3,'length']]],[[2,'!'],[[7],[3,'loading']]]])
Z([1,false])
Z(z[21])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z(z[25])
Z([3,'getOrderedSongListVersion'])
Z([3,'closeUserInfoSet'])
Z([3,'useDefaultUserInfo'])
Z([3,'./images/wecarflow.png'])
Z([[7],[3,'userInfoSetShow']])
Z([3,'设置你的头像昵称用于创建爱趣听账号'])
Z([3,'爱趣听'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_36=true;
var x=['./modules/aiquting/pages/ordersonghome/ordersonghome.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_36_1()
var c2G=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'style',2,'styleName',3,'title',4],[],e,s,gg)
_(r,c2G)
var h3G=_mz(z,'view',['bind:touchstart',6,'class',1],[],e,s,gg)
var o4G=_mz(z,'view',['class',8,'id',1],[],e,s,gg)
var o6G=_n('searchbtn')
_(o4G,o6G)
var c5G=_v()
_(o4G,c5G)
if(_oz(z,10,e,s,gg)){c5G.wxVkey=1
var l7G=_mz(z,'tms-sticky',['bind:scroll',11,'offsetTop',1],[],e,s,gg)
_(c5G,l7G)
var a8G=_mz(z,'view',['class',13,'id',1],[],e,s,gg)
var e0G=_mz(z,'songlist',['bindOrderedCountChange',15,'listType',1,'orderedSongIdList',2,'showIndex',3,'songs',4],[],e,s,gg)
_(a8G,e0G)
var t9G=_v()
_(a8G,t9G)
if(_oz(z,20,e,s,gg)){t9G.wxVkey=1
}
t9G.wxXCkey=1
_(c5G,a8G)
}
else{c5G.wxVkey=2
var bAH=_n('network')
_rz(z,bAH,'showBtn',21,e,s,gg)
_(c5G,bAH)
}
c5G.wxXCkey=1
c5G.wxXCkey=3
c5G.wxXCkey=3
_(h3G,o4G)
var oBH=_mz(z,'tms-overlay',['hideOnTap',22,'lockScroll',1,'show',2],[],e,s,gg)
var xCH=_n('orderedbtn-tip')
_rz(z,xCH,'orderedCount',25,e,s,gg)
_(oBH,xCH)
_(h3G,oBH)
_(r,h3G)
var oDH=_n('orderedbtn')
_rz(z,oDH,'orderedCount',26,e,s,gg)
_(r,oDH)
var fEH=_n('orderlimitdialog')
_rz(z,fEH,'bind:updateVersion',27,e,s,gg)
_(r,fEH)
var cFH=_mz(z,'userinfoset',['bind:close',28,'bind:useDefaultUserInfo',1,'iconPath',2,'show',3,'text',4,'title',5],[],e,s,gg)
_(r,cFH)
var hGH=_n('protocol-modal')
_(r,hGH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersonghome/ordersonghome.wxml'] = [$gwx1_XC_36, './modules/aiquting/pages/ordersonghome/ordersonghome.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersonghome/ordersonghome.wxml'] = $gwx1_XC_36( './modules/aiquting/pages/ordersonghome/ordersonghome.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersonghome/ordersonghome";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersonghome/ordersonghome.js";define("modules/aiquting/pages/ordersonghome/ordersonghome.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../../@babel/runtime/helpers/objectSpread2");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=i(require("../../../../@babel/runtime/regenerator")),o=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../../@babel/runtime/helpers/slicedToArray"),a=i(require("../../logic/Controller")),s=i(require("../../utils/eventBus"));function i(e){return e&&e.__esModule?e:{default:e}}var c=["none","offline","unknown"],u=getApp().tms,d=u.getReporter();Page({data:{homeTitle:"",cndPath:"https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/",navFixedHeight:u.rpxToPx(176),searchHistoryList:[],userInfoSetShow:!1,defaultUserInfo:null,isUseDefaultUserInfo:!1,topSongList:[],singers:[],activeGroupId:"0",topListGroups:[],topTypes:[],activeTopId:"62",loading:!1,songs:[],network:!0,activeType:"Song",topTypeScrollLeft:0,total:0,offset:0,overlayIsShow:!1,orderedSongIdList:[]},queryTimer:null,isUpLimit:!1,scrollLeft:0,titleWrapHeight:0,orderedSongTimeOutId:-1,curOrderedSongListVersion:"",onReady:function(){var e=this,t=wx.createSelectorQuery();t.select("#titleWrap").boundingClientRect(),t.selectViewport().scrollOffset(),t.exec((function(t){var r=n(t,1)[0];console.log("onReady titleWrap",t),e.titleWrapHeight=r.height}))},onLoad:function(e){var t=this;return o(r.default.mark((function o(){var n,a,i,c,u,d;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:s.default.subscribeOverlayStatus("home",(function(e){t.setData({overlayIsShow:e})})),n=e.wecarId,a=e.channelId,i=e.carUserId,c=e.protocolVersion,u=e.appVersionName,"orderedsong"!==e.from&&(d={wecarId:n,channelId:a,carUserId:i,protocolVersion:Number(c),appVersionName:u},console.log("ordersong baseParam",d),wx.setStorageSync("ordersong.baseParam",d)),t.initNetwork(),t.checkUserInfo(),t.getPageData();case 6:case"end":return r.stop()}}),o)})))()},onShow:function(){var e=this;return o(r.default.mark((function t(){var o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=wx.getStorageSync("ordersong.searchHistory")||[],e.getOrderedSongList(),e.setData({searchHistoryList:o,overlayIsShow:!1});case 3:case"end":return t.stop()}}),t)})))()},onUnload:function(){clearInterval(this.queryTimer),s.default.unsubscribeOverlayStatus("home")},onHide:function(){console.log("home onHide",this.queryTimer),clearInterval(this.queryTimer)},getOrderedSongList:function(){var e=this;return o(r.default.mark((function t(){var o,n,s,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),t.next=3,a.default.getOrderedSongList();case 3:o=t.sent,n=o.orderedSongListVersion,o.carOrderedSongListVersion,s=o.songs,c=[],(i=void 0===s?[]:s).forEach((function(e){c.push(e.songId)})),e.setData({orderedSongList:i,orderedSongIdList:c,orderedCount:c.length}),e.curOrderedSongListVersion=n,wx.setStorageSync("ordersong.orderedSongs",i);case 13:case"end":return t.stop()}}),t)})))()},orderedCountChange:function(e){this.setData({orderedCount:e.detail}),s.default.startCountDown()},asyncSetData:function(e){var t=this;return new Promise((function(r){return t.setData(e,r)}))},getOrderedSongListVersion:function(e){var t=e.detail;console.log("home getOrderedSongListVersion",t);var r=t||{},o=r.orderedSongListVersion,n=r.leaseTime;wx.setStorageSync("ordersong.leaseTime",n),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==o&&this.getOrderedSongList()},initNetwork:function(){var e=this;return o(r.default.mark((function t(){var n,a,s;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var n=t.networkType,a=void 0===n?"":n,s=t.isConnected,i=void 0===s||s,u=!c.includes(a)||i;e.setData({network:u}),u&&o(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getPageData();case 2:case"end":return t.stop()}}),t)})))()})),t.next=3,new Promise((function(e){return wx.getNetworkType({complete:function(t){return e(t)}})}));case 3:n=t.sent,a=n.networkType,s=void 0===a?"":a,e.setData({network:"none"!==s});case 7:case"end":return t.stop()}}),t)})))()},getUserInfo:function(){var e=this;return o(r.default.mark((function t(){var o,n,s,i,c;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getUserInfo();case 2:o=t.sent,n=o.nickname,s=o.headImgUrl,i=wx.getStorageSync("ordersong.isUseDefaultUserInfo"),console.log("nickName",n),n&&"微信用户"!==n||i?(c={avatarUrl:s,nickName:n},wx.setStorageSync("ordersong.userInfo",c)):e.setData({userInfoSetShow:!0,defaultUserInfo:{nickName:n,avatarUrl:s}});case 8:case"end":return t.stop()}}),t)})))()},checkUserInfo:function(){console.log("checkUserInfo");var e=wx.getStorageSync("ordersong.userInfo");d.report2("report_checkUserInfo",e),e&&e.nickName||this.getUserInfo()},closeModal:function(){},closeUserInfoSet:function(e){var t=e.detail;this.setData({userInfoSetShow:!1}),wx.setStorageSync("ordersong.userInfo",t)},useDefaultUserInfo:function(){var e=this.data.defaultUserInfo;wx.setStorageSync("ordersong.userInfo",e),wx.setStorageSync("ordersong.isUseDefaultUserInfo",!0),this.setData({userInfoSetShow:!1})},navBarAttached:function(e){var t=e.detail,r=t.statusBarHeight,o=void 0===r?0:r,n=t.navBarHeight,a=o+(void 0===n?0:n);this.setData({navFixedHeight:a})},toSearchPage:function(e){var t=e.detail;wx.navigateTo({url:"/modules/aiquting/pages/ordersongsearch/ordersongsearch?keyword=".concat(t)})},toHotSingerPage:function(){wx.navigateTo({url:"/modules/aiquting/pages/ordersinger/ordersinger?orderedCount="+this.data.orderedCount})},formatSongList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return e.map((function(e){return t({id:e.songId,title:e.songName,name:e.singerName,pic:e.albumPic},e)}))},updateSongList:function(t){var n=arguments,a=this;return o(r.default.mark((function o(){var s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return s=n.length>1&&void 0!==n[1]?n[1]:0,i=a.formatSongList(t),0===s||(i=[].concat(e(a.data.topSongList),e(i))),a.setData({topSongList:i}),console.log("topSongList",i),r.next=6,a.asyncSetData({loading:!1});case 6:wx.hideLoading();case 7:case"end":return r.stop()}}),o)})))()},getPageData:function(){var e=this;return o(r.default.mark((function t(){var o,n,s,i,c,u;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({title:"加载中..."}),e.setData({loading:!0}),t.next=4,a.default.getOrderSongPage();case 4:o=t.sent,console.log("getPageData",o),n=o.singers,s=o.topListGroups,i=o.defaultTopListInfo,c=(null==i?void 0:i.songs)||[],u=e.formatSongList(c),e.setData({singers:n,topListGroups:s,topSongList:u,topTypes:(null==i?void 0:i.items)||[],loading:!1,activeGroupId:s.lenght?s[0].groupId:"0"}),wx.hideLoading();case 11:case"end":return t.stop()}}),t)})))()},getTopList:function(e){var t=this;return o(r.default.mark((function o(){var n,s,i,c,u;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,a.default.getTopList({groupId:e});case 2:n=r.sent,s=n.topListInfo,console.log("getTopList",s),i=s.items,c=s.songs,u=t.formatSongList(c),t.setData({topSongList:u,topTypes:i||[],activeTopId:i.length?i[0].topId:"62",loading:!1});case 8:case"end":return r.stop()}}),o)})))()},getTopListDetail:function(t){var n=arguments,s=this;return o(r.default.mark((function o(){var i,c,u,d,l;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return i=n.length>1&&void 0!==n[1]?n[1]:0,wx.showLoading({title:"加载中..."}),r.next=4,a.default.getTopListDetail({topId:t,offset:i,limit:50});case 4:c=r.sent,console.log("getTopListDetail",c),u=c.songInfos,d=c.total,l=s.formatSongList(u),s.setData({total:d,topSongList:i?[].concat(e(s.data.topSongList),e(l)):l}),wx.hideLoading();case 10:case"end":return r.stop()}}),o)})))()},goToSingerDetail:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,o=void 0===r?"":r;wx.navigateTo({url:"/modules/aiquting/pages/ordersongdetail/ordersongdetail?listType=Singer&id=".concat(o,"&orderedCount=").concat(this.data.orderedCount)})},changeGroup:function(e){var t=this;return o(r.default.mark((function o(){var n,a,s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.currentTarget||{},a=n.dataset,s=(void 0===a?{}:a).id,(i=void 0===s?"":s)===t.data.activeGroupId){r.next=7;break}return t.setData({activeGroupId:i,total:0,offset:0,topTypeScrollLeft:0}),r.next=6,t.getTopList(i);case 6:t.resetPageScroll();case 7:case"end":return r.stop()}}),o)})))()},changTop:function(e){var t=this;return o(r.default.mark((function o(){var n,a,s,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(n=e.currentTarget||{},a=n.dataset,s=(void 0===a?{}:a).id,(i=void 0===s?"":s)===t.data.activeTopId){r.next=8;break}return t.setData({activeTopId:i,total:0,offset:0}),t.resetTopTypeScroll(i),r.next=7,t.getTopListDetail(i);case 7:t.resetPageScroll();case 8:case"end":return r.stop()}}),o)})))()},onReachBottom:function(){var e=this;return o(r.default.mark((function t(){var o,n,a,s,i;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("home onReachBottom"),o=e.data,n=o.activeTopId,a=o.offset,s=o.total,i=a+50,!(s&&i>=s)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:i}),e.getTopListDetail(n,i);case 8:case"end":return t.stop()}}),t)})))()},onTopTypeScroll:function(e){var t=e.detail,r=t.scrollLeft;t.scrollTop,t.scrollHeight,t.scrollWidth;console.log("onTopTypeScroll scroll",e.detail),this.scrollLeft=r},resetPageScroll:function(){var e=wx.createSelectorQuery();e.select("#titleWrap").boundingClientRect(),e.select("#searchbtn").boundingClientRect(),e.select("#hotSinger").boundingClientRect(),e.select("#singerList").boundingClientRect(),e.selectViewport().scrollOffset(),e.exec((function(e){var t=n(e,5),r=t[0],o=t[1],a=t[2],s=t[3],i=t[4],c=r.height+o.height+a.height+s.height;i.scrollTop>c&&wx.pageScrollTo({scrollTop:c+20,duration:20})}))},resetTopTypeScroll:function(e){var t=this,r=wx.createSelectorQuery(),o="#topType"+e;r.select("#topTypeWrap").boundingClientRect(),r.select(o).boundingClientRect(),r.exec((function(e){var r=n(e,2),o=r[0],a=r[1],s=a.left,i=a.width;if(s>o.width/2){var c=s-o.width/2+i/2;t.setData({topTypeScrollLeft:t.scrollLeft+c})}}))},groupScroll:function(e){var t=e.detail,r=(t.isFixed,t.scrollTop),o=this.data.homeTitle;r>=this.titleWrapHeight/2&&!o&&this.setData({homeTitle:"趣点歌"}),r<this.titleWrapHeight/2&&o&&this.setData({homeTitle:""})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"toHotSingerPage",type:"bind:tap"},{name:"goToSingerDetail",type:"catch:tap"},{name:"changeGroup",type:"catch:tap"},{name:"changTop",type:"catch:tap"},{name:"orderedCountChange",type:"bind:OrderedCountChange"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"},{name:"closeUserInfoSet",type:"bind:close"},{name:"useDefaultUserInfo",type:"bind:useDefaultUserInfo"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersonghome/ordersonghome.js'});require("modules/aiquting/pages/ordersonghome/ordersonghome.js");