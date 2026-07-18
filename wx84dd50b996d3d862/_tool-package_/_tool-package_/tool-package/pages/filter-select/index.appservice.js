$gwx10_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_27 || [];
function gz$gwx10_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'background-color: #FFF;'])
Z([1,true])
Z([3,'#ffffff'])
Z(z[1])
Z([3,'条件筛选'])
Z([3,'parent'])
Z([a,[3,'height:calc(100vh - '],[[7],[3,'navigationBarHeight']],[3,'px)']])
Z([3,'clearAllItem'])
Z([3,'clearFilterItem'])
Z([[7],[3,'selectedFilter']])
Z([3,'onScroll'])
Z([3,'main__content'])
Z([[7],[3,'currentScrollValue']])
Z(z[1])
Z([3,'pindex'])
Z([3,'cItem'])
Z([[7],[3,'filterData']])
Z([3,'index'])
Z([3,'detailItem'])
Z([[6],[[7],[3,'cItem']],[3,'list']])
Z([3,'detailIndex'])
Z([3,'filterChangeClick'])
Z([3,'openPopup'])
Z([3,'openSlider'])
Z([[6],[[6],[[7],[3,'cItem']],[3,'list']],[3,'length']])
Z([[7],[3,'condition']])
Z([[7],[3,'detailItem']])
Z([[7],[3,'pindex']])
Z([[2,'==='],[[6],[[7],[3,'detailItem']],[3,'engName']],[1,'brandid']])
Z([[7],[3,'showMoreSelect']])
Z([3,'clickMask'])
Z([3,'clickDefine'])
Z([3,'popup'])
Z([[7],[3,'moreSelectList']])
Z([[7],[3,'showSlider']])
Z([3,'closeSlider'])
Z([3,'catchtouchmove'])
Z([3,'slider__range'])
Z(z[37])
Z([3,'preventClick'])
Z([3,'slider-box-container'])
Z([3,'priceChange'])
Z([[7],[3,'sliderValue']])
Z([[7],[3,'renderValues']])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_27=true;
var x=['./tool-package/pages/filter-select/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_27_1()
var lKH=_n('view')
_rz(z,lKH,'style',0,e,s,gg)
var eNH=_mz(z,'app-navigation',['back',1,'background',1,'home',2,'title',3],[],e,s,gg)
_(lKH,eNH)
var bOH=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var oPH=_mz(z,'page-top',['bind:clearAll',7,'bind:clearItem',1,'selectedFilter',2],[],e,s,gg)
_(bOH,oPH)
var xQH=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',10,'class',1,'scrollIntoView',2,'scrollWithAnimation',3],[],e,s,gg)
var oRH=_v()
_(xQH,oRH)
var fSH=function(hUH,cTH,oVH,gg){
var oXH=_v()
_(oVH,oXH)
var lYH=function(t1H,aZH,e2H,gg){
var x5H=_mz(z,'filterItem',['bind:change',21,'bind:popupTop',1,'bind:slider',2,'cItemLength',3,'condition',4,'itemData',5,'pindex',6],[],t1H,aZH,gg)
_(e2H,x5H)
var o4H=_v()
_(e2H,o4H)
if(_oz(z,28,t1H,aZH,gg)){o4H.wxVkey=1
}
o4H.wxXCkey=1
return e2H
}
oXH.wxXCkey=4
_2z(z,19,lYH,hUH,cTH,gg,oXH,'detailItem','index','detailIndex')
return oVH
}
oRH.wxXCkey=4
_2z(z,16,fSH,e,s,gg,oRH,'cItem','pindex','index')
_(bOH,xQH)
_(lKH,bOH)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,29,e,s,gg)){aLH.wxVkey=1
var o6H=_mz(z,'popup',['bind:clickMask',30,'bind:define',1,'id',2,'list',3],[],e,s,gg)
_(aLH,o6H)
}
var tMH=_v()
_(lKH,tMH)
if(_oz(z,34,e,s,gg)){tMH.wxVkey=1
var f7H=_mz(z,'view',['bindtap',35,'catchtouchmove',1,'class',2,'slot',3],[],e,s,gg)
var c8H=_mz(z,'view',['catchtap',39,'class',1],[],e,s,gg)
var h9H=_mz(z,'price-slider',['bind:change',41,'ranges',1,'values',2],[],e,s,gg)
_(c8H,h9H)
_(f7H,c8H)
_(tMH,f7H)
}
aLH.wxXCkey=1
aLH.wxXCkey=3
tMH.wxXCkey=1
tMH.wxXCkey=3
_(r,lKH)
var o0H=_n('app-privacy-setting')
_rz(z,o0H,'id',44,e,s,gg)
_(r,o0H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-select/index.wxml'] = [$gwx10_XC_27, './tool-package/pages/filter-select/index.wxml'];else __wxAppCode__['tool-package/pages/filter-select/index.wxml'] = $gwx10_XC_27( './tool-package/pages/filter-select/index.wxml' );
	;__wxRoute = "tool-package/pages/filter-select/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/filter-select/index.js";define("tool-package/pages/filter-select/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator");require("../../../@babel/runtime/helpers/Arrayincludes");var i=require("../../../@babel/runtime/helpers/objectSpread2"),a=d(require("../../../requests/request")),r=d(require("../../../utils/debounce")),n=d(require("../../../utils/util")),s=function(e,t){if(!t&&e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var i=c(t);if(i&&i.has(e))return i.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if("default"!==n&&Object.prototype.hasOwnProperty.call(e,n)){var s=r?Object.getOwnPropertyDescriptor(e,n):null;s&&(s.get||s.set)?Object.defineProperty(a,n,s):a[n]=e[n]}a.default=e,i&&i.set(e,a);return a}(require("../../utils/conditionData")),o=d(require("./modules/brand"));function c(e){if("function"!=typeof WeakMap)return null;var t=new WeakMap,i=new WeakMap;return(c=function(e){return e?i:t})(e)}function d(e){return e&&e.__esModule?e:{default:e}}var l=[],h=[],u=n.default.extend(!0,{},o.default,{data:{sliderValue:[0,100],temporarySliderValue:[0,100],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",renderValues:[0,5,10,15,20,25,40,60,80,99,100],showSlider:!1,condition:{},pageType:"",navigationBarHeight:0,filterData:s.conditionData,checkList:s.checkList,switchList:[],currentIndex:"A0",currentScrollValue:"",selectedFilter:[],selectedBrand:[],showMoreSelect:!1,seriesCount:"**"},onLoad:function(e){var t=this;getApp().ah_stat().Page.init(),"newcar"===e.pageType?getApp().AH_STAT.Event.stat("evt","pv","auto_mini_filter_newcar_pv"):getApp().AH_STAT.Event.stat("evt","pv","auto_mini_filter_evcar_pv"),e.selectedBrand&&this.setData({selectedBrand:JSON.parse(e.selectedBrand)});var i={};for(var a in e)this.data.checkList.includes(a)&&(i[a]=e[a]);e.isCustomprice&&(i.isCustomprice=e.isCustomprice,1==i.isCustomprice&&this.handleSliderInfo(i.price)),i=Object.assign(i,this.data.condition),this.setData({condition:i,navigationBarHeight:getApp().globalData.navigationBarHeight,pageType:e.pageType,sceneNames:e.auto_open_from||""},(function(){t.handleTopList(),t.getSeriesData(),t.handelFilterData(),t.handelSwitchTitle()}))},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onReachBottom:function(){},onShareAppMessage:function(){return getApp().globalShareAction({title:"汽车之家",desc:"按条件搜寻您要找的车",path:"/tool-package/pages/filter/index"})},onScroll:function(e){var t=0;try{t=e.detail.scrollTop}catch(e){}var i,a=t+60;if(a<l[0])i=l[0];else for(var r=0,n=l.length;r<n-1;r++)a>=l[r]&&a<l[r+1]&&(i=l[r]);if(!(Math.abs(i-a)>50)){i||(i=l[l.length-1]);var s=l.indexOf(i);h[s]!=this.data.currentIndex&&this.setData({currentIndex:h[s]})}},openSlider:function(e){this.setData({showSlider:!0})},handleSliderInfo:function(e){var t=e.split("_");t[0]<=1&&100==t[1]?this.data.temporarySliderShowPrice="不限价格":t[0]>1&&100==t[1]?this.data.temporarySliderShowPrice=t[0]+"万以上":t[0]>1&&t[1]<100?this.data.temporarySliderShowPrice=t[0]+"-"+t[1]+"万":t[0]<=1&&t[1]<100&&(this.data.temporarySliderShowPrice=t[1]+"万以下"),this.setData({sliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderShowPrice:this.data.temporarySliderShowPrice,sliderValue:t,temporarySliderValue:t})},priceChange:function(e){e.detail[0]<=1&&100==e.detail[1]?this.data.temporarySliderShowPrice="不限价格":e.detail[0]>1&&100==e.detail[1]?this.data.temporarySliderShowPrice=e.detail[0]+"万以上":e.detail[0]>1&&e.detail[1]<100?this.data.temporarySliderShowPrice=e.detail[0]+"-"+e.detail[1]+"万":e.detail[0]<=1&&e.detail[1]<100&&(this.data.temporarySliderShowPrice=e.detail[1]+"万以下"),this.setData({temporarySliderShowPrice:this.data.temporarySliderShowPrice,temporarySliderValue:e.detail})},sureSlider:function(e){var t=this;this.setData({sliderShowPrice:this.data.temporarySliderShowPrice,sliderValue:this.data.temporarySliderValue}),this.data.sliderValue[0]<=1&&this.data.sliderValue[1]>99?(this.data.condition.isCustomprice=0,this.data.condition.price="-1"):(this.data.condition.price=this.data.sliderValue[0]+"_"+this.data.sliderValue[1],this.data.condition.isCustomprice=1),this.setData({condition:this.data.condition},(function(){t.closeSlider(),t.handleTopList(),t.getSeriesData()}))},closeSlider:function(){0!=this.data.condition.isCustomprice&&this.data.condition.isCustomprice||this.setData({sliderShowPrice:"不限价格",sliderValue:[0,100]}),this.setData({temporarySliderShowPrice:this.data.sliderShowPrice,temporarySliderValue:this.data.sliderValue,showSlider:!1})},selectBrand:function(e){var t=this.data.selectedBrand,i=JSON.stringify(t);wx.navigateTo({url:"/tool-package/pages/filter-brand/index?selectedBrand=".concat(i)})},submitFilter:function(e){var t=0;this.data.selectedFilter.forEach((function(e){"levelid"!=e.serviceKey&&"price"!=e.serviceKey&&"orderid"!=e.serviceKey&&(t+=1)}));var i=getCurrentPages();i[i.length-2].setData({changeCondition:!0,condition:this.data.condition,chooseOtherNumber:t,selectedBrand:this.data.selectedBrand,sliderShowPrice:this.data.sliderShowPrice,temporarySliderShowPrice:this.data.sliderShowPrice,sliderValue:this.data.sliderValue,temporarySliderValue:this.data.sliderValue},(function(){})),wx.navigateBack({delta:1}),getApp().ah_stat().Event.stat("evt","click","selection_more_confirm","条件筛选-确认")},handleTopList:function(){var e=this,t=[];if(this.data.filterData.forEach((function(i){i.list.forEach((function(i){i.list.forEach((function(i){var a=function(a){"price"===a&&1==e.data.condition.isCustomprice||a===i.serviceKey&&i.serviceindex.split(",").every((function(t){return-1!==e.data.condition[a].split(",").indexOf(t)}))&&t.push(i);try{i.list.forEach((function(r){if("levelid"===i.serviceKey){var n=i.list.filter((function(e,t){return t>=1}));n=n.map((function(e){return e.serviceindex}));if(s=e.data.condition[a].split(","),n.every((function(e){return s.includes(e)})))throw t.push(i),new Error("error");a===r.serviceKey&&e.data.condition[a].split(",").includes(r.serviceindex)&&t.push(r)}else a===r.serviceKey&&r.serviceindex.split(",").every((function(t){return-1!==e.data.condition[a].split(",").indexOf(t)}))&&t.push(r);var s}))}catch(e){}};for(var r in e.data.condition)a(r)}))}))})),1==this.data.condition.isCustomprice){var i={list:[],name:this.data.sliderShowPrice,serviceKey:"price",serviceindex:this.data.sliderValue[0]+"_"+this.data.sliderValue[1]};t.push(i)}t=this.data.selectedBrand.concat(t),this.setData({selectedFilter:t})},handelFilterData:function(){var e=this.data,t=e.filterData,i=e.pageType;t.forEach((function(e,t){e._index=t,e.list.forEach((function(e,a){e._index="".concat(t,"-").concat(a),e.list.forEach((function(e,r){e._index="".concat(t,"-").concat(a,"-").concat(r),e.childrenlist&&0!=e.childrenlist.length&&e.childrenlist[0].list.forEach((function(n,s){n._index="".concat(t,"-").concat(a,"-").concat(r,"-").concat(s),"evcar"==i&&"newenergy"==e.ident&&(n.checked=!0,e.childrenlist[0].list[4].checked=!1,e.childrenlist[0].list[0].checked=!1)}))}))}))})),this.data.filterData=t,this.setData({filterData:t})},handelSwitchTitle:function(e){var t=this,i=this.data.filterData.map((function(e){return{name:e.name,key:"A"+e._index}}));this.setData({switchList:i},(function(){t.getElementHeight()}))},clickSwitch:function(e){var t=e.currentTarget.dataset.key;t!=this.data.currentIndex&&this.setData({currentIndex:t,currentScrollValue:t})},filterChangeClick:function(e){var t=this,i=e.detail;0==i.isCustomprice&&i.price&&this.setData({sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]}),this.setData({condition:i},(function(){t.getSeriesData(),t.handleTopList()}))},clickDefine:function(e){var t=this,a=e.detail,r=a[0].serviceKey,n=i({},this.data.condition);n[r]&&-1!=n[r]||(n[r]=[],a.forEach((function(e){e.checked&&n[r].push(e.serviceindex)}))),n[r]=n[r].toString(),a.forEach((function(e){if(e.checked)e.serviceindex.split(",").length>1?-1==n[r].indexOf(e.serviceindex)&&(n[r]=n[r]+","+e.serviceindex):n[r].split(",").includes(e.serviceindex)||(n[r]=n[r]+","+e.serviceindex);else if(e.serviceindex.split(",").length>1){if(-1!=n[r].indexOf(e.serviceindex)){var t=new RegExp(e.serviceindex);n[r]=n[r].replace(t,"");var i=n[r].split(",").filter((function(e){return e}));0==i.length?n[r]="-1":n[r]=i.toString()}}else if(n[r].split(",").includes(e.serviceindex)){n[r]=n[r].split(",");var a=n[r].indexOf(e.serviceindex);n[r].splice(a,1),n[r].length>0?n[r]=n[r].toString():n[r]="-1"}})),this.setData({condition:n,showMoreSelect:!1},(function(){t.handleTopList(),t.getSeriesData()}))},clickMask:function(e){this.setData({condition:this.data.condition,showMoreSelect:!1})},openPopup:function(e){var t=e.detail;e.detail.pindex?(t=e.detail.list,this.data.condition.subconfig||(this.data.condition.subconfig="-1")):this.data.condition[t.serviceKey]||(this.data.condition[t.serviceKey]="-1"),this.setData({moreSelectList:t.list,showMoreSelect:!0})},clearFilterItem:function(e){var t=this,i=e.detail.item;if("brand"===i.type)return this.clearBarendItem(i),!1;if(i.list&&i.list.length>0){if("levelid"===i.serviceKey){var a,r=i.list.filter((function(e,t){return t>=1}));r=r.map((function(e){return e.serviceindex})),0===(a=this.data.condition.levelid.split(",").filter((function(e){return!r.includes(e)}))).length?this.data.condition.levelid="-1":this.data.condition.levelid=a.toString()}}else for(var n in this.data.condition)if(n===i.serviceKey)if("price"===n&&(this.data.condition.isCustomprice=0,this.setData({sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]})),this.data.condition[n].split(",").length>1)if(i.serviceindex.split(",").length>1){var s=new RegExp(i.serviceindex);this.data.condition[n]=this.data.condition[n].replace(s,"");var o=this.data.condition[n].split(",").filter((function(e){return e}));0==o.length?this.data.condition[n]="-1":this.data.condition[n]=o.toString()}else{var c=this.data.condition[n].split(",").indexOf(i.serviceindex);this.data.condition[n]=this.data.condition[n].split(","),this.data.condition[n].splice(c,1),this.data.condition[n]=this.data.condition[n].toString()}else this.data.condition[n]="-1";this.setData({condition:this.data.condition},(function(){t.handleTopList(),t.getSeriesData()}))},clearBarendItem:function(e){var t=this,i=e;this.data.selectedBrand.forEach((function(e,a){e.value===i.value&&t.data.selectedBrand.splice(a,1)})),this.setData({selectedBrand:this.data.selectedBrand},(function(){t.handleTopList(),t.getSeriesData()}))},clearAllItem:function(e){var t=this;for(var i in this.data.condition)"orderid"!=i&&"isCustomprice"!=i&&(this.data.condition[i]="-1"),"isCustomprice"===i&&(this.data.condition[i]=0);this.setData({condition:this.data.condition,selectedBrand:[],sliderShowPrice:"不限价格",temporarySliderShowPrice:"不限价格",sliderValue:[0,100],temporarySliderValue:[0,100]},(function(){t.handleTopList(),t.getSeriesData()}))},getSeriesData:(0,r.default)(function(){var r=t(e().mark((function t(r){var n,s,o,c,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(s in 1==(n=i({},this.data.condition)).isCustomprice&&n.price&&-1!=n.price&&100==n.price.split("_")[1]&&(n.price=n.price.split("_")[0]+"_80000000"),delete n.isCustomprice,n)"-1"==n[s]&&delete n[s];return(o=this.data.selectedBrand.map((function(e){return e.value}))).length>0&&(n.brandid=o.toString()),console.log(n,"准备入的参数，2页面"),e.next=9,a.default.getSeriesItemsByCondtionNew({data:n});case 9:0==(c=e.sent).returncode&&(d=c.result.result,this.setData({seriesCount:d.seriescount}),0==d.seriescount&&wx.showToast({title:"未找到符合条件的车系，再看看吧",icon:"none"}));case 11:case"end":return e.stop()}}),t,this)})));return function(e){return r.apply(this,arguments)}}(),0),getElementHeight:function(e){var t=this.data.switchList,i=[],a=wx.createSelectorQuery().in(this);a.selectAll(".main__content__block").boundingClientRect(),a.exec((function(e){h=t.map((function(e){return e.key})),e[0].map((function(e){i.push(e.top)})),l=i}))}});Page(u);
},{isPage:true,isComponent:true,currentFile:'tool-package/pages/filter-select/index.js'});require("tool-package/pages/filter-select/index.js");