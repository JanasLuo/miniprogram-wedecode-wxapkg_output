$gwx43_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx43_XC_17 || [];
function gz$gwx43_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'calendar-container'])
Z([3,'title-wrap'])
Z([a,[3,'calendar-title '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'selectDate']],[3,'beginTime']]],[[2,'!'],[[6],[[7],[3,'selectDate']],[3,'endTime']]]],[1,'aligincenter'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isOverSea']],[1,'tips'],[1,'']]])
Z([[6],[[7],[3,'showSelectDateText']],[3,'beginText']])
Z([[6],[[7],[3,'showSelectDateText']],[3,'endText']])
Z([[7],[3,'isOverSea']])
Z([3,'calendar'])
Z([3,'mitem'])
Z([[7],[3,'showMonths']])
Z(z[7])
Z([3,'dindex'])
Z([3,'ditem'])
Z([[6],[[7],[3,'mitem']],[3,'allDays']])
Z(z[10])
Z([3,'_handleDateSelected'])
Z([[12],[[6],[[7],[3,'dateSelect']],[3,'getClassName']],[[5],[[5],[[5],[[5],[[5],[[7],[3,'ditem']]],[[7],[3,'selectDate']]],[[7],[3,'disableDate']]],[[7],[3,'fullDate']]],[[7],[3,'isSojourn']]]])
Z([[7],[3,'ditem']])
Z(z[16])
Z([3,'calendar-days__num'])
Z([[6],[[7],[3,'ditem']],[3,'isYesterday']])
Z([[2,'==='],[[6],[[7],[3,'ditem']],[3,'dateS']],[[7],[3,'todayDate']]])
Z([[6],[[7],[3,'disableDate']],[[6],[[7],[3,'ditem']],[3,'dateS']]])
Z([[2,'&&'],[[6],[[7],[3,'ditem']],[3,'isYesterday']],[[2,'!=='],[[6],[[7],[3,'ditem']],[3,'dateS']],[[6],[[7],[3,'selectDate']],[3,'beginStr']]]])
Z([[2,'>'],[[6],[[7],[3,'showMonths']],[3,'length']],[1,0]])
Z([[7],[3,'isLoading']])
})(__WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx43_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx43_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx43_XC_17=true;
var x=['./pages/tbnb/pages/common/calendarV2/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx43_XC_17_1()
var aVDB=_n('view')
_rz(z,aVDB,'class',0,e,s,gg)
var tWDB=_n('view')
_rz(z,tWDB,'class',1,e,s,gg)
var bYDB=_n('view')
_rz(z,bYDB,'class',2,e,s,gg)
var oZDB=_v()
_(bYDB,oZDB)
if(_oz(z,3,e,s,gg)){oZDB.wxVkey=1
}
var x1DB=_v()
_(bYDB,x1DB)
if(_oz(z,4,e,s,gg)){x1DB.wxVkey=1
}
oZDB.wxXCkey=1
x1DB.wxXCkey=1
_(tWDB,bYDB)
var eXDB=_v()
_(tWDB,eXDB)
if(_oz(z,5,e,s,gg)){eXDB.wxVkey=1
}
eXDB.wxXCkey=1
_(aVDB,tWDB)
var o2DB=_n('view')
_rz(z,o2DB,'class',6,e,s,gg)
var c4DB=_v()
_(o2DB,c4DB)
var h5DB=function(c7DB,o6DB,o8DB,gg){
var a0DB=_v()
_(o8DB,a0DB)
var tAEB=function(bCEB,eBEB,oDEB,gg){
var oFEB=_mz(z,'view',['bindtap',14,'class',1,'data-item',2,'data-title',3],[],bCEB,eBEB,gg)
var cHEB=_n('view')
_rz(z,cHEB,'class',18,bCEB,eBEB,gg)
var hIEB=_v()
_(cHEB,hIEB)
if(_oz(z,19,bCEB,eBEB,gg)){hIEB.wxVkey=1
}
else if(_oz(z,20,bCEB,eBEB,gg)){hIEB.wxVkey=2
}
else{hIEB.wxVkey=3
var oJEB=_v()
_(hIEB,oJEB)
if(_oz(z,21,bCEB,eBEB,gg)){oJEB.wxVkey=1
}
oJEB.wxXCkey=1
}
hIEB.wxXCkey=1
_(oFEB,cHEB)
var fGEB=_v()
_(oFEB,fGEB)
if(_oz(z,22,bCEB,eBEB,gg)){fGEB.wxVkey=1
}
fGEB.wxXCkey=1
_(oDEB,oFEB)
return oDEB
}
a0DB.wxXCkey=2
_2z(z,12,tAEB,c7DB,o6DB,gg,a0DB,'ditem','dindex','dindex')
return o8DB
}
c4DB.wxXCkey=2
_2z(z,8,h5DB,e,s,gg,c4DB,'mitem','index','mitem')
var f3DB=_v()
_(o2DB,f3DB)
if(_oz(z,23,e,s,gg)){f3DB.wxVkey=1
}
f3DB.wxXCkey=1
_(aVDB,o2DB)
var cKEB=_n('loading')
_rz(z,cKEB,'isLoading',24,e,s,gg)
_(aVDB,cKEB)
_(r,aVDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx43_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx43_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/tbnb/pages/common/calendarV2/index.wxml'] = [$gwx43_XC_17, './pages/tbnb/pages/common/calendarV2/index.wxml'];else __wxAppCode__['pages/tbnb/pages/common/calendarV2/index.wxml'] = $gwx43_XC_17( './pages/tbnb/pages/common/calendarV2/index.wxml' );
	;__wxRoute = "pages/tbnb/pages/common/calendarV2/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/tbnb/pages/common/calendarV2/index.js";define("pages/tbnb/pages/common/calendarV2/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default,t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,a=require("../../../business/tjbase/index"),i=t(require("../../../api/calendarApi")),n=e(require("../../../utils/date_format")),r=require("../../../business/common/globalConfig"),o=t(require("../../../utils/index")),l=function(e,t,a,i){return wx.j("RQ5"),new(a||(a=Promise))((function(n,r){function o(e){wx.j("fRK");try{s(i.next(e))}catch(e){r(e)}}function l(e){wx.j("OLk");try{s(i.throw(e))}catch(e){r(e)}}function s(e){var t;wx.j("pdt"),e.done?n(e.value):(t=e.value,wx.j("rCS"),t instanceof a?t:new a((function(e){wx.j("JZg"),e(t)}))).then(o,l)}wx.j("wuj"),s((i=i.apply(e,t||[])).next())}))},s=function(e,t){wx.j("8cb");var a,i,n,r,o={label:0,sent:function(){if(wx.j("pk0"),1&n[0])throw n[1];return n[1]},trys:[],ops:[]};return r={next:l(0),throw:l(1),return:l(2)},"function"==typeof Symbol&&(r[Symbol.iterator]=function(){return wx.j("KVu"),this}),r;function l(r){return wx.j("l2D"),function(l){return wx.j("cbN"),function(r){if(wx.j("X0K"),a)throw new TypeError("Generator is already executing.");for(;o;)try{if(a=1,i&&(n=2&r[0]?i.return:r[0]?i.throw||((n=i.return)&&n.call(i),0):i.next)&&!(n=n.call(i,r[1])).done)return n;switch(i=0,n&&(r=[2&r[0],n.value]),r[0]){case 0:case 1:n=r;break;case 4:return o.label++,{value:r[1],done:!1};case 5:o.label++,i=r[1],r=[0];continue;case 7:r=o.ops.pop(),o.trys.pop();continue;default:if(!(n=o.trys,(n=n.length>0&&n[n.length-1])||6!==r[0]&&2!==r[0])){o=0;continue}if(3===r[0]&&(!n||r[1]>n[0]&&r[1]<n[3])){o.label=r[1];break}if(6===r[0]&&o.label<n[1]){o.label=n[1],n=r;break}if(n&&o.label<n[2]){o.label=n[2],o.ops.push(r);break}n[2]&&o.ops.pop(),o.trys.pop();continue}r=t.call(e,o)}catch(e){r=[6,e],i=0}finally{a=n=0}if(5&r[0])throw r[1];return{value:r[0]?r[1]:void 0,done:!0}}([r,l])}}},d={pageLoad:0,pageScreenTime:0,mainInterfacePrepareTime:0,mainInterfaceBackTime:0,domReady:0};(0,a.TPage)({data:{cityId:0,unitId:0,opsBeginDate:"",opsEndDate:"",isOverSea:!1,localTimeStr:"",isOpenYesterday:!1,calendarTopTip:"",selectDate:{beginTime:0,beginStr:"",endTime:0,endStr:""},showSelectDateText:{beginText:"",endText:"",interval:0,sWeekText:"",eWeekText:""},showMonths:[],scrollIntoView:"",todayDate:"",isConfirm:!1,disableDate:{},fullDate:{},dataKey:"",pageName:"",isLoading:!1,isSojourn:!1,sojournDay:0,sojournProductId:0},isPageFirstLoad:!0,_options:{},_showMonthNum:6,onLoad:function(e){var t=this;d.pageLoad=(new Date).getTime(),this._options=e;var a=Number(null==e?void 0:e.cityId)||0,i=Number(null==e?void 0:e.unitId)||0,n=e.beginDate||"",r=e.endDate||"",o=e.dataKey||"",l=e.pageName||"",s="true"===e.isSojourn||!1,u=Number(null==e?void 0:e.sojournDay)||0,c=Number(null==e?void 0:e.sojournProductId)||0;this._showMonthNum=e._showMonthNum||this._showMonthNum,this.setData({unitId:i,cityId:a,opsBeginDate:n,opsEndDate:r,dataKey:o,pageName:l,isSojourn:s,sojournDay:u,sojournProductId:c},(function(){wx.j("zeF"),t._initCalendar()}))},onUnload:function(){var e=this.data.selectDate,t=e.beginStr,a=e.endStr;if(t&&a&&r.GlobalConfig.getInstance().setGlobalDate({beginDate:t,endDate:a}),this.data.dataKey&&this.data.pageName){var i=0;(t!=this.data.opsBeginDate||a!=this.data.opsEndDate)&&t&&a&&(i=1),o.default.dataTrack({traceKey:this.data.dataKey,traceData:{house_id:this.data.unitId,checkin:t,checkout:a,value:i},pageName:this.data.pageName})}},_initCalendar:function(){return wx.j("LyI"),l(this,void 0,void 0,(function(){var e,t,a,i,r,l,u,c,g,f,h,D,w,m,v,T,y,x,b,S,p,j,C,I,k,M,N,F;wx.j("byg");var _=this;return s(this,(function(s){switch(wx.j("OrB"),s.label){case 0:return s.trys.push([0,7,,8]),this.setData({isLoading:!0}),e=this.data,t=e.cityId,a=e.unitId,i=e.opsBeginDate,r=e.opsEndDate,l=e.sojournDay,u=e.sojournProductId,c=void 0,g=void 0,f=void 0,t?[4,this.getLocalTimeConfig(t)]:[3,3];case 1:return c=s.sent(),[4,this.getMorningCheckInConfig(t)];case 2:g=s.sent(),s.label=3;case 3:return h=3===(null==c?void 0:c.cityTerritoryType),D=(null==c?void 0:c.localTimeStr)||"",w=(null==g?void 0:g.midNightFlag)||!1,m=(null==g?void 0:g.calendarTopTip)||"",[4,this.getHoliday()];case 4:return v=s.sent(),a?(this.isPageFirstLoad&&(d.mainInterfacePrepareTime=(new Date).getTime()),[4,this.getUnitPrice({unitId:a,cityId:t,midNightFlag:w,sojournDay:l,sojournProductId:u})]):[3,6];case 5:f=s.sent(),this.isPageFirstLoad&&(d.mainInterfaceBackTime=(new Date).getTime()),s.label=6;case 6:return T=this.initShowMonths({localTimeStr:D,isOpenYesterday:w,calendarTopTip:m,priceMap:f,holidayMap:v}),y=T.showMonths,x=T.disableDate,b=T.fullDate,S=this.getInitDate({start:i,end:r,disableDate:x,fullDate:b}),p=S.initStart,j=S.initEnd,C=S.initFullDate,I=this.getSelectDateConfig({start:p,end:j}),k=this.getShowDateTextConfig({start:p,end:j}),M=p?""+new Date(p+"T00:00:00").getFullYear()+(new Date(p+"T00:00:00").getMonth()+1):"",N=D?new Date(D+"T00:00:00"):new Date(n.default.dateFormat(new Date,"yyyy-MM-dd")+"T00:00:00"),this.setData({showMonths:y,disableDate:x,fullDate:C,selectDate:I,showSelectDateText:k,isOverSea:h,isOpenYesterday:w,calendarTopTip:m,scrollIntoView:M,todayDate:n.default.dateFormat(N,"yyyy-MM-dd")},(function(){wx.j("Bjt"),_.setData({isLoading:!1}),_.isPageFirstLoad&&(_.isPageFirstLoad=!1,d.domReady=(new Date).getTime(),o.default.sendPagePerformanceData(d))})),[3,8];case 7:return F=s.sent(),o.default.errorTrack({message:"ajaxError-calendarV2-initCalendar",error:F}),[3,8];case 8:return[2]}}))}))},_handleDateSelected:function(e){wx.j("bP5");var t=this,a=this.data,i=a.isSojourn,r=a.sojournDay,o=e.currentTarget.dataset.item.dateS||"",l=this.data.selectDate,s=l.beginStr,d=l.endStr,u=JSON.parse(JSON.stringify(this.data.selectDate)),c=this.data.showSelectDateText,g=this.data.fullDate,f=!1;if(i){if(s&&o===s)this._checkSelectDateSingle(o)&&(u=this.getSelectDateConfig({}),c=this.getShowDateTextConfig({}));else if(this._checkSelectDateSingle(o)){var h=n.default.dateFormat(new Date(o).addDays(r),"yyyy-MM-dd");u=this.getSelectDateConfig({start:o,end:h}),c=this.getShowDateTextConfig({start:o,end:h}),f=!0}this.setData({isConfirm:f,selectDate:u,showSelectDateText:c,fullDate:g},(function(){wx.j("i8o"),t._confirm()}))}else(!s&&!d||s&&d)&&this._checkSelectDate(o)&&(u=this.getSelectDateConfig({start:o}),c=this.getShowDateTextConfig({start:o}),g=this.getNewFullDate({beginStr:o,fullDate:g}).fullDateObj),s&&!d&&o==s&&(u=this.getSelectDateConfig({}),c=this.getShowDateTextConfig({}),g=this.getNewFullDate({fullDate:g}).fullDateObj),s&&!d&&new Date(o).getTime()<new Date(s).getTime()&&this._checkSelectDate(o)&&(u=this.getSelectDateConfig({start:o}),c=this.getShowDateTextConfig({start:o}),g=this.getNewFullDate({beginStr:o,fullDate:g}).fullDateObj),s&&!d&&new Date(o).getTime()>new Date(s).getTime()&&this._checkSelectDate(o)&&(u=this.getSelectDateConfig({start:s,end:o}),c=this.getShowDateTextConfig({start:s,end:o}),g=this.getNewFullDate({beginStr:s,endStr:o,fullDate:g}).fullDateObj,f=!0),this.setData({isConfirm:f,selectDate:u,showSelectDateText:c,fullDate:g},(function(){wx.j("opX"),t._confirm()}))},_checkSelectDate:function(e){wx.j("MNC"),void 0===e&&(e="");var t=this.data,a=t.selectDate,i=t.disableDate,n=t.fullDate,r=t.isConfirm,o=Object.keys(n);if(!e||r)return!1;if(!a.beginStr&&!a.endStr||a.beginStr&&a.endStr||a.beginStr&&!a.endStr&&new Date(a.beginStr).getTime()>new Date(e).getTime())return!(l=!i[e]&&-1===o.indexOf(e))&&wx.showToast({title:"当前所选日期不可订，请重新选择",icon:"none"}),l;if(a.beginStr&&!a.endStr&&new Date(a.beginStr).getTime()<new Date(e).getTime()){var l,s=Object.keys(i).findIndex((function(t){return wx.j("WFK"),new Date(t+"T00:00:00").getTime()>a.beginTime&&new Date(t).getTime()<new Date(e).getTime()}))>-1,d=o.findIndex((function(t){return wx.j("IjM"),new Date(t+"T00:00:00").getTime()>a.beginTime&&new Date(t).getTime()<new Date(e).getTime()}))>-1;return!(l=!s&&!d)&&wx.showToast({title:"当前所选日期不可订，请重新选择",icon:"none"}),l}return!1},_checkSelectDateSingle:function(e){wx.j("0Zi"),void 0===e&&(e="");var t=this.data,a=t.disableDate,i=t.fullDate,n=t.isConfirm;if(!e||n)return!1;var r=Object.keys(i),o=!a[e]&&-1===r.indexOf(e);return!o&&wx.showToast({title:"当前所选日期不可订，请重新选择",icon:"none"}),o},_confirm:function(){wx.j("ufl");var e=getCurrentPages(),t=e[e.length-2],a=this.data,i=a.selectDate,n=a.isConfirm,o=i.beginStr,l=i.endStr;if(n){var s={beginDate:o,endDate:l};r.GlobalConfig.getInstance().setGlobalDate(s),"1806"===r.GlobalConfig.getInstance().getItem("channelid")&&wx.setStorageSync("ctrip_lyh_select_date",s);var d=setTimeout((function(){wx.j("2eh"),wx.navigateBack({success:function(){wx.j("RyA"),t&&t.handleDateSelectCallback&&t.handleDateSelectCallback(o,l)}}),clearTimeout(d)}),1e3)}},getLocalTimeConfig:function(e){return wx.j("gLB"),l(this,void 0,void 0,(function(){var t,a;return wx.j("Bgw"),s(this,(function(n){switch(wx.j("JoN"),n.label){case 0:return n.trys.push([0,2,,3]),[4,i.default.getLocalTime({params:{cityId:e}})];case 1:return t=n.sent(),[3,3];case 2:return a=n.sent(),console.log("🚀 ~ file: index.ts:160 ~ _getLocalTimeConfig ~ error:",a),o.default.errorTrack({message:"ajaxError-calendarV2-getLocalTimeConfig",error:a}),[3,3];case 3:return[2,(null==t?void 0:t.data)||{}]}}))}))},getMorningCheckInConfig:function(e){return wx.j("dIS"),l(this,void 0,void 0,(function(){var t,a;return wx.j("gtI"),s(this,(function(n){switch(wx.j("NTb"),n.label){case 0:return n.trys.push([0,2,,3]),[4,i.default.getWhiteCity({params:{cityId:e}})];case 1:return t=n.sent(),[3,3];case 2:return a=n.sent(),console.log("🚀 ~ file: index.ts:171 ~ getMorningCheckInConfig ~ err:",a),o.default.errorTrack({message:"ajaxError-calendarV2-getMorningCheckInConfig",error:a}),[3,3];case 3:return[2,(null==t?void 0:t.data)||{}]}}))}))},getHoliday:function(){var e;return wx.j("ZiL"),l(this,void 0,void 0,(function(){var t,a,n,r;return wx.j("ctY"),s(this,(function(l){switch(wx.j("umK"),l.label){case 0:a={},l.label=1;case 1:return l.trys.push([1,3,,4]),[4,i.default.getHoliday()];case 2:return t=l.sent(),[3,4];case 3:return n=l.sent(),console.log("🚀 ~ file: index.ts:189 ~ getHoliday ~ error:",n),o.default.errorTrack({message:"ajaxError-calendarV2-getHoliday",error:n}),[3,4];case 4:return(null==(r=(null===(e=null==t?void 0:t.data)||void 0===e?void 0:e.holidayVo)||[])?void 0:r.length)&&(null==r||r.map((function(e){wx.j("tNF"),a[null==e?void 0:e.holidayDate]=e}))),[2,a]}}))}))},getUnitPrice:function(e){var t,a;wx.j("f2R");var n=e.unitId,r=void 0===n?0:n,d=e.cityId,u=void 0===d?0:d,c=e.midNightFlag,g=void 0!==c&&c,f=e.sojournDay,h=void 0===f?0:f,D=e.sojournProductId,w=void 0===D?0:D;return l(this,void 0,void 0,(function(){var e,n,l,d,c;return wx.j("v1X"),s(this,(function(s){switch(wx.j("0mY"),s.label){case 0:e={},l=this.data.isSojourn,s.label=1;case 1:return s.trys.push([1,6,,7]),l?[4,i.default.getsojourncalendar({params:{cityId:u,midNightFlag:g,unitId:r,sojournDay:h,sojournProductId:w}})]:[3,3];case 2:return n=s.sent(),[3,5];case 3:return[4,i.default.getUnitCalendar({params:{cityId:u,midNightFlag:g,unitId:r}})];case 4:n=s.sent(),s.label=5;case 5:return[3,7];case 6:return d=s.sent(),console.log("🚀 ~ file: index.ts:216 ~ getUnitPrice ~ error:",d),o.default.errorTrack({message:"ajaxError-calendarV2-getUnitPrice",error:d}),[3,7];case 7:return(null==(c=null===(t=null==n?void 0:n.data)||void 0===t?void 0:t.houseCalendars)?void 0:c.length)&&(null===(a=null==c?void 0:c.map)||void 0===a||a.call(c,(function(t){wx.j("EsA"),e[null==t?void 0:t.date]=t}))),[2,e]}}))}))},initShowMonths:function(e){var t,a,i;wx.j("Nfm");var r=e.localTimeStr,o=e.isOpenYesterday,l=e.calendarTopTip,s=e.priceMap,d=e.holidayMap,u={},c={},g=r?new Date(r+"T00:00:00"):new Date(n.default.dateFormat(new Date,"yyyy-MM-dd")+"T00:00:00"),f=new Date(g).addDays(-1).getTime(),h=g.getFullYear(),D=g.getMonth();1===g.getDate()&&(D--,this._showMonthNum++);for(var w,m,v,T=[],y={},x=[],b={},S=0;S<this._showMonthNum;S++){x=[],D>11&&(D%=12,h+=1),(y={}).month=D+1,y.year=h;var p=new Date(h,D,1).getDay();y.firstDayWeek=p;for(var j=[],C=0;C<p;C++)j.push(C);y.firstDayWeekArr=j,w=n.default.getDays(h,D);var I=new Date(h,D,w).getDay();y.lastDayWeek=I;for(var k=[],M=0;M<6-I;M++)k.push(M);y.lastDayWeekArr=k;for(var N=1;N<=w;N++){m=new Date(h,D,N),v=(0,n.formatDate)(m,"yyyy-MM-dd"),b={};var F=m.getDay();b.isWeekend=0==F||6==F,b.date=m.getTime(),b.dateS=v;var _=d[v];b.holiday=(null==_?void 0:_.holiday)||"",b.reset=(null==_?void 0:_.reset)||"";var O=s&&(null==s?void 0:s[v]),P=!(s&&(null===(t=Object.keys(s))||void 0===t?void 0:t.length)>0)||!!(null==O?void 0:O.canBooking);b.canBooking=P,b.price=null!==(a=null==O?void 0:O.price)&&void 0!==a?a:0,b.priceFlag=null!==(i=null==O?void 0:O.priceFlag)&&void 0!==i?i:0;var L=b.date<g.getTime()||b.date>g.getTime()+15552e6;b.isDisable=L,o&&f==b.date&&(L=!1,b.isDisable=!1,b.isYesterday=!0,b.yesterdayTip=l),L&&(u[v]=!0),L||P||(c[v]=!0),x.push(b)}y.allDays=x,T.push(y),D++}return{showMonths:T,disableDate:u,fullDate:c}},getNewFullDate:function(e){wx.j("6n4");var t=e.beginStr,a=void 0===t?"":t,i=e.endStr,n=void 0===i?"":i,r=e.fullDate,o=void 0===r?{}:r,l=JSON.parse(JSON.stringify(o)),s="";for(var d in l)l[d]=!0,a&&!s&&new Date(d).getTime()>new Date(a).getTime()&&(s=d,l[d]=!!n&&n!=d);return{fullDateObj:l,firstFullDay:s}},getInitDate:function(e){wx.j("M8N");var t,a=e.start,i=void 0===a?"":a,n=e.end,r=void 0===n?"":n,o=e.disableDate,l=void 0===o?{}:o,s=e.fullDate,d=void 0===s?{}:s,u=this.data.isSojourn;if(!i||l[i]||d[i])return{initStart:"",initEnd:"",initFullDate:d};var c=this.getNewFullDate({beginStr:i,fullDate:d}),g=c.fullDateObj,f=c.firstFullDay;if(t=g,!r||l[r]||t[r]&&!u)return{initStart:"",initEnd:"",initFullDate:d};var h=new Date(i),D=new Date(r);return h.getTime()>=D.getTime()||Object.keys(t).findIndex((function(e){return wx.j("KwD"),new Date(e).getTime()>h.getTime()&&new Date(e).getTime()<D.getTime()}))>-1&&!u?{initStart:"",initEnd:"",initFullDate:d}:{initStart:i,initEnd:r,initFullDate:r===f?t:d}},getSelectDateConfig:function(e){wx.j("lbB");var t=e.start,a=void 0===t?"":t,i=e.end,n=void 0===i?"":i,r={beginTime:0,beginStr:"",endTime:0,endStr:""};return a&&(r.beginStr=a,r.beginTime=new Date(a+"T00:00:00").getTime()),n&&(r.endStr=n,r.endTime=new Date(n+"T00:00:00").getTime()),r},getShowDateTextConfig:function(e){wx.j("PC0");var t=e.start,a=void 0===t?"":t,i=e.end,r=void 0===i?"":i,o=["周日","周一","周二","周三","周四","周五","周六"],l={beginText:"",endText:"",interval:0,sWeekText:"",eWeekText:""};if(a){var s=new Date(a+"T00:00:00");l.beginText=n.default.dateFormat(s,"MM月dd日"),l.sWeekText=o[s.getDay()]}if(r){var d=new Date(r+"T00:00:00");l.endText=n.default.dateFormat(d,"MM月dd日"),l.eWeekText=o[d.getDay()]}return a&&r&&(l.interval=(new Date(r).getTime()-new Date(a).getTime())/864e5),l}});
},{isPage:true,isComponent:true,currentFile:'pages/tbnb/pages/common/calendarV2/index.js'});require("pages/tbnb/pages/common/calendarV2/index.js");