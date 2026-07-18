$gwx4_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_17 || [];
function gz$gwx4_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[2,'?:'],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[[7],[3,'btnText']],[[7],[3,'btnText1']]])
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'brand__fillter__box'])
Z([[2,'||'],[[6],[[7],[3,'fillterTwo']],[3,'length']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'fillterTwo']],[3,'data']],[[6],[[6],[[7],[3,'fillterTwo']],[3,'data']],[3,'length']]],[[2,'==='],[[6],[[7],[3,'fillterTwo']],[3,'type']],[1,'levelid']]]])
Z([[2,'||'],[[6],[[7],[3,'fillterTwo']],[3,'length']],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'fillterTwo']],[3,'data']],[[6],[[6],[[7],[3,'fillterTwo']],[3,'data']],[3,'length']]],[[2,'==='],[[6],[[7],[3,'fillterTwo']],[3,'type']],[1,'brandid']]]])
Z([[6],[[7],[3,'fillterThree']],[3,'length']])
Z([3,'series__list'])
Z([[6],[[7],[3,'brandSeries']],[3,'isShow']])
Z([[2,'!'],[[6],[[7],[3,'brandSeries']],[3,'pageEnd']]])
Z([[6],[[7],[3,'brandSeries']],[3,'list']])
Z([3,'index'])
Z([3,'inquiryTap'])
Z([3,'jumpPageTap'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'filter'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'brandSeries']],[3,'pageLoading']]])
Z([3,'暂无结果，换个条件试试'])
Z([[2,'>'],[[6],[[6],[[7],[3,'brandSeries']],[3,'list']],[3,'length']],[1,3]])
Z([[6],[[7],[3,'brandSeries']],[3,'pageEnd']])
Z([3,'appInquiry'])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_17=true;
var x=['./searchpackage/search/filter-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_17_1()
var cKF=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,cKF)
var oLF=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oLF)
var lMF=_n('view')
_rz(z,lMF,'hidden',6,e,s,gg)
var aNF=_n('view')
_rz(z,aNF,'class',7,e,s,gg)
var tOF=_v()
_(aNF,tOF)
if(_oz(z,8,e,s,gg)){tOF.wxVkey=1
}
var ePF=_v()
_(aNF,ePF)
if(_oz(z,9,e,s,gg)){ePF.wxVkey=1
}
var bQF=_v()
_(aNF,bQF)
if(_oz(z,10,e,s,gg)){bQF.wxVkey=1
}
tOF.wxXCkey=1
ePF.wxXCkey=1
bQF.wxXCkey=1
_(lMF,aNF)
var oRF=_n('view')
_rz(z,oRF,'class',11,e,s,gg)
var xSF=_v()
_(oRF,xSF)
if(_oz(z,12,e,s,gg)){xSF.wxVkey=1
var cVF=_n('app-network')
_rz(z,cVF,'networkAwait',13,e,s,gg)
_(xSF,cVF)
}
var hWF=_v()
_(oRF,hWF)
var oXF=function(oZF,cYF,l1F,gg){
var t3F=_mz(z,'brand-series',['bind:inquiry',16,'bind:jump',1,'index',2,'itemdata',3,'pageKey',4],[],oZF,cYF,gg)
_(l1F,t3F)
return l1F
}
hWF.wxXCkey=4
_2z(z,14,oXF,e,s,gg,hWF,'item','index','index')
var oTF=_v()
_(oRF,oTF)
if(_oz(z,21,e,s,gg)){oTF.wxVkey=1
var e4F=_n('list-nodata')
_rz(z,e4F,'text',22,e,s,gg)
_(oTF,e4F)
}
var fUF=_v()
_(oRF,fUF)
if(_oz(z,23,e,s,gg)){fUF.wxVkey=1
var b5F=_n('list-loading')
_rz(z,b5F,'isEnd',24,e,s,gg)
_(fUF,b5F)
}
xSF.wxXCkey=1
xSF.wxXCkey=3
oTF.wxXCkey=1
oTF.wxXCkey=3
fUF.wxXCkey=1
fUF.wxXCkey=3
_(lMF,oRF)
_(r,lMF)
var o6F=_mz(z,'app-inquiry',['id',25,'safeArea',1],[],e,s,gg)
_(r,o6F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/filter-series/index.wxml'] = [$gwx4_XC_17, './searchpackage/search/filter-series/index.wxml'];else __wxAppCode__['searchpackage/search/filter-series/index.wxml'] = $gwx4_XC_17( './searchpackage/search/filter-series/index.wxml' );
	;__wxRoute = "searchpackage/search/filter-series/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/filter-series/index.js";define("searchpackage/search/filter-series/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/toConsumableArray"),r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../@babel/runtime/helpers/objectSpread2"),i=d(require("../../../utils/cache/cacheutil.js")),l=d(require("../../../utils/debounce")),s=d(require("../../../utils/util.js")),o=require("../helper/hannelParam");function d(e){return e&&e.__esModule?e:{default:e}}var c={allBrandSeriesList:"4|127|1837|0|205503|304575",allBrandSeriesUsedList:"4|127|1837|0|205502|304574"},u=[];Page({data:{brandSeries:{list:[],count:0,pageEnd:!1,pageIndex:0,pageSize:10,isShow:!1,pageLoading:!1},networkAwait:!0,networkFailed:!1,isOnload:!1},onLoad:function(e){var t=this,r=e.keyWord,a=e.brandId;this.setData({keyWord:r||"",brandId:a||0,isOnload:!0},(function(){t.getBaseData()}))},onReady:function(){},onShow:function(){var e=this,t=this.data,i=t.selectFilter,l=t.selectedBrand;i&&i.paramsChild.length&&JSON.stringify(i.paramsChild)!==JSON.stringify(u)&&(this.setData(n(n({},i),{},{"brandSeries.list":[],"brandSeries.count":0,"brandSeries.isShow":!0,"brandSeries.pageEnd":!1,"brandSeries.pageLoading":!1}),a(r().mark((function t(){return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return u=i.paramsChild,t.next=3,e.getFilterBrand();case 3:case"end":return t.stop()}}),t)})))),this.data.selectFilter=null),l&&l.brandid&&(this.setData({selectBrand:l},(function(){(0,o.buryingPointEventClick)(o.eventClick.brand.brand,{argv:l.brandname}),e.filterBrandLoad()})),this.data.selectedBrand={})},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){this.getFilterBrand(1)},reloadData:function(){this.data.networkFailed&&(this.setData({networkAwait:!0,networkFailed:!1}),this.onLoad(n({},this.options)))},getBaseData:function(){var e=this;return a(r().mark((function t(){var a,l,s;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data.keyWord,t.prev=1,t.next=4,i.default.get(i.default.SearchFilter);case 4:(l=t.sent).fillterOne.type||(l.fillterOne.map((function(e){"销量"===e.name&&(e.name="销量高"),"价格降序"===e.name&&(e.name="价格低"),"价格升序"===e.name&&(e.name="价格高")})),l.fillterOne={data:l.fillterOne,name:"排序",type:"sort"}),l.fillterPrice&&!l||(l.fillterPrice=l.fillterData.filter((function(e){return"price"===e.type&&"价格排序"===e.name}))[0]||[],s=[],l.fillterPrice.data.map((function(e){e.name===a&&(e.isChecked=!0,s=e)})),l.paramsChild=(0,o.hannelSelectParams)(l.fillterPrice.type,s,!1,[],0,JSON.parse(JSON.stringify(l.paramsChild)),!0)),u=l.paramsChild,e.setData(n({},l),(function(){e.getFilterBrand()})),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(1),console.error(t.t0);case 14:case"end":return t.stop()}}),t,null,[[1,11]])})))()},filterBrandLoad:function(){var e=this.data,t=e.selectBrand,r=e.fillterTwo,a=r.data.map((function(e){return e.isChecked=!1,e})).filter((function(e){return e.name!==t.brandname})).filter((function(e,t){return t<9}));a.push({type:"more",logo:"https://z.autoimg.cn/miniprogram_service/wxapp/search/filter_grey_right.png",name:"全部",seriescount:0,children:null,isChecked:!1});var n={type:t.brandid,logo:t.logo,name:t.brandname,seriescount:0,children:null,isChecked:!0};a.unshift(n),r.data=a,this.hannelParams(r.type,n,!1),this.setData({fillterTwo:r,brandScrollLeft:0})},hannelParams:function(e,t){var r=arguments.length>2&&void 0!==arguments[2]&&arguments[2];u=(u.length,(0,o.hannelSelectParams)(e,t,r,[],0,u,!0)),this.getFilterBrand()},filterMoreTap:(0,l.default)((function(){var e=this.data,t=e.fillterOne,r=e.fillterTwo,a=e.fillterThree,n=e.fillterData,l=e.fillterPrice,s=e.keyWord,d=e.brandId,c=e.filterParams;i.default.put(i.default.SearchFilter,{fillterOne:t,fillterTwo:r,fillterThree:a,fillterData:n,paramsChild:u,fillterPrice:l,filterParams:c},-1),wx.navigateTo({url:"/searchpackage/search/filter/index?keyWord=".concat(s,"&brandId=").concat(d)}),(0,o.buryingPointEventClick)(o.eventClick.brand.moreFilter)}),300),getFilterBrand:function(){var e=arguments,n=this;return a(r().mark((function i(){var l,s,d,c,p,h,f,b,g,k,m,v,S;return r().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:if(l=e.length>0&&void 0!==e[0]?e[0]:0,s=n.data,d=s.keyWord,c=s.filterParams,p=s.brandSeries,h=p.list,f=p.pageEnd,b=p.pageIndex,g=p.pageSize,k=p.count,0===l&&(b=0,h=[],f=!1),!f){i.next=6;break}return console.log("已经到底"),i.abrupt("return");case 6:return i.prev=6,m=(0,o.hannelParamsObject)(u),i.next=10,(0,o.getBrandCondition)(d,c,m,h.length,g);case 10:if(v=i.sent,0!==(S=v.brandSeries).list.length){i.next=14;break}throw S;case 14:n.setData({"brandSeries.list":[].concat(t(h),t(S.list)),"brandSeries.count":S.count,"brandSeries.pageIndex":b+1,"brandSeries.pageEnd":0===S.list.length,btnText:"共".concat(S.count,"个车系"),"brandSeries.pageLoading":!0,"brandSeries.isShow":!1,networkAwait:!1,networkFailed:!1,isOnload:!1},a(r().mark((function e(){return r().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n.openObserveResultCard();case 1:case"end":return e.stop()}}),e)})))),i.next=23;break;case 17:i.prev=17,i.t0=i.catch(6),console.error(i.t0),h.length||wx.showToast({title:"未找到符合条件的车系，再看看吧",icon:"none",duration:2e3}),n.setData({"brandSeries.list":h,"brandSeries.count":k,btnText:"共".concat(k,"个车系"),btnText1:"未找到符合条件的车系","brandSeries.pageEnd":!0,"brandSeries.pageLoading":!0,"brandSeries.isShow":!1}),n.data.isOnload&&n.setData({networkAwait:!1,networkFailed:!0});case 23:case"end":return i.stop()}}),i,null,[[6,17]])})))()},openObserveResultCard:function(){this.__observerResult=this.createIntersectionObserver({observeAll:!0}),this.__observerResult.relativeToViewport({bottom:10}).observe(".search-result",(function(e){if(0!=e.intersectionRatio){var t=e.dataset,r=t.item,a=t.index;if(["allBrandSeriesUsedList"].includes(r.linkType))return;if(!r.isState)return;getApp().AH_STAT.Event.stat("evt","show","auto_link_enter_show",{linkid:c[r.linkType],seriesid:r.seriesid,position:a||0})}}))},jumpPageTap:(0,l.default)((function(e){var t=e.type;if("tap"!==t){if("jump"===t){var r=e.detail,a=e.detail,i=a.clickEvent,l=a.clickExt,o=a.params;o&&o.linkType&&(o.linkid=c[o.linkType],delete o.linkType,getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",n({},o))),s.default.sweetJumpToNext(r),i&&getApp().ah_stat().Event.stat("evt","click",i,l||"")}}else{var d=e.currentTarget.dataset.item,u=d.url;d.title;swan.navigateTo({url:u})}}),300),inquiryTap:(0,l.default)((function(e){var t=e.detail;t.linkType&&(t.linkid=c[t.linkType],delete t.linkType),getApp().AH_STAT.Event.stat("evt","click","auto_link_enter_click",n({},t)),getApp().inquiry(n({},t))}),300),filterLabelTap:(0,l.default)((function(t){var r=this,a=t.currentTarget.dataset,i=a.list,l=a.item,s=a.type,d=a.listname;"sort"===s&&(0,o.buryingPointEventClick)(l.clickEvent),"levelid"===s&&(0,o.buryingPointEventClick)(o.eventClick.brand.level),"brandid"===s&&(0,o.buryingPointEventClick)(o.eventClick.brand.brand,{argv:l.name}),"sort"===s&&l.isChecked||("more"!==l.type?(i.data.map((function(e,t){e.isChecked=!1,l.isChecked||l.name===e.name&&l.type===e.type&&(e.isChecked=!e.isChecked)})),this.setData(e(e(e(e(e(e({},d,n({},i)),"brandSeries.isShow",!0),"brandSeries.list",[]),"brandSeries.count",0),"brandSeries.pageEnd",!1),"brandSeries.pageLoading",!1),(function(){r.hannelParams(s,l.isChecked?{}:l,!1)}))):wx.navigateTo({url:"/publicPackage/pages/selectBrand/index?hackPage=brand"}))}),300)});
},{isPage:true,isComponent:true,currentFile:'searchpackage/search/filter-series/index.js'});require("searchpackage/search/filter-series/index.js");