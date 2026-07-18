$gwx10_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_32 || [];
function gz$gwx10_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'hole-box'])
Z([1,true])
Z([3,'#ffffff'])
Z(z[1])
Z([3,'全部车源'])
Z([3,'onScroll'])
Z([3,'reachScrollBottom'])
Z([3,'scroll-main-content'])
Z([1,100])
Z([[7],[3,'topNum']])
Z(z[1])
Z([3,'page__wrap'])
Z([3,'pindex'])
Z([3,'item'])
Z([[7],[3,'newToplistTest']])
Z([3,'index'])
Z([3,'filterChangeClick'])
Z([3,'openPopup'])
Z([3,'openSlider'])
Z([[7],[3,'condition']])
Z([[7],[3,'item']])
Z([[7],[3,'pageid']])
Z([3,'goFilterIndex'])
Z([3,'goBackTop'])
Z([[7],[3,'chooseOtherNumber']])
Z([[7],[3,'chooseThisNumber']])
Z([[7],[3,'isScrollTop']])
Z([3,'flex: 1;height: 64rpx;'])
Z([3,'page__main'])
Z([[7],[3,'scrollTop']])
Z([3,'itemIndex'])
Z([[7],[3,'dataList']])
Z([3,'id'])
Z([3,'clickSeries'])
Z([3,'list-series__item_all'])
Z([[7],[3,'itemIndex']])
Z(z[20])
Z([[6],[[7],[3,'item']],[3,'seriesId']])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'adseries']],[3,'seriesid']],[[6],[[7],[3,'item']],[3,'id']]],[[7],[3,'thisHide']]])
Z([3,'inquiryTap'])
Z(z[19])
Z(z[20])
Z([[7],[3,'showMonth']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'pageLoading']]],[[2,'!'],[[6],[[7],[3,'dataList']],[3,'length']]]])
Z([3,'未找到符合条件的车系'])
Z([[2,'>'],[[6],[[7],[3,'dataList']],[3,'length']],[1,5]])
Z([[7],[3,'pageEnd']])
Z([[7],[3,'showMoreSelect']])
Z([3,'clickMask'])
Z([3,'clickDefine'])
Z([3,'popup'])
Z([[7],[3,'isfirst']])
Z([[7],[3,'moreSelectList']])
Z([[7],[3,'showSlider']])
Z([3,'catchtouchmove'])
Z([3,'slider__range'])
Z([3,'closeSlider'])
Z([3,'slider-box'])
Z([a,[3,'padding-top: '],[[2,'+'],[[7],[3,'navigationBarHeight']],[1,72]],[3,'px;']])
Z([3,'preventClick'])
Z([3,'slider-box-container'])
Z([3,'priceChange'])
Z([[7],[3,'sliderValue']])
Z([[7],[3,'renderValues']])
Z([[6],[[7],[3,'dataList']],[3,'length']])
Z([3,'appInquiry'])
Z([3,'wx_official_r,wx_channels_g,wx_private_c'])
Z([3,'homeInquiry'])
Z([3,'6000'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_32=true;
var x=['./tool-package/pages/filter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_32_1()
var tSI=_n('view')
_rz(z,tSI,'class',0,e,s,gg)
var eTI=_mz(z,'app-navigation',['back',1,'background',1,'home',2,'title',3],[],e,s,gg)
_(tSI,eTI)
var bUI=_mz(z,'scroll-view',['bindscroll',5,'bindscrolltolower',1,'class',2,'lowerThreshold',3,'scrollTop',4,'scrollY',5],[],e,s,gg)
var oXI=_n('view')
_rz(z,oXI,'class',11,e,s,gg)
var fYI=_v()
_(oXI,fYI)
var cZI=function(o2I,h1I,c3I,gg){
var l5I=_mz(z,'filter-item',['bind:change',16,'bind:popupTop',1,'bind:slider',2,'condition',3,'itemData',4,'pageid',5],[],o2I,h1I,gg)
_(c3I,l5I)
return c3I
}
fYI.wxXCkey=4
_2z(z,14,cZI,e,s,gg,fYI,'item','pindex','index')
var a6I=_mz(z,'touch-top',['bind:goNext',22,'bind:goTop',1,'chooseOtherNumber',2,'chooseThisNumber',3,'isScrollTop',4,'style',5],[],e,s,gg)
_(oXI,a6I)
var t7I=_mz(z,'view',['class',28,'scrollTop',1],[],e,s,gg)
var o0I=_v()
_(t7I,o0I)
var xAJ=function(fCJ,oBJ,cDJ,gg){
var oFJ=_mz(z,'view',['bindtap',33,'class',1,'data-index',2,'data-item',3,'data-seriesid',4,'hidden',5],[],fCJ,oBJ,gg)
var cGJ=_mz(z,'list-series',['bind:inquiryTap',39,'condition',1,'item',2,'showMonth',3],[],fCJ,oBJ,gg)
_(oFJ,cGJ)
_(cDJ,oFJ)
return cDJ
}
o0I.wxXCkey=4
_2z(z,31,xAJ,e,s,gg,o0I,'item','itemIndex','id')
var e8I=_v()
_(t7I,e8I)
if(_oz(z,43,e,s,gg)){e8I.wxVkey=1
var oHJ=_n('app-nodata')
_rz(z,oHJ,'text',44,e,s,gg)
_(e8I,oHJ)
}
var b9I=_v()
_(t7I,b9I)
if(_oz(z,45,e,s,gg)){b9I.wxVkey=1
var lIJ=_n('app-load-more')
_rz(z,lIJ,'loadEnd',46,e,s,gg)
_(b9I,lIJ)
}
e8I.wxXCkey=1
e8I.wxXCkey=3
b9I.wxXCkey=1
b9I.wxXCkey=3
_(oXI,t7I)
_(bUI,oXI)
var oVI=_v()
_(bUI,oVI)
if(_oz(z,47,e,s,gg)){oVI.wxVkey=1
var aJJ=_mz(z,'popup',['bind:clickMask',48,'bind:define',1,'id',2,'isfirst',3,'list',4],[],e,s,gg)
_(oVI,aJJ)
}
var xWI=_v()
_(bUI,xWI)
if(_oz(z,53,e,s,gg)){xWI.wxVkey=1
var tKJ=_mz(z,'view',['catchtouchmove',54,'class',1],[],e,s,gg)
var eLJ=_mz(z,'view',['bindtap',56,'class',1,'style',2],[],e,s,gg)
var bMJ=_mz(z,'view',['catchtap',59,'class',1],[],e,s,gg)
var oNJ=_mz(z,'price-slider',['bind:change',61,'ranges',1,'values',2],[],e,s,gg)
_(bMJ,oNJ)
_(eLJ,bMJ)
_(tKJ,eLJ)
_(xWI,tKJ)
}
oVI.wxXCkey=1
oVI.wxXCkey=3
xWI.wxXCkey=1
xWI.wxXCkey=3
_(tSI,bUI)
_(r,tSI)
var aRI=_v()
_(r,aRI)
if(_oz(z,64,e,s,gg)){aRI.wxVkey=1
var xOJ=_n('app-inquiry')
_rz(z,xOJ,'id',65,e,s,gg)
_(aRI,xOJ)
var oPJ=_n('app-inquiry-popup')
_rz(z,oPJ,'sceneNames',66,e,s,gg)
_(aRI,oPJ)
}
var fQJ=_mz(z,'app-inquiry-home-popup',['id',67,'zIndex',1],[],e,s,gg)
_(r,fQJ)
var cRJ=_n('app-guide-addrule')
_(r,cRJ)
var hSJ=_n('app-privacy-setting')
_rz(z,hSJ,'id',69,e,s,gg)
_(r,hSJ)
aRI.wxXCkey=1
aRI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter/index.wxml'] = [$gwx10_XC_32, './tool-package/pages/filter/index.wxml'];else __wxAppCode__['tool-package/pages/filter/index.wxml'] = $gwx10_XC_32( './tool-package/pages/filter/index.wxml' );
	;__wxRoute = "tool-package/pages/filter/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter/index.js";define("tool-package/pages/filter/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=u(t);if(i&&i.has(e))return i.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var s=r?Object.getOwnPropertyDescriptor(e,n):null;s&&(s.get||s.set)?Object.defineProperty(a,n,s):a[n]=e[n]}a.default=e,i&&i.set(e,a);return a}(require("../../utils/conditionData")),n=l(require("../../../requests/request")),s=l(require("../../../utils/debounce")),o=l(require("../../../service/location")),c=require("../../../utils/ImageCommon.js"),d=require("../../../service/isShowHomeInquiryPop");function l(e){return e&&e.__esModule?e:{default:e}}function u(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(u=function(e){return e?i:t})(e)}var h="4|127|1837|0|205517|304579";function p(e){return e.map((function(e){var i,a=e.seriesFctMinPrice,r=e.seriesFctMaxPrice,n=(e.maxPriceOff/1e4).toFixed(2),s=(e.attNum/1e4).toFixed(2),o=c.ImageCommon.ConvartImage(e.seriesImg,"180x136_q100_c42_");return i=0==a&&0==r?"暂无报价":a==r?"".concat((a/1e4).toFixed(2)):0==a||0==r?"".concat(a?(r/1e4).toFixed(2):(a/1e4).toFixed(2)):"".concat((a/1e4).toFixed(2),"-").concat((r/1e4).toFixed(2)),e.isCanInquiry=[20,30].includes(e.seriesState)||10===e.seriesState&&"暂无报价"!==i,t(t({},e),{},{price:i,showPriceOff:n,showAttNum:s,showSeriesImg:o})}))}Page({data:{changeCondition:!1,pageid:1,seriesCount:1434,initNum:0,month:"",showMonth:1,topNum:0,sliderValue:[0,100],temporarySliderValue:[0,100],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",renderValues:[0,5,10,15,20,25,40,60,80,99,100],condition:{orderid:"40"},dataList:[],pageLoading:!0,pageIndex:1,pageSize:10,pageEnd:!1,showSlider:!1,selectedBrand:[],showMoreSelect:!1,isScrollTop:!1,scrollTopDistance:0,chooseOtherNumber:0,navigationBarHeight:0,newToplistTest:r.filterDefaultHeadList,checkList:r.checkList},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),getApp().AH_STAT.Event.stat("evt","pv","auto_mini_filter_result_pv"),e.chooseNumber&&(this.data.chooseOtherNumber=e.chooseNumber),e.fueltypedetail?this.data.pageid=2:this.data.pageid=1;var i={};for(var a in e)this.data.checkList.includes(a)&&(i[a]=e[a]);i="{}"===JSON.stringify(i)?this.data.condition:Object.assign(this.data.condition,i),this.setData({pageid:this.data.pageid,condition:i,chooseOtherNumber:this.data.chooseOtherNumber,navigationBarHeight:getApp().globalData.navigationBarHeight},(function(){var e=t.getMoth();t.getSaleNumber(e),t.getSeriesData(),t.getLocationInfo()}))},onReady:function(){var e=this;wx.createSelectorQuery().select(".top-choose-filter").boundingClientRect((function(e){e.top})).exec((function(t){e.setData({scrollTopDistance:t[0].top})})),(0,d.isShowHomeInquiryPop)("filter_car")},onShow:function(){var e=this;this.data.changeCondition&&(this.data.dataList=[],this.setData({pageIndex:1},(function(){e.getSeriesData()})),this.data.changeCondition=!1)},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onScroll:function(e){e.detail.scrollTop>=this.data.scrollTopDistance-this.data.navigationBarHeight?this.setData({isScrollTop:!0}):this.setData({isScrollTop:!1})},reachScrollBottom:function(e){var t=this.data,i=t.pageEnd;t.pageLoading||i||this.getSeriesData()},onPageScroll:function(e){},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",desc:"按条件搜寻您要找的车",path:"/tool-package/pages/filter/index"})},filterChangeClick:function(e){var t=this,i=e.detail;0==i.isCustomprice&&i.price&&this.setData({sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]}),this.setData({condition:i}),this.data.dataList=[],this.setData({pageIndex:1},(function(){t.getSeriesData()}))},getMoth:function(){var e=new Date,t=e.getFullYear(),i=e.getMonth();return i-this.data.initNum<=0?(i=12+i-this.data.initNum,t-=1):i-=this.data.initNum,i=i<10?"0".concat(i):i,"".concat(t,"-").concat(i)},getSaleNumber:function(e){var t=this,i={month:e||this.data.month,isnewenergy:"",levels:"1,2,3,4,5,6,7,8,9,13,16,17,18,19,20,98,99,11,12",flag:!0,manutypes:""};n.default.getSeriesSaleRank({data:i}).then((function(e){if(-1===e.returncode)return t.data.initNum=t.data.initNum+1,t.getSaleNumber(t.getMoth()),!1;0==e.returncode&&(t.data.month=i.month,t.data.showMonth=t.data.month.split("-")[1],t.data.showMonth=t.data.showMonth.replace(/\b(0+)/gi,""),t.setData({month:t.data.month,showMonth:t.data.showMonth}))}))},openSlider:function(e){this.setData({showSlider:!0})},sureSlider:function(e){var t=this;this.setData({sliderShowPrice:this.data.temporarySliderShowPrice,sliderValue:this.data.temporarySliderValue}),this.data.sliderValue[0]<=1&&this.data.sliderValue[1]>99?(this.data.condition.isCustomprice=0,this.data.condition.price="-1"):(this.data.condition.price=this.data.sliderValue[0]+"_"+this.data.sliderValue[1],this.data.condition.isCustomprice=1),this.data.dataList=[],this.setData({condition:this.data.condition,pageIndex:1},(function(){t.closeSlider(),t.getSeriesData()}))},openPopup:function(e){var t=e.detail;this.setData({moreSelectList:t.list,showMoreSelect:!0})},getLocationInfo:function(){var e=this;return a(i().mark((function t(){var a;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,o.default.getArea();case 2:a=t.sent,e.data.cityInfo=a,e.setData({cityInfo:a});case 5:case"end":return t.stop()}}),t)})))()},clickSeries:function(e){var t=e.currentTarget.dataset.seriesid;getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_series_click",{pageid:this.data.pageid,seriesid:t}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})},getSeriesData:function(r){var s=this;return a(i().mark((function a(){var r,o,c,d,l,u,h,g,f,m,S;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:for(u in r=s.data,o=r.pageIndex,c=r.pageSize,d=r.dataList,1==(l=t({},s.data.condition)).isCustomprice&&l.price&&-1!=l.price&&100==l.price.split("_")[1]&&(l.price=l.price.split("_")[0]+"_80000000"),delete l.isCustomprice,l)"-1"==l[u]&&delete l[u];return(h=s.data.selectedBrand.map((function(e){return e.value}))).length>0&&(l.brandid=h.toString()),g=t(t({},l),{},{pageindex:o,pagesize:s.data.pageSize}),0!==d.length&&s.setData({pageLoading:!0}),i.prev=9,i.next=12,n.default.getSeriesItemsByCondtionNew({data:g});case 12:0==(f=i.sent).returncode?(m=f.result.result.seriesGroupList,s.data.seriesCount=f.result.result.seriescount,S=p(m),s.setData({seriesCount:s.data.seriesCount,dataList:[].concat(e(d),e(S)),pageEnd:S.length<c,pageIndex:S.length<c?o:o+1},(function(){s.carObserverInquiry()}))):s.setData({dataList:[],pageIndex:o}),i.next=19;break;case 16:i.prev=16,i.t0=i.catch(9),s.setData({dataList:[],pageIndex:o});case 19:s.setData({pageLoading:!1});case 20:case"end":return i.stop()}}),a,null,[[9,16]])})))()},clickDefine:function(e){var i=this,a=e.detail,r=a[0].serviceKey,n=t({},this.data.condition);n[r]&&-1!=n[r]||(n[r]=[],a.forEach((function(e){e.checked&&n[r].push(e.serviceindex)}))),n[r]=n[r].toString(),a.forEach((function(e){if(e.checked)e.serviceindex.split(",").length>1?-1==n[r].indexOf(e.serviceindex)&&(n[r]=n[r]+","+e.serviceindex):n[r].split(",").includes(e.serviceindex)||(n[r]=n[r]+","+e.serviceindex);else if(e.serviceindex.split(",").length>1){if(-1!=n[r].indexOf(e.serviceindex)){var t=new RegExp(e.serviceindex);n[r]=n[r].replace(t,"");var i=n[r].split(",").filter((function(e){return e}));0==i.length?n[r]="-1":n[r]=i.toString()}}else if(n[r].split(",").includes(e.serviceindex)){n[r]=n[r].split(",");var a=n[r].indexOf(e.serviceindex);n[r].splice(a,1),n[r].length>0?n[r]=n[r].toString():n[r]="-1"}})),this.data.dataList=[],this.setData({condition:n,showMoreSelect:!1,pageIndex:1},(function(){i.getSeriesData()}))},clickMask:function(e){this.setData({condition:this.data.condition,showMoreSelect:!1})},closeSlider:function(){0!=this.data.condition.isCustomprice&&this.data.condition.isCustomprice||this.setData({sliderShowPrice:"不限价格",sliderValue:[0,100]}),this.setData({temporarySliderShowPrice:this.data.sliderShowPrice,temporarySliderValue:this.data.sliderValue,showSlider:!1})},priceChange:function(e){e.detail[0]<=1&&100==e.detail[1]?this.data.temporarySliderShowPrice="不限价格":e.detail[0]>1&&100==e.detail[1]?this.data.temporarySliderShowPrice=e.detail[0]+"万以上":e.detail[0]>1&&e.detail[1]<100?this.data.temporarySliderShowPrice=e.detail[0]+"-"+e.detail[1]+"万":e.detail[0]<=1&&e.detail[1]<100&&(this.data.temporarySliderShowPrice=e.detail[1]+"万以下"),this.setData({temporarySliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderValue:e.detail})},goFilterIndex:function(){getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:4});var e=this.data.condition,t=[];for(var i in e)t.push(i+"="+e[i]);e=t.join("&"),wx.navigateTo({url:"../filter-select/index?".concat(e,"&selectedBrand=").concat(JSON.stringify(this.data.selectedBrand))})},goBackTop:function(){getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:4}),this.setData({topNum:0})},resetCondition:function(){var e=this;getApp().ah_stat().Event.stat("evt","click","auto_mini_filter_result_condition_click",{pageid:this.data.pageid,typeid:5}),this.data.dataList=[],this.setData({condition:{levelid:"-1",price:"-1",orderid:"40"},chooseOtherNumber:0,topNum:0,pageIndex:1,selectedBrand:[],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]},(function(){e.getSeriesData()}))},carObserverInquiry:function(){this.__observerCard&&this.__observerCard.disconnect(),this.__observerCard=wx.createIntersectionObserver(this,{observeAll:!0}),this.__observerCard.relativeToViewport({bottom:0}).observe(".list-series__item_all",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,i=t.index,a=t.item;a.isCanInquiry&&getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:h,position:i||0,seriesid:a.seriesId})}}))},inquiryTap:(0,s.default)((function(e){var t=e.detail,i=t.index,a=t.item;getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",{linkid:h,seriesid:a.seriesId,position:i}),getApp().inquiry({seriesid:a.seriesId,linkid:h})}),300)});
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/filter/index.js'});require("tool-package/pages/filter/index.js");