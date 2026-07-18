$gwx4_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_9 || [];
function gz$gwx4_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'historys']],[3,'length']],[1,0]])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'guessList']],[3,'length']],[[6],[[7],[3,'level']],[3,'length']]],[[6],[[7],[3,'price']],[3,'length']]])
Z([[7],[3,'orientSetting']])
Z([3,'guess__box'])
Z([3,'content'])
Z([[6],[[7],[3,'guessList']],[3,'length']])
Z([[6],[[7],[3,'price']],[3,'length']])
Z([[2,'&&'],[[7],[3,'guessLoaded']],[[2,'||'],[[2,'||'],[[7],[3,'isShowSaleRanking']],[[7],[3,'isShowPriceOffRanking']]],[[7],[3,'isShowWordSortRanking']]]])
Z([3,'hot_scroll__box'])
Z([[7],[3,'isShowSaleRanking']])
Z([[7],[3,'isShowPriceOffRanking']])
Z([[7],[3,'isShowWordSortRanking']])
Z([[7],[3,'guessLoaded']])
Z([1,false])
Z([3,'103'])
Z([3,'9444'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_9=true;
var x=['./searchpackage/search/components/s-before/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_9_1()
var oXB=_v()
_(r,oXB)
if(_oz(z,0,e,s,gg)){oXB.wxVkey=1
var o2B=_n('layout')
o2B.attr['canIcon']=true
_(oXB,o2B)
}
var fYB=_v()
_(r,fYB)
if(_oz(z,1,e,s,gg)){fYB.wxVkey=1
var c3B=_n('layout')
_rz(z,c3B,'title',2,e,s,gg)
var o4B=_mz(z,'view',['class',3,'slot',1],[],e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,5,e,s,gg)){l5B.wxVkey=1
}
var a6B=_v()
_(o4B,a6B)
if(_oz(z,6,e,s,gg)){a6B.wxVkey=1
}
l5B.wxXCkey=1
a6B.wxXCkey=1
_(c3B,o4B)
_(fYB,c3B)
}
var cZB=_v()
_(r,cZB)
if(_oz(z,7,e,s,gg)){cZB.wxVkey=1
var t7B=_n('view')
_rz(z,t7B,'class',8,e,s,gg)
var e8B=_v()
_(t7B,e8B)
if(_oz(z,9,e,s,gg)){e8B.wxVkey=1
}
var b9B=_v()
_(t7B,b9B)
if(_oz(z,10,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(t7B,o0B)
if(_oz(z,11,e,s,gg)){o0B.wxVkey=1
}
e8B.wxXCkey=1
b9B.wxXCkey=1
o0B.wxXCkey=1
_(cZB,t7B)
}
var h1B=_v()
_(r,h1B)
if(_oz(z,12,e,s,gg)){h1B.wxVkey=1
var xAC=_mz(z,'resources-banner',['city',13,'clientType',1,'psId',2],[],e,s,gg)
_(h1B,xAC)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
fYB.wxXCkey=3
cZB.wxXCkey=1
h1B.wxXCkey=1
h1B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/components/s-before/index.wxml'] = [$gwx4_XC_9, './searchpackage/search/components/s-before/index.wxml'];else __wxAppCode__['searchpackage/search/components/s-before/index.wxml'] = $gwx4_XC_9( './searchpackage/search/components/s-before/index.wxml' );
	;__wxRoute = "searchpackage/search/components/s-before/index";__wxRouteBegin = true;__wxAppCurrentFile__="searchpackage/search/components/s-before/index.js";define("searchpackage/search/components/s-before/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.uncodeUtf16=void 0,require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=d(require("../../../../utils/cache/cacheutil.js")),n=d(require("../../../../service/location.js")),i=d(require("../../../../requests/request.js")),r=d(require("../../../../utils/debounce.js")),o=d(require("../../../../service/getSetting.js")),s=require("../../../../utils/ImageCommon.js"),c=d(require("../../../../service/user.js")),u=require("../../../../utils/liveSourceidData");function d(e){return e&&e.__esModule?e:{default:e}}var l,g=[{name:"大众"},{name:"丰田"},{name:"奔驰"},{name:"本田"},{name:"宝马"},{name:"奥迪"},{name:"长安"},{name:"比亚迪"},{name:"特斯拉"}];function p(e){var t=c.default.getUser()||{},a=e.data.cityInfo.cityid;i.default.GetSearchMiddlePage({data:{mark:"new",perscont:1,deviceid:getApp().globalData.openid,userid:t.userid,cityid:a,pm:1}}).then((function(t){if(t.returncode)throw t;var a=t.result,n=a.recommend,i=a.brand,r=a.price,o=a.level;e.setData({recommend:n.length?n:g,guessList:i.map((function(e){return e.logo=s.ImageCommon.ConvartImage(e.logo,"72x72_c40_"),e})),price:r,level:o}),setTimeout((function(){e.setData({guessLoaded:!0})}),500)})).catch((function(t){console.log("error",t),e.setData({recommend:g}),setTimeout((function(){e.setData({guessLoaded:!0})}),500)})),i.default.GetRecForMiddlePage({data:{hscount:20,uid:t.userid}}).then((function(t){if(0===t.returncode){var a=t.result.historys;a.map((function(e,t){e.isShow=t<20})),e.setData({historys:a},(function(){if(0===a.length)f(e);else{var t=a.map((function(e){return e.name})).join(",");getApp().ah_stat().Event.stat("evt","show","search_middle_history_show",t)}}))}else f(e)})).catch((function(t){console.log("error",t),f(e)}))}function f(e){a.default.get("cachekey.SearchHistory").then((function(t){if(t=t||[],e.setData({historys:t.filter((function(e){return e.name}))},(function(){})),t&&t.length){var a=t.map((function(e){return e.value})).join(",");getApp().ah_stat().Event.stat("evt","show","search_middle_history_show",a)}}))}Component({properties:{cityInfo:Object},data:{isCompReady:!1,historys:[],current:"all",hotSearchList:[],recommend:[],hisShow:!1,initNum:0,month:"",saleRanking:[],priceOffRanking:[],wordSortRanking:[],contentRanking:[],liveRanking:[],isShowTwo:!1,contentSpare:[{infoid:12405530,infotype:3,title:"帕萨特、凯美瑞、雅阁三车对比 谁才是年轻人的最爱"},{infoid:12471598,infotype:3,title:"全新雷克萨斯LM，我找来了研发负责人一起聊！"},{infoid:12420950,infotype:3,title:"全网首试，十万级城市精品小车比亚迪海鸥"},{infoid:12434010,infotype:3,title:"新款GLC动态首试，这才是奔驰该有的换代"},{infoid:12412542,infotype:3,title:"我心动了！首试极氪X"},{infoid:12382666,infotype:3,title:"海豹真能干翻Model 3? 对比试驾之后才知道"},{infoid:12419691,infotype:3,title:"锐界L对比汉兰达：士别三日，家用三排SUV怎么看？"},{infoid:12385634,infotype:3,title:"六车勇闯智能驾驶辅助禁区，谁是智驾“最强王者”？"},{infoid:12381730,infotype:3,title:"三连杆+弱鸡动力的销冠？容我客观说说宋PLUS Dmi"},{infoid:12423982,infotype:3,title:"11万级的新款AION Y，除了香还是香！"}],isShowLiveRanking:!0,isShowSaleRanking:!1,isShowPriceOffRanking:!1,isShowWordSortRanking:!1,guessLoaded:!1,orientSetting:"猜你想选"},lifetimes:{attached:(l=t(e().mark((function t(){var a,n,i;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.__sectionShow=!0,a=getCurrentPages(),n=a[a.length-1],getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_middle_pv",n.options),n.__searchBefore=this,p(this),getApp().ah_stat().pvBegin("view/search/index/middle"),this.getSaleRanking(),this.getPriceOffRanking(),this.getWordSortRanking(),e.next=12,(0,o.default)();case 12:i=e.sent,this.setData({orientSetting:1==i?"猜你想选":"热门搜索"});case 14:case"end":return e.stop()}}),t,this)}))),function(){return l.apply(this,arguments)}),detached:function(){this.__sectionShow=!1,getApp().ah_stat().pvEnd("view/search/index/middle")},ready:function(){this.setData({isCompReady:!0})}},pageLifetimes:{show:function(){if(this.__sectionShow){getApp().ah_stat().pvBegin("view/search/index/middle");var e=getCurrentPages(),t=e[e.length-1];getApp().AH_STAT.Event.stat("evt","pv","auto_mini_search_middle_pv",t.options)}},hide:function(){getApp().ah_stat().pvEnd("view/search/index/middle")}},methods:{searchName:(0,r.default)((function(e){var t=e.currentTarget.dataset,a=t.name,n=t.type;this.triggerEvent("search",a),"history"===n&&getApp().ah_stat().Event.stat("evt","click","search_middle_history_click",{query:a}),["brand","adj","price"].includes(n)&&getApp().ah_stat().Event.stat("evt","click","auto_search_middle_guess_click",{argv:n}),"recommend"===n&&getApp().ah_stat().Event.stat("evt","click","auto_search_find_click")}),300),deleteHistory:(0,r.default)((function(){var e=this;wx.showModal({title:"确认删除所有搜索历史",confirmText:"确认",success:function(t){t.confirm&&(e.setData({historys:[]},(function(){!function(){var e=c.default.getUser()||{};try{a.default.remove("cachekey.SearchHistory")}catch(e){console.log(e)}if(!e.userid)return;i.default.delSearchHistory({data:{userId:e.userid}})}()})),getApp().ah_stat().Event.stat("evt","click","search_middle_history_delete_click"),getApp().ah_stat().Event.stat("evt","click","auto_search_middle_history_delete_click",{argv:"middle"}))}})}),300),goCarRanking:function(){getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_sales_click","clickMore"),wx.navigateTo({url:"/package2/pages/carRanking/index"})},goPriceOffRanking:function(){getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_priceoff_click","clickMore"),wx.navigateTo({url:"/package2/pages/carRanking/index?page=carPriceOffSort"})},goWordSortRanking:function(){getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_wordsort_click","clickMore"),wx.navigateTo({url:"/package2/pages/carRanking/index?page=carWordSort"})},goSeries:function(e){var t=e.currentTarget.dataset.id;getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_sales_click",{seriesid:t}),wx.navigateTo({url:"/car-package/pages/series/index?seriesid=".concat(t)})},inquiryTap:function(e){var t=e.currentTarget.dataset,a=t.id,n=t.type,i="4|127|1837|0|205985|305302";"priceOff"==n&&(i="4|127|1838|0|205986|305303"),"wordSort"==n&&(i="4|127|1838|0|205987|305303"),getApp().inquiry({linkid:i,seriesid:a,windowType:-1})},goLiveRoom:function(e){var t=e.currentTarget.dataset.item,a=u.sourceids.search_page_live||0;(0,u.applyEvt)("click",{sourceid:a,roomber:t.liveId}),wx.navigateTo({url:"/tool-package/pages/live-room/index?objectid=".concat(t.liveId,"&sourceid=").concat(a)})},getSaleRanking:function(){var a=this;return t(e().mark((function t(){var n,r,o,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getRankingTab({data:{pm:2,pluginversion:"11.36.5",from:10}});case 3:0==(n=e.sent).returncode&&(r=n.result.tablist,o="",r.map((function(e){e.toplist.map((function(e){"date"==e.parameter&&e.list.map((function(e){e.selected&&(o=e.value)}))}))})),o&&(c={pm:2,channel:0,from:10,date:o,pageindex:1,pagesize:10,pluginversion:"11.36.5",typeid:1},i.default.getSeriesSaleRankV2({data:c}).then((function(e){if(0==e.returncode){var t=e.result.list||[];t=t.map((function(e){return e.logo=s.ImageCommon.ConvartImage(e.seriesimage,"160x0_q100_"),{price:e.priceinfo,img:e.logo,id:e.seriesid,name:e.seriesname,salecnt:e.salecount}})),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_sales_show"),a.setData({saleRanking:t,isShowSaleRanking:!0})}})).catch((function(e){a.setData({isShowSaleRanking:!1})})))),e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}}),t,null,[[0,7]])})))()},getPriceOffRanking:function(){var e=this;n.default.getArea().then((function(t){var a={pm:2,cityid:t.cityid,pageindex:1,pagesize:10,pluginversion:"11.36.5",typeid:"3",model:1,from:10,channel:0,isnewenergy:0,koubei_type:0,fueltype:0,province_id:t.provinceid};i.default.getSeriesSaleRankV2({data:a}).then((function(t){if(0==t.returncode){var a=t.result.list||[],n=[];a=a.map((function(e){var t="暂无报价";e.seriespnglogo=s.ImageCommon.ConvartImage(e.series_image,"160x0_q100_");try{if(e.min_price&&"暂无报价"!=e.min_price){var a=(e.min_price/1e4).toFixed(2),i=(e.max_price/1e4).toFixed(2);t=a==i?"".concat(a,"万"):"".concat(a,"-").concat(i,"万")}}catch(e){}var r=e.spec_max_price-e.spec_price,o=!1;r>=1e4&&(o=!0,r=(r/1e4).toFixed(2)),n.push({price:t,id:e.series_id,name:e.series_name,img:e.seriespnglogo,maxPriceOff:r,isfixed:o})})),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_priceOff_show"),e.setData({priceOffRanking:n,isShowPriceOffRanking:!0})}else e.setData({isShowPriceOffRanking:!1})})).catch((function(t){e.setData({isShowPriceOffRanking:!1})}))}))},getWordSortRanking:function(){var e=this;i.default.getSeriesSaleRankV2({data:{pm:2,pageindex:1,pagesize:10,pluginversion:"11.36.5",typeid:"4",model:1,from:10,channel:0,isnewenergy:0,fueltype:0}}).then((function(t){if(0==t.returncode){var a=t.result.list||[],n=[];a=a.map((function(e){e.seriespnglogo=s.ImageCommon.ConvartImage(e.seriesimage,"160x0_q100_"),n.push({price:e.priceinfo,id:e.seriesid,name:e.seriesname,img:e.seriespnglogo,score:e.score,number:e.number,righttextone:e.righttextone})})),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_wordSort_show"),e.setData({wordSortRanking:n,isShowWordSortRanking:!0})}else e.setData({isShowWordSortRanking:!1})})).catch((function(t){e.setData({isShowWordSortRanking:!1})}))},getContentRank:function(a){var n=this;return t(e().mark((function t(){var r,o,s,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=h()[0],o={rankType:2,rankCategory:8,currentDate:a||r,start:1,takeCount:10},e.prev=2,e.next=5,i.default.getContentRank({data:o});case 5:if(!(s=e.sent).returncode&&s.result){e.next=8;break}throw s;case 8:if(0!=(c=s.result.items.map((function(e){return{infoid:e.infodetaildto.infoid,infotype:e.infodetaildto.infotype,title:e.infodetaildto.title}}))).length){e.next=16;break}if(!a||a!=h()[1]){e.next=13;break}return n.setData({contentRanking:n.data.contentSpare}),e.abrupt("return");case 13:n.getContentRank(h()[1]),e.next=18;break;case 16:n.setData({contentRanking:c}),getApp().ah_stat().Event.stat("evt","show","auto_sou_middle_connet_show");case 18:e.next=23;break;case 20:e.prev=20,e.t0=e.catch(2),n.setData({contentRanking:n.data.contentSpare});case 23:case"end":return e.stop()}}),t,null,[[2,20]])})))()},getLiveRank:function(){var a=this;return t(e().mark((function t(){var n,r;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,i.default.getSearchLiveRanking({data:{}});case 3:if(!(n=e.sent).returncode&&n.result&&0!=n.result.length){e.next=7;break}throw a.setData({isShowLiveRanking:!1}),n;case 7:r=(r=n.result.slice(0,8)).map((function(e){return(0,u.applyEvt)("show",{sourceid:u.sourceids.search_page_live||0,roomber:e.liveId}),e.vvCount>1e4&&(e.vvCount=(e.vvCount/1e4).toFixed(1)+"W"),e})),a.setData({liveRanking:r}),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(0),console.log(e.t0),a.setData({isShowLiveRanking:!1});case 16:case"end":return e.stop()}}),t,null,[[0,12]])})))()},goContent:(0,r.default)((function(e){var t=e.currentTarget.dataset,a=t.id,n=t.type,i=function(e,t){switch(t){case 1:return"/detailpackage/pages/lighttext/lighttext?objectid=".concat(e);case 2:return"/detailpackage/pages/chejiahao-article/index?objectid=".concat(e);case 3:return"/detailpackage/pages/chejiahao-video/index?objectid=".concat(e);case 7:return"/detailpackage/pages/carshow/carshow?objectid=".concat(e)}}(a,n);getApp().ah_stat().Event.stat("evt","click","auto_sou_middle_connet_click",{id:a,infotype:n}),wx.navigateTo({url:i})}),300),onUnload:function(){;"all"}}});exports.uncodeUtf16=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=/\&#.*?;/g,a=e.replace(t,(function(e){var t,a,n;return 9==e.length?(n=parseInt(e.match(/[0-9]+/g)),t=Math.floor((n-65536)/1024)+55296,a=(n-65536)%1024+56320,unescape("%u"+t.toString(16)+"%u"+a.toString(16))):e}));return a};function h(){var e=new Date,t=e.getTime(),a=e.getDay(),n=t-24*((a=0==a?7:a)-1)*60*60*1e3,i=n-6048e5;return[v(n),v(i)]}function v(e){return(e=new Date(e)).getFullYear()+"-"+((e.getMonth()+1<10?"0"+(e.getMonth()+1):e.getMonth()+1)+"-")+(e.getDate()+" ")}
},{isPage:false,isComponent:true,currentFile:'searchpackage/search/components/s-before/index.js'});require("searchpackage/search/components/s-before/index.js");