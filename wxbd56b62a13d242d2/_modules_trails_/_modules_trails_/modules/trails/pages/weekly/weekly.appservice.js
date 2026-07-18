$gwx17_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx17_XC_49 || [];
function gz$gwx17_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx17_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx17_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx17_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'transparent'])
Z([1,true])
Z([3,'position: absolute;'])
Z([3,'white'])
Z([3,'onReportPageTouch'])
Z([3,'container'])
Z([[7],[3,'eachrtsShow']])
Z([[2,'&&'],[[7],[3,'ec']],[[7],[3,'eachrtsShow']]])
Z([3,'mychart-bar'])
Z([3,'canvas-echarts'])
Z([[7],[3,'ec']])
Z([3,'mychart-dom-bar'])
})(__WXML_GLOBAL__.ops_cached.$gwx17_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx17_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx17_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx17_XC_49=true;
var x=['./modules/trails/pages/weekly/weekly.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx17_XC_49_1()
var a6P=_mz(z,'tms-navbar',['backgroundColor',0,'enableHomeNav',1,'style',1,'styleName',2],[],e,s,gg)
_(r,a6P)
var t7P=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var e8P=_v()
_(t7P,e8P)
if(_oz(z,6,e,s,gg)){e8P.wxVkey=1
var b9P=_v()
_(e8P,b9P)
if(_oz(z,7,e,s,gg)){b9P.wxVkey=1
var o0P=_mz(z,'ec-canvas',['canvasId',8,'class',1,'ec',2,'id',3],[],e,s,gg)
_(b9P,o0P)
}
b9P.wxXCkey=1
b9P.wxXCkey=3
}
e8P.wxXCkey=1
e8P.wxXCkey=3
_(r,t7P)
var xAQ=_n('protocol-modal')
_(r,xAQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx17_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx17_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/trails/pages/weekly/weekly.wxml'] = [$gwx17_XC_49, './modules/trails/pages/weekly/weekly.wxml'];else __wxAppCode__['modules/trails/pages/weekly/weekly.wxml'] = $gwx17_XC_49( './modules/trails/pages/weekly/weekly.wxml' );
	;__wxRoute = "modules/trails/pages/weekly/weekly";__wxRouteBegin = true;__wxAppCurrentFile__="modules/trails/pages/weekly/weekly.js";define("modules/trails/pages/weekly/weekly.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=u(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=u(require("../../TrailsModel")),n=function(e){if(e&&e.__esModule)return e;if(null===e||"object"!=typeof e&&"function"!=typeof e)return{default:e};var t=s();if(t&&t.has(e))return t.get(e);var a={},r=Object.defineProperty&&Object.getOwnPropertyDescriptor;for(var n in e)if(Object.prototype.hasOwnProperty.call(e,n)){var i=r?Object.getOwnPropertyDescriptor(e,n):null;i&&(i.get||i.set)?Object.defineProperty(a,n,i):a[n]=e[n]}a.default=e,t&&t.set(e,a);return a}(require("@tencent/ec-canvas/echarts")),i=u(require("./chartOptionCfg")),c=require("../../utils"),o=u(require("../../weeklyentrance"));function s(){if("function"!=typeof WeakMap)return null;var e=new WeakMap;return s=function(){return e},e}function u(e){return e&&e.__esModule?e:{default:e}}var l=!1,d=function(e){return 0===e?0:(e/1e3).toFixed(1)};Page({data:{subkey:r.default.getMapKey(),scale:16,layerstyle:2,startLongitude:116.39796,startLatitude:39.900105,polyline:[{points:[],width:5,color:"#6FF2FC"}],summaryDetail:[],highLightDetail:[],detail:[],ec:{onInit:function(e,t,a,r){var c=n.init(e,null,{width:t,height:a,devicePixelRatio:r,drakMode:!0});return e.setChart(c),c.setOption(i.default.getOptionCfg()),c}},title:"爱车陪伴你的本周出行",cycle:"",from:"",headUrl:"",wecarId:"",eachrtsShow:!1,followStatus:!1},options:{},onLoad:function(e){this.options=e,this.queryTrailSetting()},onShow:function(){var e=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,e.getBasicinfo();case 3:return t.next=5,r.default.getPubFollowStatus().then((function(t){return e.setData({followStatus:t})}));case 5:t.next=10;break;case 7:t.prev=7,t.t0=t.catch(0),wx.showToast({title:"加载失败",icon:"none"});case 10:r.default.reportEvt({wecarId:e.data.wecarId,evtType:"E027",from:e.options.from});case 11:case"end":return t.stop()}}),a,null,[[0,7]])})))()},getBasicinfo:function(){var n=this;return a(t.default.mark((function a(){var i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,wx.showLoading({title:"",mask:!0}),t.next=4,Promise.all([r.default.getCurCar(n.options.wecarId),r.default.queryUserinfo()]).then((function(t){var a=e(t,2),r=a[0],i=a[1],c=r.wecarId,o=i||"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png";n.setData({headUrl:o,wecarId:c})}));case 4:return t.next=6,n.queryWeeklySubscribe();case 6:return t.next=8,n.renderWeeklyData();case 8:t.next=15;break;case 10:t.prev=10,t.t0=t.catch(0),i=n.data.headImgUrl||"https://3gimg.qq.com/pcmap/tx_mycar/icon/avatar.png",n.setData({headUrl:i}),wx.hideLoading();case 15:case"end":return t.stop()}}),a,null,[[0,10]])})))()},queryWeeklySubscribe:function(){var e=this;r.default.queryWeeklySubscribe(this.data.wecarId).then((function(t){if(t){var a=t.status;e.setData({subscribeStatus:a})}}))},renderWeeklyData:function(){var e=this;return a(t.default.mark((function a(){var n,c,s,u,l,h;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,r.default.getWeeklyDetail(e.data.wecarId,!0).then((function(t){return e.setData({detail:t})}));case 2:n=[],e.data.detail.dayTripDistance?e.data.detail.dayTripDistance.forEach((function(e){n.push(d(e))})):n=[0,0,0,0,0,0,0],n.unshift(""),i.default.barData=n,e.setPoints(),c=e.getTrailSummary(),s=c.slice(0,3),u=c.slice(3,c.length),l=o.default.setWeeklyTxt(e.data.detail),h=l.title,0===e.data.detail.traceDetails.length&&e.getUserLocation().then((function(t){e.setData({startLongitude:t.longitude,startLatitude:t.latitude})})),e.setData({summaryDetail:u,highLightDetail:s,cycle:"".concat(e.replaceString(e.data.detail.startDate),"-").concat(e.replaceString(e.data.detail.endDate)),eachrtsShow:!0,title:h}),wx.hideLoading();case 14:case"end":return t.stop()}}),a)})))()},setPoints:function(){var e,t=[],a=[];this.data.detail.traceDetails.forEach((function(e){var r=e,n={color:"#6FF2FC",width:"5"};n.points=e,t.push(n),a.push(r)}));var r=(e=[]).concat.apply(e,[[]].concat(a));this.setMapPadding([30,30,30,30],r),this.setData({polyline:t})},getTrailSummary:function(){var e=[],t=this.data.detail,a=d(t.totalTravelDistance);e.push({key:"distance",number:Math.round(a),unit:"km",desc:"累计行驶",grade:9});var r=0===t.totalTravelSeconds?"0":(t.totalTravelSeconds/60/60).toFixed(1);e.push({key:"totalTravelSeconds",number:r,unit:"h",desc:"累计用时",grade:8}),e.push({key:"dailyAverageDistance",number:d(t.dailyAverageDistance),unit:"km",desc:"日均里程",grade:7});var n=0===t.dailyAverageSeconds?"0":(t.dailyAverageSeconds/60/60).toFixed(1);e.push({key:"dailyAverageSeconds",number:n,unit:"h",desc:"日均用时",grade:6});var i=t.averageSpeed;return i=0===t.totalTravelSeconds?"0":Math.ceil(i),e.push({key:"averageSpeed",number:i,unit:"km/h",desc:"平均时速",redhighlight:i<=10&&i>0,greenhighlight:i>=30,grade:5}),e.push({key:"highestSpeed",number:t.highestSpeed,unit:"km/h",desc:"最高时速",redhighlight:t.highestSpeed>=130,grade:4}),e.push({key:"longestDistance",number:d(t.longestDistance),unit:"km",desc:"最长距离",grade:3}),e.push({key:"tripDay",number:t.tripDay,unit:"天",desc:"出行天数",highlight:t.tripDay<=2&&t.tripDay>0,grade:2}),e.push({key:"cityCount",number:t.cityCount,unit:"个",desc:"途经城市",highlight:t.cityCount>=2,grade:1}),e.forEach((function(e){(e.redhighlight||e.greenhighlight)&&"averageSpeed"===e.key?Object.assign(e,{grade:12}):e.redhighlight&&"highestSpeed"===e.key?Object.assign(e,{grade:13}):e.highlight&&"tripDay"===e.key?Object.assign(e,{grade:11}):e.highlight&&"cityCount"===e.key&&Object.assign(e,{grade:14})})),e.sort((0,c.compare)("grade")),e},setMapPadding:function(e,t){var a=this;0===t.length?this.setData({scale:10}):setTimeout((function(){a.getMapContext().includePoints({padding:e,points:t})}),100)},getMapContext:function(){return this.mapContext||(this.mapContext=wx.createMapContext("weeklyTrail")),this.mapContext},toSubscribe:function(){var e=this;return a(t.default.mark((function a(){var n;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.followStatus){t.next=7;break}return t.next=3,r.default.getPubOpenId();case 3:n=t.sent,r.default.toSubscribeWeekly(e.data.wecarId,n).then((function(){wx.showModal({title:"订阅成功",content:'将在每周日通过"我的车"公众号为您发送途迹周报',confirmText:"我知道了",confirmColor:"#337efe",showCancel:!1,success:function(t){t.confirm&&(e.setData({subscribeStatus:!0}),r.default.reportEvt({wecarId:e.wecarId,evtType:"E028",funcName:e.data.subscribeStatus}))}})})).catch((function(){wx.showToast({title:"订阅失败",icon:"none"})})),t.next=9;break;case 7:r.default.followThePublic(),r.default.reportEvt({wecarId:e.wecarId,evtType:"E028",funcName:"followThePublic"});case 9:case"end":return t.stop()}}),a)})))()},replaceString:function(e){var t=e.slice(e.indexOf("/")+1,e.length);return"".concat(t.replace("/","月"),"日")},cancelSubscribe:function(){var e,n=this;wx.showModal({title:"提示",content:"退订将不再接收周报推送",confirmText:"退订",confirmColor:"#337efe",showCancel:!0,success:(e=a(t.default.mark((function e(a){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:a.confirm&&r.default.cancelWeeklySubscribe(n.data.wecarId).then((function(){n.setData({subscribeStatus:!1}),r.default.reportEvt({wecarId:n.wecarId,evtType:"E029",funcName:n.data.subscribeStatus})})).catch((function(){wx.showToast({title:"退订失败",icon:"none"})}));case 1:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)})})},getUserLocation:function(){var e=this;return new Promise((function(t,a){wx.getLocation({type:"gcj02",success:t,fail:function(r){var n=(r||{}).errMsg,i=void 0===n?"":n;l||i.search(/auth [deny|denied]|authorize/)<0?a(r):(wx.showModal({title:"提示",content:"检测到您还没有授权地理位置权限，无法使用用户自身定位功能，是否去授权？",confirmText:"去开启",confirmColor:"#4875fd",success:function(n){n.confirm?e.openSetting().then((function(){t(e.getUserLocation())})).catch(a):a(r)}}),l=!0)}})}))},openSetting:function(){return new Promise((function(e,t){wx.openSetting({success:function(a){var r=a.authSetting["scope.userLocation"];r?e():t(r)},fail:t})}))},queryTrailSetting:function(){var t=this;Promise.all([r.default.queryTrailSetting(this.options.wecarId),r.default.getlatestTrail(this.options.wecarId,0)]).then((function(a){var r=e(a,2),n=r[0].cloudTripSwitch,i=r[1].traceOn;2!==n?wx.redirectTo({url:"/modules/trails/pages/unavailable/unavailable?title=途迹功能暂未开启&btnTxt=激活功能&wecarId=".concat(t.data.wecarId)}):i||wx.redirectTo({url:"/modules/trails/pages/guide/guide?showTrailBtn=true&wecarId=".concat(t.wecarId)})}))},tmsAutoReport:!0,tmsReportEvents:[{name:"toSubscribe",type:"bind:tap"},{name:"cancelSubscribe",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/trails/pages/weekly/weekly.js'});require("modules/trails/pages/weekly/weekly.js");