$gwx62_XC_93=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx62_XC_93 || [];
function gz$gwx62_XC_93_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx62_XC_93_1)return __WXML_GLOBAL__.ops_cached.$gwx62_XC_93_1
__WXML_GLOBAL__.ops_cached.$gwx62_XC_93_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'container'])
Z([3,'setSearchList'])
Z([3,'setSearchLoc'])
Z([3,'showCityList'])
Z([[7],[3,'cityAddress']])
Z([[7],[3,'currentAddress']])
Z([[7],[3,'focusin']])
Z([[7],[3,'fromTo']])
Z([[7],[3,'showCheckBox']])
Z([[7],[3,'lastSearch']])
Z([3,'selfLifting'])
Z([[7],[3,'showSearchList']])
Z([[7],[3,'dataList']])
Z([3,'searchAddressSelect'])
Z(z[10])
Z(z[11])
Z([3,'onCitySelect'])
Z([[7],[3,'defaultCity']])
Z([[7],[3,'showCityListView']])
Z([3,'showPopupPhone'])
Z([3,'chooseDefaultSite'])
Z([3,'handleImgError'])
Z([[7],[3,'currentSelfLiftingId']])
Z([[7],[3,'isGroup']])
Z([[7],[3,'latitude']])
Z([[7],[3,'longitude']])
Z([[7],[3,'selfLifting']])
Z(z[8])
Z([[7],[3,'sourcing']])
Z([[7],[3,'disabled']])
Z([3,'no_loc'])
Z([3,'image-icon'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/no_loc.7b08ca.png'])
Z([[7],[3,'wxNoAuth']])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/right.ef5a7a.png'])
Z([[7],[3,'hasDefaultSelfPoi']])
Z(z[8])
Z([3,'call'])
Z([3,'closePhone'])
Z([[7],[3,'currentPhone']])
Z([[7],[3,'canShowPopupPhone']])
Z([1,false])
Z([3,'cancleSetDefault'])
Z([3,'confirmSetDefault'])
Z([[7],[3,'canShowPopupConfirm']])
})(__WXML_GLOBAL__.ops_cached.$gwx62_XC_93_1);return __WXML_GLOBAL__.ops_cached.$gwx62_XC_93_1
}
__WXML_GLOBAL__.ops_set.$gwx62_XC_93=z;
__WXML_GLOBAL__.ops_init.$gwx62_XC_93=true;
var x=['./maicai-sub-1/subPackages/location/pages/selfLifting/index.wxml','../../../../pages/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx62_XC_93_1()
var tEOB=_n('view')
_rz(z,tEOB,'class',0,e,s,gg)
var eFOB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,tEOB,gg);
var oHOB=_mz(z,'search-bar',['bindsetSearchList',1,'bindsetSearchLoc',1,'bindshowCityList',2,'cityAddress',3,'currentAddress',4,'focusin',5,'fromTo',6,'isHideBar',7,'lastSearch',8,'page',9,'showSearchList',10],[],e,s,gg)
_(tEOB,oHOB)
var xIOB=_mz(z,'search-list',['addressList',12,'bindsearchAddressSelect',1,'page',2,'showSearchList',3],[],e,s,gg)
_(tEOB,xIOB)
var oJOB=_mz(z,'city-selector',['bindcitySelect',16,'defaultCity',1,'isShow',2],[],e,s,gg)
_(tEOB,oJOB)
var fKOB=_mz(z,'self-lifting-list',['bind:call',19,'bind:chooseDefaultSite',1,'bind:imgErr',2,'currentSelfLiftingId',3,'isGroup',4,'latitude',5,'longitude',6,'selfLifting',7,'showCheckBox',8,'sourcing',9],[],e,s,gg)
_(tEOB,fKOB)
var bGOB=_v()
_(tEOB,bGOB)
if(_oz(z,29,e,s,gg)){bGOB.wxVkey=1
var cLOB=_n('view')
_rz(z,cLOB,'class',30,e,s,gg)
var oNOB=_mz(z,'image',['class',31,'src',1],[],e,s,gg)
_(cLOB,oNOB)
var hMOB=_v()
_(cLOB,hMOB)
if(_oz(z,33,e,s,gg)){hMOB.wxVkey=1
var cOOB=_n('image')
_rz(z,cOOB,'src',34,e,s,gg)
_(hMOB,cOOB)
}
else{hMOB.wxVkey=2
}
hMOB.wxXCkey=1
hMOB.wxXCkey=3
_(bGOB,cLOB)
}
bGOB.wxXCkey=1
bGOB.wxXCkey=3
eFOB.pop()
_(r,tEOB)
var lCOB=_v()
_(r,lCOB)
if(_oz(z,35,e,s,gg)){lCOB.wxVkey=1
}
var aDOB=_v()
_(r,aDOB)
if(_oz(z,36,e,s,gg)){aDOB.wxVkey=1
}
var oPOB=_mz(z,'popupPhone',['bind:call',37,'bind:closePhone',1,'data',2,'show',3,'showClose',4],[],e,s,gg)
_(r,oPOB)
var lQOB=_mz(z,'popupConfirm',['bind:cancle',42,'bind:confirm',1,'canShowPop',2],[],e,s,gg)
_(r,lQOB)
lCOB.wxXCkey=1
aDOB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx62_XC_93";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx62_XC_93();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai-sub-1/subPackages/location/pages/selfLifting/index.wxml'] = [$gwx62_XC_93, './maicai-sub-1/subPackages/location/pages/selfLifting/index.wxml'];else __wxAppCode__['maicai-sub-1/subPackages/location/pages/selfLifting/index.wxml'] = $gwx62_XC_93( './maicai-sub-1/subPackages/location/pages/selfLifting/index.wxml' );
	;__wxRoute = "maicai-sub-1/subPackages/location/pages/selfLifting/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai-sub-1/subPackages/location/pages/selfLifting/index.js";define("maicai-sub-1/subPackages/location/pages/selfLifting/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../maicai/mt-app-adaptor").getApp,e=require("../../../../../maicai/npm/@babel/runtime/helpers/interopRequireDefault").default;exports.__esModule=!0,exports.default=void 0;var i=e(require("../../../../../maicai/npm/@babel/runtime/regenerator/index")),a=e(require("../../../../../maicai/npm/@babel/runtime/helpers/createForOfIteratorHelperLoose")),s=e(require("../../../../../maicai/npm/@babel/runtime/helpers/extends")),o=e(require("../../../../../maicai/npm/@babel/runtime/helpers/asyncToGenerator")),r=require("../../../../../maicai/eventbus/contants"),n=e(require("../../../../../maicai/eventbus/index")),d=require("../../../../../maicai/utils/request"),u=e(require("../../../../../maicai/config")),l=e(require("../../../../../maicai/components/address/index")),c=require("../../../../../maicai/utils/constants/locationError"),h=require("../../../../../maicai/utils/r"),f=require("../../../../../maicai/utils/wx-api"),p=require("../../../../../maicai/pages/base"),g=require("../../../../../maicai/utils/logger").log,m=require("../../../subPackages/location/services/index.js"),S=t(),D=function(){function t(){this.data={cityAddress:{cityId:"",cityName:""},currentAddress:{address:"定位中…",longitude:0,latitude:0},dataList:{},sourcePageRoute:"",showSearchList:!1,showCityListView:!1,defaultCity:{},focusin:!1,fromTo:"定位中",currentSelfLiftingId:0,lastSearch:"",disabled:!1,wxNoAuth:!1,selfLifting:[],isGroup:!1,showCheckBox:!1,hasDefaultSelfPoi:!1,currentPhone:null,canShowPopupPhone:!1,canShowPopupConfirm:!1,currentDefaultPoi:null,currentDefaultSite:null,maiCaiFromTo:"",sourcing:""},this.getCurrentLoc=(0,o.default)(i.default.mark((function t(){var e,a,o,r;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,this.loading(!0),t.next=4,l.default.getWxLocation({refresh:!0,sceneToken:u.default.privacyTokenMap.location.selfLiftingList});case 4:return e=t.sent,t.next=7,S.$service.getPosition(e);case 7:return a=t.sent,o={currentAddress:{address:a.address,longitude:e.longitude,latitude:e.latitude}},this.data.disabled&&(o.longitude=e.longitude,o.latitude=e.latitude,o.disabled=!1),this.setData((0,s.default)({},o)),this.loading(!1),t.abrupt("return",o.currentAddress);case 15:return t.prev=15,t.t0=t.catch(0),console.error(t.t0),r={address:"定位失败",longitude:0,latitude:0},this.setData({currentAddress:r}),this.loading(!1),this.data.disabled&&(t.t0===c.AUTH_REJECT_LOCATION?this.setData({disabled:!0,wxNoAuth:!0}):this.setData({disabled:!0,wxNoAuth:!1})),t.abrupt("return",r);case 23:case"end":return t.stop()}}),t,this,[[0,15]])}))),this.updateLocAddress=function(t){console.log("3123243ds","updateLocAddress",t);var e;"定位失败"===(e=/不在配送服务范围/.test(t)?this.data.currentAddress.address:t)&&this.setData({disabled:!0}),this.setData({fromTo:e})},this.init=(0,o.default)(i.default.mark((function t(){var e,a,s,o,r,n,d,u;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.getCurrentLoc();case 2:if(d=t.sent,u=S.$poi&&S.$poi.locAddressModule&&S.$poi.locAddressModule.locAddress,"定位失败"!==(null==d?void 0:d.address)&&((u=d).text=u.address),this.updateLocAddress(u&&u.text),this.setData({longitude:(null===(e=u)||void 0===e?void 0:e.longitude)||(null===(a=u)||void 0===a||null===(s=a.location)||void 0===s?void 0:s.longitude)||0,latitude:(null===(o=u)||void 0===o?void 0:o.latitude)||(null===(r=u)||void 0===r||null===(n=r.location)||void 0===n?void 0:n.latitude)||0,cityAddress:{cityId:S.$poi&&S.$poi.poiInfo&&S.$poi.poiInfo.cityId,cityName:S.$poi&&S.$poi.poiInfo&&S.$poi.poiInfo.cityName}}),this.data.longitude&&this.data.latitude){t.next=9;break}return t.abrupt("return");case 9:if(!this.data.disabled){t.next=11;break}return t.abrupt("return");case 11:return t.next=13,this.querySFaddress();case 13:case"end":return t.stop()}}),t,this)}))),this.querySFaddress=(0,o.default)(i.default.mark((function t(){var e;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(this.data.longitude&&this.data.latitude){t.next=2;break}return t.abrupt("return");case 2:return this.loading(!0),t.prev=3,t.next=6,m.querySFaddress({longitude:this.data.longitude,latitude:this.data.latitude,cityId:this.data.cityAddress.cityId});case 6:e=t.sent,console.log(e.sfAddressList),this.loading(!1),this.filterPhoneNumber(e.sfAddressList),this.addCheckBoxStatus(e.sfAddressList),this.setData({selfLifting:e.sfAddressList,hasDefaultSelfPoi:e.showEditButton}),t.next=19;break;case 14:t.prev=14,t.t0=t.catch(3),this.loading(!1),console.error(t.t0),this.toast({message:t.t0.message||"查询自提列表失败，请稍后再试"});case 19:case"end":return t.stop()}}),t,this,[[3,14]])}))),this.setSearchList=function(t){console.log("3123243ds","setSearchList",t);var e=t.detail,i=e.show,a=void 0===i?this.data.showSearchList:i,s=e.dataList,o=void 0===s?this.data.dataList:s;this.setData({showSearchList:a,showCityListView:!1,dataList:o})},this.showCityList=function(t){console.log("3123243ds","showCityList",t),this.setData({showCityListView:t.detail.showCityListView})},this.onCitySelect=function(t){console.log("3123243ds","onCitySelect",t);var e=t.detail;this.setData({focusin:!0,showCityListView:!1,cityAddress:e})},this.openSetting=function(){this.isOpenSetting=!0},this.searchAddressSelect=function(t){var e=t.detail,i=e.longitude,a=void 0===i?this.data.longitude:i,s=e.latitude,o=void 0===s?this.data.latitude:s,r=e.address,n=void 0===r?this.data.fromTo:r;this.setData({showSearchList:!1,lastSearch:n,longitude:a,latitude:o,fromTo:n,disabled:!1}),this.querySFaddress()},this.setSearchLoc=function(){this.setData({showSearchList:!1,lastSearch:this.data.currentAddress.address,longitude:this.data.currentAddress.longitude,latitude:this.data.currentAddress.latitude,fromTo:this.data.currentAddress.address,disabled:!1}),f.pageScrollTo({scrollTop:0,duration:300}),this.querySFaddress()},this.filterPhoneNumber=function(t){if(t.length)for(var e,i=(0,a.default)(t);!(e=i()).done;){var s=e.value;s.encryptedPhone=s.groupLeaderPhone,s.groupLeaderPhone&&s.groupLeaderPhone.toString()&&11==s.groupLeaderPhone.toString().length&&(s.encryptedPhone=s.groupLeaderPhone.toString().slice(0,3)+"****"+s.groupLeaderPhone.toString().slice(7,11))}},this.editDefaultSite=function(){S.$lxLog.mc("b_chaoshi_9azmc2pc_mc"),S.isLogin()?this.setData({showCheckBox:!0}):S.$router.gotoAfterLogin()},this.addCheckBoxStatus=function(t){if(t.length){for(var e=0;e<t.length;e++)t[e].defaultSelfPoi?(t[e].checkBoxStatus=!0,this.setData({currentDefaultPoi:t[e].poiId,currentDefaultSite:t[e].siteName,currentDefaultAddressId:t[e].siteId})):t[e].checkBoxStatus=!1;for(var i,s=!1,o=(0,a.default)(t);!(i=o()).done;)i.value.checkBoxStatus&&(s=!0);s||(t[0].checkBoxStatus=!0)}},this.showPopupPhone=function(t){this.setData({currentPhone:t.detail||null}),S.$lxLog.mc("b_chaoshi_ltwg4g19_mc"),f.makePhoneCall({phoneNumber:this.data.currentPhone.toString(),complete:function(){console.log("call successfully")}})},this.closePhone=function(){this.setData({canShowPopupPhone:!1})},this.call=function(){this.data.currentPhone?f.makePhoneCall({phoneNumber:this.data.currentPhone,complete:function(){console.log("call successfully")}}):console.log("phone number is empty")},this.chooseDefaultSite=function(t){var e=t.detail,i=this.data.selfLifting;e&&this.setData({currentDefaultAddressId:i[e].siteId}),i.map((function(t,i){t.checkBoxStatus=i==e})),this.setData({selfLifting:i,currentDefaultPoi:i[e].poiId,currentDefaultSite:i[e].siteName})},this.setDefaultSite=function(){S.$lxLog.mc("b_chaoshi_8n1x392j_mc",{click_poiid:this.data.currentDefaultPoi,poi_id:S.$poiId}),this.data.currentDefaultPoi&&(console.log("currentDefaultPoi",this.data.currentDefaultPoi),this.setData({canShowPopupConfirm:!0}))},this.cancleSetDefault=function(){this.setData({canShowPopupConfirm:!1})},this.confirmSetDefault=(0,o.default)(i.default.mark((function t(){var e;return i.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,d.post)({url:"/malluser/setDefaultSelfPoi",params:{poiId:this.data.currentDefaultPoi}});case 2:if(e=t.sent,this.setData({canShowPopupConfirm:!1,showCheckBox:!1,hasDefaultSelfPoi:!1}),!this.data.isFromHome){t.next=11;break}return t.next=7,S.$poi.togglePoiByLocation({latitude:this.data.latitude,longitude:this.data.longitude,address:this.data.maiCaiFromTo},{forcePoiId:+this.data.currentDefaultPoi});case 7:this.setData({isFromHome:!1}),S.$router.goto(-1),t.next=13;break;case 11:this.init(),e.result&&this.toast("默认站点已变更为"+this.data.currentDefaultSite);case 13:case"end":return t.stop()}}),t,this)}))),this.checkSource=function(t){t.from&&6==t.from&&t.editStatus&&"1"===t.editStatus&&this.setData({hasDefaultSelfPoi:!1,showCheckBox:!0,isFromHome:!0,maiCaiFromTo:t.fromTo||""}),t.from&&6==t.from&&t.editStatus&&"0"===t.editStatus&&this.setData({sourcing:"homeLink"})},this.handleImgError=function(t){var e=t.detail,i=this.data.selfLifting;i[e].poiPicUrl=h.images["cdn/selfLiftingDefaultPoiPic.png"],this.setData({selfLifting:i})}}var e=t.prototype;return e.onLoad=function(t){var e=this;this.checkSource(t),this.updateLocAddressBindThis=function(t){g.info("监听UPDATE_LOC_ADDRESS",t&&t.text),e.updateLocAddress(t&&t.text)},n.default.on(r.UPDATE_LOC_ADDRESS,this.updateLocAddressBindThis),this.setData({currentSelfLiftingId:S.$poiId,isGroup:"true"===t.isGroup}),this.init()},e.onShow=function(){this.setData({currentDefaultPoi:null,currentDefaultSite:null}),this.isOpenSetting&&(this.isOpenSetting=!1,this.init())},e.onUnload=function(){console.log("unload"),n.default.off(r.UPDATE_LOC_ADDRESS,this.updateLocAddressBindThis)},t}();exports.default=D,p(new D);
},{isPage:true,isComponent:true,currentFile:'maicai-sub-1/subPackages/location/pages/selfLifting/index.js'});require("maicai-sub-1/subPackages/location/pages/selfLifting/index.js");