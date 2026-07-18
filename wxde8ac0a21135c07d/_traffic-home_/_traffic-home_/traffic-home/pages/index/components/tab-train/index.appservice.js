$gwx86_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_14 || [];
function gz$gwx86_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'TRAIN']]])
Z([3,'business-card'])
Z([[2,'&&'],[[7],[3,'tipsInfo']],[[6],[[7],[3,'tipsInfo']],[3,'title']]])
Z([[6],[[7],[3,'BusinessType']],[3,'TRAIN']])
Z([[7],[3,'tipsInfo']])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([1,true])
Z([[7],[3,'showChineseCalendar']])
Z([[7],[3,'startDate']])
Z([3,'search-option'])
Z([3,'selectTrainType'])
Z([3,'search-train-type'])
Z([3,'train-type-checkbox'])
Z([[2,'?:'],[[7],[3,'isHighSpeedRail']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z([3,'selectStudent'])
Z(z[16])
Z(z[17])
Z([[2,'?:'],[[7],[3,'isStudent']],[1,'https://p1.meituan.net/travelcube/5ae5c781edff6efae5d47afc029daf77652.png'],[1,'https://p0.meituan.net/travelcube/3882cbb4f1b8de3364c3d424bd9f9ce31544.jpg']])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z(z[3])
Z([[7],[3,'searchHistory']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_14=true;
var x=['./traffic-home/pages/index/components/tab-train/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_14_1()
var o2E=_v()
_(r,o2E)
if(_oz(z,0,e,s,gg)){o2E.wxVkey=1
var f3E=_n('view')
_rz(z,f3E,'class',1,e,s,gg)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,2,e,s,gg)){c4E.wxVkey=1
var h5E=_mz(z,'business-tip',['business',3,'tips',1],[],e,s,gg)
_(c4E,h5E)
}
var o6E=_mz(z,'search-city',['bind:pickCityFrom',5,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(f3E,o6E)
var c7E=_mz(z,'search-calendar',['bind:pickDate',10,'bottomLine',1,'showLunar',2,'startDate',3],[],e,s,gg)
_(f3E,c7E)
var o8E=_n('view')
_rz(z,o8E,'class',14,e,s,gg)
var l9E=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var a0E=_mz(z,'image',['class',17,'src',1],[],e,s,gg)
_(l9E,a0E)
_(o8E,l9E)
var tAF=_mz(z,'view',['bindtap',19,'class',1],[],e,s,gg)
var eBF=_mz(z,'image',['class',21,'src',1],[],e,s,gg)
_(tAF,eBF)
_(o8E,tAF)
_(f3E,o8E)
var bCF=_mz(z,'search-history',['bind:clearHistory',23,'bind:selectHistory',1,'business',2,'searchHistory',3],[],e,s,gg)
_(f3E,bCF)
c4E.wxXCkey=1
c4E.wxXCkey=3
_(o2E,f3E)
}
o2E.wxXCkey=1
o2E.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = [$gwx86_XC_14, './traffic-home/pages/index/components/tab-train/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-train/index.wxml'] = $gwx86_XC_14( './traffic-home/pages/index/components/tab-train/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/tab-train/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/tab-train/index.js";define("traffic-home/pages/index/components/tab-train/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../../../../@babel/runtime/helpers/Arrayincludes");var a,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../bussiness"),r=t(require("../../../../common/request/request")),o=t(require("../../../../common/utils")),c=t(require("../../../../common/storage")),d=t(require("./switches")),u=t(require("../../../../../npm/@mtfe/mt-weapp-event/lib/index.js")),f=require("../../../../common/city"),y=t(require("../../lxstat")),h=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});Component({properties:{businessType:{type:Number}},data:{BusinessType:n.BusinessType,bussiness:"train",isPageShow:!1,tipsInfo:{},dayRange:15,startDate:{},showChineseCalendar:!1,currentDate:{},cityInfo:{fromCity:{cityName:"",cityCode:""},toCity:{cityName:"",cityCode:""},isSwaping:!1},isHighSpeedRail:!1,swapImage:"https://p1.meituan.net/travelcube/a346c38a8f786427b979c152cad2eca21530.png",searchHistory:[],commonInfo:{fromCityName:"",toCityName:""},isStudent:!1},attached:function(){this.initSearchHistory(),this.initSearchInfo(),this.getTipsInfo(),this.getSwitchInfo(),""===this.data.cityInfo.fromCity.cityName&&this.getRecommendCity(),this.subscribeOrderList()},detached:function(){this.unSubscribeOrderList()},pageLifetimes:{show:function(){if(this.data.isPageShow){var t=c.default.get("date.train").chosenStart||"",a=this.data.startDate;if(t)a=o.default.dateCustomFormat(t.dateStr);else{var e=c.default.get("/train/current-search")||"";e&&e.start_date&&this.data.currentDate!==e.start_date&&(a=this.getStartDate(e.start_date))}var i=this.data.cityInfo;i=Object.assign({},this.data.cityInfo,n.Adapt.updateSelectedCity(this.data.bussiness)),this.setData({cityInfo:i,startDate:a})}else this.setData({isPageShow:!0})},hide:function(){c.default.remove("date.train"),n.Adapt.removeCity(this.data.bussiness)}},methods:{getTipsInfo:function(){var t=this;return s(i().mark((function a(){return i().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.abrupt("return",(0,r.default)("trainApi.tips",{data:{version_name:"7.3.1",isFirst:!1,isStudent:!1,isPaperTicket:!1},showLoading:!1,showCodeError:!1}).then((function(a){var e=a&&a.data;e&&e.trainMessage&&t.setData({tipsInfo:e.trainMessage,showChineseCalendar:e.showChineseCalendar}),e&&c.default.set("train_show_chineses",e.showChineseCalendar||!1)})).catch((function(){})));case 1:case"end":return a.stop()}}),a)})))()},initSearchInfo:function(){var t=c.default.get("/train/current-search")||"",a=this.getStartDate(t&&t.start_date||""),e={fromCity:{cityName:t.from_station_name||"",cityCode:t.from_station_telecode||""},toCity:{cityName:t.to_station_name||"",cityCode:t.to_station_telecode||""},isSwaping:!1};this.setData({currentDate:t&&t.start_date||"",startDate:a,cityInfo:e})},initSearchHistory:function(){this.setData({searchHistory:n.Adapt.fetchHistory(this.data.bussiness)})},getStartDate:function(t){var a=new Date;a.setDate(a.getDate()+1),a=o.default.formatTime(a);var e=o.default.formatTime(new Date);return t&&e<t&&(a=t),o.default.dateCustomFormat(a)},switchTab:(a=s(i().mark((function t(){var a,e,s;return i().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(a=n.Adapt.getCommonInfo()){t.next=3;break}return t.abrupt("return");case 3:if(this.data.commonInfo.fromCityName!==a.fromCity.cityName||this.data.commonInfo.toCityName!==a.toCity.cityName){t.next=5;break}return t.abrupt("return");case 5:e=this.getStartDate(a.startDate&&a.startDate.customDay||""),this.setData({commonInfo:{fromCityName:a.fromCity.cityName,toCityName:a.toCity.cityName},startDate:e}),s={fromDistinctName:a.fromCity.cityName,toDistinctName:a.toCity.cityName,searchDate:a.startDate.customDay,isFromStationSearchCity:!0,isToStationSearchCity:!0,searchType:a.searchType},this.getRecommendCity(s);case 9:case"end":return t.stop()}}),t,this)}))),function(){return a.apply(this,arguments)}),getRecommendCity:function(){var t=arguments,a=this;return s(i().mark((function s(){var n,o,c,d,u;return i().wrap((function(i){for(;;)switch(i.prev=i.next){case 0:return n=t.length>0&&void 0!==t[0]?t[0]:{},o=a,i.next=4,(0,f.getCityInfo)();case 4:return c=i.sent,i.next=7,(0,f.getLocalCity)();case 7:return d=i.sent,u=e(e({},n),{},{homepageCityId:c&&c.id||0,locationCityId:d&&d.id||0}),i.abrupt("return",(0,r.default)("trainApi.getRecommendCitys",{data:u,showLoading:!1,showCodeError:!1}).then((function(t){var a=t&&t.data;if(a&&a.fromStation&&a.toStation&&a.fromStation.stationName&&a.toStation.stationName&&a.fromStation.stationCode&&a.toStation.stationCode&&(a.matchLocalCache&&(a.fromStation.stationName!==n.fromDistinctName||a.toStation.stationName!==n.toDistinctName)||!a.matchLocalCache)){var e={fromCity:{cityName:a.fromStation.stationName,cityCode:a.fromStation.stationCode},toCity:{cityName:a.toStation.stationName,cityCode:a.toStation.stationCode}};o.setData({cityInfo:Object.assign({},o.data.cityInfo,e)})}})).catch((function(){})));case 10:case"end":return i.stop()}}),s)})))()},getSwitchInfo:function(){var t=this;d.default.get(!0).then((function(a){a&&a.calendar&&a.calendar.calendarDay&&t.setData({dayRange:a.calendar.calendarDay+1})}))},pickDate:function(){var t=this.data.startDate&&this.data.startDate.customDay||"",a=this.data.dayRange||15;h.navigateTo({url:"/train/pages/calendar/calendar?channel=train&range=".concat(a,"&date=").concat(t)}),y.default.trainDateClick()},search:function(){if(this.validateSearch(this.data.cityInfo)){var t=this.data.startDate,a=this.data.isHighSpeedRail?"1":"0",e={from_station_name:this.data.cityInfo.fromCity.cityName,from_station_telecode:this.data.cityInfo.fromCity.cityCode,to_station_name:this.data.cityInfo.toCity.cityName,to_station_telecode:this.data.cityInfo.toCity.cityCode,start_date:t.customDay,train_type:a};c.default.set("/train/current-search",e),c.default.set("/traffic/default-business",n.BusinessType.TRAIN),this.setData({searchHistory:n.Adapt.storeHistroy(this.data.searchHistory,this.data.cityInfo,this.data.bussiness),commonInfo:{fromCityName:this.data.cityInfo.fromCity.cityName,toCityName:this.data.cityInfo.toCity.cityName}}),n.Adapt.storeCommonInfo(this.data.cityInfo,this.data.startDate,n.SearchType.TRAIN),h.navigateTo({url:"/train/pages/list/index?pagefrom=search&trainType=".concat(a,"&isStudent=").concat(this.data.isStudent)}),y.default.trainSearchClick(this.data.isStudent?1:0)}},validateSearch:function(t){return t.fromCity.cityCode&&t.toCity.cityCode?!(t.fromCity.cityCode===t.toCity.cityCode&&!["HMQ","SEQ"].includes(t.fromCity.cityCode))||(h.showToast({title:"出发到达城市不能相同",icon:"none"}),!1):(h.showToast({title:"请选择城市",icon:"none"}),!1)},selectStudent:function(){this.setData({isStudent:!this.data.isStudent}),y.default.trainStudentClick(this.data.isStudent?1:0)},selectTrainType:function(){this.setData({isHighSpeedRail:!this.data.isHighSpeedRail}),y.default.trainHighClick()},swapCity:function(){var t=this;t.setData({cityInfo:Object.assign({},t.data.cityInfo,{isSwaping:!0})}),setTimeout((function(){t.setData({cityInfo:{fromCity:t.data.cityInfo.toCity,toCity:t.data.cityInfo.fromCity,isSwaping:!1}}),n.Adapt.saveCity(t.data.bussiness,t.data.cityInfo)}),250),y.default.trainFromClick()},pickCityFrom:function(){n.Adapt.pickCityFrom(this.data.bussiness),y.default.trainToClick()},pickCityTo:function(){n.Adapt.pickCityTo(this.data.bussiness),y.default.trainSwapClick()},selectHistory:function(t){var a=t.detail.index,e=this.data.searchHistory[a];this.setData({cityInfo:Object.assign({},this.data.cityInfo,e)}),this.search(),y.default.trainHistoryClick()},clearHistory:function(){this.setData({searchHistory:[]}),n.Adapt.clearHistory(this.data.bussiness),y.default.trainCleanClick()},subscribeOrderList:function(){var t=this;u.default.on("subscribe_tickets",(function(){t.data.cityInfo&&c.default.set("subscribe_ticket_city",t.data.cityInfo)}))},unSubscribeOrderList:function(){u.default.off("subscribe_tickets",(function(){console.info("eventBus off")}))}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/tab-train/index.js'});require("traffic-home/pages/index/components/tab-train/index.js");