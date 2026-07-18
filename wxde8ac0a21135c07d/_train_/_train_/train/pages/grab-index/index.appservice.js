$gwx97_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_42 || [];
function gz$gwx97_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'banner'])
Z([3,'https://p0.meituan.net/travelcube/8df419cfa3dea37cfe1874552226383a48748.png'])
Z([3,'info-card'])
Z([3,'exchangeStationHandler'])
Z([3,'selectStationHandler'])
Z([[7],[3,'stations']])
Z([3,'selectDateHandler'])
Z([3,'出发日期'])
Z([[6],[[7],[3,'setOutDate']],[3,'day']])
Z([3,'selectTrainHandler'])
Z([3,'抢票车次'])
Z([[7],[3,'selectedTrainCodes']])
Z([3,'selectSeatHandler'])
Z([3,'抢票坐席'])
Z([[7],[3,'adultSeatsSelected']])
Z([[7],[3,'studentSeatsSelected']])
Z([[2,'||'],[[7],[3,'grabTicketSuccessRate']],[[7],[3,'endTime']]])
Z([3,'grabticket-info'])
Z([[2,'&&'],[[7],[3,'grabTicketSuccessRate']],[[2,'>'],[[6],[[7],[3,'seatsSelected']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'endTime']],[[2,'>'],[[6],[[7],[3,'selectedTrainCodes']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_42=true;
var x=['./train/pages/grab-index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_42_1()
var bGI=_n('view')
_rz(z,bGI,'class',0,e,s,gg)
var oHI=_mz(z,'image',['class',1,'src',1],[],e,s,gg)
_(bGI,oHI)
var xII=_n('view')
_rz(z,xII,'class',3,e,s,gg)
var fKI=_mz(z,'select-station',['bind:exchangeStationHandler',4,'bind:selectStationHandler',1,'stations',2],[],e,s,gg)
_(xII,fKI)
var cLI=_mz(z,'item-card',['bind:selectItemHandler',7,'label',1,'list',2],[],e,s,gg)
_(xII,cLI)
var hMI=_mz(z,'item-card',['bind:selectItemHandler',10,'label',1,'list',2],[],e,s,gg)
_(xII,hMI)
var oNI=_mz(z,'item-card',['bind:selectItemHandler',13,'label',1,'list',2,'studentList',3],[],e,s,gg)
_(xII,oNI)
var oJI=_v()
_(xII,oJI)
if(_oz(z,17,e,s,gg)){oJI.wxVkey=1
var cOI=_n('view')
_rz(z,cOI,'class',18,e,s,gg)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,19,e,s,gg)){oPI.wxVkey=1
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,20,e,s,gg)){lQI.wxVkey=1
}
oPI.wxXCkey=1
lQI.wxXCkey=1
_(oJI,cOI)
}
oJI.wxXCkey=1
_(bGI,xII)
_(r,bGI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/index.wxml'] = [$gwx97_XC_42, './train/pages/grab-index/index.wxml'];else __wxAppCode__['train/pages/grab-index/index.wxml'] = $gwx97_XC_42( './train/pages/grab-index/index.wxml' );
	;__wxRoute = "train/pages/grab-index/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/grab-index/index.js";define("train/pages/grab-index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../common/request"),a=t(require("../../common/storage")),n=t(require("../../common/switches")),s=(require("../../config/ads"),require("./ad"),t(require("../../common/lx"))),i=t(require("../../../npm/date-fns/format/index.js")),o=require("../../common/types"),r=t(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),d=require("../../common/navigate"),S=t(require("../../utils/owlPage")),E=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),c=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,u=getApp();(0,S.default)({data:{stations:{from:{},to:{}},setOutDate:{day:[],selectDates:[]},selectedTrains:[],selectedTrainCodes:[],seatsSelected:[],studentSeatsSelected:[],adultSeatsSelected:[],grabTicketSuccessRate:0,endTime:"",calendar:{},traceId:"",tracePopData:{},studentSeat:[],isStudent:!1},onLoad:function(t){var s=this,i=t.fromName,r=t.fromStationTelecode,d=t.toName,S=t.toStationTelecode,E=t.trainCode,c=void 0===E?"":E,u=t.seatType,l=void 0===u?"":u,T=t.startDates,f=void 0===T?"":T,D=t.traceId,_=void 0===D?"":D,g=t.isStudent,h=void 0===g?"":g,m=void 0;if(i&&d){var I=f?f.split(","):[],N={from:{name:i,code:r},to:{name:d,code:S}};m=N,a.default.set(o.INDEX_STORE.CITY_TRAIN,N),a.default.set(o.INDEX_STORE.OLD_CITY,N),a.default.set(o.INDEX_STORE.SELECTED_DATES,I),a.default.set(o.INDEX_STORE.OLD_SELECTED_DATES,I),a.default.remove(o.INDEX_STORE.ALL_SELECT_TYPES),a.default.remove(o.INDEX_STORE.SELECTED_TRAIN_LIST)}else if(a.default.get(o.INDEX_STORE.HOME_CITY_TRAIN)){var p=a.default.get(o.INDEX_STORE.HOME_CITY_TRAIN),R={name:p.fromCity&&p.fromCity.cityName,code:p.fromCity&&p.fromCity.cityCode},C={name:p.toCity&&p.toCity.cityName,code:p.toCity&&p.toCity.cityCode};m={from:R,to:C},a.default.set(o.INDEX_STORE.CITY_TRAIN,{from:R,to:C})}this.setData(Object.assign({traceId:_,isStudent:"true"===h},m?{stations:m}:{}));var O=f&&f.replace(/-/g,"")||"";e.trainNetWork.post("/qiangpiao/trainMessageV2",{start_dates:O,from_station_telecode:r||"",to_station_telecode:S||""}).then((function(t){t.tracePopData&&s.setData({tracePopData:t.tracePopData})})).catch((function(){})),a.default.set(o.INDEX_STORE.SELECTED_TRAIN_LIST,""),a.default.set(o.INDEX_STORE.SELECTED_SEATS,""),this.clearTrainSelected(),n.default.get().then((function(t){var e=t.calendar,n=s.getDate(e),i=t.studentSeat||[];console.log("switches-studentSeat",i,t),s.setData({studentSeat:i}),c&&s.getTrain(n).then((function(t){if(t){var n=t.trainList.find((function(t){return t.fromStationTelecode===r&&t.trainCode===c&&t.toStationTelecode===S}));if(n){var d=[n],E=l.split(",")||[],u=n.seats.filter((function(t){return E.find((function(e){return e===t.seatTypeName}))})).map((function(t){return-1!==i.indexOf(t.seatTypeName)?t.supportStudent=!0:t.supportStudent=!1,t}));a.default.set(o.INDEX_STORE.SELECTED_TRAIN_LIST,d),a.default.set(o.INDEX_STORE.OLD_SELECTED_TRAIN_LIST,d),a.default.set(o.INDEX_STORE.SELECTED_SEATS,u),a.default.set(o.INDEX_STORE.OLD_SELECTED_SEATS,u),s.setData({selectedTrains:d,selectedTrainCodes:Array.from(new Set(d.map((function(t){return t.trainCode}))).values()),seatsSelected:s.getSeatsString(u),studentSeatsSelected:s.getStudentSeatsString(u),adultSeatsSelected:s.getAdultSeatsString(u),endTime:s.updateTerminationTime(d)}),s.getSuccessRate(d,u,e)}}}))}))},onShow:function(){var t=this;s.default.pageView("c_s4vy98ar",{},{category:"traffic"});var e=a.default.get(o.INDEX_STORE.CITY_TRAIN);e&&this.setData({stations:Object.assign(this.data.stations,e.from&&e.from.name?{from:e.from}:{},e.to&&e.to.name?{to:e.to}:{})}),n.default.get().then((function(e){var n=e.studentSeat||[],s=a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[];t.getDate(e.calendar),t.setData({calendar:e.calendar,selectedTrains:s,selectedTrainCodes:Array.from(new Set(s.map((function(t){return t.trainCode}))).values()),seatsSelected:t.getSeatsString(a.default.get(o.INDEX_STORE.SELECTED_SEATS)),studentSeatsSelected:t.getStudentSeatsString(a.default.get(o.INDEX_STORE.SELECTED_SEATS)),adultSeatsSelected:t.getAdultSeatsString(a.default.get(o.INDEX_STORE.SELECTED_SEATS)),studentSeat:n}),t.diffData(o.INDEX_STORE.OLD_CITY,o.INDEX_STORE.CITY_TRAIN),t.diffData(o.INDEX_STORE.OLD_SELECTED_DATES,o.INDEX_STORE.SELECTED_DATES),t.diffData(o.INDEX_STORE.OLD_SELECTED_TRAIN_LIST,o.INDEX_STORE.SELECTED_TRAIN_LIST),t.diffData(o.INDEX_STORE.OLD_SELECTED_SEATS,o.INDEX_STORE.SELECTED_SEATS)}))},diffData:function(t,e){var n=a.default.get(t),s=a.default.get(e);if(!n||JSON.stringify(n)!==JSON.stringify(s))if(a.default.set(t,s),e===o.INDEX_STORE.SELECTED_SEATS){var i=a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[],r=a.default.get(o.INDEX_STORE.SELECTED_SEATS);this.getSuccessRate(i,r,this.data.calendar)}else e===o.INDEX_STORE.SELECTED_TRAIN_LIST?(this.clearSeatsSelected(),this.setData({endTime:this.updateTerminationTime(a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[])})):e!==o.INDEX_STORE.CITY_TRAIN&&e!==o.INDEX_STORE.SELECTED_DATES||this.clearTrainSelected()},clearTrainSelected:function(){this.setData({selectedTrains:[],selectedTrainCodes:[],endTime:""}),a.default.set(o.INDEX_STORE.SELECTED_TRAIN_LIST,""),this.clearSeatsSelected()},clearSeatsSelected:function(){this.setData({seatsSelected:[],studentSeatsSelected:[],adultSeatsSelected:[]}),a.default.set(o.INDEX_STORE.SELECTED_SEATS,"")},getDate:function(t){var e=this.getSelectDates(t);return this.setData({calendar:t,setOutDate:{day:this.getDateString(e),selectDates:e}}),e},getSelectDates:function(t){var e=a.default.get(o.INDEX_STORE.SELECTED_DATES),n=t.calendarDay,s=t.yuShouDay,d=void 0===s?0:s;if(e){var S=(0,i.default)(new Date,"YYYY-MM-DD"),E=[];e.forEach((function(t){var e=(0,r.default)(t,S);e>=0&&e<=n+d&&E.push(t)})),e=E}return e&&0!==e.length||(e=[(0,i.default)(new Date,"YYYY-MM-DD")]),a.default.set(o.INDEX_STORE.SELECTED_DATES,e),e},getDateString:function(t){return t&&t.length>0?t.map((function(t){var e=t.split("-");return e[1]+"月"+e[2]+"日"})):[]},getTrain:function(t){var a=[];return(t&&t.length?t:[(0,i.default)(new Date,"YYYY-MM-DD")]).forEach((function(t){a.push(t.replace(/-/g,""))})),e.trainNetWork.post("/qiangpiao/show/trainMsg",{from_station_telecode:this.data.stations.from.code,to_station_telecode:this.data.stations.to.code,start_dates:JSON.stringify(a.splice(a.length-1,1)),optionalDates:JSON.stringify(a),isStudent:this.data.isStudent},{showBusinessError:!1}).catch((function(){}))},getSeatsString:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];return t&&t.length>0?t.map((function(t){return t.seatTypeName})):[]},getStudentSeatsString:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],e=[];return this.data.isStudent&&t&&t.length>0&&t.forEach((function(t){t.supportStudent&&e.push(t.seatTypeName)})),e},getAdultSeatsString:function(){var t=this,e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],a=[];return e&&e.length>0&&e.forEach((function(e){t.data.isStudent&&e.supportStudent||a.push(e.seatTypeName)})),a},getSuccessRate:function(t,a,n){var s=this,i=[],o=[],r=[];a&&t&&a.length>0&&t.length>0&&(this.getSelectDates(n).forEach((function(t){i.push(t.replace(/-/g,""))})),r=t.map((function(t){return t.trainCode})),o=a.map((function(t){return t.seatTypeName})),e.trainNetWork.post("/qiangpiao/getSuccessRate",{start_dates:i,seatTypes:o,optionalDates:[],from_station_telecode:this.data.stations.from.code,to_station_telecode:this.data.stations.to.code,trainCodes:r}).then((function(t){return s.setData({grabTicketSuccessRate:t.successRate||0})})).catch((function(){})))},updateTerminationTime:function(t){var e=a.default.get(o.INDEX_STORE.SELECTED_DATES);if(t&&t.length>0){var n=t[t.length-1].startTime,s=e[e.length-1].split("-"),i=Number(n.split(":")[0]),r=Number(n.split(":")[1]),d=new Date(s[0],s[1]-1,s[2],i,r-25);return this.toDouble(d.getMonth()+1)+"月"+this.toDouble(d.getDate())+"日 "+this.toDouble(d.getHours())+":"+this.toDouble(d.getMinutes())}return""},toDouble:function(t){return t<10?"0"+t:t},stationsValidate:function(t){var e=!1,a=t.from,n=t.to;return a.code?n.code?"三亚"!==a.name&&"海口东"!==a.name&&a.code===n.code?E.showToast({title:"出发和到达城市不能相同",icon:"none"}):this.data.setOutDate.selectDates&&0!==this.data.setOutDate.selectDates.length?e=!0:E.showToast({title:"请选择出发日期",icon:"none"}):E.showToast({title:"请选择到达城市",icon:"none"}):E.showToast({title:"请选择出发城市",icon:"none"}),e},trainCodeValidate:function(){var t=!1;return this.data.selectedTrainCodes.length?t=!0:E.showToast({title:"请选择车次",icon:"none"}),t},selectStationHandler:function(t){a.default.set(o.INDEX_STORE.CITY_TRAIN,this.data.stations||{from:{},to:{}});var e=t.detail.type;(0,d.goToPageTrafficCity)({channel:"train",type:e})},exchangeStationHandler:function(){var t={from:this.data.stations.to,to:this.data.stations.from};this.setData({stations:t}),a.default.set(o.INDEX_STORE.CITY_TRAIN,t),this.clearTrainSelected(),this.diffData(o.INDEX_STORE.OLD_CITY,o.INDEX_STORE.CITY_TRAIN)},selectDateHandler:function(){var t=this.data.calendar.calendarDay||60;(0,d.goToPageCalendar)({channel:"train-grabticket",range:t+1,grabDates:(this.data.setOutDate.selectDates||[]).join(",")})},onShareAppMessage:function(){return{title:"美团抢票",path:"/train/pages/grab-index/index?pagesource=sharePageIndex",imageUrl:"https://img.meituan.net/codeman/19665fcea340096c286f769f50aa566252810.png"}},selectTrainHandler:function(){if(this.stationsValidate(this.data.stations)){s.default.moduleClick("b_rwvn1r3z");var t=a.default.get(o.INDEX_STORE.CITY_TRAIN),e=t&&t.from||"",n=t&&t.to||"",r=[],S=a.default.get(o.INDEX_STORE.SELECTED_DATES);S&&Array.isArray(S)&&(S||[]).forEach((function(t){r.push(t.replace(/-/g,""))}));var E=r.splice(r.length-1,1),c=E&&E.length?JSON.stringify(E):JSON.stringify([(0,i.default)(new Date,"YYYY-MM-DD")]);(0,d.goToPageGrabSelectTrain)({fromStationTelecode:e?e.code:"",toStationTelecode:n?n.code:"",startDates:c,optionalDates:JSON.stringify(r),selectedTrains:JSON.stringify(this.data.selectedTrains),isStudent:this.data.isStudent})}},selectSeatHandler:function(){var t=this;if(this.trainCodeValidate()){s.default.moduleClick("b_ko9cxt4e");var e=a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[],n={};e.forEach((function(t){t.seats.forEach((function(t){var e=t.seatPrice,a=t.seatTypeName;e&&a&&((!n[a]||e>n[a].seatPrice)&&(n[a]=t),t.isChecked=!1)}))}));var i=Object.keys(n).map((function(t){return n[t]})).sort((function(t,e){return t.seatPrice-e.seatPrice}));i.map((function(e){return-1!==t.data.studentSeat.indexOf(e.seatTypeName)?e.supportStudent=!0:e.supportStudent=!1,e})),a.default.set(o.INDEX_STORE.ALL_SELECT_TYPES,i),(0,d.goToPageGrabSelectSeat)({seats:this.data.seatsSelected,isStudent:this.data.isStudent})}},seatsValidate:function(){var t=!1;return this.data.seatsSelected.length?t=!0:E.showToast({title:"请选择坐席",icon:"none"}),t},next:function(){var t=this;if(this.stationsValidate(this.data.stations)&&this.trainCodeValidate()&&this.seatsValidate()){var e=a.default.get(o.INDEX_STORE.SELECTED_DATES);u.accountSDK.silentLogin().then((function(n){var i={fromStationName:t.data.stations.from.name,fromStationTelecode:t.data.stations.from.code,toStationName:t.data.stations.to.name,toStationTelecode:t.data.stations.to.code,startDates:e.splice(e.length-1,1),optionalDates:e,seatType:a.default.get(o.INDEX_STORE.SELECTED_SEATS),trainCodes:a.default.get(o.INDEX_STORE.SELECTED_TRAIN_LIST)||[],traceId:t.data.traceId||"",isStudent:t.data.isStudent};n&&(s.default.moduleClick("b_n1xb8rkq"),(0,d.goToPageGrabSubmit)({q:JSON.stringify(i)}))}))}}},c);
},{isPage:true,isComponent:true,currentFile:'train/pages/grab-index/index.js'});require("train/pages/grab-index/index.js");