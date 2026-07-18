$gwx97_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_73 || [];
function gz$gwx97_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'dateNextHandler'])
Z([3,'datePreviewHandler'])
Z([3,'selectDateHanler'])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customDay']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customTip']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'day']])
Z([[6],[[7],[3,'currentDate']],[3,'isDisablePre']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFirstShowEmpty']],[[2,'!'],[[7],[3,'isLoaded']]]],[[2,'==='],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]]])
Z([3,'backToIndexHandler'])
Z([[7],[3,'currentSearch']])
Z([[7],[3,'noDataTime']])
Z([[2,'>'],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]])
Z([3,'clickTrainCodeHandler'])
Z([[7],[3,'isLoaded']])
Z([[7],[3,'qiangpiaoStatus']])
Z([[7],[3,'screen']])
Z([[7],[3,'tipsInfo']])
Z([[7],[3,'traincodes']])
Z([[7],[3,'yupiaoThreshold']])
Z(z[12])
Z([3,'screenHandler'])
Z([3,'selectGCDHandler'])
Z([3,'selectStartHandler'])
Z([3,'selectTimeHandler'])
Z(z[16])
Z([3,'confirmFilterHandler'])
Z([3,'resetFilterHandler'])
Z(z[21])
Z([3,'selectFilterHandler'])
Z(z[16])
Z(z[14])
Z([3,'zan-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_73=true;
var x=['./train/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_73_1()
var xIP=_n('view')
_rz(z,xIP,'class',0,e,s,gg)
var hMP=_mz(z,'switch-date',['bind:dateNextHandler',1,'bind:datePreviewHandler',1,'bind:selectDateHanler',2,'customDay',3,'customTip',4,'day',5,'isDisablePre',6],[],e,s,gg)
_(xIP,hMP)
var oJP=_v()
_(xIP,oJP)
if(_oz(z,8,e,s,gg)){oJP.wxVkey=1
var oNP=_mz(z,'no-data',['bind:backToIndexHandler',9,'currentSearch',1,'noDataTime',2],[],e,s,gg)
_(oJP,oNP)
}
var fKP=_v()
_(xIP,fKP)
if(_oz(z,12,e,s,gg)){fKP.wxVkey=1
var cOP=_mz(z,'list',['bind:clickTrainCodeHandler',13,'isLoaded',1,'qiangpiaoStatus',2,'screen',3,'tipsInfo',4,'traincodes',5,'yupiaoThreshold',6],[],e,s,gg)
_(fKP,cOP)
}
var cLP=_v()
_(xIP,cLP)
if(_oz(z,20,e,s,gg)){cLP.wxVkey=1
var oPP=_mz(z,'screen-type',['bind:screenHandler',21,'bind:selectGCDHandler',1,'bind:selectStartHandler',2,'bind:selectTimeHandler',3,'screen',4],[],e,s,gg)
_(cLP,oPP)
}
var lQP=_mz(z,'screen-select',['bind:confirmFilterHandler',26,'bind:resetFilterHandler',1,'bind:screenHandler',2,'bind:selectFilterHandler',3,'screen',4],[],e,s,gg)
_(xIP,lQP)
var aRP=_n('loading')
_rz(z,aRP,'isLoaded',31,e,s,gg)
_(xIP,aRP)
var tSP=_n('zan-dialog')
_rz(z,tSP,'id',32,e,s,gg)
_(xIP,tSP)
oJP.wxXCkey=1
oJP.wxXCkey=3
fKP.wxXCkey=1
fKP.wxXCkey=3
cLP.wxXCkey=1
cLP.wxXCkey=3
_(r,xIP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/index.wxml'] = [$gwx97_XC_73, './train/pages/list/index.wxml'];else __wxAppCode__['train/pages/list/index.wxml'] = $gwx97_XC_73( './train/pages/list/index.wxml' );
	;__wxRoute = "train/pages/list/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/list/index.js";define("train/pages/list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("./list-api")),s=e(require("./list-filter")),i=e(require("../../common/switches")),o=e(require("../../common/utils")),c=e(require("../../common/storage")),d=e(require("./js/switch-date")),l=e(require("./js/list")),u=e(require("../../common/lx")),f=require("../../common/navigate"),h=e(require("../../utils/owlPage")),m=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),p=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,D=getApp(),_=null;(0,h.default)(Object.assign({data:{rawTraincodes:[],traincodes:[],hasGD:!1,isFirstShowEmpty:!0,isLoaded:!0,yupiaoThreshold:20,noDataTime:3,currentSearch:{},screen:{isShowScreen:!1,isScreen:!1,screenCount:0,isResetDisable:!0,filter:s.default.multiData,isGCD:!1,sortType:0},query:{},switchData:{},currentDate:{startDate:{}},isFromSearchPage:!1,isPageShow:!1,qiangpiaoStatus:!1,tipsInfo:{},isStudent:!1},getOptionSearchData:function(e){return r(t().mark((function r(){var s,i,o,c,d,l,u,f,h,m;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.scene){t.next=15;break}return t.prev=1,s=e.scene.split("*"),i=a(s,4),o=i[0],c=i[1],d=i[2],l=i[3],t.next=5,n.default.getStationNames([o,c]);case 5:return u=t.sent,f=a(u,2),h=f[0],m=f[1],t.abrupt("return",{from_station_telecode:o,to_station_telecode:c,start_date:d,train_type:l,from_station_name:h,to_station_name:m});case 12:return t.prev=12,t.t0=t.catch(1),t.abrupt("return",null);case 15:if(!(e&&e.from_station_name&&e.from_station_telecode&&e.to_station_name&&e.to_station_telecode&&e.start_date&&e.trainType)){t.next=17;break}return t.abrupt("return",{from_station_name:decodeURIComponent(e.from_station_name),from_station_telecode:e.from_station_telecode,to_station_name:decodeURIComponent(e.to_station_name),to_station_telecode:e.to_station_telecode,start_date:e.start_date,train_type:e.trainType});case 17:return t.abrupt("return",null);case 18:case"end":return t.stop()}}),r,null,[[1,12]])})))()},onLoad:function(e){var a=this;return r(t().mark((function r(){var n,s,d;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.getOptionSearchData(e);case 2:n=t.sent,s="true"===e.isStudent,d={},n?(c.default.set("date.train",{date:new Date(n.start_date).getTime(),dateStr:n.start_date,price:""}),c.default.set("/train/current-search",n),d=n):d=m.getStorageSync("/train/current-search")||{},a.setData({query:e,currentSearch:d,currentDate:{startDate:o.default.dateCustomFormat(d.start_date)},screen:Object.assign(a.data.screen,{isGCD:"1"===e.trainType}),isStudent:s}),m.setNavigationBarTitle({title:"".concat(d.from_station_name," ⇀ ").concat(d.to_station_name).concat(s?"(学生票)":"")}),i.default.get().then((function(t){a.setData({isFromSearchPage:"search"===e.pagefrom,switchData:t,qiangpiaoStatus:t.qiangpiao.qiangpiaoStatus,yupiaoThreshold:t.yupiaoThreshold>0?t.yupiaoThreshold:20}),a.initData(),a.initCurrentDate()})),u.default.pageView("c_nxoepf83");case 10:case"end":return t.stop()}}),r)})))()},onPullDownRefresh:function(){m.stopPullDownRefresh(),this.initData()},onShow:function(){this.data.isPageShow&&this.updateStartDate(),this.setData({isPageShow:!0})},onUnload:function(){_&&clearInterval(_)},initData:function(){var e=this,t=this.data.currentSearch,a={from_station_telecode:t.from_station_telecode,to_station_telecode:t.to_station_telecode,yupiaoThreshold:this.data.switchData.yupiaoThreshold,start_date:this.data.currentDate.startDate.customDay,isStudentBuying:!1,ci:1};return this.setData({isLoaded:!0}),n.default.getData(a,{qiangpiaoStatus:this.data.qiangpiaoStatus,isStudent:this.data.isStudent}).then((function(t){var a=t.traincodes,r=t.hasGD,n=t.stations,i=t.tipsInfo,o=m.getStorageSync("/train/current-search");if(o){var d=a&&a[0]&&a[0].trainDate;d&&(Object.assign(o,{start_date:d}),c.default.set("/train/current-search",o))}if(e.data.screen.filter[2].data=n,e.data.rawTraincodes=[].concat(a),e.data.screen.isGCD&&a.length>0){var l=!0;e.data.screen.isResetDisable=!1,0===s.default.sort(e.data).length?(1===a.length&&0===a[0].status.code&&e.data.isFromSearchPage||m.showToast({title:o.from_station_name+"到"+o.to_station_name+"没有高铁动车, 为您推荐普通车次。",icon:"none"}),l=!1):e.data.screen.isScreen=!0,l&&(e.setData({screen:Object.assign(e.data.screen,{isGCD:!1})}),e.selectGCDHandler())}var u=0;e.data.screen.filter.forEach((function(e){e.data.forEach((function(e){e.selected=e.tempSelected,e.selected&&u++}))})),e.setData({traincodes:s.default.sort(e.data),rawTraincodes:a,hasGD:r,isLoaded:!1,screen:Object.assign(e.data.screen,{filter:e.data.screen.filter,screenCount:u}),tipsInfo:i}),1===a.length&&0===a[0].status.code&&e.data.isFromSearchPage?e.gotoBuyPage(a[0],!0,e.data.isStudent):0===a.length&&e.data.isFirstShowEmpty?e.countdown():e.setData({isFirstShowEmpty:!1,isFromSearchPage:!1})})).catch((function(){}))},countdown:function(){var e=this;_&&(clearInterval(_),_=null),_=setInterval((function(){var t=e.data.noDataTime;0===t?(clearInterval(_),e.backToIndexHandler()):e.setData({noDataTime:--t})}),1e3)},backToIndexHandler:function(){m.navigateBack({delta:1})},screenHandler:function(){var e=this.data.screen;e.isShowScreen||u.default.moduleClick("b_8v13e9fm"),e.isShowScreen=!e.isShowScreen;var t=!0;e.filter.forEach((function(e){e.data.forEach((function(e){e.tempSelected=e.selected,e.selected&&(t=!1)}))})),e.isResetDisable=t,this.setData({screen:e})},selectStartHandler:function(){u.default.moduleClick("b_5art1d8w");var e=this.data.screen;0!==e.sortType&&1!==e.sortType?e.sortType=0:e.sortType=0===e.sortType?1:0;var t=s.default.sort(this.data);this.setData({screen:e,traincodes:t})},selectTimeHandler:function(){u.default.moduleClick("b_e320b8wf");var e=this.data.screen;2!==e.sortType&&3!==e.sortType?e.sortType=2:e.sortType=2===e.sortType?3:2;var t=s.default.sort(this.data);this.setData({traincodes:t,screen:e})},selectGCDHandler:function(){var e=this.data.screen,t=e.filter.map((function(t){var a=t;if("trainType"===t.type){var r=t.data.map((function(t){var a=t;return"高铁"!==t.label&&"动车"!==t.label||(a.selected=!e.isGCD,a.tempSelected=!e.isGCD),a}));a.data=r}return a}));e.isGCD=!e.isGCD,e.filter=t;var a=0;e.filter.forEach((function(e){e.data.forEach((function(e){e.selected=e.tempSelected,e.selected&&a++}))})),e.screenCount=a,this.setData({screen:e});var r=s.default.sort(this.data);0===r.length&&(m.showToast({title:"无符合条件的车次，已为您展示全部结果",icon:"none"}),this.resetFilter(),r=s.default.sort(this.data)),this.setData({traincodes:r})},confirmFilterHandler:function(){var e=[],t=this.data.screen,a=0,r=!1;t.filter.forEach((function(e){e.data.forEach((function(e){e.selected=e.tempSelected,e.selected&&a++,r||"高铁"!==e.label&&"动车"!==e.label||!e.selected||(r=!0)}))})),t.isScreen=a>0,t.screenCount=a,t.isGCD=r,this.setData({screen:t}),0===(e=s.default.sort(this.data)).length&&(m.showToast({title:"无符合条件的车次，已为您展示全部结果",icon:"none"}),this.resetFilter(),e=s.default.sort(this.data)),this.setData({traincodes:e}),this.screenHandler()},resetFilterHandler:function(){var e=this.data.screen;e.isResetDisable=!0,e.filter.forEach((function(e){e.data.forEach((function(e){e.tempSelected=!1}))})),this.setData({screen:e})},gotoBuyPage:function(e,t,a){this.saveCurrentTrip(e),D.login().then((function(){(0,f.goToPageBuy)({isOneTrip:t,isStudent:a})}))},selectDateHanler:function(){u.default.moduleClick("b_i0ua3w5g");var e=this.data.currentDate.startDate.customDay,t=this.data.switchData.calendar&&this.data.switchData.calendar.calendarDay+1;(0,f.goToPageCalendar)({channel:"train",range:t,date:e})},selectFilterHandler:function(e){var t=e.detail,a=this.data.screen,r=a.filter,n=r[t.parent].data[t.index].tempSelected;r[t.parent].data[t.index].tempSelected=!n;var s=r.filter((function(e){return e.data.filter((function(e){return e.tempSelected})).length>0}));switch(a.isResetDisable=0===s.length,this.setData({screen:a}),t.parent){case 0:u.default.moduleClick("b_4akcrar5");break;case 1:u.default.moduleClick("b_fbogsmtb");break;default:u.default.moduleClick("b_ma3v2s5s")}},resetFilter:function(){var e=this.data.screen;e.isScreen=!1,e.isResetDisable=!0,e.filter.forEach((function(e){e.data.forEach((function(e){e.tempSelected=!1,e.selected=!1}))})),e.isGCD=!1,e.screenCount=0,this.setData({screen:e})}},d.default,l.default),p);
},{isPage:true,isComponent:true,currentFile:'train/pages/list/index.js'});require("train/pages/list/index.js");