$gwx14_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_74 || [];
function gz$gwx14_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'playdate'])
Z([[7],[3,'initCalendar']])
Z([3,'closeModal'])
Z([3,'selectDate'])
Z([3,'next'])
Z([3,'previous'])
Z([1,true])
Z([[7],[3,'calanderExtraData']])
Z([3,'complex'])
Z([[7],[3,'genericsData']])
Z([3,'calander'])
Z([[7],[3,'defaultMonth']])
Z([[7],[3,'defaultYear']])
Z([[7],[3,'hasNext']])
Z([[7],[3,'hasPrevious']])
Z([1,false])
Z([[6],[[7],[3,'showData']],[3,'showList']])
Z(z[16])
Z([[6],[[7],[3,'showData']],[3,'activeIndex']])
Z([3,'hintToSellEvent'])
Z([3,'selectShow'])
Z([3,'showDelayEvent'])
Z([[6],[[7],[3,'showData']],[3,'scrollLeft']])
Z(z[16])
Z([[7],[3,'ticketData']])
Z([3,'scrolltoupper'])
Z([3,'touchend'])
Z([3,'touchstart'])
Z([a,[3,'playdate-ticket '],[[2,'?:'],[[7],[3,'scrollUpperDown']],[1,'playdate-ticket-scrolldown'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[7],[3,'scrollUpperDown']],[[7],[3,'disabled']]],[1,'playdate-ticket-scrolldown-disabled'],[1,'']]])
Z(z[6])
Z([3,'0'])
Z(z[24])
Z([3,'index'])
Z([3,'playdate-ticket-content-group'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'ticketList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'ticketList']],[3,'length']],[1,0]]],[[2,'>'],[[7],[3,'ticketKinds']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ticketList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'ticketList']],[3,'length']],[1,0]]])
Z([3,'ticketindex'])
Z([3,'ticket'])
Z([[6],[[7],[3,'item']],[3,'ticketList']])
Z(z[36])
Z([3,'selectTicket'])
Z([[7],[3,'index']])
Z([[7],[3,'ticket']])
Z([[7],[3,'ticketindex']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'flagLabel']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'flagType']],[1,'']])
Z([[6],[[7],[3,'ticket']],[3,'select']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'status']],[1,'']])
Z([3,'playdate-ticket-card-content-wrapper'])
Z([[6],[[7],[3,'ticket']],[3,'ticketPrice']])
Z([3,'playdate-ticket-card'])
Z([[2,'>'],[[6],[[7],[3,'ticket']],[3,'setNumber']],[1,1]])
Z(z[51])
Z([[6],[[7],[3,'ticket']],[3,'ticketName']])
Z([[2,'&&'],[[7],[3,'ticketDescription']],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_74=true;
var x=['./pages/showsubs/newTicket/components/playdate-template/playdate-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_74_1()
var xE1=_n('view')
_rz(z,xE1,'class',0,e,s,gg)
var oF1=_v()
_(xE1,oF1)
if(_oz(z,1,e,s,gg)){oF1.wxVkey=1
var hI1=_mz(z,'calander',['bind:close',2,'bind:itemClick',1,'bind:next',2,'bind:previous',3,'display',4,'extraData',5,'genericsData',7,'id',8,'initMonth',9,'initYear',10,'showNext',11,'showPrveious',12,'showTitle',13],['wx-dateitem',6],e,s,gg)
_(oF1,hI1)
}
var fG1=_v()
_(xE1,fG1)
if(_oz(z,16,e,s,gg)){fG1.wxVkey=1
var oJ1=_v()
_(fG1,oJ1)
if(_oz(z,17,e,s,gg)){oJ1.wxVkey=1
var cK1=_mz(z,'show-tab',['activeIndex',18,'bind:hintToSellEvent',1,'bind:selectEvent',2,'bind:showDelayEvent',3,'scrollLeft',4,'tabList',5],[],e,s,gg)
_(oJ1,cK1)
}
oJ1.wxXCkey=1
oJ1.wxXCkey=3
}
var cH1=_v()
_(xE1,cH1)
if(_oz(z,24,e,s,gg)){cH1.wxVkey=1
var oL1=_mz(z,'scroll-view',['bind:scrolltoupper',25,'bind:touchend',1,'bind:touchstart',2,'class',3,'scrollY',4,'upperThreshold',5],[],e,s,gg)
var lM1=_v()
_(oL1,lM1)
var aN1=function(eP1,tO1,bQ1,gg){
var xS1=_n('view')
_rz(z,xS1,'class',33,eP1,tO1,gg)
var oT1=_v()
_(xS1,oT1)
if(_oz(z,34,eP1,tO1,gg)){oT1.wxVkey=1
}
var fU1=_v()
_(xS1,fU1)
if(_oz(z,35,eP1,tO1,gg)){fU1.wxVkey=1
var hW1=_v()
_(fU1,hW1)
var oX1=function(oZ1,cY1,l11,gg){
var t31=_mz(z,'ticket-card',['bind:tap',40,'data-index',1,'data-ticket',2,'data-ticketindex',3,'flagLabel',4,'flagType',5,'select',6,'status',7],[],oZ1,cY1,gg)
var e41=_n('view')
_rz(z,e41,'class',48,oZ1,cY1,gg)
var b51=_v()
_(e41,b51)
if(_oz(z,49,oZ1,cY1,gg)){b51.wxVkey=1
var x71=_mz(z,'view',['slot',-1,'class',50],[],oZ1,cY1,gg)
var o81=_v()
_(x71,o81)
if(_oz(z,51,oZ1,cY1,gg)){o81.wxVkey=1
}
var f91=_v()
_(x71,f91)
if(_oz(z,52,oZ1,cY1,gg)){f91.wxVkey=1
}
o81.wxXCkey=1
f91.wxXCkey=1
_(b51,x71)
}
var o61=_v()
_(e41,o61)
if(_oz(z,53,oZ1,cY1,gg)){o61.wxVkey=1
}
b51.wxXCkey=1
o61.wxXCkey=1
_(t31,e41)
_(l11,t31)
return l11
}
hW1.wxXCkey=4
_2z(z,38,oX1,eP1,tO1,gg,hW1,'ticket','ticketindex','ticketindex')
}
var cV1=_v()
_(xS1,cV1)
if(_oz(z,54,eP1,tO1,gg)){cV1.wxVkey=1
}
oT1.wxXCkey=1
fU1.wxXCkey=1
fU1.wxXCkey=3
cV1.wxXCkey=1
_(bQ1,xS1)
return bQ1
}
lM1.wxXCkey=4
_2z(z,31,aN1,e,s,gg,lM1,'item','index','index')
_(cH1,oL1)
}
oF1.wxXCkey=1
oF1.wxXCkey=3
fG1.wxXCkey=1
fG1.wxXCkey=3
cH1.wxXCkey=1
cH1.wxXCkey=3
_(r,xE1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/playdate-template/playdate-template.wxml'] = [$gwx14_XC_74, './pages/showsubs/newTicket/components/playdate-template/playdate-template.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/playdate-template/playdate-template.wxml'] = $gwx14_XC_74( './pages/showsubs/newTicket/components/playdate-template/playdate-template.wxml' );
	;__wxRoute = "pages/showsubs/newTicket/components/playdate-template/playdate-template";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/newTicket/components/playdate-template/playdate-template.js";define("pages/showsubs/newTicket/components/playdate-template/playdate-template.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,a){return function n(r,i){try{var s=e[r](i),c=s.value}catch(t){return void a(t)}if(!s.done)return Promise.resolve(c).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(c)}("next")}))}}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t},a=require("../../../../../scripts/utils"),n=require("../../constant"),r=Symbol.for("IS_SHOW");Component({properties:{calendarData:{type:Object},showData:{type:Object},ticketData:{type:Array},scrollUpperDown:{type:Boolean},showId:{type:String},currentIndex:{type:Number,value:-1},currentTicketIndex:{type:Number,value:-1},ticketDescription:{type:String},ticketKinds:{type:Number,value:0},ticketId:{type:String},dateStatus:{type:Object,observer:function(t){var e=this.data.calanderExtraData,a=t.time,n=t.status,r=t.finish;if(a&&e[a]&&r){var i=this.setCanlendarData(a,{status:this.getShowStatus(n)},e);this.setData({calanderExtraData:i},(function(){r(!0)}))}}},disabled:{type:Boolean}},data:{SHOW_STATUS:n.SHOW_STATUS,selectTicketProcess:!1,selectDateProcess:!1,currentDate:null,calanderExtraData:{},genericsData:null,today:null,deafaultSelectDay:null,initCalendar:!1,deafaultDate:null,hasNext:!1,hasPrevious:!1,touchProces:!1,touchX:0},ready:function(){this.initCalendarData()},attached:function(){},detached:function(){},methods:{getToday:function(){var t=new Date;return{year:t.getFullYear(),month:t.getMonth()+1,day:t.getDate()}},formatCalanderExtraData:function(t){var a=this;if(!t||t.length<1)return[];var n=this.data.calanderExtraData;return t.map((function(t){n=a.setCanlendarData(t.year+"-"+t.month+"-"+t.day,e({},t,{status:a.getShowStatus(t.showStatus)}),n)})),n},getShowStatus:function(t){switch(t){case 0:return"effect";case 1:return"sold";case 2:return"stock"}},getCalendarHeight:function(){var t=this;wx.createSelectorQuery().in(this).select(".playdate-calander").boundingClientRect((function(e){e&&t.triggerEvent("setScrollUpperEvent",{height:e.height})})).exec()},initCalendarData:function(){var t=this,e=this.data.calendarData,n=e.firstShowTime,r=e.hasNext,i=e.hasPrevious,s=e.items,c=this.formatCalanderExtraData(s);if(this.data.currentDate)c=this.setCanlendarData(this.data.currentDate,{selected:!0},c);else{var o=new Date(n),u=(0,a.formatDate)(o,"yyyy-M-d");c=this.setCanlendarData(u,{selected:!0},c),this.setData({deafaultDate:o,currentDate:u}),this.triggerEvent("selectDateEvent",{currentDate:u})}var l=this.getToday(),h=l.year+"-"+l.month+"-"+l.day;c=this.setCanlendarData(h,{label:"今日"},c),this.setData({today:h,defaultMonth:this.data.deafaultDate.getMonth()+1,defaultYear:this.data.deafaultDate.getFullYear(),hasNext:r,hasPrevious:i,calanderExtraData:c,initCalendar:!0}),setTimeout((function(){t.getCalendarHeight()}),1e3)},hintToSellEvent:function(t,e){var n={onSaleTime:t=(0,a.formatDate)(new Date(t),"M月d日 h时m分")};e===r&&(n.IS_SHOW=r),this.triggerEvent("hintToSellEvent",n)},selectTicket:function(t){if(!this.data.selectTicketProcess){this.setData({selectTicketProcess:!0});var e=t.currentTarget.dataset,a=e.index,n=e.ticketindex,r=e.ticket,i=this.data,s=i.ticketData,c=i.showId;if(r.ticketId!==this.ticketId)if("tosell"===r.status){if(!r.onSaleTime)return;this.hintToSellEvent(r.onSaleTime)}else"lightdisable"===r.status?this.triggerEvent("openRegistrationEvent",{item:{ticketId:r.ticketId,showId:c}}):"disable"===r.status||((s=this.unSelectTicket(s))[a].ticketList[n].select=!0,this.setData({currentIndex:a,currentTicketIndex:n,ticketData:s}),this.triggerEvent("selectTicketEvent",{ticket:r,currentIndex:a,currentTicketIndex:n}));this.setData({selectTicketProcess:!1})}},unSelectTicket:function(t){var e=this.data,a=e.currentIndex,n=e.currentTicketIndex;if(a<0||n<0)return t;var r=t[a].ticketList;return r&&r[n]&&(r[n].select=!1),t},next:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var n,r,i,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.detail,r=n.finish,i=n.payload,s=i.nextYear,c=i.nextMonth,void 0,t.next=6,a.calanderPageEvent(s,c);case 6:t.sent&&(a.initCalendarData(),setTimeout((function(){r(!0)}),500));case 8:case"end":return t.stop()}}),t,a)})))()},calanderPageEvent:function(t,e){var a=this;return new Promise((function(n){a.triggerEvent("calanderPageEvent",{time:t+"-"+e+"-1",render:n})}))},previous:function(e){var a=this;return t(regeneratorRuntime.mark((function t(){var n,r,i,s,c;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.detail,r=n.finish,i=n.payload,s=i.year,c=i.month,void 0,t.next=6,a.calanderPageEvent(s,c);case 6:t.sent&&(a.initCalendarData(),setTimeout((function(){r(!0)}),500));case 8:case"end":return t.stop()}}),t,a)})))()},selectDate:function(t){var e=this,a=t.detail,n=a.finish,r=a.payload;this.setData({finish:n});var i=this.data,s=i.currentDate,c=i.calanderExtraData;if(r.date&&!this.data.selectDateProcess){var o=r.date,u=o.year+"-"+o.month+"-"+o.date;if(c[u]&&c[u].extraData.status){this.setData({selectDateProcess:!0});var l=this.setCanlendarData(u,{selected:!0},c);s&&s!==u&&(l=this.unSelectDate(l)),this.setData({calanderExtraData:l,currentDate:u},(function(){e.setData({selectDateProcess:!1}),e.triggerEvent("selectDateEvent",{currentDate:u,finish:n})}))}else n(!0)}else n(!0)},unSelectDate:function(t){var e=this.data.currentDate;if(e)return this.setCanlendarData(e,{selected:!1},t)},setCanlendarData:function(t,a,n){var r={};return n[t]&&n[t].extraData&&(r=n[t].extraData),n[t]={extraData:e({},r,a)},e({},n)},selectShow:function(t){var e=t.detail.item,a=e.showId;e.showStatus!==this.data.SHOW_STATUS.TO_SALE?(this.setData({showId:a,ticketDescription:null}),this.triggerEvent("selectShowEvent",{showId:a})):this.hintToSellEvent(e.onSaleTime,r)},showDelayEvent:function(t){this.triggerEvent("openShowDelayClick")},resetCurrentTicket:function(t,e){this.setData({currentIndex:t,currentTicketIndex:e})},scrolltoupper:function(t){this.setData({scrollUpperDown:!1})},touchstart:function(t){if(this.data.scrollUpperDown){this.setData({touchProces:!0});var e=t.changedTouches[0].clientX;this.setData({touchX:e})}},touchend:function(t){var e=this;if(this.data.scrollUpperDown){var a=t.changedTouches[0].clientX;this.data.touchX>a&&this.data.scrollUpperDown?this.getTicketBoxHeight().then((function(t){e.getTicketContentHeight().then((function(a){t>=a&&e.setData({scrollUpperDown:!1,touchProces:!1})}))})):this.setData({touchProces:!1})}},getTicketBoxHeight:function(){var t=wx.createSelectorQuery().in(this);return new Promise((function(e){t.select(".playdate-ticket").boundingClientRect((function(t){t&&e(t.height)})).exec()}))},getTicketContentHeight:function(){var t=wx.createSelectorQuery().in(this);return new Promise((function(e){t.select(".playdate-ticket-content-group-list").boundingClientRect((function(t){t&&e(t.height)})).exec()}))}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/newTicket/components/playdate-template/playdate-template.js'});require("pages/showsubs/newTicket/components/playdate-template/playdate-template.js");