$gwx_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_50 || [];
function gz$gwx_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#ffe60f'])
Z([1,false])
Z([3,'header'])
Z([3,'闲鱼'])
Z([[7],[3,'showAllContent']])
Z([[6],[[7],[3,'groupShelfData']],[3,'showShelf']])
Z([[7],[3,'groupShelfData']])
Z([3,'z-index: 11100;'])
Z([3,'handleDragStart'])
Z([3,'handlePullDownRefresh'])
Z([3,'handleScroll'])
Z([3,'home-page'])
Z([1,true])
Z(z[0])
Z([[7],[3,'refreshing']])
Z([a,[[7],[3,'fixedHeight']],[3,'rpx']])
Z([[2,'?:'],[[7],[3,'showFixedHeader']],[1,false],[1,true]])
Z(z[12])
Z([a,[3,'height:calc(100vh - '],[[7],[3,'navbarHeight']],[3,'px); max-height:calc(100vh - '],[[7],[3,'navbarHeight']],[3,'px);']])
Z([3,'content-wrap'])
Z([3,'idx'])
Z([[7],[3,'iconList']])
Z(z[20])
Z([3,'iconItemAppear'])
Z([[7],[3,'item']])
Z(z[12])
Z(z[20])
Z([3,'item'])
Z([[7],[3,'bannerList']])
Z(z[20])
Z([3,'bannerItemAppear'])
Z(z[24])
Z(z[12])
Z(z[4])
Z([3,'groupShelfBannerAppear'])
Z([3,'handleItemClick'])
Z([3,'getMoreFeedsData'])
Z([3,'handleRefreshButtonClick'])
Z([3,'min-height: 100vh'])
Z([3,'16'])
Z([[7],[3,'feedsHasError']])
Z([[7],[3,'next']])
Z([[7],[3,'feedsList']])
Z(z[1])
Z([[7],[3,'resetFeeds']])
Z([[7],[3,'userInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_50=true;
var x=['./pages/home/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_50_1()
var c4L=_mz(z,'navbar',['backgroundColor',0,'showBackIcon',1,'slotName',1,'title',2],[],e,s,gg)
_(r,c4L)
var f3L=_v()
_(r,f3L)
if(_oz(z,4,e,s,gg)){f3L.wxVkey=1
var o6L=_n('luxury-affix')
_(f3L,o6L)
var c7L=_n('luxury-pop')
_(f3L,c7L)
var o8L=_n('favourite-notification')
_(f3L,o8L)
var l9L=_n('guide-login-toast')
_(f3L,l9L)
var h5L=_v()
_(f3L,h5L)
if(_oz(z,5,e,s,gg)){h5L.wxVkey=1
var a0L=_mz(z,'group-shelf-drawer',['groupShelfData',6,'style',1],[],e,s,gg)
_(h5L,a0L)
}
h5L.wxXCkey=1
h5L.wxXCkey=3
}
var tAM=_mz(z,'scroll-view',['enableFlex',-1,'enablePassive',-1,'refresherEnabled',-1,'binddragstart',8,'bindrefresherrefresh',1,'bindscroll',2,'class',3,'enableBackToTop',4,'refresherBackground',5,'refresherTriggered',6,'scrollTop',7,'scrollWithAnimation',8,'scrollY',9,'style',10],[],e,s,gg)
var eBM=_n('view')
_rz(z,eBM,'class',19,e,s,gg)
var oDM=_v()
_(eBM,oDM)
var xEM=function(fGM,oFM,cHM,gg){
var oJM=_mz(z,'appear',['bind:appear',23,'data-item',1,'noRepeat',2],[],fGM,oFM,gg)
_(cHM,oJM)
return cHM
}
oDM.wxXCkey=4
_2z(z,21,xEM,e,s,gg,oDM,'item','idx','idx')
var cKM=_v()
_(eBM,cKM)
var oLM=function(aNM,lMM,tOM,gg){
var bQM=_mz(z,'appear',['bind:appear',30,'data-item',1,'noRepeat',2],[],aNM,lMM,gg)
_(tOM,bQM)
return tOM
}
cKM.wxXCkey=4
_2z(z,28,oLM,e,s,gg,cKM,'item','idx','idx')
var bCM=_v()
_(eBM,bCM)
if(_oz(z,33,e,s,gg)){bCM.wxVkey=1
var oRM=_n('group-shelf-entry')
_rz(z,oRM,'bind:groupShelfBannerAppear',34,e,s,gg)
_(bCM,oRM)
}
var xSM=_mz(z,'flowview',['bind:itemClick',35,'bind:loadmore',1,'bind:refreshButtonClick',2,'feedsStyle',3,'gap',4,'hasError',5,'hasMore',6,'list',7,'noSkeleton',8,'resetFeeds',9,'userInfo',10],[],e,s,gg)
_(eBM,xSM)
bCM.wxXCkey=1
bCM.wxXCkey=3
_(tAM,eBM)
_(r,tAM)
f3L.wxXCkey=1
f3L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/index.wxml'] = [$gwx_XC_50, './pages/home/index.wxml'];else __wxAppCode__['pages/home/index.wxml'] = $gwx_XC_50( './pages/home/index.wxml' );
	;__wxRoute = "pages/home/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/index.js";define("pages/home/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof");(wx.mor_modules=wx.mor_modules||[]).push([[1311],{gCi6:function(t,a,i){var o=i("BDsD"),n=i("r7nm"),s=i("3+UJ"),r=i("mjYm"),d=i("m7Ni"),l=((0,s.Zb)("Home").printInfo,function(e){return void 0===e&&(e=[]),0!==e.length&&Array.isArray(e)?e.map((function(e){try{var t=e||{},a=t.data,i=t.cardType,o=a||{},n=o.itemId,r=void 0===n?"":n,d=o.title,l=void 0===d?"":d,c=o.images,u=o.price,m=o.user,p=o.targetUrl,f=o.clickParam,g=o.fishTags,v=o.gpsInfo,b=void 0===v?{}:v,I=o.videoInfo,w=m.avatar,x=m.userNick,H=void 0===x?"":x,D=m.userId,F=(0,s.mr)(g),C=F.r1,S=F.r2,y=F.r3,W=F.r4,k=h(c||[]),T=[];return C.forEach((function(e){T.push(e.labelId)})),S.forEach((function(e){T.push(e.labelId)})),y.forEach((function(e){T.push(e.labelId)})),W.forEach((function(e){T.push(e.labelId)})),{itemId:r,title:l,mainPicture:k.url,mainHeight:k.height,r1:C,r2:S,r3:y,r4:W,originPrice:(0,s.T4)(u),price:(0,s.SH)(u),sellerAvatar:w,nickname:H,redirectUrl:p,personalUrl:m.targetUrl,trackParams:f,cardType:i,gpsInfo:b,isVideo:!!I,userId:D,labelIds:T.join(","),images:c}}catch(e){return{cardType:"hide"}}})).filter((function(e){if("hide"===e.cardType)return!1;if((0,s.x5)(e))return!1;if(e.itemId){var t=e.title,a=e.mainPicture,i=e.mainHeight,o=e.price,n=e.sellerAvatar,r=e.nickname,d=e.redirectUrl,l=o.integer;return t&&a&&i&&l&&n&&r&&d}return!1})):[]}),h=function(e){var t=e.find((function(e){return e.major}));if(t||e.length>0){var a=t||e[0],i=a.widthSize/a.heightSize,o=352;return i>1.14&&(o=264),i<.89&&(o=440),{url:(null==t?void 0:t.url)||e[0].url,height:o}}return{url:"",height:0}},c=function(e){if(void 0===e&&(e=[]),!e.length)return[];(0,s.Xr)((function(){s.tO.set(s.hJ,{0:e},!1)}),r.Hr.P1)},u={iconList:[{iconUrl:"https://gw.alicdn.com/imgextra/i1/O1CN01eWk9NM1iJaMN8ZW1X_!!6000000004392-2-tps-144-144.png",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/fish-phone/pages/homewx?needDeviceModel=true",title:"手机"},{iconUrl:"https://gw.alicdn.com/imgextra/i1/O1CN01Y9nvmV1dIbQqT1I6O_!!6000000003713-2-tps-144-144.png",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/Luxury/pages/homewx",title:"奢品"},{iconUrl:"https://gw.alicdn.com/imgextra/i1/O1CN01oVJavH1KUzU5k4gaA_!!6000000001168-2-tps-144-144.png",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/fish-wenwan-new/pages/wechatHome",title:"文玩"},{iconUrl:"https://img.alicdn.com/imgextra/i1/O1CN01AWf9hb22vPQBtZdtg_!!6000000007182-2-tps-144-144.png",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/trendy-toys-wechat/pages/home",title:"潮玩"},{iconUrl:"https://gw.alicdn.com/imgextra/i4/O1CN01uGXrDl1Y237AE9MSK_!!6000000003000-2-tps-144-144.png",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/act/pages/znfAhZDwoIZK",title:"精选"}],bannerList:[{entryImg:"https://gw.alicdn.com/imgextra/i4/O1CN01fmGMCp1xTP80nVFmJ_!!6000000006444-2-tps-144-144.png",subTitle:"上门回收秒拿钱",subTitleColor:"#FF4444",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/fish-mini-app-c2x/pages/recycle?needDeviceModel=true&needGps=true",title:"极速回收"},{entryImg:"https://gw.alicdn.com/imgextra/i3/O1CN01s437XA1UWUwk20GiQ_!!6000000002525-2-tps-144-144.png",subTitle:"上门取书打包变现",subTitleColor:"#FF4444",targetUrl:"https://h5.m.goofish.com/wow/moyu/moyu-project/fish-mini-app-c2x/pages/books-recycle-home",title:"旧书换钱"}]},m={tabDetails:[{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"isHot":true}',tabId:"1",tabName:"猜你喜欢"},{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"isLatest":true}',tabId:"2",tabName:"最新发布"},{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"quattroPoolId":"147791_2"}',tabId:"30016",tabName:"美妆小样"},{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"quattroPoolId":"147793_2"}',tabId:"30017",tabName:"自用数码"},{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"quattroPoolId":"147798_3"}',tabId:"30018",tabName:"稀缺潮玩"},{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"quattroPoolId":"147803_3"}',tabId:"30280",tabName:"划算轻奢"}]},p=(0,s.Zb)("Home").printInfo;Page({forwardUrl:"",needInitHome:!1,hasShown:!1,pageShow:!1,hasFetchFirstFeeds:!1,bannerHeight:0,data:{showAllContent:!1,searchBoxWidth:380,scrollStartTime:0,locationInfo:{},userInfo:{},systemInfo:{},feedsCurIdx:0,recommendWordsData:{},nowWord:"",showFixedHeader:!1,pageNumber:1,navbarHeight:88,fixedHeight:0,screenHeight:0,resetFeeds:!1,next:!0,iconList:u.iconList,bannerList:u.bannerList,feedsHeaderList:m.tabDetails,feedsList:[],lastResponseCount:0,city:"",refreshing:!1,feedsHasError:!1,expReported:[],lastTapTime:0,isAndroid:!1,continueCount:0,tabsTopDistance:999,groupShelfData:{}},setSearchBoxWidth:function(){var e=s.OB.systemInfo,t=wx.getMenuButtonBoundingClientRect();if((null==t?void 0:t.left)&&e.screenWidth>0){var a=750/e.screenWidth,i=t.left*a-186;this.setData({searchBoxWidth:i})}},doInitHome:function(){var e=s.OB.systemInfo,t=e.statusBarHeight,a=e.screenHeight,i=t+("android"===e.platform?48:44);this.getFirstFeedsData(),this.setData({navbarHeight:i,screenHeight:a,systemInfo:e,isAndroid:(0,n.D)()}),this.useCacheData(),this.initGps(),this.fetchSearchQueryData(),this.fetchBannerData(),this.fetchFeedsTabData(),this.setData({showAllContent:!0})},onLoad:function(t){var a;void 0===t&&(t={}),this.setSearchBoxWidth();var i=null!==(a=(0,s.sN)(t))&&void 0!==a?a:{},o=i.forwardUrl,n=i.fromQrCodeInfo;o?(this.forwardUrl=o,this.needInitHome=!0,n&&(0,s.yx)(n)):(this.doInitHome(),function(t){var a;1158===getApp().globalData.onShowOptions.scene&&"object"==e(a=t.data.groupShelfData)&&null!==a&&0===Object.keys(a).length&&s.EA.$getWxOpenIdInfo().then((function(e){wx.getGroupEnterInfo({success:function(a){(0,s.Up)({api:"mtop.taobao.idle.wx.group.shelf.util.feeds",v:"1.0",data:{cloudID:(null==a?void 0:a.cloudID)||"",encryptedData:(null==a?void 0:a.encryptedData)||"",iv:(null==a?void 0:a.iv)||"",unionId:e.unionId||""}}).then((function(e){e.data.showShelf&&wx.hideTabBar({success:function(){t.setData({groupShelfData:e.data})}})})).catch((function(e){}))}})}))}(this))},onShow:function(){this.hasShown&&this.needInitHome&&(this.needInitHome=!1,this.doInitHome()),this.hasShown=!0,this.pageShow=!0},onReady:function(){var e=this;(0,s.Xr)((function(){e.forwardUrl&&(0,s.WO)(e.forwardUrl)}),r.Hr.P0);var t=s.EA.$getUserInfo();this.setData({userInfo:t}),s.ap.expReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpFeeds",{is_login:"success"===t.loginResult})},onHide:function(){if(this.pageShow=!1,!(this.data.scrollStartTime<=0)){var e=parseInt(""+(new Date).getTime()/1e3,10)-this.data.scrollStartTime;(0,s.DR)("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeStay",{is_login:"success"===this.data.userInfo.loginResult,stay_time:e>=0?e:0}),p("feeds时长",{is_login:"success"===this.data.userInfo.loginResult,stay_time:e>=0?e:0}),this.data.scrollStartTime=0}},useCacheData:function(){return(0,o.mG)(this,void 0,void 0,(function(){var e,t,a,i,n;return(0,o.Jh)(this,(function(o){switch(o.label){case 0:return[4,s.tO.get(s.Yq,!1)];case 1:return(e=o.sent())||(e=u),t=e.iconList,a=e.bannerList,this.setData({iconList:t,bannerList:a}),[4,s.tO.get(s.a_,!1)];case 2:return(i=o.sent())||(i=m),n=i.tabDetails,this.setData({feedsHeaderList:n}),[2]}}))}))},initGps:function(){var e=this;(0,s.Xr)((function(){(0,s.Bi)().then((function(t){var a=null!=t?t:{},i=a.latitude,o=a.longitude;i&&o&&e.getCityByGps(i,o)}),(function(){s.tO.get(s.rj,!1).then((function(t){var a=null!=t?t:{},i=a.city,o=a.longitude,n=a.latitude;o&&o&&e.setData({locationInfo:{city:i,latitude:n,longitude:o}})}))}))}),r.Hr.P1)},onClickSearch:function(){(0,s.ki)("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeClkSearch")},fetchBannerData:function(){var e=this;(0,s.Up)({api:"mtop.taobao.idle.home.wechat.topBar",v:"1.0",data:{nick:"",scene:"wechatHomeMain",deviceModel:this.data.systemInfo.model||""}}).then((function(t){var a,i,o,n,r,d,l,h;if(t.data){var c=(t.data||{}).sections;e.setData({iconList:(null===(a=c[0])||void 0===a?void 0:a.items)||[],bannerList:(null===(i=c[1])||void 0===i?void 0:i.items)||[]}),(null===(n=null===(o=c[0])||void 0===o?void 0:o.items)||void 0===n?void 0:n.length)>0&&(null===(d=null===(r=c[1])||void 0===r?void 0:r.items)||void 0===d?void 0:d.length)>0&&s.tO.set(s.Yq,{iconList:(null===(l=c[0])||void 0===l?void 0:l.items)||[],bannerList:(null===(h=c[1])||void 0===h?void 0:h.items)||[]},!1)}else s.tO.get(s.Yq,!1).then((function(t){if(t){var a=t.iconList,i=t.bannerList;e.setData({iconList:a,bannerList:i})}})).catch();e.setData({refreshing:!1})})).catch((function(t){s.tO.get(s.Yq,!1).then((function(t){if(t){var a=t.iconList,i=t.bannerList;e.setData({iconList:a,bannerList:i})}})).catch(),e.setData({refreshing:!1})}))},fetchSearchQueryData:function(){var e=this;(0,s.Up)({api:"mtop.taobao.idlemtopsearch.wx.search.shade",v:"1.0",data:{searchReqFromPage:"xyMiniHome"}}).then((function(t){var a,i,o,n,r,d,l;t.data&&(e.setData({recommendWordsData:t.data}),e.data.nowWord=t.data.singleShadeWords&&(null===(i=null===(a=t.data.singleShadeWords)||void 0===a?void 0:a[0])||void 0===i?void 0:i.showText)||"",e.data.nowWord&&!e.data.expReported.includes(e.data.nowWord)&&(e.data.expReported.push(e.data.nowWord),(0,s.Ko)("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpShade",{user_id:(null===(o=e.data.userInfo)||void 0===o?void 0:o.munb)||"",bucket_id:(null===(n=e.data.recommendWordsData)||void 0===n?void 0:n.bucketId)||"",ShadeWord:(null===(r=t.data.singleShadeWords[0])||void 0===r?void 0:r.showText)||"",ShadeIndex:1})),s.ap.expReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpSearchBox",{ShadeWord:e.data.nowWord||"",bucket_id:(null===(d=e.data.recommendWordsData)||void 0===d?void 0:d.bucketId)||"",user_id:(null===(l=e.data.userInfo)||void 0===l?void 0:l.munb)||""}))})).catch((function(e){}))},changeFeedsTab:function(e){var t,a,i,o,n=this,r=(null===(a=null===(t=null==e?void 0:e.target)||void 0===t?void 0:t.dataset)||void 0===a?void 0:a.index)||0,d=(null===(o=null===(i=null==e?void 0:e.target)||void 0===i?void 0:i.dataset)||void 0===o?void 0:o.item)||{};s.ap.clkReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeClkFeedsTab",{tabName:d.tabName,tabLocation:parseInt(r,10)+1}),this.setData({fixedHeight:330}),r!==this.data.feedsCurIdx&&(s.ap.expReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpFeedsTab",{tabName:d.tabName,tabLocation:parseInt(r,10)+1}),this.setData({feedsCurIdx:r,resetFeeds:!this.data.resetFeeds,pageNumber:1,lastResponseCount:0,next:!0},(function(){n.setData({feedsHasError:!1})})))},handleScroll:function(e){e.detail.scrollTop>=this.data.tabsTopDistance-this.data.navbarHeight+this.bannerHeight?this.data.showFixedHeader||this.setData({showFixedHeader:!0}):this.data.showFixedHeader&&this.setData({showFixedHeader:!1})},handleSwiperChange:function(e){var t,a,i,o,n,r=(null===(i=null===(a=null===(t=this.data.recommendWordsData)||void 0===t?void 0:t.singleShadeWords)||void 0===a?void 0:a[e.detail.current])||void 0===i?void 0:i.showText)||"";r&&!this.data.expReported.includes(r)&&this.pageShow&&((0,s.Ko)("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpShade",{user_id:(null===(o=this.data.userInfo)||void 0===o?void 0:o.munb)||"",bucket_id:(null===(n=this.data.recommendWordsData)||void 0===n?void 0:n.bucketId)||"",ShadeWord:r,ShadeIndex:parseInt(e.detail.current,10)+1||""}),this.data.expReported.push(r)),this.data.nowWord=r},getFirstFeedsData:function(){var e=this;this.hasFetchFirstFeeds||(this.hasFetchFirstFeeds=!0,(0,o.mG)(void 0,void 0,Promise,(function(){var e,t,a,i;return(0,o.Jh)(this,(function(n){switch(n.label){case 0:return n.trys.push([0,2,,4]),e=getApp(),[4,null===(i=e.globalData.prefetchPromise)||void 0===i?void 0:i.then((function(e){if((null==e?void 0:e.type)===d.Uq.FEEDS)return l(e.data);throw new Error("首页 Prefetch Fail")}))];case 1:return t=n.sent(),(0,s.Xr)((function(){c(t)}),r.Hr.P1),[2,{formatItems:t,next:!0}];case 2:return n.sent(),[4,s.tO.get(s.rj,!1)];case 3:return a=n.sent(),[2,(0,s.Up)({api:"mtop.taobao.idlehome.home.wechat.feeds",v:"1.0",data:(0,o.pi)((0,o.pi)({tabId:"1",tabFeedsConditionStr:'{"isHot":true}',page:1,rows:10,expoIds:"",clickIds:""},a),{lastResponseCount:0})}).then((function(e){var t=null==e?void 0:e.data,a=t.items,i=void 0===a?[]:a,o=t.next,n=l(i);if(n.length)return(0,s.Xr)((function(){c(n)}),r.Hr.P1),{formatItems:n,next:o};throw new Error("首屏数据为空")})).catch((function(){return s.tO.get(s.hJ,!1).then((function(e){var t;return{formatItems:null!==(t=null==e?void 0:e[0])&&void 0!==t?t:[],next:!0}}))}))];case 4:return[2]}}))})).then((function(t){e.handleFeedsUpdate(t)})).catch((function(){e.setData({feedsHasError:!0})})))},getMoreFeedsData:function(e){var t,a,i=this,o=(null==e?void 0:e.detail)||{},n=o.clkIds,r=void 0===n?[]:n,d=o.expIds,h=void 0===d?[]:d;(null===(t=this.data)||void 0===t?void 0:t.feedsHeaderList[null===(a=this.data)||void 0===a?void 0:a.feedsCurIdx])&&(0,s.Up)({api:"mtop.taobao.idlehome.home.wechat.feeds",v:"1.0",data:{tabId:this.data.feedsHeaderList[this.data.feedsCurIdx].tabId,tabFeedsConditionStr:this.data.feedsHeaderList[this.data.feedsCurIdx].tabFeedsConditionStr,page:this.data.pageNumber,rows:20,expoIds:h.join(","),clickIds:r.join(","),longitude:this.data.locationInfo.longitude,latitude:this.data.locationInfo.latitude,city:this.data.locationInfo.city,lastResponseCount:this.data.lastResponseCount}}).then((function(e){if(i.data.pageNumber,e.data){var t=e.data,a=t.items,o=t.next,n=l(a);i.handleFeedsUpdate({formatItems:n,next:o})}else i.setData({next:!1})})).catch((function(e){i.setData({next:!1})}))},fetchFeedsTabData:function(){var e=this,t=function(){s.tO.get(s.a_,!1).then((function(e){if(e){var t=e.tabDetails;a(t)}})).catch()},a=function(t){e.setData({feedsHeaderList:t},(function(){999===e.data.tabsTopDistance&&wx.createSelectorQuery().select("#header-list").boundingClientRect((function(t){t&&e.setData({tabsTopDistance:t.top})})).exec()}))};(0,s.Up)({api:"mtop.taobao.idlehome.home.wechat.tabentry",v:"1.0",data:{userId:this.data.userInfo.munb||""}}).then((function(e){if(e.data){var i=e.data.tabDetails;a(i),i&&s.tO.set(s.a_,{tabDetails:i},!1),s.ap.expReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpFeedsTab",{tabName:i[0].tabName,tabLocation:1})}else t()})).catch((function(){t()}))},handleIconClick:function(e){var t,a,i=((e.currentTarget||{}).dataset||{}).item;s.ap.clkReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeClkMainMenu",{menuName:i.title,menuId:null===(a=null===(t=i.clickParam)||void 0===t?void 0:t.args)||void 0===a?void 0:a.idleAdsTaskId}),i.targetUrl&&(0,s.WO)(i.targetUrl)},handleBannerClick:function(e){var t,a,i=((e.currentTarget||{}).dataset||{}).item;s.ap.clkReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeClkServiceModule",{moduleName:i.title,moduleId:null===(a=null===(t=i.clickParam)||void 0===t?void 0:t.args)||void 0===a?void 0:a.idleAdsTaskId}),i.targetUrl&&(0,s.WO)(i.targetUrl)},toSearch:function(){var e,t;s.ap.clkReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeClkSearchBox",{ShadeWord:this.data.nowWord,bucket_id:(null===(e=this.data.recommendWordsData)||void 0===e?void 0:e.bucketId)||"",user_id:(null===(t=this.data.userInfo)||void 0===t?void 0:t.munb)||""}),(0,s.WO)("/sub-package-search/pages/search/index?placeholder="+encodeURIComponent(this.data.nowWord))},getCityByGps:function(e,t){var a=this;(0,s.Up)({api:"mtop.taobao.idle.division.by.gps",v:"1.0",data:{latitude:e,longitude:t}}).then((function(i){if(i.data){var o=i.data,n=o.city,r=o.prov,d=o.area;a.setData({locationInfo:{latitude:e,longitude:t,city:n||r}}),s.tO.set(s.rj,{latitude:e,longitude:t,area:d,city:n,province:r},!1)}})).catch((function(e){}))},handleIconLongPress:function(){},handleSearchIconClick:function(){var e,t;s.ap.clkReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeClkSearchBox",{ShadeWord:this.data.nowWord,bucket_id:(null===(e=this.data.recommendWordsData)||void 0===e?void 0:e.bucketId)||"",user_id:(null===(t=this.data.userInfo)||void 0===t?void 0:t.munb)||""}),(0,s.WO)("/sub-package-search/pages/search/index?keyword="+encodeURIComponent(this.data.nowWord)+"&searchReqFromPage=xyMiniHome")},iconItemAppear:function(e){var t,a,i,o,n=(null===(a=null===(t=e.currentTarget)||void 0===t?void 0:t.dataset)||void 0===a?void 0:a.item)||{};s.ap.expReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpMainMenu",{menuName:n.title,menuId:null===(o=null===(i=n.clickParam)||void 0===i?void 0:i.args)||void 0===o?void 0:o.idleAdsTaskId})},bannerItemAppear:function(e){var t,a,i,o,n=(null===(a=null===(t=e.currentTarget)||void 0===t?void 0:t.dataset)||void 0===a?void 0:a.item)||{};s.ap.expReport("/idleFishWechatMiniProgram.pageHome.wxMini_pageHomeExpServiceModule",{moduleName:n.title,moduleId:null===(o=null===(i=n.clickParam)||void 0===i?void 0:i.args)||void 0===o?void 0:o.idleAdsTaskId})},handlePullDownRefresh:function(){this.refreshPageData()},refreshPageData:function(){var e=this;this.setData({locationInfo:{},userInfo:{},systemInfo:{},feedsCurIdx:0,recommendWordsData:{},nowWord:"",showFixedHeader:!1,pageNumber:1,navbarHeight:88,fixedHeight:0,screenHeight:0,resetFeeds:!this.data.resetFeeds,next:!0,iconList:[],bannerList:[],feedsHeaderList:[{apiName:"mtop.taobao.idlehome.home.wechat.feeds",apiVersion:"1.0",tabFeedsConditionStr:'{"isHot":true}',tabId:"1",tabName:"猜你喜欢"}],feedsList:[],lastResponseCount:0},(function(){e.setData({feedsHasError:!1})})),this.onLoad(),this.onShow()},handleFeedsUpdate:function(e){var t=this;void 0===e&&(e={});var a=e.formatItems,i=void 0===a?[]:a,o=e.next;1!==this.data.pageNumber||i.length||o?this.setData({feedsList:i,pageNumber:this.data.pageNumber+1,next:o,lastResponseCount:this.data.lastResponseCount+i.length,feedsHasError:!1},(function(){i.length<6?t.data.continueCount<3&&o?(t.data.continueCount+=1,setTimeout((function(){t.getMoreFeedsData()}),400)):(t.setData({next:!1}),t.data.continueCount=0):t.data.continueCount=0})):this.setData({feedsHasError:!0})},handleRefreshButtonClick:function(){var e=this;this.setData({resetFeeds:!this.data.resetFeeds,pageNumber:1,lastResponseCount:0,next:!0},(function(){e.setData({feedsHasError:!1})}))},onShareTimeline:function(){return{title:"闲鱼"}},handleDragStart:function(){var e=parseInt(""+(new Date).getTime()/1e3,10);this.data.scrollStartTime<=0&&(this.data.scrollStartTime=e)},handleLogoClick:function(e){var t=e.timeStamp,a=this.data.lastTapTime;this.data.lastTapTime=t,t-a<300&&(0,n.D)()&&this.setData({fixedHeight:0})},handleItemClick:function(e){(0,s.BO)(e.detail)},groupShelfBannerAppear:function(){this.bannerHeight=(0,s.Lj)(272)}})}},function(e){e.O(0,[9986,2993],(function(){return"gCi6",e(e.s="gCi6")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/home/index.js'});require("pages/home/index.js");