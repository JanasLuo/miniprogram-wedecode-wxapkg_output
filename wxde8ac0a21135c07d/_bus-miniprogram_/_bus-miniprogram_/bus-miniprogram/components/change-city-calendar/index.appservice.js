$gwx72_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_0 || [];
function gz$gwx72_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowTitle']])
Z([3,'changeStation'])
Z([3,'search-station-change'])
Z([3,'https://p0.meituan.net/travelcube/7fd188f8b08c82a33032eeb463edb5cb2186.png'])
Z([[7],[3,'withBubble']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_0=true;
var x=['./bus-miniprogram/components/change-city-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_0_1()
var oH=_n('view')
var cI=_v()
_(oH,cI)
if(_oz(z,0,e,s,gg)){cI.wxVkey=1
}
var lK=_n('view')
_rz(z,lK,'catchtap',1,e,s,gg)
var aL=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(lK,aL)
_(oH,lK)
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,e,s,gg)){oJ.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
_(r,oH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/components/change-city-calendar/index.wxml'] = [$gwx72_XC_0, './bus-miniprogram/components/change-city-calendar/index.wxml'];else __wxAppCode__['bus-miniprogram/components/change-city-calendar/index.wxml'] = $gwx72_XC_0( './bus-miniprogram/components/change-city-calendar/index.wxml' );
	;__wxRoute = "bus-miniprogram/components/change-city-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/components/change-city-calendar/index.js";define("bus-miniprogram/components/change-city-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),i=t(require("../../utils/util")),r=t(require("../../../npm/date-fns/format/index.js")),n=t(require("../../common/lx")),o=t(require("./api")),l=require("../../config/project"),d=require("../../config/business"),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0});Component({properties:{title:{type:String,value:"切换城市",observer:function(t){this.initShowTitle(t)}},cityData:{type:Object,value:{},observer:function(){this.setData({cityAndCalendar:e(e({},this.data.cityAndCalendar),this.data.cityData)})}},startDate:{type:String,value:"",observer:function(){this.initStartData()}},calendarRange:{type:Number,value:30},btnText:{type:String,value:"确定"},withBubble:{type:Boolean,value:!1}},data:{cityAndCalendar:{departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:"",startDate:""},dayCustomTip:{day:"",tip:""},historyCount:6,isShowTitle:"",hotArrivalCities:[],allArrivalCities:[],pageFrom:""},observers:{"cityAndCalendar.startDate":function(t){this.setData({dayCustomTip:{day:(0,r.default)(t,"MM月DD日"),tip:i.default.getWeekByDate(t)}})}},methods:{initShowTitle:function(t){this.setData({isShowTitle:Boolean(t)})},initStartData:function(){this.setData(a({},"cityAndCalendar.startDate",this.data.startDate))},selectStationFrom:function(){var t=this;s.navigateTo({url:l.CITY_URL+"?historyCount=".concat(this.data.historyCount,"&clickCityFrom=1"),events:{onCitySelect:function(e){var i=e.city,r=e.station;t.setData(a(a(a(a({},"cityAndCalendar.departureCityName",i.cityName),"cityAndCalendar.departureCityCode",i.cityCode),"cityAndCalendar.departureStationName",r.stationName),"cityAndCalendar.departureStationCode",r.stationCode));var n={cityType:2,departureCityCode:i.cityCode||"",departureCityName:i.cityName||""};o.default.cityList(n).then((function(a){t.setData({hotArrivalCities:a&&a.hotCityList||[],allArrivalCities:a&&a.allCityList||[]})}))}}}),this.triggerEvent("getPageFrom",l.CITY_URL),n.default.trafficModuleClick("b_traffic_ux3o8akv_mc")},selectStationTo:function(){var t=this;s.navigateTo({url:l.CITY_URL+"?historyCount=".concat(this.data.historyCount,"&clickCityFrom=0"),events:{onCitySelect:function(e){var i=e.city,r=e.station;t.setData(a(a(a(a({},"cityAndCalendar.arrivalCityName",i.cityName),"cityAndCalendar.arrivalCityCode",i.cityCode),"cityAndCalendar.arrivalStationName",r.stationName),"cityAndCalendar.arrivalStationCode",r.stationCode))}},success:function(a){var e=t.data,i=e.hotArrivalCities,r=e.allArrivalCities;a.eventChannel.emit("toCities",{hotArrivalCities:i,allArrivalCities:r})}}),this.triggerEvent("getPageFrom",l.CITY_URL),n.default.trafficModuleClick("b_traffic_xmtr0ttb_mc"),n.default.trafficModuleView("b_traffic_g5wvyrmo_mv")},changeStation:function(){var t=this,a=this.data.cityAndCalendar,e=a.departureCityName,i=a.departureCityCode,r=a.departureStationName,n=a.departureStationCode,l=a.arrivalCityName,c=a.arrivalCityCode,C=a.arrivalStationName,u=a.arrivalStationCode,y=a.startDate;this.setData({cityAndCalendar:{departureCityName:l,departureCityCode:c,departureStationName:C,departureStationCode:u,arrivalCityName:e,arrivalCityCode:i,arrivalStationName:r,arrivalStationCode:n,startDate:y}});var v=s.getStorageSync(d.SEARCH_FROM),f=s.getStorageSync(d.SEARCH_TO);if(v&&v.length&&f&&f.length){var m=v[0],h=f[0];(v=v.filter((function(t){return t.displayName!==h.displayName}))).unshift(h),(f=f.filter((function(t){return t.displayName!==m.displayName}))).unshift(m),v=v.slice(0,d.SEARCH_MAX_LEN),f=f.slice(0,d.SEARCH_MAX_LEN),s.setStorageSync(d.SEARCH_FROM,v),s.setStorageSync(d.SEARCH_TO,f),o.default.cityList({cityType:2,departureCityCode:c||"",departureCityName:l||""}).then((function(a){t.setData({hotArrivalCities:a&&a.hotCityList||[],allArrivalCities:a&&a.allCityList||[]})}))}},searchDay:function(){var t=this;n.default.trafficModuleClick("b_traffic_7ngrg0vv_mc");var e=this.data,i=e.calendarRange,o=e.cityAndCalendar;s.navigateTo({url:l.CALENDAR_URL+"?avaliableDispatchDays=".concat(i,"&startDate=").concat(o.startDate,"&completionMonth=true"),events:{onDateSelect:function(e){var i=e.date;i&&t.setData(a({},"cityAndCalendar.startDate",(0,r.default)(i,"YYYY-MM-DD")),(function(){t.triggerEvent("handleStartDateChange",t.data.cityAndCalendar.startDate)}))}}}),this.triggerEvent("getPageFrom",l.CALENDAR_URL),n.default.trafficModuleView("b_traffic_q7mmi310_mv")},confirm:function(){this.triggerEvent("clickBtn",this.data.cityAndCalendar)}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/components/change-city-calendar/index.js'});require("bus-miniprogram/components/change-city-calendar/index.js");