$gwx_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_51 || [];
function gz$gwx_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navBarAttached'])
Z([3,'display:none'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([a,[3,'page tabpages '],[[2,'&&'],[[7],[3,'loading']],[1,'hide']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'currentTab']],[1,2]],[1,'me'],[1,'']]])
Z([[2,'==='],[[7],[3,'currentTab']],[1,2]])
Z([3,'body-wrap'])
Z([[12],[[6],[[7],[3,'tools']],[3,'getBodyStyle']],[[5],[[5],[[5],[[5],[[7],[3,'tabBarHeight']]],[[7],[3,'navFixedHeight']]],[[7],[3,'currentTab']]],[1,true]]])
Z([[7],[3,'agree']])
Z([3,'renderCars'])
Z([3,'updateCurrentCar'])
Z([[7],[3,'cars']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'currentTab']],[1,0]],[1,'hide']])
Z([3,'carTabIndex'])
Z([[7],[3,'isShowVehicleCondition']])
Z([[7],[3,'locationPermission']])
Z([[7],[3,'options']])
Z([[7],[3,'tabBarHeight']])
Z([[7],[3,'amusementTab']])
Z([3,'handleAmusement'])
Z([[7],[3,'taiCars']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'currentTab']],[1,1]],[1,'hide']])
Z([[7],[3,'currentTab']])
Z([[7],[3,'isPickExpiration']])
Z([[7],[3,'isSVipVersion']])
Z([[7],[3,'karaokeTab']])
Z([[7],[3,'navFixedHeight']])
Z(z[16])
Z([[7],[3,'scrollTop']])
Z(z[17])
Z([[7],[3,'wecarflowTab']])
Z(z[5])
Z([3,'tms-me'])
Z([[7],[3,'isNeedCheckIOSVersion']])
Z([[7],[3,'currentCarIsTaiCar']])
Z([a,[3,'height: calc(100vh - '],[[2,'+'],[[7],[3,'tabBarHeight']],[[7],[3,'navFixedHeight']]],[3,'px);']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'currentTab']],[1,1]],[[2,'!'],[[7],[3,'isPickExpiration']]]])
Z([3,'onTabChange'])
Z([a,[3,'tabbar '],[[2,'?:'],[[2,'==='],[[7],[3,'currentTab']],[1,1]],[1,'noshadow'],[1,'']]])
Z(z[22])
Z([3,'ext-tabbar'])
Z([3,'tabbar'])
Z([[7],[3,'tabs']])
Z([[2,'&&'],[[7],[3,'currentCarIsTaiCar']],[[7],[3,'amusementTabEnable']]])
Z([[7],[3,'loading']])
Z([3,'closeModal'])
Z([3,'rgba(0, 0, 0, 0.8)'])
Z([[7],[3,'showModal']])
Z([3,'onAgree'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_51=true;
var x=['./modules/car/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_51_1()
var eZQ=_mz(z,'tms-navbar',['bind:navBarAttached',0,'style',1,'title',1],[],e,s,gg)
_(r,eZQ)
var b1Q=_mz(z,'view',['bind:touchstart',3,'class',1],[],e,s,gg)
var o2Q=_v()
_(b1Q,o2Q)
if(_oz(z,5,e,s,gg)){o2Q.wxVkey=1
}
var o4Q=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var f5Q=_mz(z,'car-index',['agree',8,'bind:renderCars',1,'bind:updateCurrentCar',2,'carList',3,'class',4,'id',5,'isShowVehicleCondition',6,'locationPermission',7,'options',8,'tabBarHeight',9],[],e,s,gg)
_(o4Q,f5Q)
var h7Q=_mz(z,'amusement',['amusementTab',18,'bind:handleAmusement',1,'cars',2,'class',3,'currentTab',4,'isPickExpiration',5,'isSVipVersion',6,'karaokeTab',7,'navFixedHeight',8,'options',9,'scrollTop',10,'tabBarHeight',11,'wecarflowTab',12],[],e,s,gg)
_(o4Q,h7Q)
var c6Q=_v()
_(o4Q,c6Q)
if(_oz(z,31,e,s,gg)){c6Q.wxVkey=1
var o8Q=_mz(z,'tms-me',['class',32,'isNeedCheckIOSVersion',1,'showAmusement',2,'style',3],[],e,s,gg)
_(c6Q,o8Q)
}
c6Q.wxXCkey=1
c6Q.wxXCkey=3
_(b1Q,o4Q)
var x3Q=_v()
_(b1Q,x3Q)
if(_oz(z,36,e,s,gg)){x3Q.wxVkey=1
}
var c9Q=_mz(z,'mp-tabbar',['bind:change',37,'class',1,'current',2,'extClass',3,'id',4,'list',5,'showAmusement',6],[],e,s,gg)
_(b1Q,c9Q)
o2Q.wxXCkey=1
x3Q.wxXCkey=1
_(r,b1Q)
var tYQ=_v()
_(r,tYQ)
if(_oz(z,44,e,s,gg)){tYQ.wxVkey=1
}
var o0Q=_mz(z,'custom-modal',['bindclose',45,'maskBgColor',1,'showModal',2],[],e,s,gg)
_(r,o0Q)
var lAR=_n('protocol-modal')
_rz(z,lAR,'bindagree',48,e,s,gg)
_(r,lAR)
tYQ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/index/index.wxml'] = [$gwx_XC_51, './modules/car/index/index.wxml'];else __wxAppCode__['modules/car/index/index.wxml'] = $gwx_XC_51( './modules/car/index/index.wxml' );
	;__wxRoute = "modules/car/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/index/index.js";define("modules/car/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../@babel/runtime/helpers/objectSpread2"),t=s(require("../../../@babel/runtime/regenerator")),n=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../logic/Controller")),i=require("../utils/utils"),o=require("./config");function s(e){return e&&e.__esModule?e:{default:e}}var c=getApp({allowDefault:!0}),u=c.tms.getLogManager(),d=c.tms.getRealtimeLogManager(),l=c.user_ed,p=c.tms.getSystemInfoSync().platform,g=c.tms.getReporter(),m="amusement",f="me",h="/modules/car/index/images",v=[{name:"mycar",text:"爱车",iconPath:"".concat(h,"/icon_car.svg"),selectedIconPath:"".concat(h,"/icon_car_active.svg")},{name:m,text:"娱乐",iconPath:"".concat(h,"/icon_music.svg"),selectedIconPath:"".concat(h,"/icon_music_active.svg")},{name:f,text:"我的",iconPath:"".concat(h,"/icon_person.svg"),selectedIconPath:"".concat(h,"/icon_person_active.svg")}];function b(){var e;(e=console).log.apply(e,arguments),u.log.apply(u,arguments),d.info.apply(d,arguments)}var w,T;w=wx.getSystemInfoSync().host,T=wx.getLaunchOptionsSync().scene,console.log("car/index  initIsWMPF host",w),console.log("car/index initIsWMPF scene",T),(w.env&&"WMPF"===w.env||1133===T)&&(!0,console.log("car/index navigateTo handcarthome"),wx.navigateTo({url:"/modules/car/pages/handcarthome/handcarthome"})),Page({data:{flag:!0,options:{},taiCars:[],cars:[],tabs:[],currentTab:0,scrollTop:0,navFixedHeight:0,tabBarHeight:0,amusementTab:"aiquting",showAmusement:!1,amusementTabEnable:!0,loading:!0,currentCarIsTaiCar:!1,karaokeTab:!1,wecarflowTab:!1,renderBgImg:!1,agree:!1,isIOS:"ios"===p,isPickExpiration:!1,isSVipVersion:!1,isNeedCheckIOSVersion:!0,showModal:!1,isShowVehicleCondition:!1},onLoad:function(){var e=arguments,a=this;return n(t.default.mark((function n(){var r,i,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:b("car-onLoad",r=e.length>0&&void 0!==e[0]?e[0]:{}),(i=r.listeneverydayFrom)&&wx.reLaunch({url:"/modules/aiquting/pages/listeneveryday/listeneveryday?from=".concat(i)}),(o=r.listeneverydayErrorCode)&&a.setData({listeneverydayErrorCode:o}),wx.showShareMenu({withShareTicket:!0,menus:["shareAppMessage"]}),a.setData({options:r}),a.checkPickExpiration(),console.log("onLoad isIOS",a.data.isIOS),b("platform",p),r.additionalInfo&&a.setData({showModal:!0});case 12:case"end":return t.stop()}}),n)})))()},onShow:function(){var e=this;return n(t.default.mark((function a(){var n,r,i,o;return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:if(e.getSetting(),e.data.flag){a.next=9;break}return a.next=4,c.tms.createRequest().post("user/getinfo");case 4:n=a.sent,r=n.errCode,i=n.resData,o=void 0===i?{}:i,0===r&&l.dispatch({type:"userInfoUpdate",detail:{userNickName:o.nickname,userAvatarUrl:o.headImgUrl}});case 9:return a.next=11,e.refreshData();case 11:e.setData({loading:!1,flag:!1}),e.data.amusementTabEnable&&1===e.data.currentTab&&g.report2("amusementTabShow",{});case 13:case"end":return a.stop()}}),a)})))()},refreshData:function(){var e=this;return n(t.default.mark((function a(){return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return console.log("refreshData"),a.next=3,e.getCars();case 3:e.formatTaiCars(),e.initTab(),e.initOptions(),e.getTabbarHeight(),e.data.listeneverydayErrorCode&&e.setData({currentTab:Number(e.data.listeneverydayErrorCode)}),e.tmsTabFilter();case 9:case"end":return a.stop()}}),a)})))()},tmsTabFilter:function(){var e=this;return n(t.default.mark((function a(){var n;return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return null==e.data.options.currentTab?null==e.data.currentTab&&e.setData({currentTab:0}):e.setData({currentTab:Number(e.data.options.currentTab)}),a.next=3,c.tms.getConfig("/mycar/index/wecarflow",{});case 3:n=a.sent,e.data.isIOS?n.iosDisplayAmusement?e.setData({amusementTabEnable:e.data.currentCarIsTaiCar}):e.setData({amusementTabEnable:!1,currentTab:0}):e.setData({amusementTabEnable:!0});case 5:case"end":return a.stop()}}),a)})))()},initTab:function(){var e=this.data.options,a=e.currentTab,t=e.amusementTab,n=e.wecarflowFrom,r=this.data;r.isNeedCheckIOSVersion,r.isIOS;if(this.data.loading){var i=wx.getStorageSync("myCarIndexTab"),o=i.currentTab,s=i.amusementTab,c=this.getCurrentCarTaiStatus(!0);this.updateTabs(c);var u="car_iqt_pay"!==n?0:Number(a||o||0);c||1===a||(u=0);var d=t||s||this.data.amusementTab;this.setData({currentTab:u,amusementTab:d})}},getCurrentCarTaiStatus:function(e){var a,t=this.data,n=t.taiCars,r=void 0===n?[]:n,i=t.cars,o=void 0===i?[]:i,s=t.options.wecarId,u=void 0===s?"":s,d=o.length?o[0].wecarId:"";return a=e?u||c.tms.getCarManager().getCarInfo().wecarId||d:c.tms.getCarManager().getCarInfo().wecarId||d,r.some((function(e){return e.wecarId===a}))},initOptions:function(){if(this.data.loading){var e=this.data,t=e.currentTab,n=e.amusementTab,r=e.options,i=wx.getStorageSync("myCarIndexTab"),o=i.currentTab,s=i.amusementTab,c=a({},r);1===t&&"aiquting"===n&&1===o&&"aiquting"===s&&(c=a(a({},r),{},{wecarflowFrom:"lastpage_login"})),this.setData({options:c})}},onHide:function(){var e=this.data,a=e.currentTab,t=void 0===a?0:a,n=e.amusementTab,r=void 0===n?"aiquting":n,i=t>1?0:t;wx.setStorageSync("myCarIndexTab",{currentTab:i,amusementTab:r})},renderCars:function(){var e=this;return n(t.default.mark((function a(){return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.next=2,e.refreshData();case 2:case"end":return a.stop()}}),a)})))()},updateCurrentCar:function(e){var a=this;return n(t.default.mark((function n(){var r,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:r=e.detail,console.log("~~~updateCurrentCar",r),i=a.getCurrentCarTaiStatus(),a.updateTabs(i);case 4:case"end":return t.stop()}}),n)})))()},getTabbarHeight:function(){var e=this,a=wx.createSelectorQuery();a.select("#tabbar").boundingClientRect(),a.exec((function(a){var t;b("getTabbarHeight",a);var n=(null===(t=a[0])||void 0===t?void 0:t.height)||0;e.setData({tabBarHeight:n})}))},onTabChange:function(e){var t=this.data,n=t.currentTab,r=t.options,i=void 0===r?{}:r,o=e.detail.index,s="",c=this.data.options.amusementTab||"aiquting";n!==o&&1===o&&(s="entertainment_iqt",g.report2("amusementTabShow",{})),1===o&&"car"===c&&(c="aiquting"),this.setData({currentTab:o,options:a(a({},i),{},{wecarflowFrom:s}),amusementTab:c}),this.getTabbarHeight()},bindscroll:function(e){this.setData({scrollTop:e.detail.scrollTop})},navBarAttached:function(e){var a=e.detail,t=a.statusBarHeight,n=void 0===t?0:t,r=a.navBarHeight,i=n+(void 0===r?0:r);this.setData({navFixedHeight:i})},getCars:function(){var i=this;return n(t.default.mark((function n(){var o,s,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getCars();case 2:return o=t.sent,i.updateIsShowVehicleCondition(o),s=o.filter((function(e){return"720000"!==e.channel})).map((function(e){var a=e.wecarId,t=void 0===a?"":a;return r.default.queryWecarFlowAppVer(t)}))||[],t.next=7,Promise.all(s);case 7:c=(c=(c=t.sent).filter((function(e){return e.appVerInfoList.length}))||[]).map((function(t){var n=t.appVerInfoList,r=void 0===n?[]:n,i=e(r,1)[0].wecarId,s=void 0===i?"":i,c=o.find((function(e){return e.wecarId===s}))||{};return a(a({},c),{},{appVerInfoList:r})})),i.setData({taiCars:c,cars:o});case 11:case"end":return t.stop()}}),n)})))()},updateIsShowVehicleCondition:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];console.log("updateIsShowVehicleCondition cars",e,o.channelTai1);for(var a=0;a<e.length;a++){var t=e[a].channel;if(o.channelTai1.includes(t))return void this.setData({isShowVehicleCondition:!0})}this.setData({isShowVehicleCondition:!1})},formatTaiCars:function(){var e=this.data,t=e.taiCars,n=void 0===t?[]:t,r=e.amusementTab,i=void 0===r?"":r,o=e.options;console.log("formatTaiCars taiCars",n);var s=!1,c=!1,u=!1,d=n.map((function(e){var t=e.appVerInfoList,n=void 0===t?[]:t,r=n.find((function(e){return"com.tencent.wecarflow"===e.packageName})),i=n.some((function(e){return"com.tencent.wecar.karaoke"===e.packageName})),o=!!r||i;return c=i||c,u=r||u,s||(s=o),a(a({},e),{},{taiConfig:{wecarflow:!!r,karaoke:i,tai:o,wecarflowAppVer:r&&r.appVer}})})),l=u?i:"quanminkg";l=c?l:"aiquting",console.log("formatTaiCars taiCarList",d),console.log("formatTaiCars options",o),this.setData({taiCars:d,showAmusement:s,karaokeTab:c,wecarflowTab:u,amusementTab:l}),this.intIsSVipVersion(d)},updateTabs:function(e){var a=[].concat(v);e||(a[1]={name:"",text:"",iconPath:"",selectedIconPath:""}),console.log("updateTabs newTabs",a),this.setData({tabs:a,currentCarIsTaiCar:e})},getVersion:function(e){var a=e.split(".");console.log("getVersion",e);var t=a.filter((function(e,a){return!isNaN(Number(e))&&a<3})).join("");return b("car-index-getVersion",t),Number(t)},getIsExceedTargetVersion:function(e,a){var t=e.split(".").map((function(e){return Number(e)})),n=a.split(".").map((function(e){return Number(e)}));return console.log("getVersion",t,n),t[0]>n[0]||!(t[0]<n[0])&&(t[1]>n[1]||!(t[1]<n[1])&&t[2]>=n[2])},intIsSVipVersion:function(e){var a=this.data.options;b("intIsSVipVersion:options",a);var t=a.appVersionName||a.appVersion||"";if(!t){var n=e.filter((function(e){return e.taiConfig.wecarflow}))||[],r=n.find((function(e){return e.wecarId===a.wecarId}))||n[0]||{};console.log("wecarflowCar",r),t=r.taiConfig&&r.taiConfig.wecarflowAppVer}if(t){this.cacheAppVer(t);var i=this.getIsExceedTargetVersion(t,"3.1.11"),o=this.getIsExceedTargetVersion(t,"2.7.0");b("intIsSVipVersion:isSVipVersion,appVer",i,t),b("intIsSVipVersion:isNeedCheckIOSVersion",o),this.setData({isSVipVersion:i,isNeedCheckIOSVersion:o})}},cacheAppVer:function(e){wx.setStorageSync("wecarflowAppVer",e)},onShareAppMessage:function(e){var a=this;return n(t.default.mark((function n(){var r,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if("button"!==e.from){t.next=12;break}if(r=e.target.dataset.status,(i=e.target.dataset.id)&&3!==r){t.next=10;break}return t.next=6,a.fission.createGroup();case 6:i=t.sent,a.report({26:"AM",27:"AM002",37:"nick",38:1,39:i,40:0}),t.next=11;break;case 10:a.report({26:"AM",27:"AM002",37:"nick",38:1,39:i,40:1});case 11:return t.abrupt("return",{path:"launch/launch?target=fission&from=button&backpage=index&groupId=".concat(i),title:"帮我助力，点击一下即可帮我获得优惠购挪车码资格",imageUrl:"https://static.img.tai.qq.com/mp/marketing/fission/share.png"});case 12:return a.report({26:"7",27:"7010"}),t.abrupt("return",{title:"连接你与未来车生活",path:"modules/car/index/index?from=share",imageUrl:"https://3gimg.qq.com/pcmap/tx_mycar/icon/mycar_share_bg.png"});case 14:case"end":return t.stop()}}),n)})))()},report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=c.tms.getCarManager().getCarInfo(),n=t.wecarId,i=t.channel;return r.default.report(a({4:n,11:i,32:"carDetail"},e))},handleAmusement:function(e){var a=e.detail,t=(void 0===a?{}:a).amusementTab;this.setData({amusementTab:t})},renderBg:function(){this.setData({renderBgImg:!0})},onAgree:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("~~~onAgree",e),this.setData({agree:!!e.detail})},goToQudiange:function(){wx.navigateTo({url:"/modules/aiquting/pages/ordersongscan/ordersongscan"})},getSetting:function(){b("getSetting start");var e=this;wx.getSetting({success:function(a){var t;b("getSetting success",a),a.authSetting&&(t=a.authSetting["scope.userLocation"]),e.setData({locationPermission:t}),wx.setStorageSync("locationPermission",t)},fail:function(a){b("getSetting fail",a),e.setData({locationPermission:!1}),wx.setStorageSync("locationPermission",!1)}})},checkPickExpiration:function(){var e=this;return n(t.default.mark((function a(){var n,r,i,o;return t.default.wrap((function(a){for(;;)switch(a.prev=a.next){case 0:return a.prev=0,a.next=3,c.tms.getConfig("/mycar/index/mark/etc");case 3:n=a.sent,r=n.pickExpiration||"2023-09-26 00:00:00",wx.setStorageSync("pickExpiration",r),i=(new Date).getTime(),o=new Date(r).getTime(),e.setData({isPickExpiration:i>o}),a.next=14;break;case 11:a.prev=11,a.t0=a.catch(0),b(err);case 14:case"end":return a.stop()}}),a,null,[[0,11]])})))()},closeModal:function(){this.setData({showModal:!1})},goToValetParking:function(){this.closeModal(),this.openValetParking(!0)},openValetParking:function(){var e=wx.getStorageSync("userInfo")||{},a=this.data.options,t=a.wecarId,n=a.channelId,r=a.additionalInfo,o=(0,i.parseQueryParams)(r,";","-"),s={business:"valet-parking",event_id:"enter",userid:e.uid,type:"车机",wecar_id:t,channel_id:n,province:o.province,city:o.city};g.report2("reporter_openValetParking",s);var c="page/index/index?tab=business&comeFrom=TXCJ&wecar_id=".concat(s.wecar_id,"&type=").concat(s.type,"&channel_id=").concat(s.channel_id,"&userid=").concat(e.uid);b("openValetParking-url",c),wx.openEmbeddedMiniProgram({appId:"wxef42dcc8c8cf7bd5",path:c,success:function(e){b("service-entrance-card:onValetParkingClick success",e),g.report2("reporter_openValetParking_success",{wecarId:t,channel:channel})},fail:function(e){b("service-entrance-card:onValetParkingClick fail",e),g.report2("reporter_openValetParking_fail",{wecarId:t,channel:channel})}})},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"renderCars",type:"bind:renderCars"},{name:"updateCurrentCar",type:"bind:updateCurrentCar"},{name:"handleAmusement",type:"bind:handleAmusement"},{name:"goToQudiange",type:"catch:tap"},{name:"onTabChange",type:"bind:change"},{name:"renderBg",type:"bind:load"},{name:"closeModal",type:"bind:close"},{name:"goToValetParking",type:"catch:tap"},{name:"onAgree",type:"bind:agree"}]});
},{isPage:true,isComponent:true,currentFile:'modules/car/index/index.js'});require("modules/car/index/index.js");