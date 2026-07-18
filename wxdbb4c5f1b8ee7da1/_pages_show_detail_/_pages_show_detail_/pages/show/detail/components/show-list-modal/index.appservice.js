$gwx16_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_59 || [];
function gz$gwx16_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeModal'])
Z([3,'noop'])
Z([3,'schedule-modal'])
Z(z[1])
Z([3,'schedule'])
Z([3,'date'])
Z([[7],[3,'dateList']])
Z([3,'dateStr'])
Z([3,'pickDate'])
Z([a,[3,'date-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'date']],[3,'dateStr']],[[7],[3,'selectedDate']]],[1,'selected'],[1,'']],[3,' '],[[2,'?:'],[[2,'!'],[[6],[[7],[3,'date']],[3,'hasShowList']]],[1,'noSession'],[1,'']]])
Z([[2,'==='],[[6],[[7],[3,'date']],[3,'dateStr']],[[7],[3,'selectedDate']]])
Z([[6],[[7],[3,'date']],[3,'dateStr']])
Z([[6],[[7],[3,'date']],[3,'hasDiscount']])
Z([a,[3,'session-selection '],[[2,'?:'],[[2,'!'],[[2,'!'],[[7],[3,'selectedShow']]]],[1,'has-selected-session'],[1,'']]])
Z([1,true])
Z([[6],[[7],[3,'selectedDayShowList']],[3,'length']])
Z([3,'session'])
Z([[7],[3,'selectedDayShowList']])
Z([3,'showId'])
Z([3,'pickSession'])
Z([a,[3,'session-item '],[[2,'?:'],[[2,'&&'],[[7],[3,'selectedShow']],[[2,'==='],[[6],[[7],[3,'selectedShow']],[3,'showId']],[[6],[[7],[3,'session']],[3,'showId']]]],[1,'selected'],[1,'']],z[9][3],[[2,'?:'],[[6],[[7],[3,'session']],[3,'disabled']],[1,'disable'],[1,'']]])
Z([[6],[[7],[3,'session']],[3,'showId']])
Z([3,'session-info'])
Z([[6],[[7],[3,'session']],[3,'hasDiscount']])
Z([[6],[[7],[3,'session']],[3,'joinStatusDesc']])
Z([[6],[[7],[3,'session']],[3,'sellTicket']])
Z([[6],[[6],[[7],[3,'session']],[3,'sellTicket']],[3,'hasDiscount']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isShowListLoading']]],[[2,'!'],[[6],[[7],[3,'selectedDayShowList']],[3,'length']]]])
Z([3,'action-area'])
Z([[7],[3,'selectedShow']])
Z([[6],[[7],[3,'selectedShow']],[3,'remainingStockStr']])
Z([[2,'&&'],[[7],[3,'selectedDayShowList']],[[2,'>'],[[6],[[7],[3,'selectedDayShowList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_59=true;
var x=['./pages/show/detail/components/show-list-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_59_1()
var hAN=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1],[],e,s,gg)
var oBN=_mz(z,'view',['catchtap',3,'class',1],[],e,s,gg)
var cCN=_v()
_(oBN,cCN)
var oDN=function(aFN,lEN,tGN,gg){
var bIN=_mz(z,'view',['bindtap',8,'class',1,'data-active',2,'data-id',3],[],aFN,lEN,gg)
var oJN=_v()
_(bIN,oJN)
if(_oz(z,12,aFN,lEN,gg)){oJN.wxVkey=1
}
oJN.wxXCkey=1
_(tGN,bIN)
return tGN
}
cCN.wxXCkey=2
_2z(z,6,oDN,e,s,gg,cCN,'date','index','dateStr')
var xKN=_mz(z,'scroll-view',['scrollY',-1,'class',13,'enhanced',1],[],e,s,gg)
var oLN=_v()
_(xKN,oLN)
if(_oz(z,15,e,s,gg)){oLN.wxVkey=1
var cNN=_v()
_(oLN,cNN)
var hON=function(cQN,oPN,oRN,gg){
var aTN=_mz(z,'view',['bindtap',19,'class',1,'data-id',2],[],cQN,oPN,gg)
var eVN=_n('view')
_rz(z,eVN,'class',22,cQN,oPN,gg)
var bWN=_v()
_(eVN,bWN)
if(_oz(z,23,cQN,oPN,gg)){bWN.wxVkey=1
}
var oXN=_v()
_(eVN,oXN)
if(_oz(z,24,cQN,oPN,gg)){oXN.wxVkey=1
}
bWN.wxXCkey=1
oXN.wxXCkey=1
_(aTN,eVN)
var tUN=_v()
_(aTN,tUN)
if(_oz(z,25,cQN,oPN,gg)){tUN.wxVkey=1
var xYN=_v()
_(tUN,xYN)
if(_oz(z,26,cQN,oPN,gg)){xYN.wxVkey=1
}
xYN.wxXCkey=1
}
tUN.wxXCkey=1
_(oRN,aTN)
return oRN
}
cNN.wxXCkey=2
_2z(z,17,hON,e,s,gg,cNN,'session','index','showId')
}
var fMN=_v()
_(xKN,fMN)
if(_oz(z,27,e,s,gg)){fMN.wxVkey=1
}
oLN.wxXCkey=1
fMN.wxXCkey=1
_(oBN,xKN)
var oZN=_n('view')
_rz(z,oZN,'class',28,e,s,gg)
var f1N=_v()
_(oZN,f1N)
if(_oz(z,29,e,s,gg)){f1N.wxVkey=1
var c2N=_v()
_(f1N,c2N)
if(_oz(z,30,e,s,gg)){c2N.wxVkey=1
}
c2N.wxXCkey=1
}
else if(_oz(z,31,e,s,gg)){f1N.wxVkey=2
}
else{f1N.wxVkey=3
}
f1N.wxXCkey=1
_(oBN,oZN)
_(hAN,oBN)
_(r,hAN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/detail/components/show-list-modal/index.wxml'] = [$gwx16_XC_59, './pages/show/detail/components/show-list-modal/index.wxml'];else __wxAppCode__['pages/show/detail/components/show-list-modal/index.wxml'] = $gwx16_XC_59( './pages/show/detail/components/show-list-modal/index.wxml' );
	;__wxRoute = "pages/show/detail/components/show-list-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/show/detail/components/show-list-modal/index.js";define("pages/show/detail/components/show-list-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function e(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function t(e,t){var r={};for(var n in e)t.indexOf(n)>=0||Object.prototype.hasOwnProperty.call(e,n)&&(r[n]=e[n]);return r}function r(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function n(a,i){try{var o=t[a](i),s=o.value}catch(e){return void r(e)}if(!o.done)return Promise.resolve(s).then((function(e){n("next",e)}),(function(e){n("throw",e)}));e(s)}("next")}))}}var n=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var r=arguments[t];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(e[n]=r[n])}return e},a=require("miniprogram-computed"),i=require("../../../../../scripts/show/date").formatWeekDayStr,o=require("../../../../../scripts/date2"),s=require("../../../../../scripts/store"),u=getApp();u.MovieComponent({behaviors:[a],properties:{projectId:{value:0,type:Number,observer:function(){this.getDayList()}},earlyOnSaleDay:{value:0,type:Number}},computed:{activeDateIndex:function(e){var t=e||{},r=t.dateList,n=t.selectedDate;return r.map((function(e){return e.dateStr})).indexOf(n)}},data:{dateList:[],selectedDate:"",curSchedule:null,schedule:{},selectedDayShowList:[],selectedShow:null,projectInfo:null,isShowListLoading:!0},pageLifetimes:{},ready:function(){},methods:{getDayList:function(){var e=this;return r(regeneratorRuntime.mark((function t(){var r,n,a,s,c,d,l,m,f;return regeneratorRuntime.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(e.data.projectId){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,u.request().get("/maoyansh/myshow/ajax/v2/performance/"+e.data.projectId+"/calendar").query({date:new o(Date.now()).toString("yyyy-MM-dd"),showDay:e.data.earlyOnSaleDay+1,dateType:1}).end().then((function(e){return e.body}));case 4:if(r=t.sent,n=r.data,a=r.code,s=r.msg,200===a){t.next=11;break}return wx.showToast({title:s||"喵～出错了",icon:"none",duration:3e3}),t.abrupt("return");case 11:c=n.items,d=n.firstShowTime,(l=new Date).setHours(0),l.setMinutes(0),l.setSeconds(0),l.setMilliseconds(0),m=new Array(e.data.earlyOnSaleDay+1).fill(0).map((function(e,t){var r=new Date(l.getTime());if(r.setDate(r.getDate()+t),r.getTime()<d)return null;var n={hasDiscount:!1,hasShowList:!1};return n.weekDayStr=i(r),n.dayStr=new o(r.getTime()).toString("MM-dd"),n.dateStr=new o(r.getTime()).toString("yyyy-MM-dd"),n})).filter((function(e){return!!e})),c.forEach((function(e){var t=new o(e.currentTime).toString("yyyy-MM-dd"),r=m.find((function(e){return e.dateStr===t}));r&&(r.hasDiscount=e.hasDiscount,r.hasShowList=!0)})),d&&(f=new o(d).toString("yyyy-MM-dd"),e.pickDate(null,{dateStr:f,hasShowList:!0})),e.setData({dateList:m});case 21:case"end":return t.stop()}}),t,e)})))()},getDayShowList:function(a){var s=this;return r(regeneratorRuntime.mark((function r(){var c,d,l,m,f,y,h,p,w;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(s.data.projectId&&a){r.next=2;break}return r.abrupt("return");case 2:return s.setData({isShowListLoading:!0,selectedDayShowList:s.data.schedule[a]||[]}),r.next=5,u.request().get("/maoyansh/myshow/ajax/ju/performance/"+s.data.projectId+"/calendar/shows").query({date:a}).end().then((function(e){return e.body}));case 5:if(c=r.sent,d=c.data,l=c.code,m=c.msg,s.setData({isShowListLoading:!1}),200===l){r.next=13;break}return wx.showToast({title:m||"喵～出错了",icon:"none",duration:3e3}),r.abrupt("return");case 13:if(d){r.next=15;break}return r.abrupt("return");case 15:if(f=d.showList,y=void 0===f?[]:f,h=t(d,["showList"]),y){r.next=18;break}return r.abrupt("return");case 18:h.isShowPoolMode=1===h.saleType,(p=new Date(a)).setDate(p.getDate()+1),w=y.map((function(e){var t=e.jointCurrentNum,r=e.toJointNum,a=e.playerMinNumLimit,c=e.playerMaxNumLimit,d=e.ticketList;e.sellTicket=d[0],e.sellTicket.sellPrice=+e.sellTicket.sellPrice,e.sellTicket.ticketPrice=+e.sellTicket.ticketPrice;var l=new Date(e.startTime),m=new Date(e.endTime),f="",y="";p.getDate()===l.getDate()?f="次日":p.getDate()===m.getDate()&&(y="次日"),e.displayShowTime=""+f+new o(e.startTime).toString("HH:mm")+"-"+y+new o(e.endTime).toString("HH:mm"),e.displayFullShowTime=new o(e.startTime).toString("yyyy-MM-dd")+" "+i(l)+" "+new o(e.startTime).toString("HH:mm")+"-"+y+new o(e.endTime).toString("HH:mm"),e.offSaleTimeStr=new o(e.offSaleTime).toString("yyyy-MM-dd HH:mm"),e.maxBuyLimit=Math.min(e.maxBuyLimitPerOrder,e.maxBuyLimitPerUser),e.maxBuyLimitPerOrder=Math.min(e.maxBuyLimitPerOrder,h.maxBuyLimitPerOrder),e.disabled=t>=c,2===h.saleType&&e.sellTicket.remainingStock<e.maxBuyLimitPerOrder&&(e.remainingStockStr="仅剩 "+e.sellTicket.remainingStock+" 份");var w="";t>0&&t<a?w="已加入"+t+'人，差<span style="color: #FF4444">'+(a-t)+"</span>人可开场":a<=t&&t<c?w="已加入"+t+'人，该场次已拼成，还可加入<span style="color: #FF4444">'+r+"</span>人":t>=c&&(w="该场次已订满"),1!==h.saleType&&(w=""),Date.now()>e.offSaleTime&&(e.disabled=!0,w="该场次已停止售卖"),e.joinStatusDesc=w;var g={show_id:e.showId,city_id:u.getPropSafely("$location.city.id",u,0)};return s.stats("view","b_movie_slekkipb_mv",n({},g,{custom:n({},g)})),e})),s.setData({projectInfo:h,selectedDayShowList:w,schedule:e({},a,w)});case 23:case"end":return r.stop()}}),r,s)})))()},pickDate:function(e,t){e&&(t={dateStr:(e.currentTarget.dataset||{}).id}),t.dateStr!==this.data.selectedDate&&(this.setData({selectedDate:t.dateStr,selectedShow:null}),this.getDayShowList(t.dateStr))},pickSession:function(e,t){var n=this;return r(regeneratorRuntime.mark((function r(){var a,i,o;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(e&&(a=e.currentTarget.dataset||{},i=a.id,t=n.data.selectedDayShowList.find((function(e){return e.showId===i}))),t){r.next=3;break}return r.abrupt("return");case 3:if(!t.disabled){r.next=5;break}return r.abrupt("return");case 5:if(n.data.selectedDayShowList&&n.data.selectedDayShowList.length){r.next=7;break}return r.abrupt("return");case 7:o=n.data.selectedDayShowList.find((function(e){return e.showId===t.showId})),n.setData({selectedShow:o});case 9:case"end":return r.stop()}}),r,n)})))()},getTicketStockInfo:function(e,t){var n=this;return r(regeneratorRuntime.mark((function r(){var a,i,o,s;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,u.request().get("/maoyansh/myshow/ajax/performance/show/"+e+"/ticket/"+t+"/salesplans").end().then((function(e){return e.body}));case 2:if(a=r.sent,i=a.data,o=a.code,s=a.msg,200===o){r.next=9;break}return wx.showToast({title:s||"喵～出错了",icon:"none",duration:3e3}),r.abrupt("return",null);case 9:return r.abrupt("return",(i||[])[0]);case 10:case"end":return r.stop()}}),r,n)})))()},goBuyPages:function(){var e=this;return r(regeneratorRuntime.mark((function r(){var a,i,o,c,d,l,m;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(a=e.data.selectedShow){r.next=3;break}return r.abrupt("return");case 3:return e.getDayShowList(e.data.selectedDate),r.next=6,e.getTicketStockInfo(a.showId,a.sellTicket.ticketId);case 6:if(i=r.sent){r.next=9;break}return r.abrupt("return");case 9:if(i.hasInventory){r.next=12;break}return wx.showToast({title:"该场次已订满啦，请看看其他场次吧~",icon:"none",duration:3e3}),r.abrupt("return");case 12:o=a.sellTicket,c=t(a,["sellTicket"]),o.remainingStock=i.currentAmount,d=e.data.projectInfo.projectId,l={projectInfo:{performanceId:d},showInfo:c,ticketInfo:o,buyAmount:1,ticketTotalPrice:o.sellPrice},s.set("buyInfo",l),wx.navigateTo({url:"/pages/showsubs/buy/index"}),m={show_id:a.showId,city_id:u.getPropSafely("$location.city.id",u,0)},e.setTag("movie",{c_c21utqjf:n({bid:"b_movie_m8n25nyp_mc"},m)}),e.stats("b_movie_m8n25nyp_mc",n({},m,{custom:n({},m)}));case 22:case"end":return r.stop()}}),r,e)})))()},closeModal:function(){this.triggerEvent("closeModal")},noop:function(){}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/show/detail/components/show-list-modal/index.js'});require("pages/show/detail/components/show-list-modal/index.js");