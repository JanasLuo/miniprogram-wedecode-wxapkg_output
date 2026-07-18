$gwx14_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_70 || [];
function gz$gwx14_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'exhibition'])
Z([3,'exhibition-date'])
Z([[2,'=='],[[7],[3,'currentDateCard']],[[7],[3,'today']]])
Z([[7],[3,'dateCardData']])
Z([3,'exhibition-date-content-group-list'])
Z([3,'dateindex'])
Z([3,'date'])
Z(z[3])
Z(z[5])
Z([3,'selectDate'])
Z([3,'exhibition-date-content-child'])
Z([[7],[3,'date']])
Z([[7],[3,'dateindex']])
Z([[2,'||'],[[6],[[7],[3,'date']],[3,'flagLabel']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'date']],[3,'flagType']],[1,'']])
Z([[6],[[7],[3,'date']],[3,'select']])
Z([[2,'||'],[[6],[[7],[3,'date']],[3,'status']],[1,'']])
Z([[2,'=='],[[7],[3,'modelStyle']],[1,3]])
Z([3,'openCalendar'])
Z(z[10])
Z([[2,'&&'],[[6],[[7],[3,'showData']],[3,'showList']],[[6],[[6],[[7],[3,'showData']],[3,'showList']],[3,'length']]])
Z([[6],[[7],[3,'showData']],[3,'showList']])
Z([3,'index'])
Z([3,'selectShow'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'flagLabel']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'flagType']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'select']])
Z([[6],[[7],[3,'item']],[3,'showStatus']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'status']],[1,'']])
Z([[2,'&&'],[[7],[3,'ticketData']],[[2,'>'],[[6],[[7],[3,'ticketData']],[3,'length']],[1,0]]])
Z([3,'exhibition-ticket'])
Z([[2,'!'],[[7],[3,'ticketKinds']]])
Z([[7],[3,'ticketData']])
Z(z[22])
Z([3,'exhibition-ticket-content-group'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'ticketList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'ticketList']],[3,'length']],[1,0]]],[[2,'>'],[[7],[3,'ticketKinds']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ticketList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'ticketList']],[3,'length']],[1,0]]])
Z([3,'ticketindex'])
Z([3,'ticket'])
Z([[6],[[7],[3,'item']],[3,'ticketList']])
Z(z[39])
Z([3,'selectTicket'])
Z(z[24])
Z([[7],[3,'ticket']])
Z([[7],[3,'ticketindex']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'flagLabel']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'flagType']],[1,'']])
Z([[6],[[7],[3,'ticket']],[3,'select']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'status']],[1,'']])
Z([3,'exhibition-ticket-card-content-wrapper'])
Z([[6],[[7],[3,'ticket']],[3,'ticketPrice']])
Z([3,'exhibition-show-card exhibition-ticket-card'])
Z([[2,'>'],[[6],[[7],[3,'ticket']],[3,'setNumber']],[1,1]])
Z(z[54])
Z([[6],[[7],[3,'ticket']],[3,'ticketName']])
Z([[2,'&&'],[[7],[3,'ticketDescription']],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]])
Z([[7],[3,'canlendarShow']])
Z([[7],[3,'floatActive']])
Z([[7],[3,'initCalendar']])
Z([3,'closeCalendar'])
Z([3,'selectCalendarDate'])
Z([3,'next'])
Z([3,'previous'])
Z([1,true])
Z([[7],[3,'calanderExtraData']])
Z([3,'complex'])
Z([[7],[3,'defaultMonth']])
Z([[7],[3,'defaultYear']])
Z([[7],[3,'hasNext']])
Z([[7],[3,'hasPrevious']])
Z(z[65])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_70=true;
var x=['./pages/showsubs/newTicket/components/exhibition-date/exhibition-date.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_70_1()
var oXW=_n('view')
_rz(z,oXW,'class',0,e,s,gg)
var c3W=_n('view')
_rz(z,c3W,'class',1,e,s,gg)
var o4W=_v()
_(c3W,o4W)
if(_oz(z,2,e,s,gg)){o4W.wxVkey=1
}
var l5W=_v()
_(c3W,l5W)
if(_oz(z,3,e,s,gg)){l5W.wxVkey=1
var a6W=_n('view')
_rz(z,a6W,'class',4,e,s,gg)
var e8W=_v()
_(a6W,e8W)
var b9W=function(xAX,o0W,oBX,gg){
var cDX=_mz(z,'view',['bind:tap',9,'class',1,'data-dateitem',2,'data-index',3],[],xAX,o0W,gg)
var hEX=_mz(z,'ticket-card',['flagLabel',13,'flagType',1,'select',2,'status',3],[],xAX,o0W,gg)
_(cDX,hEX)
_(oBX,cDX)
return oBX
}
e8W.wxXCkey=4
_2z(z,7,b9W,e,s,gg,e8W,'date','dateindex','dateindex')
var t7W=_v()
_(a6W,t7W)
if(_oz(z,17,e,s,gg)){t7W.wxVkey=1
var oFX=_mz(z,'view',['bind:tap',18,'class',1],[],e,s,gg)
var cGX=_n('ticket-card')
_(oFX,cGX)
_(t7W,oFX)
}
t7W.wxXCkey=1
t7W.wxXCkey=3
_(l5W,a6W)
}
o4W.wxXCkey=1
l5W.wxXCkey=1
l5W.wxXCkey=3
_(oXW,c3W)
var fYW=_v()
_(oXW,fYW)
if(_oz(z,20,e,s,gg)){fYW.wxVkey=1
var oHX=_v()
_(fYW,oHX)
var lIX=function(tKX,aJX,eLX,gg){
var oNX=_mz(z,'ticket-card',['bind:tap',23,'data-index',1,'data-item',2,'flagLabel',3,'flagType',4,'select',5,'showStatus',6,'status',7],[],tKX,aJX,gg)
_(eLX,oNX)
return eLX
}
oHX.wxXCkey=4
_2z(z,21,lIX,e,s,gg,oHX,'item','index','index')
}
var cZW=_v()
_(oXW,cZW)
if(_oz(z,31,e,s,gg)){cZW.wxVkey=1
var xOX=_n('view')
_rz(z,xOX,'class',32,e,s,gg)
var oPX=_v()
_(xOX,oPX)
if(_oz(z,33,e,s,gg)){oPX.wxVkey=1
}
var fQX=_v()
_(xOX,fQX)
var cRX=function(oTX,hSX,cUX,gg){
var lWX=_n('view')
_rz(z,lWX,'class',36,oTX,hSX,gg)
var aXX=_v()
_(lWX,aXX)
if(_oz(z,37,oTX,hSX,gg)){aXX.wxVkey=1
}
var tYX=_v()
_(lWX,tYX)
if(_oz(z,38,oTX,hSX,gg)){tYX.wxVkey=1
var b1X=_v()
_(tYX,b1X)
var o2X=function(o4X,x3X,f5X,gg){
var h7X=_mz(z,'ticket-card',['bind:tap',43,'data-index',1,'data-ticket',2,'data-ticketindex',3,'flagLabel',4,'flagType',5,'select',6,'status',7],[],o4X,x3X,gg)
var o8X=_n('view')
_rz(z,o8X,'class',51,o4X,x3X,gg)
var c9X=_v()
_(o8X,c9X)
if(_oz(z,52,o4X,x3X,gg)){c9X.wxVkey=1
var lAY=_mz(z,'view',['slot',-1,'class',53],[],o4X,x3X,gg)
var aBY=_v()
_(lAY,aBY)
if(_oz(z,54,o4X,x3X,gg)){aBY.wxVkey=1
}
var tCY=_v()
_(lAY,tCY)
if(_oz(z,55,o4X,x3X,gg)){tCY.wxVkey=1
}
aBY.wxXCkey=1
tCY.wxXCkey=1
_(c9X,lAY)
}
var o0X=_v()
_(o8X,o0X)
if(_oz(z,56,o4X,x3X,gg)){o0X.wxVkey=1
}
c9X.wxXCkey=1
o0X.wxXCkey=1
_(h7X,o8X)
_(f5X,h7X)
return f5X
}
b1X.wxXCkey=4
_2z(z,41,o2X,oTX,hSX,gg,b1X,'ticket','ticketindex','ticketindex')
}
var eZX=_v()
_(lWX,eZX)
if(_oz(z,57,oTX,hSX,gg)){eZX.wxVkey=1
}
aXX.wxXCkey=1
tYX.wxXCkey=1
tYX.wxXCkey=3
eZX.wxXCkey=1
_(cUX,lWX)
return cUX
}
fQX.wxXCkey=4
_2z(z,34,cRX,e,s,gg,fQX,'item','index','index')
oPX.wxXCkey=1
_(cZW,xOX)
}
var h1W=_v()
_(oXW,h1W)
if(_oz(z,58,e,s,gg)){h1W.wxVkey=1
}
var o2W=_v()
_(oXW,o2W)
if(_oz(z,59,e,s,gg)){o2W.wxVkey=1
var eDY=_v()
_(o2W,eDY)
if(_oz(z,60,e,s,gg)){eDY.wxVkey=1
var bEY=_mz(z,'calander',['bind:close',61,'bind:itemClick',1,'bind:next',2,'bind:previous',3,'display',4,'extraData',5,'initMonth',7,'initYear',8,'showNext',9,'showPrveious',10,'showTitle',11],['wx-dateitem',6],e,s,gg)
_(eDY,bEY)
}
eDY.wxXCkey=1
eDY.wxXCkey=3
}
fYW.wxXCkey=1
fYW.wxXCkey=3
cZW.wxXCkey=1
cZW.wxXCkey=3
h1W.wxXCkey=1
o2W.wxXCkey=1
o2W.wxXCkey=3
_(r,oXW)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/exhibition-date/exhibition-date.wxml'] = [$gwx14_XC_70, './pages/showsubs/newTicket/components/exhibition-date/exhibition-date.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/exhibition-date/exhibition-date.wxml'] = $gwx14_XC_70( './pages/showsubs/newTicket/components/exhibition-date/exhibition-date.wxml' );
	;__wxRoute = "pages/showsubs/newTicket/components/exhibition-date/exhibition-date";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/newTicket/components/exhibition-date/exhibition-date.js";define("pages/showsubs/newTicket/components/exhibition-date/exhibition-date.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function r(n,i){try{var s=e[n](i),c=s.value}catch(t){return void a(t)}if(!s.done)return Promise.resolve(c).then((function(t){r("next",t)}),(function(t){r("throw",t)}));t(c)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var r in a)Object.prototype.hasOwnProperty.call(a,r)&&(t[r]=a[r])}return t},a=require("../../../../../scripts/utils"),r=require("../../dataFormat"),n=require("../../constant");getApp();Component({properties:{calendarData:{type:Object},dateCardSource:{type:Object},showData:{type:Object},ticketData:{type:Array},currentShowIndex:{type:Number,value:-1},ticketDescription:{type:String},showId:{type:String},currentIndex:{type:Number,value:-1},currentTicketIndex:{type:Number,value:-1},modelStyle:{type:String,value:"0"},ticketKinds:{type:Number,value:0},ticketId:{type:String},dateStatus:{type:Object,observer:function(t){var a=this.data,n=a.dateCardData,i=a.SHOW_STATUS,s=t.time,c=t.status,o=t.hasDiscount,u=t.minDiscount;s&&n&&n[s]&&(n[s]=e({},n[s],{status:this.getShowStatus(c),flagType:(0,r.getFlagType)(c),flagLabel:c!==i.TO_SALE?(0,r.getShowFlagLabel)(c,o,u):""}),this.setData({dateCardData:n}))}}},data:{SHOW_STATUS:n.SHOW_STATUS,initCalendar:!1,calanderExtraData:{},selectDateProcess:!1,dateCardData:null,currentDate:null,currentItem:null,currentDateCard:null,canlendarShow:!1,floatActive:!1,hasNext:!1,hasPrevious:!1,touchProces:!1,deafaultSelectDay:null,defaultMonth:null,defaultYear:null,selectShowProcess:!1,selectTicketProcess:!1,today:null,currentDay:null},ready:function(){this.initData()},detached:function(){},methods:{initData:function(){this.initDateCardData(this.data.dateCardSource),this.initCalendarData()},initDateCardData:function(t){var e=this,r=t.items,n=t.firstShowTime,i={};r&&r.forEach((function(t){i[t.year+"-"+t.month+"-"+t.day]=e.getDateCardItem(t)}));var s=(0,a.formatDate)(new Date(n),"yyyy-M-d"),c=(0,a.formatDate)(new Date(n),"yyyy-M-d");i[c].select=!0;var o=i[c];this.setData({dateCardData:i,currentDate:c,currentDay:(0,a.formatDate)(new Date(n),"M月d日"),currentItem:o,currentDateCard:c,deafaultSelectDay:s}),this.triggerEvent("selectDateEvent",{currentDate:c})},getDateSelectItem:function(t,e){return t.find((function(t){return t.year+"-"+t.month+"-"+t.day===e}))},getDateCardItem:function(t){var n=new Date(t.currentTime),i=this.getToday(),s=i.year+"-"+i.month+"-"+i.day;return e({},t,{status:(0,r.getShowStatus)(t.showStatus),flagType:(0,r.getFlagType)(t.showStatus),flagLabel:t.showStatus!==this.data.SHOW_STATUS.TO_SALE?(0,r.getShowFlagLabel)(t.showStatus,t.hasDiscount,t.minDiscount):"",today:s,label:s===t.year+"-"+t.month+"-"+t.day?"今日":(0,a.formatDate)(n,"MM.dd"),week:["周日","周一","周二","周三","周四","周五","周六"][n.getDay()],select:!1})},initCalendarData:function(){var t=this.data,e=t.calendarData,a=t.currentDate,r=e.hasNext,n=e.hasPrevious,i=e.items,s=this.formatCalanderExtraData(i,this.data.calanderExtraData);a&&(s=this.setCanlendarData(a,{selected:!0},s));var c=this.data.currentItem,o=this.getToday(),u=o.year+"-"+o.month+"-"+o.day;s=this.setCanlendarData(u,{label:"今日"},s),this.setData({today:u,hasNext:r,hasPrevious:n,calanderExtraData:s,initCalendar:!0,defaultMonth:c.month,defaultYear:c.year})},formatCalanderExtraData:function(t,a){var r=this;return!t||t.length<1?[]:(t.forEach((function(t){a=r.setCanlendarData(t.year+"-"+t.month+"-"+t.day,e({},t,{status:r.getShowStatus(t.showStatus)}),a)})),a)},getShowStatus:function(t){switch(t){case 0:case 3:return"effect";case 1:return"sold";case 2:return"stock"}},selectCalendarDate:function(t){var e=this,r=t.detail,n=r.finish,i=r.payload,s=this.data,c=s.currentDate,o=s.calanderExtraData,u=s.calendarData;if(i.date&&!this.data.selectDateProcess){var l=i.date,d=l.year+"-"+l.month+"-"+l.date;if(o[d]&&o[d].extraData.status){this.setData({selectDateProcess:!0});var h=this.setCanlendarData(d,{selected:!0},o);c&&c!==d&&(h=this.unSelectDate(h)),this.setData({calanderExtraData:h,currentDate:d,currentDay:(0,a.formatDate)(new Date(h[d].extraData.currentTime),"M月d日"),currentItem:this.getDateSelectItem(u.items,d),ticketDescription:null},(function(){n(!0),e.setData({selectDateProcess:!1}),setTimeout((function(){e.closeCalendar()}),100)}))}else n(!0)}else n(!0)},unSelectDate:function(t){var e=this.data.currentDate;if(e)return this.setCanlendarData(e,{selected:!1},t)},setCanlendarData:function(t,a,r){var n={};return r[t]&&r[t].extraData&&(n=r[t].extraData),r[t]={extraData:e({},n,a)},e({},r)},next:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var r,n,i,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.detail,n=r.finish,i=r.payload,s=i.nextYear,c=i.nextMonth,void 0,t.next=6,a.calanderPageEvent(s,c);case 6:t.sent&&(a.initCalendarData(),setTimeout((function(){n(!0)}),200));case 8:case"end":return t.stop()}}),t,a)})))()},calanderPageEvent:function(t,e){var a=this;return new Promise((function(r){a.triggerEvent("calanderPageEvent",{time:t+"-"+e+"-1",render:r})}))},previous:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var r,n,i,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.detail,n=r.finish,i=r.payload,s=i.year,c=i.month,void 0,t.next=6,a.calanderPageEvent(s,c);case 6:t.sent&&(a.initCalendarData(),setTimeout((function(){n(!0)}),200));case 8:case"end":return t.stop()}}),t,a)})))()},getToday:function(){var t=new Date;return{year:t.getFullYear(),month:t.getMonth()+1,day:t.getDate()}},notAllow:function(t){if("tosell"===t.status){if(!t.onSaleTime)return;var e={onSaleTime:(0,a.formatDate)(new Date(t.onSaleTime),"M月d日 h时m分"),IS_SHOW:Symbol.for("IS_SHOW")};return this.triggerEvent("hintToSellEvent",e),!0}return!1},selectDate:function(t){var e=t.currentTarget.dataset.index,r=this.data,n=r.currentDateCard,i=r.dateCardData;e!=n&&(i[e]&&(i[e].select=!0,i[n].select=!1),this.setData({dateCardData:i,currentItem:i[e],currentDateCard:e,ticketDescription:null,currentDay:(0,a.formatDate)(new Date(i[e].currentTime),"M月d日")}),this.triggerEvent("selectDateEvent",{currentDate:e}))},openCalendar:function(){this.updateCanlendarSelect(),this.setData({canlendarShow:!0,floatActive:!0}),this.triggerEvent("openCalendarEvent")},closeCalendar:function(){var t=this;this.setData({canlendarShow:!1},(function(){setTimeout((function(){t.triggerEvent("closeCalendarEvent")}),100)})),setTimeout((function(){var e=t.data.currentDate,a=t.updateCardSelect();t.setData({dateCardData:a,currentDateCard:e}),t.triggerEvent("selectDateEvent",{currentDate:e})}),100)},updateCardSelect:function(){var t=this.data,e=t.currentDate,a=t.dateCardData,r=t.currentItem,n=t.currentDateCard,i=t.deafaultSelectDay;if(a[e]){var s=!0,c=!1,o=void 0;try{for(var u,l=Object.keys(a)[Symbol.iterator]();!(s=(u=l.next()).done);s=!0){var d=u.value;d===e?a[e].select=!0:a[d].select=!1}}catch(t){c=!0,o=t}finally{try{!s&&l.return&&l.return()}finally{if(c)throw o}}}else{if(n===i){var h=!0,D=!1,f=void 0;try{for(var v,S=Object.keys(a)[Symbol.iterator]();!(h=(v=S.next()).done);h=!0){var m=v.value;m===n?a[n].select=!1:delete a[m]}}catch(t){D=!0,f=t}finally{try{!h&&S.return&&S.return()}finally{if(D)throw f}}}else delete a[n];a[e]=this.getDateCardItem(r),a[e].select=!0}return a},updateCanlendarSelect:function(){var e=this;return t(regeneratorRuntime.mark((function t(){var a,r,n,i,s;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=e.data,r=a.currentItem,n=a.currentDateCard,i=r.year,s=r.month,e.setData({initCalendar:!1}),void 0,t.next=6,e.calanderPageEvent(i,s);case 6:t.sent&&e.setData({currentDate:n,calanderExtraData:{}},(function(){e.initCalendarData()}));case 8:case"end":return t.stop()}}),t,e)})))()},selectShow:function(a){var r=this;return t(regeneratorRuntime.mark((function t(){var n,i,s,c,o,u,l,d;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(n=a.currentTarget.dataset,i=n.index,4!==(s=n.item).showStatus){t.next=6;break}return r.triggerEvent("openShowDelayClick"),t.abrupt("return");case 6:if(5!==s.showStatus){t.next=8;break}return t.abrupt("return");case 8:if(!r.data.selectShowProcess){t.next=10;break}return t.abrupt("return");case 10:if(c=r.data,o=c.showData,u=c.currentShowIndex,!r.notAllow(s)){t.next=13;break}return t.abrupt("return");case 13:if(i===u){t.next=25;break}return r.setData({selectShowProcess:!0,ticketDescription:null}),l=r.unSelectShow(o),(d=o.showList)[i].select=!0,l=e({},l,{showList:d}),r.setData({currentShowIndex:i,showData:l,showId:s.showId}),void 0,t.next=23,r.selectShowEvent(s.showId,i,l);case 23:t.sent&&setTimeout((function(){r.setData({selectShowProcess:!1})}),100);case 25:case"end":return t.stop()}}),t,r)})))()},selectShowEvent:function(t,e,a){var r=this;return new Promise((function(n){r.triggerEvent("selectShowEvent",{showId:t,currentShowIndex:e,showData:a,render:n})}))},unSelectShow:function(t){var a=this.data.currentShowIndex,r=t.showList;return a>-1&&r[a]&&(r[a].select=!1),e({},t,{showList:r})},selectTicket:function(t){if(!this.data.selectTicketProcess){this.setData({selectTicketProcess:!0});var e=t.currentTarget.dataset,r=e.index,n=e.ticketindex,i=e.ticket,s=this.data,c=s.ticketData,o=s.ticketId,u=s.showId;if(i.ticketId!==o)if("tosell"===i.status){if(!i.onSaleTime)return;var l={onSaleTime:(0,a.formatDate)(new Date(i.onSaleTime),"M月d日 h时m分")};this.triggerEvent("hintToSellEvent",l)}else if("lightdisable"===i.status)this.triggerEvent("openRegistrationEvent",{item:{ticketId:i.ticketId,showId:u}});else if("disable"===i.status);else{var d=this.unSelectTicket(c);d[r].ticketList[n].select=!0,this.setData({currentIndex:r,currentTicketIndex:n,ticketData:d,ticketDescription:i.ticketDescription}),this.triggerEvent("selectTicketEvent",{ticket:i,currentIndex:r,currentTicketIndex:n})}this.setData({selectTicketProcess:!1})}},unSelectTicket:function(t){var e=this.data,a=e.currentIndex,r=e.currentTicketIndex;return a>-1&&r>-1&&t[a]&&(t[a].ticketList[r].select=!1),t}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/newTicket/components/exhibition-date/exhibition-date.js'});require("pages/showsubs/newTicket/components/exhibition-date/exhibition-date.js");