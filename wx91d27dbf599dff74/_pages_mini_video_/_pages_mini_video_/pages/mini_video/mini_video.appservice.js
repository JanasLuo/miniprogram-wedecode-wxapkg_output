$gwx64_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx64_XC_18 || [];
function gz$gwx64_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'setNavInfo'])
Z([[7],[3,'navBarData']])
Z([3,'nav_title'])
Z([a,[3,'margin-top:'],[[7],[3,'capsuleMarginTop']],[3,'px']])
Z([[6],[[7],[3,'cartBtnInfo']],[3,'show']])
Z([[2,'&&'],[[7],[3,'buttonList']],[[2,'>'],[[6],[[7],[3,'buttonList']],[3,'length']],[1,0]]])
Z([[7],[3,'mainLoading']])
Z([3,'video'])
Z([[2,'||'],[[7],[3,'emptyData']],[[7],[3,'failData']]])
Z([3,'reload'])
Z([[7],[3,'emptyData']])
Z([[7],[3,'emptyUrl']])
Z([[7],[3,'failData']])
Z([[7],[3,'revealLoading']])
Z([[6],[[7],[3,'renderData']],[3,'length']])
Z([3,'animationFinish'])
Z([[7],[3,'circular']])
Z(z[7])
Z([[7],[3,'current']])
Z([1,true])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'renderData']])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'floors']])
Z([3,'videoIdChange'])
Z([3,'clickShare'])
Z([3,'rightIcon'])
Z([3,'skuLayerClose'])
Z([3,'skuLayerShow'])
Z([3,'startPlay'])
Z([3,'toastCouponEvent'])
Z([3,'toastEvent'])
Z([3,'videoFinish'])
Z([3,'videoPause'])
Z([[7],[3,'btnType']])
Z([[7],[3,'source']])
Z(z[18])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'idx']],[[7],[3,'current']]])
Z([[2,'+'],[[6],[[7],[3,'item']],[3,'index']],[1,1]])
Z([[7],[3,'rec_broker']])
Z([[7],[3,'showVideoId']])
Z([[7],[3,'source_rd']])
Z(z[38])
Z([[7],[3,'videoRightIcon']])
Z([[10],[[7],[3,'toastCoupon']]])
Z([3,'toast-coupon'])
Z([[10],[[7],[3,'toast']]])
Z([3,'toast'])
Z([[7],[3,'isNew']])
Z([[2,'&&'],[[7],[3,'videoRightIcon']],[[2,'!'],[[7],[3,'showSku']]]])
Z([[7],[3,'propData']])
})(__WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx64_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx64_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx64_XC_18=true;
var x=['./pages/mini_video/mini_video.wxml','./common/toast-coupon/toast-coupon.wxml','../../common/toast/toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx64_XC_18_1()
var eFI=_mz(z,'nav-bar',['bindgetnavinfo',0,'navBarData',1],[],e,s,gg)
var bGI=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oHI=_v()
_(bGI,oHI)
if(_oz(z,4,e,s,gg)){oHI.wxVkey=1
}
var xII=_v()
_(bGI,xII)
if(_oz(z,5,e,s,gg)){xII.wxVkey=1
}
oHI.wxXCkey=1
xII.wxXCkey=1
_(eFI,bGI)
_(r,eFI)
var tEI=_v()
_(r,tEI)
if(_oz(z,6,e,s,gg)){tEI.wxVkey=1
var oJI=_n('loading')
_(tEI,oJI)
}
else{tEI.wxVkey=2
var fKI=_n('view')
_rz(z,fKI,'class',7,e,s,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,8,e,s,gg)){cLI.wxVkey=1
var hMI=_mz(z,'empty',['bindreload',9,'emptyData',1,'emptyUrl',2,'failData',3,'revealLoading',4],[],e,s,gg)
_(cLI,hMI)
}
else{cLI.wxVkey=2
var oNI=e_[x[0]].i
var cOI=_v()
_(cLI,cOI)
if(_oz(z,14,e,s,gg)){cOI.wxVkey=1
var lQI=_mz(z,'swiper',['bindchange',15,'circular',1,'class',2,'current',3,'vertical',4],[],e,s,gg)
var aRI=_v()
_(lQI,aRI)
var tSI=function(bUI,eTI,oVI,gg){
var oXI=_v()
_(oVI,oXI)
if(_oz(z,24,bUI,eTI,gg)){oXI.wxVkey=1
var fYI=_mz(z,'video-list',['bind:changeVideoId',25,'bind:clickShare',1,'bind:rightIcon',2,'bind:skuLayerClose',3,'bind:skuLayerShow',4,'bind:startPlay',5,'bind:toastCouponEvent',6,'bind:toastEvent',7,'bind:videoFinish',8,'bind:videoPause',9,'btnType',10,'channel',11,'current',12,'data-item',13,'isActiveSwiper',14,'itemIndex',15,'rec_broker',16,'showVideoId',17,'source_rd',18,'videoData',19,'videoRightIcon',20],[],bUI,eTI,gg)
_(oXI,fYI)
}
oXI.wxXCkey=1
oXI.wxXCkey=3
return oVI
}
aRI.wxXCkey=4
_2z(z,22,tSI,e,s,gg,aRI,'item','idx','idx')
_(cOI,lQI)
}
_ai(oNI,x[1],e_,x[0],53,10)
var cZI=_v()
_(cLI,cZI)
var h1I=_oz(z,47,e,s,gg)
var o2I=_gd(x[0],h1I,e_,d_)
if(o2I){
var c3I=_1z(z,46,e,s,gg) || {}
var cur_globalf=gg.f
cZI.wxXCkey=3
o2I(c3I,c3I,cZI,gg)
gg.f=cur_globalf
}
else _w(h1I,x[0],54,22)
_ai(oNI,x[2],e_,x[0],55,10)
var o4I=_v()
_(cLI,o4I)
var l5I=_oz(z,49,e,s,gg)
var a6I=_gd(x[0],l5I,e_,d_)
if(a6I){
var t7I=_1z(z,48,e,s,gg) || {}
var cur_globalf=gg.f
o4I.wxXCkey=3
a6I(t7I,t7I,o4I,gg)
gg.f=cur_globalf
}
else _w(l5I,x[0],56,22)
var e8I=_n('first-guide')
_rz(z,e8I,'isNew',50,e,s,gg)
_(cLI,e8I)
var oPI=_v()
_(cLI,oPI)
if(_oz(z,51,e,s,gg)){oPI.wxVkey=1
var b9I=_n('instant-reward-flot-icon')
_rz(z,b9I,'props',52,e,s,gg)
_(oPI,b9I)
}
var o0I=_n('privacy-popup')
_(cLI,o0I)
cOI.wxXCkey=1
cOI.wxXCkey=3
oPI.wxXCkey=1
oPI.wxXCkey=3
oNI.pop()
oNI.pop()
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
_(tEI,fKI)
}
tEI.wxXCkey=1
tEI.wxXCkey=3
tEI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx64_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx64_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mini_video/mini_video.wxml'] = [$gwx64_XC_18, './pages/mini_video/mini_video.wxml'];else __wxAppCode__['pages/mini_video/mini_video.wxml'] = $gwx64_XC_18( './pages/mini_video/mini_video.wxml' );
	;__wxRoute = "pages/mini_video/mini_video";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mini_video/mini_video.js";define("pages/mini_video/mini_video.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function t(t){if(t&&t.__esModule)return t;var a={};if(null!=t)for(var e in t)Object.prototype.hasOwnProperty.call(t,e)&&(a[e]=t[e]);return a.default=t,a}function a(t,a,e){return a in t?Object.defineProperty(t,a,{value:e,enumerable:!0,configurable:!0,writable:!0}):t[a]=e,t}function e(t){if(Array.isArray(t)){for(var a=0,e=Array(t.length);a<t.length;a++)e[a]=t[a];return e}return Array.from(t)}var i=Object.assign||function(t){for(var a=1;a<arguments.length;a++){var e=arguments[a];for(var i in e)Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i])}return t},o=require("../../bases/page.js"),r=require("./common/js/base/index.js"),s=t(require("../../common/toast/toast.js")),n=require("../../common/navigator.js"),d=t(require("../../common/localStorage")),c=t(require("./common/toast-coupon/toast-coupon.js")),g=(require("../../common/utils.js"),require("../../api/Ptag/Ptag_utils")),u=require("../../api/Ptag/report_manager"),h=require("./common/js/util/util"),l=require("./common/constants/ump-helper"),p=require("./common/js/util/util.js"),m=void 0;new o.JDPage({isLoading:!1,totalNum:0,stopNum:1,videoData:[],addIndexData:[],currentIndex:0,residueList:[],slideupIndex:0,data:{isOver:!1,page:1,pageSize:5,mainData:[],renderData:[],current:0,circular:!1,lastPage:!1,emptyData:!1,failData:!1,navBarData:{isCustom:!0,capsuleType:"none",isCustomNavBack:!0,backgroundValue:"transparent",isCustomCapsuleLeft:!0},emptyUrl:"https://img12.360buyimg.com/img/s560x560_jfs/t1/119669/9/25808/35518/627b2871E260fd736/8a6df3d6dead3edb.png",showVideoId:"",mainLoading:!0,revealLoading:!1,showLoading:!1,isNew:!1,cartBtnInfo:{},btnType:"",buttonList:[],navBack:"https://img12.360buyimg.com/img/s128x128_jfs/t1/28105/21/16628/4461/629446aeEb6a2f4f4/cbdbf7c912e0fce7.png",navHome:"https://img12.360buyimg.com/img/s128x128_jfs/t1/200401/13/23885/5480/629446aeEb7f25ba5/ec395017d3cc158d.png",propData:{source:"videoMiniDetail",businessId:"",progressType:"",pageShow:!1,top:""},showSku:!1},onNavigate:function(t){var a=t.params;a.matId&&a.matId.trim?this.matId=a.matId.trim():this.matId=a.matId;var e=this.data,i={page:e.page,pageSize:e.pageSize,matId:this.matId,type:a.type,videoId:a.videoId,skuId:a.skuId,recBroker:a.rec_broker};m=(0,r.detail)(i).then(function(t){return Promise.resolve(t)}).catch(function(t){return Promise.reject(t)}),console.log(2222222)},preMainData:function(){var t=this;if(m){if(this.data.lastPage)return;m.then(function(a){t.successLogic(a),console.log("预加载成功数据",a)}).catch(function(a){console.log("预加载失败数据",a),t.failLogic(a)})}},successLogic:function(t){var a=this.data.page;if(0==t.code){if(1===a&&t.body&&t.body[0]&&t.body[0].domain&&t.body[0].domain.data){var i=[].concat(e(this.videoData),e(t.body));this.navBarButton(i[0]),this.setData({cartBtnInfo:t.body[0].domain.data.cartButton})}if(this.setData({mainLoading:!1,page:a+1,lastPage:!1,emptyData:!1,failData:!1,revealLoading:!1}),this.videoData=[].concat(e(this.videoData),e(t.body)),console.log("this.videoData",this.videoData),this.data.page>24&&(console.log("拉取接口数据9809"),this.setData({lastPage:!0})),this.videoData.length<3&&t.body.length<3){if(3==this.data.page&&0==this.videoData.length)return void this.setData({emptyData:!0});this.getData()}var o=this.formArrayList(this.videoData,3);this.formateData(o.list),this.residueList=o.residueList,this.loadList()}else 800==t.code&&(this.setData({mainLoading:!1,lastPage:!0,revealLoading:!1}),1==a&&this.setData({emptyData:!0}),console.log("最后一页"))},failLogic:function(t){1==this.data.page&&this.setData({mainLoading:!1,failData:!0,revealLoading:!1})},animationFinish:function(t){if("touch"==t.detail.source){var a=t.detail,e=a.current,i=a.currentItemId;if(this.navBarButton(this.videoData[+i]),this.data.current==e)return;this.setData({current:e}),console.log("event",i,t),this.currentIndex<+i?(console.log("向上滑"),this.slideupIndex=+i,this.reportData({item:this.videoData[+i-1],ptag:"138567.109.13"})):(this.reportData({item:this.videoData[this.currentIndex],ptag:"138567.109.14"}),console.log("向下滑")),this.currentIndex=+i,this.addIndexData.length>=3?this.loadList():this.currentIndex==this.addIndexData.length-1&&this.lastPageToast()}},reportData:function(t){var a=t.item,e=t.ptag,i=this.data,o=i.rec_broker,r=i.source,s=i.source_rd,n=(0,h.getProp)(a,"domain.data.tpl"),d=(0,h.getProp)(a,"domain.data.skuInfo.skuId"),c=(0,h.getProp)(a,"domain.data.matId"),u={skuid:d,index:parseInt(Number(this.currentIndex)+1),itemid:9041==n?d:c,cid3:(0,h.getProp)(a,"domain.data.skuInfo.category")?(0,h.getProp)(a,"domain.data.skuInfo.category")[2]:"",broker_info:(0,h.getProp)(a,"domain.data.brokerInfo")||"",rec_broker:o||"",page:(0,h.getProp)(a,"domain.data.page"),source:(0,h.getProp)(a,"domain.data.source"),card_type:(0,h.getProp)(a,"domain.data.tpl"),channel:r,source_rd:s};g.PtagUtils.addPtag(e,u)},setNavInfo:function(t){var a=t.detail,e=a.capsuleHeight,i=a.capsuleMarginTop,o=a.statusBarHeight,r=a.navHeight;this.setData({capsuleHeight:e,capsuleMarginTop:i,statusBarHeight:o,navHeight:r})},getData:function(){var t=this;console.log("拉取接口数据124");var a=this.data,e=a.page,i=a.pageSize,o=a.matId,s=a.lastPage,n={page:e,pageSize:i,matId:o,type:a.type,videoId:a.videoId,skuId:a.skuId,recBroker:a.rec_broker};s||((0,p.dottingTest)("开始请求主接口",this),(0,r.detail)(n).then(function(a){(0,p.dottingTest)("主接口响应",t),t.speedMark(4),t.speedReport({isReportPerformance:!0}),t.successLogic(a),onsole.log("页面渲染王浩楠------")}).catch(function(a){t.failLogic(a)}))},videoIdChange:function(t){this.setData({showVideoId:t.detail})},goCart:function(){g.PtagUtils.addPtag("138567.109.2");var t=this.data.cartBtnInfo&&this.data.cartBtnInfo.link;(0,n.goto)(t,{ptag:"138567.109.2"})},goBack:function(){var t=this.data.hasReturn;console.log("hasReturn",t),t?wx.navigateBack():(0,n.goto)("/pages/index/index")},formateData:function(t){t&&(this.addIndexData=t.map(function(t,a){return i({},t,{index:a})}),console.log("this.addIndexData",this.addIndexData))},lastPageToast:function(){s.show({icon:s.ICON.NONE,content:"已到最后一页",page:this})},navBarButton:function(t){var a=[],e="video";t.floors.map(function(t){"fMainImage"===t.fId&&!(a=t.fData.buttonList||[]).length>0&&(t.fData&&t.fData.wareImage&&t.fData.wareImage.length>0?e="image":t.fData&&t.fData.masterVideo&&t.fData.masterVideo.show&&(e="video"))}),this.setData({buttonList:a,btnType:e})},setShareContent:function(t){t&&t.domain&&t.domain.data&&(this.shareTitle=(0,h.getProp)(t.domain.data,"skuInfo.skuName"),this.sharePicture=t.domain.data.wareImage&&t.domain.data.wareImage[0]&&t.domain.data.wareImage[0].share,this.smallPicture=t.domain.data.wareImage&&t.domain.data.wareImage[0]&&t.domain.data.wareImage[0].small,this.cover=t.domain.data.wareImage&&t.domain.data.wareImage[0]&&t.domain.data.wareImage[0].big,this.jdPrice=(0,h.getProp)(t.domain.data,"priceInfo.jdPrice"))},loadList:function(){var t=this.addIndexData,e=this.currentIndex,i=this.data.current,o=t[e-1]||{},r=t[e-2]||{},s=t[e]||{},n=t[e+1]||{},d=t[e+2]||{},c=this.data.lastPage;if(console.log("滑块区域lastPage",e,i,t),0==e){var g;console.log("滑块区域初次0",e),this.setData((g={circular:!1},a(g,"renderData[0]",s),a(g,"renderData[1]",n),a(g,"renderData[2]",d),g)),this.data.page>24&&1==t.length&&this.lastPageToast()}else if(e==t.length-2){var u;this.setData((u={circular:!0},a(u,"renderData[0]",o),a(u,"renderData[1]",s),a(u,"renderData[2]",n),u)),this.getData()}else if(e==t.length-1){var h;console.log("滑块区域滑动到了最后一页",e),this.setData((h={circular:!1},a(h,"renderData[0]",r),a(h,"renderData[1]",o),a(h,"renderData[2]",s),h)),c&&this.lastPageToast()}else{if(0==i){var l;this.setData((l={circular:!0},a(l,"renderData[0]",s),a(l,"renderData[1]",n),a(l,"renderData[2]",o),l)),console.log("滑块区域0",e,n)}if(1==i){var p;this.setData((p={circular:!0},a(p,"renderData[0]",o),a(p,"renderData[1]",s),a(p,"renderData[2]",n),p)),console.log("滑块区域1",e,n)}if(2==i){var m;this.setData((m={circular:!0},a(m,"renderData[0]",n),a(m,"renderData[1]",o),a(m,"renderData[2]",s),m)),console.log("滑块区域2",e,n)}}this.setShareContent(s),console.log("滑块最终数据",i,e,this.data.renderData,s)},formArrayList:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=arguments.length>1&&void 0!==arguments[1]?arguments[1]:3,e=Math.floor(t.length/a),i=t.slice(0,e*a)||[],o=t.slice(e*a,t.length)||[];return i.length<1?{list:t,residueList:[]}:{list:i,residueList:o}},clickShare:function(t){var a=t&&t.detail,e=a.title,i=a.picture,o=a.smallPicture,r=a.cover,s=a.jdPrice;this.shareTitle=e,this.sharePicture=i,this.smallPicture=o,this.cover=r,this.jdPrice=s},toastEvent:function(){s.show({icon:s.ICON.SUCCESS,content:"加入购物车成功",page:this})},toastCouponEvent:function(){c.show({icon:c.ICON.NONE,content:"领券成功",page:this})},btnClick:function(t){var a=t.currentTarget.dataset.type;this.setData({btnType:a})},listData:function(){var t=this;if(this.addIndexData.length){var a=this.addIndexData.slice(0,this.slideupIndex+1),e=[];a.length&&(a.map(function(a){var i=t.data,o=i.rec_broker,r=i.source,s=i.source_rd,n=(0,h.getProp)(a,"domain.data.tpl"),d=(0,h.getProp)(a,"domain.data.skuInfo.skuId"),c=(0,h.getProp)(a,"domain.data.matId"),g={skuid:d,index:a.index+1,itemid:9041==n?d:c,cid3:(0,h.getProp)(a,"domain.data.skuInfo.category")?(0,h.getProp)(a,"domain.data.skuInfo.category")[2]:"",broker_info:(0,h.getProp)(a,"domain.data.brokerInfo")||"",rec_broker:o||"",page:(0,h.getProp)(a,"domain.data.page"),source:(0,h.getProp)(a,"domain.data.source"),card_type:(0,h.getProp)(a,"domain.data.tpl"),channel:r,source_rd:s};e.push(g)}),u.ReportManager.addPtagExposure("138567.109.1",{mboxExpo:JSON.stringify(e)}))}},rightIcon:function(t){var a=t.detail,e=a.networkType,i=a.videoId,o=Math.floor(.208*getApp().systemInfo.windowWidth);"wifi"==e?this.setData({"propData.businessId":i,"propData.progressType":"start","propData.pageShow":!0,"propData.top":this.data.navHeight+o}):this.setData({"propData.businessId":i,"propData.progressType":"stop","propData.pageShow":!0,"propData.top":this.data.navHeight+o}),console.log("即发即得组件videoid",t.detail,this.data.propData)},updateRedStatus:function(){this.setData({"propData.pageShow":!1}),console.log("即发即得组件隐藏",this.data.propData)},videoPause:function(){this.setData({"propData.progressType":"stop"})},startPlay:function(){this.setData({"propData.progressType":"start"})},videoFinish:function(){this.setData({"propData.progressType":"stop"})},skuLayerShow:function(){this.setData({showSku:!0})},skuLayerClose:function(){this.setData({showSku:!1})},onLoad:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};t.matId&&t.matId.trim?t.matId=t.matId.trim():(console.log("必传参数错误"),l.umpHelper.pageViewReport(l.umpHelper.pageIds.miniDetailViewed,{pageQuery:{options:t},message:"mini商详必传参数错误参数"}));var a=getCurrentPages().length>1;this.setData({hasReturn:a,matId:t.matId,type:t.type,source:t.source,rec_broker:t.rec_broker,skuId:t.skuId,videoId:t.videoId,source_rd:t.source_rd,videoRightIcon:t.videoRightIcon}),!m&&(m=!1),m?(this.preMainData(),console.log("预加载请求数据")):(this.getData(),console.log("异步请求数据"))},onShow:function(){var t=this;d.get("isMiniFirst","").then(function(a){a?t.setData({isNew:!1}):(t.setData({isNew:!0}),d.set("isMiniFirst",!0,{expire:"30d"}))})},onReady:function(){},onHide:function(){this.listData(),this.data.videoRightIcon&&this.updateRedStatus()},onUnload:function(){m=!1,this.listData(),this.data.videoRightIcon&&this.updateRedStatus()},reload:function(){this.setData({revealLoading:!0,lastPage:!1,page:1}),this.getData()}});
},{isPage:true,isComponent:true,currentFile:'pages/mini_video/mini_video.js'});require("pages/mini_video/mini_video.js");