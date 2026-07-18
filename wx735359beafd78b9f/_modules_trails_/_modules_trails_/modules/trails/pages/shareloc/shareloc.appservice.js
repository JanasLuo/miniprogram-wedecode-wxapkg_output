$gwx18_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx18_XC_43 || [];
function gz$gwx18_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx18_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx18_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx18_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'!'],[[7],[3,'isFinished']]],[[7],[3,'showAuthUserModal']]])
Z([[2,'||'],[[7],[3,'isFinished']],[[7],[3,'userAuthFail']]])
Z([3,'auth-tips'])
Z([3,'true'])
Z([3,'好友位置'])
Z([[7],[3,'isFinished']])
Z([[2,'!'],[[7],[3,'isFinished']]])
Z([[2,'==='],[[6],[[7],[3,'locationData']],[3,'shareType']],[1,2]])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'isFinished']]],[[2,'!'],[[7],[3,'userAuthFail']]]],[[2,'>'],[[7],[3,'startLat']],[1,0]]])
Z([3,'location-card'])
Z([[2,'==='],[[7],[3,'distanceInfo']],[1,null]])
Z([[2,'!=='],[[7],[3,'distanceInfo']],[1,null]])
Z([[2,'==='],[[6],[[7],[3,'locationData']],[3,'shareType']],[1,1]])
Z([a,[3,'travel-card '],[[2,'&&'],[[2,'&&'],[[2,'!'],[[7],[3,'userLocation']]],[[2,'<'],[[6],[[7],[3,'locationData']],[3,'travelStatus']],[1,3]]],[1,'maxHeight']]])
Z([[2,'!'],[[7],[3,'travelType']]])
Z([[7],[3,'userLocation']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'userLocation']]],[[2,'<'],[[6],[[7],[3,'locationData']],[3,'travelStatus']],[1,3]]])
Z([3,'handleConfirmtap'])
Z([3,'设置你的头像昵称，以查看好友的位置'])
Z([3,'./images/share.png'])
Z([3,'userMask'])
Z([3,'位置分享'])
Z([3,'onAgree'])
})(__WXML_GLOBAL__.ops_cached.$gwx18_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx18_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx18_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx18_XC_43=true;
var x=['./modules/trails/pages/shareloc/shareloc.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx18_XC_43_1()
var aNM=_v()
_(r,aNM)
if(_oz(z,0,e,s,gg)){aNM.wxVkey=1
}
var tOM=_v()
_(r,tOM)
if(_oz(z,1,e,s,gg)){tOM.wxVkey=1
var ePM=_n('view')
_rz(z,ePM,'class',2,e,s,gg)
var xSM=_mz(z,'tms-navbar',['customBackground',3,'title',1],[],e,s,gg)
_(ePM,xSM)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,5,e,s,gg)){bQM.wxVkey=1
}
var oRM=_v()
_(ePM,oRM)
if(_oz(z,6,e,s,gg)){oRM.wxVkey=1
}
bQM.wxXCkey=1
oRM.wxXCkey=1
_(tOM,ePM)
}
else{tOM.wxVkey=2
var oTM=_v()
_(tOM,oTM)
if(_oz(z,7,e,s,gg)){oTM.wxVkey=1
var cVM=_v()
_(oTM,cVM)
if(_oz(z,8,e,s,gg)){cVM.wxVkey=1
}
var hWM=_n('view')
_rz(z,hWM,'class',9,e,s,gg)
var oXM=_v()
_(hWM,oXM)
if(_oz(z,10,e,s,gg)){oXM.wxVkey=1
}
var cYM=_v()
_(hWM,cYM)
if(_oz(z,11,e,s,gg)){cYM.wxVkey=1
}
oXM.wxXCkey=1
cYM.wxXCkey=1
_(oTM,hWM)
cVM.wxXCkey=1
}
var fUM=_v()
_(tOM,fUM)
if(_oz(z,12,e,s,gg)){fUM.wxVkey=1
var oZM=_n('view')
_rz(z,oZM,'class',13,e,s,gg)
var l1M=_v()
_(oZM,l1M)
if(_oz(z,14,e,s,gg)){l1M.wxVkey=1
}
else{l1M.wxVkey=2
var t3M=_v()
_(l1M,t3M)
if(_oz(z,15,e,s,gg)){t3M.wxVkey=1
}
t3M.wxXCkey=1
}
var a2M=_v()
_(oZM,a2M)
if(_oz(z,16,e,s,gg)){a2M.wxVkey=1
}
l1M.wxXCkey=1
a2M.wxXCkey=1
_(fUM,oZM)
}
oTM.wxXCkey=1
fUM.wxXCkey=1
}
var e4M=_mz(z,'userinfo-mask',['bind:confirmTap',17,'desc',1,'iconPath',2,'id',3,'title',4],[],e,s,gg)
_(r,e4M)
var b5M=_n('protocol-modal')
_rz(z,b5M,'bindagree',22,e,s,gg)
_(r,b5M)
aNM.wxXCkey=1
tOM.wxXCkey=1
tOM.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx18_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx18_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/shareloc/shareloc.wxml'] = [$gwx18_XC_43, './modules/trails/pages/shareloc/shareloc.wxml'];else __wxAppCode__['modules/trails/pages/shareloc/shareloc.wxml'] = $gwx18_XC_43( './modules/trails/pages/shareloc/shareloc.wxml' );
	;__wxRoute = "modules/trails/pages/shareloc/shareloc";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/shareloc/shareloc.js";define("modules/trails/pages/shareloc/shareloc.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=s(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=function(t){if(t&&t.__esModule)return t;if(null===t||"object"!=typeof t&&"function"!=typeof t)return{default:t};var e=o();if(e&&e.has(t))return e.get(t);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in t)if(Object.prototype.hasOwnProperty.call(t,n)){var i=r?Object.getOwnPropertyDescriptor(t,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=t[n]}a.default=t,e&&e.set(t,a);return a}(require("./utils")),i=s(require("./maphelper"));function o(){if("function"!=typeof WeakMap)return null;var t=new WeakMap;return o=function(){return t},t}function s(t){return t&&t.__esModule?t:{default:t}}var c=!1,u=getApp({allowDefault:!0}),l=u.tms.getLogManager(),d=u.tms.getRealtimeLogManager(),h=!1;function f(){var t;(t=console).log.apply(t,arguments),l.log.apply(l,arguments),d.info.apply(d,arguments)}Page({data:{enableGetUserprofile:u.globalData.enableGetUserprofile,enableAgreePrivacyAuthorization:u.globalData.enableAgreePrivacyAuthorization,cdn:n.cdn,canUseGetUserProfile:!1,startLat:0,startLng:0,scale:16,maxScale:16,markers:[],isFinished:!1,userInfo:null,showAuthUserModal:!1,userAuthFail:!1,distanceInfo:null,locationData:{},travelType:"",travelData:{},locationMarkers:[],travelStart:{},travelMarkers:[],agree:!1,userLocation:null,isShareLocation:!1},carLocation:null,onLoad:function(t){f("~~shareloc onLoad",t),wx.showLoading({title:"加载中...",mask:!0}),wx.getUserProfile&&this.setData({canUseGetUserProfile:!0}),this.mapHelper=new i.default(this),this.wecarId=t.wecarId,this.shareId=t.shareId},onShow:function(){var t=this;return r(a.default.mark((function e(){var r;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中...",mask:!0}),e.prev=1,e.next=4,n.getUserInfo();case 4:r=e.sent,t.setData({userInfo:r}),t.mapHelper.setUserInfo(r),t.data.agree&&t.initLocation(),e.next=13;break;case 10:e.prev=10,e.t0=e.catch(1),wx.hideLoading();case 13:case"end":return e.stop()}}),e,null,[[1,10]])})))()},onHide:function(){clearInterval(this.queryTimer)},getLastShareId:function(){var t=this;return r(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(console.log("getLastShareId"),(wx.getStorageSync("travelShareId")||"")!==t.shareId){e.next=5;break}return e.next=5,t.onLocation();case 5:case"end":return e.stop()}}),e)})))()},asyncSetData:function(t){var e=this;return new Promise((function(a){return e.setData(t,a)}))},queryCarLocation:function(){var t=this;return r(a.default.mark((function e(){var i,o;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.wecarId,o=t.shareId,f("queryCarLocation start"),e.abrupt("return",new Promise((function(e,s){var u;wx.getLocation({type:"gcj02",success:(u=r(a.default.mark((function r(s){var u,l,d,h,p,v,g,m,y,k,L,w,M,D,x,I,S,b,T,U,P,A,C,q,G,H;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return f("queryCarLocation success",s),e(s),u=t.data,l=u.isShareLocation,d=u.distanceInfo,(h=u.userLocation)&&h.latitude&&h.longitude?(p=h.latitude,v=h.longitude):(p=Number(s.latitude),v=Number(s.longitude)),g={lat:p,lng:v},a.next=7,n.getPoiGeo(g);case 7:return m=a.sent,y=m.poiId,k=m.name,L=m.addr,w=m.shortAddr,M=d&&d.distance,D=wx.getStorageSync("travelShareId")===t.shareId,f("上报手机端坐标 currPoi",x=l||D?{poiId:y,name:k,addr:L,shortAddr:w,lat:p,lng:v,distance:M}:null,t.data.isShareLocation),I={wecarId:i,shareId:o,currPoi:x,distance:M},S=!0,a.prev=15,a.next=18,n.getShareLocTravel(I);case 18:if(b=a.sent,t.mapHelper.setShareType(b.shareType),T=b.currPoi,U=b.markers,P=void 0===U?[]:U,A=b.pointList,C=void 0===A?[]:A,q=b.shareType,G=T.latitude,H=T.longitude,f("返回车机端坐标 ",b),t.setData({locationData:b}),t.getLocationMarkers(),t.ifRenderMarker(P)?(f("ifRenderMarker "),t.translateMarker(b)):(f("not RenderMarker "),c=!0,t.setData({travelMarkers:P}),t.includeTravelPoints()),1!==q||!G||t.data.travelStart.latitude){a.next=30;break}return a.next=29,t.asyncSetData({travelStart:{latitude:G,longitude:H}});case 29:t.includeTravelPoints();case 30:JSON.stringify(C)!==JSON.stringify(t.data.locationData.pointList)&&t.setData({travelMarkers:P}),S=t.handleSuc(b),a.next=37;break;case 34:a.prev=34,a.t0=a.catch(15),wx.showToast({title:"服务请求失败，请稍后再试",duration:3e3});case 37:t.handleErr(S),wx.hideLoading();case 39:case"end":return a.stop()}}),r,null,[[15,34]])}))),function(t){return u.apply(this,arguments)}),fail:function(a){console.log("获取位置信息失败",a);var r=(a||{}).errMsg,n=void 0===r?"":r;if(wx.hideLoading(),h)s(a);else{if(n.search(/auth [deny|denied]|authorize/)<0)return wx.showToast({title:"gps获取位置信息失败",duration:3e3}),void s(a);console.log("ShowUnAuthModel",a),wx.showModal({title:"提示",content:"检测到您还没有授权地理位置权限，无法使用用户自身定位功能，是否去授权？",confirmText:"去开启",confirmColor:"#4875fd",success:function(r){if(!r.confirm)return h=!1,void s(a);t.openSetting().then((function(){e(t.queryCarLocation())})).catch(s)}}),h=!0}}})})));case 3:case"end":return e.stop()}}),e)})))()},openSetting:function(){return new Promise((function(t,e){wx.openSetting({success:function(a){var r=a.authSetting["scope.userLocation"];r?t():e(r)},fail:e})}))},ifRenderMarker:function(t){var e=t.length===this.data.travelMarkers.length;return this.data.userLocation&&(e=t.length+1===this.data.travelMarkers.length),c&&e},includeTravelPoints:function(){var t=this.data.locationData,a=t.shareType,r=t.remainPoi;if(1===a){var n=e(r);this.data.userLocation&&n.push(this.data.userLocation),wx.createMapContext("map").includePoints({padding:[145,100,250,100],points:n})}},handleSuc:function(t){var e=t.location,a=t.isTimely,r=t.currPoi,n=t.shareType,i=t.travelStatus,o=r.latitude,s=r.longitude,c=e,u=!!c;return 1===n?(c={latitude:o,longitude:s},u=i<3&&!!c):u=i<3&&!!c,!u||(this.carLocation||this.setData({startLat:c.latitude,startLng:c.longitude,showAuthUserModal:!this.data.userInfo}),this.carLocation=c,this.updateDistance(),this.mapHelper.setCarLocation(c,a),!1)},handleErr:function(t){console.log("handleErr",t),t&&(clearInterval(this.queryTimer),(1!==this.data.locationData.shareType||this.data.locationData.travelStatus>3)&&this.setData({isFinished:!0}),wx.stopLocationUpdate(),wx.offLocationChange(this.onLocationChange))},translateMarker:function(t){var e=this,a=this.data.locationData,r=a.markers,n=a.shareType;if(2!==(void 0===n?0:n)){var i=t.currPoi,o=i.latitude,s=i.longitude,c=r.findIndex((function(t){return"mycar"===t.type})),u=(r[c]||{}).id,l=void 0===u?-1:u;if(r.some((function(t){var a=e.data.travelMarkers.find((function(e){return e.id===t.id})),r=a.latitude===t.latitude,n=a.longitude===t.longitude,i=!r||!n;return"mycar"!==t.type&&i})))this.setData({travelMarkers:r});else wx.createMapContext("map").translateMarker({markerId:l,destination:{latitude:o,longitude:s},autoRotate:!1,rotate:0,success:function(){e.data.travelMarkers[c]=r[c],e.setData({travelMarkers:e.data.travelMarkers})}})}},updateDistance:function(){if(this.data.userLocation){var t=n.getDistanceStr(this.data.userLocation,this.carLocation);this.setData({distanceInfo:t})}},onUserTap:function(){this.setData({showAuthUserModal:!1})},showUserinfoMask:function(){this.selectComponent("#userMask").setData({isShow:!0})},handleConfirmtap:function(t){var e=this;return r(a.default.mark((function r(){var i;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e.onUserTap(),!e.data.isFinished){a.next=3;break}return a.abrupt("return");case 3:t.detail?(i={nickName:t.detail.userNickName,avatarUrl:t.detail.userAvatarUrl},e.setData({userInfo:i,userAuthFail:!1}),n.saveUserInfo(i),e.mapHelper.setUserInfo(i)):e.setData({userAuthFail:!0});case 4:case"end":return a.stop()}}),r)})))()},onGetUserInfo:function(t){if(!this.data.isFinished){var e=t.detail.userInfo;e?(this.setData({userInfo:e,userAuthFail:!1}),n.saveUserInfo(e),this.mapHelper.setUserInfo(e)):this.setData({userAuthFail:!0})}},onGetUserProfile:function(){var t=this;this.onUserTap(),wx.getUserProfile({desc:"申请",success:function(e){t.onGetUserInfo({detail:e})},fail:function(){t.onGetUserInfo({detail:{}})}})},onLocationChange:function(e){if(!this.data.isFinished){f("手机端渲染用户坐标 userLocation",e);var a={latitude:e.latitude,longitude:e.longitude};if(this.setData({userLocation:a}),this.data.travelData.type){var r=this.getUserDistance(this.data.travelData);this.setData({travelData:t(t({},this.data.travelData),{},{userDistance:r})})}this.updateDistance(),this.mapHelper.setUserLocation(a),this.getLocationMarkers()}},onLocation:function(){var t=this;return r(a.default.mark((function e(){var r;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.setStorageSync("travelShareId",t.shareId),e.prev=1,e.next=4,n.getLocation();case 4:r=e.sent,t.onLocationChange(r),wx.startLocationUpdate(),wx.onLocationChange(t.onLocationChange),t.includeTravelPoints(),e.next=13;break;case 11:e.prev=11,e.t0=e.catch(1);case 13:case"end":return e.stop()}}),e,null,[[1,11]])})))()},onShare:function(){this.setData({isShareLocation:!0}),this.onLocation()},onMapTouchStart:function(){this.mapHelper.onMapTouchStart()},onMapTouchEnd:function(){this.mapHelper.onMapTouchEnd()},getUserDistance:function(t){var e="";if(this.data.userLocation){var a=n.getDistanceStr(t,this.data.userLocation),r=a.value,i=a.unit;e="km"===i?"".concat(r,"公里"):"".concat(r).concat(i)}return e},handleMarkerTap:function(e){var a=e.markerId||e.detail.markerId,r=this.data.locationData,n=void 0===r?{}:r,i=n.markers.find((function(t){return t.id===a}))||null;if(i&&!(n.travelStatus>2)&&i.type&&"start"!==i.type&&"avatar"!==i.type){this.setMarkerZindex(a);var o=this.getUserDistance(i);this.setData({travelType:i.type,travelData:t(t({},i),{},{name:i.addrName,userDistance:o})})}},handleCloseTap:function(){this.setMarkerZindex(),this.setData({travelType:"",travelData:{}})},setMarkerZindex:function(e){var a=this.data,r=a.locationData,n=void 0===r?{}:r,i=a.travelMarkers,o=(void 0===i?[]:i).map((function(a){var r=(n.markers.find((function(t){return t.id===a.id}))||{zIndex:1}).zIndex;return"avatar"===a.type&&(r=10),e&&a.id===e&&(r=100),t(t({},a),{},{zIndex:r})}));this.setData({travelMarkers:o})},getLocationMarkers:function(){var e=this;return r(a.default.mark((function r(){var n,i,o,s,c,u,l,d,h,f,p,v,g,m,y;return a.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(n=e.data,i=n.locationData,o=void 0===i?{}:i,s=n.travelMarkers,c=void 0===s?[]:s,u=n.userLocation,l=o.location,d=void 0===l?{}:l,h=o.currPoi,f=void 0===h?{}:h,p={width:60,height:60,iconPath:"".concat(e.data.cdn,"share-mycar.png"),anchor:{x:.5,y:.5}},v={content:f.updateTime,color:"#fff",fontSize:12,borderRadius:13,display:"ALWAYS",bgColor:"#5d6c7d",padding:5,anchorY:10},g=[t(t(t({},p),d),{},{callout:v,type:"location",id:2})],!u){a.next=11;break}return a.next=8,e.mapHelper.getUserMarkerIcon();case 8:m=a.sent,y=t(t(t({},p),{},{type:"avatar"},u),{},{iconPath:m,width:40,height:40,id:10099,zIndex:10}),2===o.shareType?g.unshift(y):c.some((function(t){return"avatar"===t.type}))?e.handleTranslateUserMarkers():(c.push(y),e.setData({travelMarkers:c}));case 11:e.setData({locationMarkers:g});case 12:case"end":return a.stop()}}),r)})))()},handleTranslateUserMarkers:function(){var e=this,a=this.data,r=a.travelMarkers,n=void 0===r?[]:r,i=a.userLocation,o=wx.createMapContext("map"),s=n.findIndex((function(t){return"avatar"===t.type})),c=(n[s]||{}).id,u=void 0===c?-1:c;o.translateMarker({markerId:u,destination:t({},i),autoRotate:!1,rotate:0,success:function(){e.data.travelMarkers[s]=t(t({},n[s]),i),e.setData({travelMarkers:e.data.travelMarkers})}})},initLocation:function(){var t=this;return r(a.default.mark((function e(){return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("initLocation"),t.queryTimer&&clearInterval(t.queryTimer),t.queryTimer=setInterval(t.queryCarLocation,t.mapHelper.carDelay),e.next=5,t.queryCarLocation();case 5:t.getLastShareId();case 6:case"end":return e.stop()}}),e)})))()},onAgree:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("~~~onAgree",t),this.setData({agree:!!t.detail}),t.detail&&this.initLocation()},onShareAppMessage:function(){return{title:""}},tmsAutoReport:!0,tmsReportEvents:[{name:"onGetUserProfile",type:"bind:tap"},{name:"onGetUserInfo",type:"bind:getuserinfo"},{name:"onUserTap",type:"bind:tap"},{name:"showUserinfoMask",type:"bind:tap"},{name:"handleMarkerTap",type:"bind:markertap"},{name:"onMapTouchStart",type:"bind:touchstart"},{name:"onMapTouchEnd",type:"bind:touchend"},{name:"onShare",type:"bind:tap"},{name:"handleCloseTap",type:"catch:tap"},{name:"handleConfirmtap",type:"bind:confirmTap"},{name:"onAgree",type:"bind:agree"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/shareloc/shareloc.js'});require("modules/trails/pages/shareloc/shareloc.js");