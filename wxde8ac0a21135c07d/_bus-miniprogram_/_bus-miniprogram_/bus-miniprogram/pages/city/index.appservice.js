$gwx72_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_37 || [];
function gz$gwx72_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'city-container'])
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
Z([[7],[3,'allList']])
Z([3,'getEventChannel'])
Z([3,'onLocationRefresh'])
Z([[7],[3,'clickCityFrom']])
Z([[7],[3,'currentCity']])
Z([[7],[3,'historyCount']])
Z([[7],[3,'historyList']])
Z([[7],[3,'hotCount']])
Z([[7],[3,'hotList']])
Z([[7],[3,'isCitiesFail']])
Z([[7],[3,'isCitiesLoading']])
Z([[7],[3,'isLocationFail']])
Z([[7],[3,'isLocationLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_37=true;
var x=['./bus-miniprogram/pages/city/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_37_1()
var xWP=_n('view')
_rz(z,xWP,'class',0,e,s,gg)
var oXP=_mz(z,'custom-navigation',['bind:navigateBack',1,'headerData',1],[],e,s,gg)
_(xWP,oXP)
var fYP=_mz(z,'main',['allList',3,'bind:getEventChannel',1,'bind:onLocationRefresh',2,'clickCityFrom',3,'currentCity',4,'historyCount',5,'historyList',6,'hotCount',7,'hotList',8,'isCitiesFail',9,'isCitiesLoading',10,'isLocationFail',11,'isLocationLoading',12],[],e,s,gg)
_(xWP,fYP)
_(r,xWP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/city/index.wxml'] = [$gwx72_XC_37, './bus-miniprogram/pages/city/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/city/index.wxml'] = $gwx72_XC_37( './bus-miniprogram/pages/city/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/city/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/city/index.js";define("bus-miniprogram/pages/city/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,i=require("../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/defineProperty"),n=require("../../utils/tools"),s=i(require("../../../npm/@mtfe/mt-weapp-city/index.js")),r=require("../../config/business"),o=t(require("./city-api")),c=t(require("../../common/lx")),l=t(require("../../utils/page")),u=require("./utils"),C=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),d=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,l.default)({data:{historyCount:6,hotCount:15,clickCityFrom:1,navigationHeight:(0,n.getNavigationHeight)().navigationHeight,headerData:{title:"",theme:"rgba(247,247,247,1)",isShowLeftArrow:!0,customBack:!0,arrowUrl:"https://p1.meituan.net/travelcube/05fe9a2a852ac7485c741d91e6174d661028.png"},currentCity:{name:"",code:""},historyList:(0,u.initHistoryList)(),hotList:(0,u.initHotList)(),allList:(0,u.initAllList)(),isLocationLoading:!0,isLocationFail:!1,isCitiesLoading:!0,isCitiesFail:!1},onLoad:function(t){var i=t.historyCount,e=void 0===i?6:i,n=t.hotCount,s=void 0===n?15:n,r=t.clickCityFrom,o=void 0===r?1:r;this.setData({historyCount:Number(e),hotCount:Number(s),clickCityFrom:Number(o)}),this.setData(a({},"headerData.title",this.data.clickCityFrom?"选择出发站":"选择到达站"))},onShow:function(){c.default.trafficPageView("40011612",{custom:{type:this.data.clickCityFrom?"start":"end"}}),this.data.clickCityFrom&&c.default.trafficModuleView("b_traffic_l1vvlycy_mv"),this.getCurrentCity(),this.getHistoryList(),this.getCities()},onUnload:function(){"function"==typeof c.default.trafficPageDisappear&&c.default.trafficPageDisappear()},getCurrentCity:function(){var t=this;s.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:r.TokenScene.CITY_PAGE_LOCATION_AUTO}}).then((function(i){if(!i)return Promise.reject();var n=i.name,s=i.id,c={name:n,code:""},l=C.getStorageSync(r.LOCATION_MAP),u=Date.parse(new Date),d=C.getStorageSync(r.LOCATION_MAP_EXPIRATION),h="mt"+s;if(l&&l[h]&&d>u){var f=l[h];f&&f.cityCode&&(c={name:f.cityName||n,code:f.cityCode||""}),t.setData({isLocationLoading:!1,currentCity:c})}else o.default.transferCityId({mtCityId:s}).then((function(i){i&&i.cityCode&&(c={name:i.cityName||n,code:i.cityCode||""}),t.setData({isLocationLoading:!1,currentCity:c}),C.setStorageSync(r.LOCATION_MAP,e(e({},l),{},a({},h,i))),C.setStorageSync(r.LOCATION_MAP_EXPIRATION,Date.parse(new Date)+r.LOCATION_MAP_EXPIRATION_PERIOD)}));return null})).catch((function(){t.setData({isLocationLoading:!1,isLocationFail:!0}),c.default.trafficModuleView("b_traffic_7i0peazz_mv")}))},getHistoryList:function(){var t=this.data.clickCityFrom?r.SEARCH_FROM:r.SEARCH_TO,i=C.getStorageSync(t)||[];i.length&&c.default.trafficModuleView("b_traffic_l2ottlvp_mv",{num:Math.min(i.length,this.data.historyCount)}),this.setData({historyList:i})},getCities:function(){var t=this.data.clickCityFrom;this.setData({isCitiesLoading:!0,isCitiesFail:!1}),t?this.getDepartureCities():this.getArrivalCities()},listMV:function(t,i,e){if(t.length&&c.default.trafficModuleView("b_traffic_mhg8qs6t_mv",{num:Math.min(t.length,this.data.hotCount)}),i.length){var a=i.reduce((function(t,i){return t+i.cityList.length}),0);c.default.trafficModuleView("b_traffic_sr69y8v5_mv",{num:a}),c.default.trafficModuleView("b_traffic_36bmgec7_mv",{type:e})}},getDepartureCities:function(){var t=this,i=C.getStorageSync(r.HOT_CITIES),e=C.getStorageSync(r.ALL_CITIES),a=C.getStorageSync(r.CITIES_EXPIRATION),n=Date.parse(new Date);if(i&&i.length&&e&&e.length&&a>n)return this.setData({hotList:i,allList:e,isCitiesLoading:!1,isCitiesFail:!1}),void this.listMV(i,e,"start");o.default.cityList({cityType:1,departureCityCode:"",departureCityName:""}).then((function(i){var e=i&&i.hotCityList||[],a=i&&i.allCityList||[];C.setStorageSync(r.HOT_CITIES,e),C.setStorageSync(r.ALL_CITIES,a),C.setStorageSync(r.CITIES_EXPIRATION,Date.parse(new Date)+r.CITIES_EXPIRATION_PERIOD),t.setData({hotList:e,allList:a,isCitiesLoading:!1,isCitiesFail:!1}),t.listMV(e,a,"start")})).catch((function(){t.setData({isCitiesLoading:!1,isCitiesFail:!0})}))},getArrivalCities:function(){var t=this,i=[],e=[];if((0,n.canIUse)("getOpenerEventChannelOn",this)?this.getOpenerEventChannel().on("toCities",(function(t){i=t.hotArrivalCities,e=t.allArrivalCities})):(0,n.canIUse)("pageGetOpenerEventChannelOn",this)&&this.page.getOpenerEventChannel().on("toCities",(function(t){i=t.hotArrivalCities,e=t.allArrivalCities})),i.length&&e.length)return this.setData({hotList:i,allList:e,isCitiesLoading:!1,isCitiesFail:!1}),void this.listMV(i,e,"end");var a=C.getStorageSync(r.SEARCH_FROM)||[],s={cityType:2,departureCityCode:a&&a.length&&a[0]&&a[0].city&&a[0].city.cityCode||"",departureCityName:a&&a.length&&a[0]&&a[0].city&&a[0].city.cityName||""};o.default.cityList(s).then((function(i){var e=i&&i.hotCityList||[],a=i&&i.allCityList||[];t.setData({hotList:e,allList:a,isCitiesLoading:!1,isCitiesFail:!1}),t.listMV(e,a,"end")})).catch((function(){t.setData({isCitiesLoading:!1,isCitiesFail:!0})}))},onLocationRefresh:function(){var t=this;this.setData({isLocationLoading:!0,isLocationFail:!1}),setTimeout((function(){s.getLocalCity({latest:!1,useIpGeo:!0,timeout:5e3,_mt:{sceneToken:r.TokenScene.CITY_PAGE_LOCATION_NOT_AUTO}}).then((function(i){if(!i)return Promise.reject();var n=i.name,s=i.id,c={name:n,code:""},l=C.getStorageSync(r.LOCATION_MAP);return o.default.transferCityId({mtCityId:s}).then((function(i){i&&i.cityCode&&(c={name:i.cityName||n,code:i.cityCode||""}),t.setData({currentCity:c,isLocationLoading:!1,isLocationFail:!1}),C.setStorageSync(r.LOCATION_MAP,e(e({},l),{},a({},"mt"+s,i))),C.setStorageSync(r.LOCATION_MAP_EXPIRATION,Date.parse(new Date)+r.LOCATION_MAP_EXPIRATION_PERIOD)})),null})).catch((function(){t.setData({isLocationLoading:!1,isLocationFail:!0})}))}),1e3)},getEventChannel:function(t){(0,n.channelEmit)(this,"onCitySelect",t.detail)},navigateBack:function(){C.navigateBack()}},d);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/city/index.js'});require("bus-miniprogram/pages/city/index.js");