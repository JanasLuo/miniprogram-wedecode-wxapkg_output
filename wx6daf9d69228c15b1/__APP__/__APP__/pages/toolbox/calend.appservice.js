$gwx_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_21 || [];
function gz$gwx_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z([3,'#1e1e36'])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'天象日历'])
Z([3,'afterCalendarRender'])
Z([3,'afterTapDate'])
Z([3,'onSwipe'])
Z([3,'takeoverTap'])
Z([3,'whenChangeMonth'])
Z([[7],[3,'calendarConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_21=true;
var x=['./pages/toolbox/calend.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_21_1()
var xAJ=_n('view')
_rz(z,xAJ,'class',0,e,s,gg)
var oBJ=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(xAJ,oBJ)
var fCJ=_mz(z,'calendar',['bind:afterCalendarRender',11,'bind:afterTapDate',1,'bind:onSwipe',2,'bind:takeoverTap',3,'bind:whenChangeMonth',4,'calendarConfig',5],[],e,s,gg)
_(xAJ,fCJ)
_(r,xAJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/toolbox/calend.wxml'] = [$gwx_XC_21, './pages/toolbox/calend.wxml'];else __wxAppCode__['pages/toolbox/calend.wxml'] = $gwx_XC_21( './pages/toolbox/calend.wxml' );
	;__wxRoute = "pages/toolbox/calend";__wxRouteBegin = true;__wxAppCurrentFile__="pages/toolbox/calend.js";define("pages/toolbox/calend.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../F2DFF927E2B8798C94B99120A3DB92E0.js"),t=getApp(),n=["日","一","二","三","四","五","六"];Page({data:{calendarConfig:{multi:!0,weekMode:!1,theme:"default",showLunar:!0,inverse:!0,takeoverTap:!0,emphasisWeek:!0,chooseAreaMode:!0,showHolidays:!0,showFestival:!0,highlightToday:!0,preventSwipe:!1,firstDayOfWeek:"Mon",onlyShowCurrentMonth:!0,autoChoosedWhenJump:!0},currentYear:(new Date).getFullYear(),currentMonth:(new Date).getMonth()+1},getEvent:function(){wx.showToast({title:"加载天象中...",icon:"loading",mask:"true",complete:function(){}});var e=this,a=new Date(e.data.currentYear,e.data.currentMonth-1).toISOString();wx.request({url:t.globalData.api+"/events/"+a+"/31",data:{version:t.globalData.api.substring(t.globalData.api.length-18).replace(/\./g,"")},success:function(t){var a=[];t.data.forEach((function(t,o,i){new Date(t.date).getMonth()==new Date(i[0].date).getMonth()&&a.push({moonPhase:e.moonphase(new Date(t.date)),event:t.event,day:new Date(t.date).getDate(),week:n[new Date(t.date).getDay()],time:new Date(t.date).Format("hh:mm"),year:new Date(t.date).getFullYear(),month:new Date(t.date).getMonth()+1})})),e.setData({eventList:a}),wx.pageScrollTo({selector:"#id"+(new Date).Format("yyyy-M-d"),duration:300}),wx.hideToast({})},fail:function(e){console.log("失败",e)}})},afterCalendarRender:function(e){console.log("afterCalendarRender",e)},takeoverTap:function(e){console.log("takeoverTap",e.detail)},afterTapDate:function(e){console.log("afterTapDate",e.detail)},onSwipe:function(e){console.log("onSwipe",e.detail)},handlerGobackClick:function(){getCurrentPages().length>=2?wx.navigateBack({delta:1}):wx.switchTab({url:"/pages/guide/guide"})},handlerGohomeClick:function(){wx.switchTab({url:"/pages/index/index"})},whenChangeMonth:function(e){this.setData({currentYear:e.detail.next.year,currentMonth:e.detail.next.month}),this.getEvent(),console.log("whenChangeMonth",e.detail)},moonphase:function(t){var n=e.MoonPhase(new Date(t))/360,a=e.Illumination("Moon",new Date(t));return{moonname:n<.03||n>.98?"新月":n<.24?"蛾眉月":n<.27?"上弦月":n<.47?"渐盈凸月":n<.52?"满月":n<.73?"渐亏凸月":n<.76?"下弦月":"残月",moonphase:Math.round(32*n),moonlight:(100*a.phase_fraction).toFixed(1)}},onLoad:function(e){this.getEvent()},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){return{title:"天文通-天象日历",desc:"天象日历让您不错过任何天文奇观",path:"/pages/toolbox/calend"}}});
},{isPage:true,isComponent:true,currentFile:'pages/toolbox/calend.js'});require("pages/toolbox/calend.js");