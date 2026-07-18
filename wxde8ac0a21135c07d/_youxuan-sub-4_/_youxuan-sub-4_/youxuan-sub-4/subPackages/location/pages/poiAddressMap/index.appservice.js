$gwx39_XC_136=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_136 || [];
function gz$gwx39_XC_136_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_136_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_136_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_136_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'changeCity'])
Z([3,'setSearchListShow'])
Z([3,'setOnFocusChange'])
Z([3,'updateSearchListData'])
Z([3,'showCityList'])
Z([[7],[3,'cityAddress']])
Z([[7],[3,'focusin']])
Z([[7],[3,'fromTo']])
Z([[7],[3,'pageFrom']])
Z([[7],[3,'showCityListView']])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'scrollView-c fst-root'])
Z([[7],[3,'supportMap']])
Z([3,'onRegionChangeV2'])
Z([[7],[3,'canDeliveryAddressList']])
Z([[7],[3,'circles']])
Z([[7],[3,'isShowMap']])
Z([[7],[3,'latitude']])
Z([[7],[3,'longitude']])
Z([[7],[3,'notDeliveryAddressList']])
Z([[7],[3,'polygons']])
Z([[7],[3,'selectIndex']])
Z([3,'confirmChangeAddress'])
Z([3,'listChangeAddress'])
Z(z[15])
Z([[7],[3,'addressListHeight']])
Z(z[20])
Z(z[22])
Z(z[13])
Z([[7],[3,'abSearchBarStrategyMap']])
Z([[7],[3,'abStrategyMap']])
Z([[7],[3,'dataList']])
Z([3,'changeAddress'])
Z([3,'changeMask'])
Z([[7],[3,'canSearchBarDeliveryAddressList']])
Z([[7],[3,'notSearchBarDeliveryAddressList']])
Z([[7],[3,'showSearchList']])
Z(z[10])
Z([[7],[3,'topOfFixed']])
Z([3,'onCitySelect'])
Z([3,'onCitySelectorClose'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_136_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_136_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_136=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_136=true;
var x=['./youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.wxml','../../../../ea03.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_136_1()
var cUWB=_n('view')
_rz(z,cUWB,'class',0,e,s,gg)
var oVWB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,cUWB,gg);
var lWWB=_mz(z,'dcfj',['bind:changeCity',1,'bind:setSearchListShow',1,'bindsetOnFocusChange',2,'bindsetSearchList',3,'bindshowCityList',4,'cityAddress',5,'focusin',6,'fromTo',7,'pageFrom',8,'showCityListView',9],[],e,s,gg)
_(cUWB,lWWB)
var aXWB=_mz(z,'view',['capture-bind:touchstart',11,'class',1],[],e,s,gg)
var tYWB=_v()
_(aXWB,tYWB)
if(_oz(z,13,e,s,gg)){tYWB.wxVkey=1
var eZWB=_mz(z,'aigd',['bind:onRegionChange',14,'canDeliveryAddressList',1,'circles',2,'isShowMap',3,'latitude',4,'longitude',5,'notDeliveryAddressList',6,'polygons',7,'selectIndex',8],[],e,s,gg)
_(tYWB,eZWB)
}
var b1WB=_mz(z,'eccb',['bind:confirmChangeAddress',23,'bindchangeAddress',1,'canDeliveryAddressList',2,'height',3,'notDeliveryAddressList',4,'selectIndex',5,'supportMap',6],[],e,s,gg)
_(aXWB,b1WB)
tYWB.wxXCkey=1
tYWB.wxXCkey=3
_(cUWB,aXWB)
var o2WB=_mz(z,'adff',['abSearchBarStrategyMap',30,'abStrategyMap',1,'addressList',2,'bindchangeAddress',3,'bindchangeMask',4,'canSearchBarDeliveryAddressList',5,'notSearchBarDeliveryAddressList',6,'showSearchList',7,'showCityListView',8,'topOfFixed',9],[],e,s,gg)
_(cUWB,o2WB)
var x3WB=_mz(z,'dcfc',['bindcitySelect',40,'bindonCitySelectorClose',1,'isShow',2],[],e,s,gg)
_(cUWB,x3WB)
oVWB.pop()
_(r,cUWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_136";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_136();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.wxml'] = [$gwx39_XC_136, './youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.wxml'];else __wxAppCode__['youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.wxml'] = $gwx39_XC_136( './youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.wxml' );
	;__wxRoute = "youxuan-sub-4/subPackages/location/pages/poiAddressMap/index";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.js";define("youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../_api.js").qw.getApp,t=e().yx_req("./7ad3.js"),i=e().yx_req("./1838.js"),s=i(e().yx_req("./8e21.js")),a=i(e().yx_req("./9af8.js")),r=i(require("../../../../ea03.js")),d=e().yx_req("./2ed2.js"),n=i(e().yx_req("./79ad.js")),o=require("../../../../eafb.js"),c=e().yx_req("./5334.js"),u=require("../../../../a83b.js"),l=e().yx_req("./8a6a.js"),p=e().yx_req("./9465.js"),h=require("../../../../6b8a.js"),y=require("../../../../5302.js"),g=e();(0,r.default)({poiDeliveryInfo:null,timeHandler:null,dataCenter:null,data:{longitude:0,latitude:0,showSearchList:!1,showCityListView:!1,searchAddress:[],cityAddress:{},focusin:!1,dataList:[],address:{},isShowMap:!0,pageFrom:"poiAddressMap",polygons:[],circles:[],includePoints:[],supportMap:n.default.isSupportMap(),canDeliveryAddressList:[],notDeliveryAddressList:[],addressListHeight:800,topOfFixed:88},onLoad:function(e){var i=this;return(0,a.default)(t.mark((function s(){var a,r,n,o,u,l,p,f,v,I,D,A;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=(a=e||{}).latitude,n=a.longitude,o=a.cityId,u=a.cityName,l=a.districtId,p=a.districtName,f=a.districtType,v=a.pageFrom,I=a.provinceId,i.dataCenter=new h.DataCenter(i.options),g.$superIdManager.addSuperId("poi","11",!1),D={cityId:o,cityName:u?decodeURIComponent(u):"",districtId:l?decodeURIComponent(""+l):"",districtName:p?decodeURIComponent(""+p):"",districtType:f?decodeURIComponent(""+f):"",provinceId:I?decodeURIComponent(""+I):""},t.prev=4,!n||!r||v!==y.PoiAddressMapPageFrom.DELIVERY_ADDRESS&&v!==y.PoiAddressMapPageFrom.ADDRESS_POP_UP&&v!==y.PoiAddressMapPageFrom.SELF_LIFT_PICK){t.next=11;break}return i.dataCenter.loadNearAddress(v,n,r).then((function(e){var t=e.canDeliveryAddressList,s=e.notDeliveryAddressList,a=e.addressList;i.setData({selectIndex:-1,canDeliveryAddressList:t,notDeliveryAddressList:s,addressList:a},(function(){if(v===y.PoiAddressMapPageFrom.DELIVERY_ADDRESS||v===y.PoiAddressMapPageFrom.ADDRESS_POP_UP||v===y.PoiAddressMapPageFrom.SELF_LIFT_PICK){var e={longitude:n,latitude:r};i.initRangeData(e)}}))})),t.next=9,(0,c.getPosition)({longitude:n,latitude:r},{queryScene:c.QueryScene.oldMapPage});case 9:A=t.sent,D={cityId:A.cityId,cityName:A.cityName?decodeURIComponent(A.cityName):"",districtId:A.districtId?decodeURIComponent(""+A.districtId):"",districtName:A.districtName?decodeURIComponent(""+A.districtName):"",districtType:A.districtType?decodeURIComponent(""+A.districtType):"",provinceId:A.provinceId?decodeURIComponent(""+A.provinceId):""};case 11:t.next=16;break;case 13:t.prev=13,t.t0=t.catch(4),d.log.error("onload geo e",t.t0);case 16:return t.prev=16,i.setData({latitude:r,longitude:n,cityAddress:D,pageFrom:v}),t.finish(16);case 19:case"end":return t.stop()}}),s,null,[[4,13,16,19]])})))()},onRegionChangeV2:function(e){var t=this,i=e.detail,s=i.longitude,a=i.latitude;(0,c.getPosition)({longitude:s,latitude:a},{queryScene:c.QueryScene.oldMapPage}).then((function(e){var i={cityId:e.cityId,cityName:e.cityName,districtId:e.districtId,districtName:e.districtName,districtType:e.districtType,provinceId:e.provinceId,longitude:s,latitude:a};t.setData({latitude:a,longitude:s,cityAddress:i}),t.requestAndRenderData(i.longitude,i.latitude)}))},requestAndRenderData:function(e,t){var i,s=this;null==(i=this.dataCenter)||i.loadNearAddress(this.data.pageFrom,e,t).then((function(e){var t=e.canDeliveryAddressList,i=e.notDeliveryAddressList,a=e.addressList;s.setData({selectIndex:-1,canDeliveryAddressList:t,notDeliveryAddressList:i,addressList:a})}))},changeCity:function(e){this.setData({showCityListView:!0})},onCitySelect:function(e){var t=e.detail;this.setData({focusin:!0,showCityListView:!1,isShowMap:!0,cityAddress:t});var i=this.data,a=i.cityAddress,r=i.latitude,d=i.longitude;this.setPoiAddressCache((0,s.default)({latitude:r,longitude:d},a,t)),this.setShowCityListView(!1)},onCitySelectorClose:function(){this.setShowCityListView(!1)},setShowCityListView:function(e){return void 0===e&&(e=!1),this.showCitySelector(e)},showCitySelector:function(e){return void 0===e&&(e=!1),this.setData({showCityListView:e})},showCityList:function(e){var t=e.detail.showCityListView;this.setData({showCityListView:t,isShowMap:!t,showSearchList:!1})},changeAddress:function(e){var t=(0,s.default)({},e.detail,this.data.cityAddress);this.setPoiAddressCache(t),this.goBack()},listChangeAddress:function(e){var t=e.detail.selectIndex;this.setData({selectIndex:t})},confirmChangeAddress:function(e){var t=e.detail.address,i=(0,s.default)({},t);this.setPoiAddressCache(i),this.goBack()},mapChangeAddress:function(e){var t=(0,s.default)({},e.detail);this.setData({address:e.detail}),this.setPoiAddressCache(t),this.goBack()},setPoiAddressCache:function(e){return g.$store.setCache("poiAddressMap_poi",e,{isOnlyCache:!0})},goBack:function(){g.$superIdManager.addSuperId("poi","30",!1),g.$router.triggerBack("poiAddressMap-goBack")},setSearchListShow:function(e){var t=e.detail.show,i=void 0===t?this.data.showSearchList:t;this.setData({showSearchList:i,showCityListView:!1,isShowMap:!0})},updateSearchListData:function(e){var t=e.detail,i=t.abSearchBarStrategyMap,s=t.addrList,a=void 0===s?this.data.dataList:s,r=t.canDeliveryAddressList,d=t.notDeliveryAddressList;this.setData({abSearchBarStrategyMap:i,showCityListView:!1,dataList:a,canSearchBarDeliveryAddressList:r,notSearchBarDeliveryAddressList:d})},initRangeData:function(e){var i=this;return(0,a.default)(t.mark((function s(){var a,r,d,n,u,l,p;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=null==g||null==(a=g.$poi)?void 0:a.getPoiIdStr(),t.next=3,i.getRangeData(e,{poiIdStr_poiId:r},c.QueryScene.oldMapPage);case 3:d=t.sent,n=d.poiDeliveryInfo,u=void 0===n?{}:n,i.poiDeliveryInfo=u,l=(0,o.handleRangeData)(u,!1),p={},l&&l.includePoints&&(p.includePoints=l.includePoints),l&&Array.isArray(l.circles)&&(l.circles.forEach((function(e){e.strokeWidth=.5})),p.circles=l.circles),l&&Array.isArray(l.polygons)&&(p.polygons=l.polygons),l.longitude&&l.latitude&&(p.longitude=Number(l.longitude),p.latitude=Number(l.latitude)),i.setData(p,(function(){i.timeHandler=setTimeout((function(){var t={fail:function(){}};e&&e.latitude&&e.longitude&&(t.latitude=Number(e.latitude),t.longitude=Number(e.longitude))}),300)}));case 13:case"end":return t.stop()}}),s)})))()},setOnFocusChange:function(e){this.setData({focusin:e.detail.opt})},getRangeData:function(e,i,s){return(0,a.default)(t.mark((function a(){var r,n,o,h,y,g,f,v,I,D,A,m,L;return t.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=i.poiIdStr_poiId,!(e&&e.latitude&&e.longitude)){t.next=5;break}n=e,t.next=14;break;case 5:return t.prev=5,t.next=8,(0,l.getWxLocation)(p.LOCATION_BIZ.RangData,{refresh:!0},"gcj02");case 8:n=t.sent,t.next=14;break;case 11:t.prev=11,t.t0=t.catch(5),d.log.warn("getWxLocation error: ",JSON.stringify(t.t0));case 14:return h=(o=n).latitude,y=o.longitude,t.next=17,(0,c.getPosition)({latitude:h,longitude:y},{queryScene:s});case 17:return g=t.sent,f=g.cityId,v={latitude:h,longitude:y,poiIdStr_poiId:r,cityId:void 0===f?void 0:f},t.prev=20,t.next=23,(0,u.getDeliveryInfo)(v);case 23:return I=t.sent,D=I.currentPoiInfo,A=void 0===D?{}:D,m=I.poiDeliveryInfo,L=void 0===m?{}:m,t.abrupt("return",{currentPoiInfo:A,poiDeliveryInfo:L});case 28:return t.prev=28,t.t1=t.catch(20),d.log.warn("getDeliveryInfo error, params: ",JSON.stringify(v),"error: ",JSON.stringify(t.t1)),t.abrupt("return",{});case 32:case"end":return t.stop()}}),a,null,[[5,11],[20,28]])})))()},onUnload:function(){this.timeHandler&&(clearTimeout(this.timeHandler),this.timeHandler=null)}});
},{isPage:true,isComponent:true,currentFile:'youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.js'});require("youxuan-sub-4/subPackages/location/pages/poiAddressMap/index.js");