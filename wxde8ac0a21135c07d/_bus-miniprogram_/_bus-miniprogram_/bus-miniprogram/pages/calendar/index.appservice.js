$gwx72_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_28 || [];
function gz$gwx72_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navigateBack'])
Z([[7],[3,'headerData']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_28=true;
var x=['./bus-miniprogram/pages/calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_28_1()
var oTL=_mz(z,'custom-navigation',['bind:navigateBack',0,'headerData',1],[],e,s,gg)
_(r,oTL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/calendar/index.wxml'] = [$gwx72_XC_28, './bus-miniprogram/pages/calendar/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/calendar/index.wxml'] = $gwx72_XC_28( './bus-miniprogram/pages/calendar/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/calendar/index.js";define("bus-miniprogram/pages/calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=a(require("../../../npm/date-fns/format/index.js")),e=require("../../utils/tools"),i=a(require("../../../npm/date-fns/start_of_today/index.js")),s=a(require("../../../npm/date-fns/start_of_month/index.js")),n=a(require("../../../npm/date-fns/start_of_week/index.js")),d=a(require("../../../npm/date-fns/end_of_day/index.js")),o=a(require("../../../npm/date-fns/end_of_month/index.js")),r=a(require("../../../npm/date-fns/end_of_week/index.js")),l=a(require("../../../npm/date-fns/add_days/index.js")),u=a(require("../../../npm/date-fns/add_months/index.js")),f=a(require("../../../npm/date-fns/add_weeks/index.js")),h=a(require("../../../npm/date-fns/is_before/index.js")),p=a(require("../../../npm/date-fns/is_equal/index.js")),c=a(require("../../../npm/date-fns/is_same_day/index.js")),D=a(require("../../../npm/date-fns/is_same_month/index.js")),y=a(require("../../../npm/date-fns/is_within_range/index.js")),m=a(require("../../../npm/date-fns/difference_in_calendar_days/index.js")),v=a(require("../../../npm/date-fns/difference_in_days/index.js")),b=a(require("./calendar-api")),g=a(require("../../utils/page")),_=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("bus-miniprogram",{privacyMode:!0}),q=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;(0,g.default)({data:{navigationHeight:(0,e.getNavigationHeight)().navigationHeight,headerData:{title:"日历",theme:"rgba(247,247,247,1)",isShowLeftArrow:!0,customBack:!0,arrowUrl:"https://p1.meituan.net/travelcube/05fe9a2a852ac7485c741d91e6174d661028.png"},avaliableDispatchDays:29,avaliableReserveDays:0,avaliableDispatchDayRanges:[],startDate:"",completionMonth:!1,dayTips:[],months:[],today:"",lastVisableDay:"",dispatchDay:""},onLoad:function(a){var t=a.avaliableDispatchDays,e=void 0===t?29:t,i=a.avaliableReserveDays,s=void 0===i?0:i,n=a.avaliableDispatchDayRanges,d=void 0===n?[]:n,o=a.startDate,r=void 0===o?"":o,l=a.completionMonth,u=void 0!==l&&l;this.setData({avaliableDispatchDays:Number(e),avaliableReserveDays:Number(s),avaliableDispatchDayRanges:d,startDate:r,completionMonth:u}),this.initCalendarData()},initCalendarData:function(){var a=this,t=_.getStorageSync("holiday");if(t){var e=t&&t.dateList&&t.dateList.map((function(a){return{color:1===a.style?"rgba(0,0,0,0.84)":"#DA9900",date:a.date,topTip:1===a.style||2===a.style?a.icon:"",topColor:"#DA9900",content:a.holiday}}));this.setData({dayTips:e},(function(){a.setData({months:a.getMonths()})}))}else b.default.holiday({}).then((function(t){_.setStorageSync("holiday",t);var e=t&&t.dateList&&t.dateList.map((function(a){return{color:1===a.style?"rgba(0,0,0,0.84)":"#DA9900",date:a.date,topTip:1===a.style||2===a.style?a.icon:"",topColor:"#DA9900",content:a.holiday}}));a.setData({dayTips:e},(function(){a.setData({months:a.getMonths()})}))}))},getMonths:function(){var a=this,t=(0,i.default)(),e=(0,d.default)((0,l.default)((0,i.default)(),this.data.avaliableDispatchDays+(this.data.avaliableReserveDays||0))),n=(0,m.default)((0,o.default)(e),e);this.data.completionMonth&&(e=(0,l.default)(e,n)),this.setData({today:t,lastVisableDay:e,dispatchDay:this.getDispatchDay()});for(var r=[],f=(0,s.default)(t);(0,h.default)(f,e);f=(0,u.default)(f,1)){var p=(0,D.default)(f,t)?t:f,c=(0,D.default)(f,e)?e:(0,o.default)(f);r.push(this.getMonth(p,c))}var y=0;return r.forEach((function(t){return t.weeks.forEach((function(t){return t.days.forEach((function(t){if(t.shouldShow){var e=a.data.avaliableDispatchDays+(a.data.avaliableReserveDays||0);y>a.data.avaliableDispatchDays&&y<=e?t.isAvaliableReserveDay=!0:a.data.completionMonth&&y>e&&(t.disabled=!0),y+=1}t.tips=a.getDayTips(t)}))}))})),r},getMonth:function(a,e){for(var i={text:(0,t.default)(a,"YYYY年M月"),startDate:a,endDate:e,weeks:[]},s=(0,n.default)(a);(0,h.default)(s,e);s=(0,f.default)(s,1))i.weeks.push(this.getWeek(s,(0,r.default)(s),a));return i},getWeek:function(a,t,e){for(var i={startDate:a,endDate:t,days:[]},s=i.startDate;(0,h.default)(s,t);s=(0,l.default)(s,1))i.days.push(this.getDay(s,e));return i},getDay:function(a,e){var i=(0,D.default)(a,e)&&(0,h.default)(a,this.data.lastVisableDay)&&((0,h.default)(this.data.today,a)||(0,p.default)(this.data.today,a)),s={date:String(a),shouldShow:i,isDispatchDay:(0,c.default)(a,this.data.dispatchDay)&&i,text:(0,t.default)(a,"D"),bottomTip:(0,c.default)(a,this.data.dispatchDay)&&i?"出发":""};return this.data.avaliableDispatchDayRanges&&this.data.avaliableDispatchDayRanges.length&&(s.disabled=this.data.avaliableDispatchDayRanges.every((function(t){return!(0,y.default)(a,t.startDate,t.endDate)}))),s},getDayTips:function(a){var t={};if(a.shouldShow){var e=a.date;switch((0,v.default)(e,this.data.today)){case 0:t.content="今天";break;case 1:t.content="明天"}this.data.dayTips.forEach((function(i){(0,c.default)(i.date,e)&&(t.topTip=i.topTip,t.topTip&&i.topColor&&(a.topTipColor=i.topColor),i.content&&(t.content=i.content),t.color=i.color,t.bottomTip=i.tip||i.bottomTip,t.bottomTip&&i.bottomColor&&(a.bottomTipColor=i.bottomColor))})),(0,c.default)(this.data.dispatchDay,e)&&(a.topTipColor="rgba(0,0,0,0.84)",a.bottomTipColor="rgba(0,0,0,0.84)",t.color="rgba(0,0,0,0.84)",t.bottomTip=a.bottomTip)}return t},getDispatchDay:function(){var a=new Date;return new Date(this.data.startDate)||(0,l.default)(a,1)},onSelectDispatchDay:function(a){var t=a.currentTarget.dataset.day;!t.disabled&&t.shouldShow&&((0,e.channelEmit)(this,"onDateSelect",{date:String(t.date)}),_.navigateBack())},navigateBack:function(){_.navigateBack()}},q);
},{isPage:true,isComponent:true,currentFile:'bus-miniprogram/pages/calendar/index.js'});require("bus-miniprogram/pages/calendar/index.js");