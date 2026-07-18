$gwx86_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx86_XC_12 || [];
function gz$gwx86_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'businessType']],[[6],[[7],[3,'BusinessType']],[3,'BUS']]])
Z([3,'business-card'])
Z([3,'pickCityFrom'])
Z([3,'pickCityTo'])
Z([3,'swapCity'])
Z([[7],[3,'cityInfo']])
Z([[7],[3,'swapImage']])
Z([3,'pickDate'])
Z([[7],[3,'startDate']])
Z([3,'clearHistory'])
Z([3,'selectHistory'])
Z([[7],[3,'searchHistory']])
Z([[7],[3,'dateRange']])
Z([3,'onDateSelect'])
Z([[7],[3,'calendarDays']])
Z([[7],[3,'calendarModalData']])
Z([1,true])
Z([[6],[[7],[3,'startDate']],[3,'customDay']])
})(__WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx86_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx86_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx86_XC_12=true;
var x=['./traffic-home/pages/index/components/tab-bus/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx86_XC_12_1()
var oNE=_v()
_(r,oNE)
if(_oz(z,0,e,s,gg)){oNE.wxVkey=1
var fOE=_n('view')
_rz(z,fOE,'class',1,e,s,gg)
var cPE=_mz(z,'search-city',['bind:pickCityFrom',2,'bind:pickCityTo',1,'bind:swapCity',2,'city',3,'swapImage',4],[],e,s,gg)
_(fOE,cPE)
var hQE=_mz(z,'search-calendar',['bind:pickDate',7,'startDate',1],[],e,s,gg)
_(fOE,hQE)
var oRE=_mz(z,'search-history',['bind:clearHistory',9,'bind:selectHistory',1,'searchHistory',2],[],e,s,gg)
_(fOE,oRE)
var cSE=_mz(z,'calendar',['avaliableDispatchDays',12,'bind:onDateSelect',1,'calendarDays',2,'calendarModalData',3,'completionMonth',4,'startDate',5],[],e,s,gg)
_(fOE,cSE)
_(oNE,fOE)
}
oNE.wxXCkey=1
oNE.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx86_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx86_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxml'] = [$gwx86_XC_12, './traffic-home/pages/index/components/tab-bus/index.wxml'];else __wxAppCode__['traffic-home/pages/index/components/tab-bus/index.wxml'] = $gwx86_XC_12( './traffic-home/pages/index/components/tab-bus/index.wxml' );
	;__wxRoute = "traffic-home/pages/index/components/tab-bus/index";__wxRouteBegin = true;__wxAppCurrentFile__="traffic-home/pages/index/components/tab-bus/index.js";define("traffic-home/pages/index/components/tab-bus/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../bussiness"),r=t(require("../../../../../npm/querystring/index.js")),s=t(require("../../../../common/utils")),n=t(require("../../../../common/storage")),c=t(require("../../../../common/request/request")),y=t(require("../../lxstat")),d=require("../../../../common/city"),C=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("traffic-home",{privacyMode:!1});Component({properties:{businessType:{type:Number}},data:{BusinessType:o.BusinessType,bussiness:"bus",dateRange:29,startDate:{},cityInfo:{fromCity:{cityName:"",cityCode:"",departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:""},toCity:{cityName:"",cityCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:""},isSwaping:!1},calendarModalData:{modalTitle:"日历",isShow:!1,showCloseBtn:!0},calendarDays:[],searchHistory:[],swapImage:"https://p0.meituan.net/travelcube/a876f514eb21974da584834d86388dc91560.png",cityModalData:{modalTitle:"选择出发地",isShow:!1,showCloseBtn:!0},alphabetCity:[],clickCityFrom:!1,clickCityTo:!1,historyCount:6},attached:function(){this.getHomePage(),this.initSearchHistory(),this.initSearchInfo(),""===this.data.cityInfo.fromCity.cityName&&this.initLocalCity()},pageLifetimes:{show:function(){var t=C.getStorageSync("/bus/start-date");t&&this.setData({startDate:s.default.dateCustomFormat(t)})},hide:function(){this.switchTab()}},methods:{getHomePage:function(){var t=this,a={positionCity:this.data.cityInfo.cityName||""};return(0,c.default)("busApi.homePage",{data:a,showLoading:!1,showCodeError:!1}).then((function(a){var i=a&&a.data;i&&i.dateRange&&t.setData({dateRange:i.dateRange||29})})).catch((function(){}))},initSearchInfo:function(){var t=C.getStorageSync("/traffic/bus/current-search-bus"),a=this.getStartDate(),i=this.data.cityInfo;t&&(a=this.getStartDate(t.startDate),i={fromCity:t.fromCitySearch,toCity:t.toCitySearch,isSwaping:!1}),this.setData({cityInfo:Object.assign({},this.data.cityInfo,i),startDate:a})},initSearchHistory:function(){this.setData({searchHistory:o.Adapt.fetchHistory(this.data.bussiness)})},initLocalCity:function(){var t=this;return e(i().mark((function a(){var e,o,r;return i().wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return e=t,a.next=3,(0,d.getLocalCity)();case 3:o=a.sent,r={fromCity:{cityName:o&&o.city||"",cityCode:""}},e.setData({cityInfo:Object.assign({},e.data.cityInfo,r)});case 6:case"end":return a.stop()}}),a)})))()},switchTab:function(){this.setData({cityModalData:{modalTitle:"选择出发地",isShow:!1,showCloseBtn:!0},calendarModalData:{modalTitle:"日历",isShow:!1,showCloseBtn:!0}})},getStartDate:function(t){var a=new Date(s.default.formatTime(new Date)),i=t?new Date(t):a;return i=Math.max(i,a),i=s.default.formatTime(i),s.default.dateCustomFormat(i)},pickDate:function(){y.default.busDateClick(),this.setData({calendarModalData:Object.assign({},this.data.calendarModalData,{isShow:!0})}),this.getCalendarDay()},onDateSelect:function(t){var a=t.detail.date;a&&(a=s.default.formatTime(new Date(a)),this.setData({startDate:s.default.dateCustomFormat(a)}))},search:function(){if(this.validateSearch(this.data.cityInfo)){n.default.set("/traffic/bus/current-search-bus",{fromCitySearch:this.data.cityInfo.fromCity,toCitySearch:this.data.cityInfo.toCity,startDate:this.data.startDate.customDay}),n.default.set("/bus/start-date",this.data.startDate.customDay),n.default.set("date.bus",{}),n.default.set("/bus/city",{});var t={departureCityName:this.data.cityInfo.fromCity.departureCityName||this.data.cityInfo.fromCity.cityName,arrivalCityName:this.data.cityInfo.toCity.arrivalCityName||this.data.cityInfo.toCity.cityName,startDate:this.data.startDate.customDay,departureCityCode:this.data.cityInfo.fromCity.departureCityCode,departureStationName:this.data.cityInfo.fromCity.departureStationName,arrivalCityCode:this.data.cityInfo.toCity.arrivalCityCode,arrivalStationName:this.data.cityInfo.toCity.arrivalStationName,arrivalStationCode:this.data.cityInfo.toCity.arrivalStationCode};n.default.set("/traffic/default-business",o.BusinessType.BUS),this.setData({searchHistory:o.Adapt.storeHistroy(this.data.searchHistory,this.data.cityInfo,this.data.bussiness)}),C.navigateTo({url:"/bus-miniprogram/pages/list/index?"+r.default.stringify(t)}),y.default.busSearchClick()}},validateSearch:function(t){return t&&t.fromCity&&t.fromCity.cityName&&!!(t&&t.toCity&&t.toCity.cityName)||(C.showToast({title:"请选择城市",icon:"none"}),!1)},swapCity:function(){var t=this;t.setData({cityInfo:Object.assign({},t.data.cityInfo,{isSwaping:!0})}),setTimeout((function(){t.setData({cityInfo:{fromCity:t.data.cityInfo.toCity?{cityName:t.data.cityInfo.toCity.cityName,cityCode:t.data.cityInfo.toCity.cityCode,departureCityName:t.data.cityInfo.toCity.arrivalCityName,departureCityCode:t.data.cityInfo.toCity.arrivalCityCode,departureStationName:t.data.cityInfo.toCity.arrivalStationName,departureStationCode:t.data.cityInfo.toCity.arrivalStationCode}:t.data.cityInfo.toCity,toCity:t.data.cityInfo.fromCity?{cityName:t.data.cityInfo.fromCity.cityName,cityCode:t.data.cityInfo.fromCity.cityCode,arrivalCityName:t.data.cityInfo.fromCity.departureCityName,arrivalCityCode:t.data.cityInfo.fromCity.departureCityCode,arrivalStationName:t.data.cityInfo.fromCity.departureStationName,arrivalStationCode:t.data.cityInfo.fromCity.departureStationCode}:t.data.cityInfo.fromCity,isSwaping:!1}})}),250),y.default.busSwapClick()},clearHistory:function(){this.setData({searchHistory:[]}),o.Adapt.clearHistory(this.data.bussiness),y.default.busCleanClick()},selectHistory:function(t){var a=t.detail.index,i=this.data.searchHistory[a];this.setData({cityInfo:Object.assign({},this.data.cityInfo,i)}),this.search(),y.default.busHistoryClick()},pickCityFrom:function(){var t=this;y.default.busFromClick(),C.navigateTo({url:"/bus-miniprogram/pages/city/index?clickCityFrom=1&historyCount=6&hotCount=15",events:{onCitySelect:function(i){var e=i.city,o=i.station,r=t.data.cityInfo,s={cityName:o.stationName||e.cityName,cityCode:o.stationCode||e.cityCode,departureCityName:e.cityName,departureCityCode:e.cityCode,departureStationName:o.stationName,departureStationCode:o.stationCode};t.setData({cityInfo:Object.assign(r,{fromCity:a({},s)}),clickCityFrom:!0,clickCityTo:!1,historyCount:5})}}})},pickCityTo:function(){var t=this;y.default.busToClick(),C.navigateTo({url:"/bus-miniprogram/pages/city/index?clickCityFrom=0&historyCount=6&hotCount=15",events:{onCitySelect:function(i){var e=i.city,o=i.station,r=t.data.cityInfo,s={cityName:o.stationName||e.cityName,cityCode:o.stationCode||e.cityCode,arrivalCityName:e.cityName,arrivalCityCode:e.cityCode,arrivalStationName:o.stationName,arrivalStationCode:o.stationCode};t.setData({cityInfo:Object.assign(r,{toCity:a({},s)}),clickCityFrom:!1,clickCityTo:!0,historyCount:6})}}})},getCalendarDay:function(){var t=this;(0,c.default)("trainApi.holiday",{data:{}}).then((function(a){if(a&&a.data&&a.data&&a.data.dateList&&a.data.dateList.length){var i=a&&a.data,e=i&&i.dateList&&i.dateList.map((function(t){return{color:1===t.style?"rgba(0,0,0,0.84)":"#DA9900",date:t.date,topTip:1===t.style||2===t.style?t.icon:"",topColor:"#DA9900",content:t.holiday}}));t.setData({calendarDays:e})}})).catch((function(){}))},selectCity:function(t){var a=this.data,i=a.cityModalData,e=a.cityInfo;this.setData({cityModalData:Object.assign(i,{isShow:!1})});var o=t.detail;this.data.clickCityFrom?this.setData({cityInfo:Object.assign(e,{fromCity:{cityName:o.name,cityCode:o.cityCode}})}):this.setData({cityInfo:Object.assign(e,{toCity:{cityName:o.name,cityCode:o.cityCode}})})}}});
},{isPage:false,isComponent:true,currentFile:'traffic-home/pages/index/components/tab-bus/index.js'});require("traffic-home/pages/index/components/tab-bus/index.js");