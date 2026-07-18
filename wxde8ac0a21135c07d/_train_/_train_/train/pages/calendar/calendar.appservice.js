$gwx97_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_32 || [];
function gz$gwx97_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([[7],[3,'tips']])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[3])
Z([3,'cal-month-days'])
Z([3,'ix'])
Z([3,'it'])
Z([[7],[3,'month']])
Z(z[8])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'||'],[[6],[[7],[3,'grabDates']],[[6],[[7],[3,'it']],[3,'date']]],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'train']],[[6],[[7],[3,'it']],[3,'lunarDate']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
Z([[7],[3,'isShowGrabBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_32=true;
var x=['./train/pages/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_32_1()
var oTE=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var lUE=_v()
_(oTE,lUE)
if(_oz(z,2,e,s,gg)){lUE.wxVkey=1
}
var tWE=_v()
_(oTE,tWE)
var eXE=function(oZE,bYE,x1E,gg){
var f3E=_n('view')
_rz(z,f3E,'class',7,oZE,bYE,gg)
var h5E=_v()
_(f3E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_mz(z,'view',['bindtap',12,'class',1,'data-date',2,'data-price',3,'data-text',4],[],o8E,c7E,gg)
var eBF=_v()
_(tAF,eBF)
if(_oz(z,17,o8E,c7E,gg)){eBF.wxVkey=1
}
var bCF=_v()
_(tAF,bCF)
if(_oz(z,18,o8E,c7E,gg)){bCF.wxVkey=1
}
var oDF=_v()
_(tAF,oDF)
if(_oz(z,19,o8E,c7E,gg)){oDF.wxVkey=1
}
eBF.wxXCkey=1
bCF.wxXCkey=1
oDF.wxXCkey=1
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,10,o6E,oZE,bYE,gg,h5E,'it','ix','ix')
var c4E=_v()
_(f3E,c4E)
if(_oz(z,20,oZE,bYE,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(x1E,f3E)
return x1E
}
tWE.wxXCkey=2
_2z(z,5,eXE,e,s,gg,tWE,'month','index','index')
var aVE=_v()
_(oTE,aVE)
if(_oz(z,21,e,s,gg)){aVE.wxVkey=1
}
lUE.wxXCkey=1
aVE.wxXCkey=1
_(r,oTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/calendar/calendar.wxml'] = [$gwx97_XC_32, './train/pages/calendar/calendar.wxml'];else __wxAppCode__['train/pages/calendar/calendar.wxml'] = $gwx97_XC_32( './train/pages/calendar/calendar.wxml' );
	;__wxRoute = "train/pages/calendar/calendar";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/calendar/calendar.js";define("train/pages/calendar/calendar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/objectSpread2"),a=e(require("../../../npm/date-fns/format/index.js")),n=e(require("../../../npm/@mtfe/wxapp-rohr/dist/rohr.js")),r=e(require("../../common/storage")),i=e(require("./date-format")),s=e(require("../../common/lx")),o=require("../../common/request"),c=e(require("./lunarUtil")),d=e(require("../../utils/owlPage")),l=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("train",{privacyMode:!0}),u=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,h=864e5;(0,d.default)({data:{date:"",dates:[],grabDates:{},isShowGrabBtn:!1,ranges:{start:"",end:"",range:0},options:{},datePrice:{},state:1,tips:"",yushouDay:0,holidys:[],paddingTopOfContent:0},onLoad:function(e){var t,a=e.channel,n=e.date,r=e.checkInTime,o=e.checkOutTime,c=e.start,d=void 0===c?new Date:c,u=e.end,g=e.range,f=void 0===g?60:g,D=e.grabDates,y=void 0===D?"":D,p=l.getStorageSync("/train/switches")||{};d=(0,i.default)(new Date(d),"yyyy-mm-dd"),t=(0,i.default)(new Date(d).getTime()+h*f,"yyyy-mm-dd"),n=new Date(n).getTime();var m=p.calendar?p.calendar.yuShouDay+p.calendar.calendarDay+1:0,v="";if("train-grabticket"===a){v="支持选多个日期，可大幅度提升成功率！",m>0&&(v="建议开启预约抢票，开售自动抢\n"+v);var b=y?y.split(","):[],w={};b.forEach((function(e){var t=new Date(e).getTime();w[t]=!0})),this.setData({grabDates:w,isShowGrabBtn:b.length>0})}else v=p.calendar&&p.calendar.calendarInfo&&p.calendar.calendarInfo.tips&&p.calendar.calendarInfo.tips.tips||"";this.setData({date:n,options:e,ranges:{start:d,end:t,range:f},chosenStart:Number(r),chosenEnd:Number(o),tips:v,yushouDay:m}),this.setStyle(),this.getPrice(e),s.default.pageView("c_rkis3mqq")},scrollToSelectedMonth:function(){var e=this.data.date,t=(new Date).getMonth()+1,a=new Date(e).getMonth()+1,n=12*(new Date(e).getFullYear()-(new Date).getFullYear())+a-t;if(n){var r=l.createSelectorQuery();r.selectAll(".cal-month").boundingClientRect(),r.exec((function(e){if(e&&e[0]){for(var t=0,a=0;a<n;)t+=e[0][a]&&e[0][a].height||0,a++;l.pageScrollTo({scrollTop:t,duration:300})}}))}},setStyle:function(){var e=this,t=l.createSelectorQuery();t.select(".fixed-container").boundingClientRect(),t.exec((function(t){t&&t[0]&&e.setData({paddingTopOfContent:t[0]&&t[0].height||0})}))},getPrice:function(e){this.getHoliday(e)},getHoliday:function(e){var t=this;o.trainNetWork.get("/holiday").then((function(a){t.setData({holidys:a.dateList||[]}),t.initialize(e)})).catch((function(){}))},initialize:function(e){var a=this,n=[];function r(){return n[n.length-1]}function s(e,t,a){var n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],i=arguments.length>4&&void 0!==arguments[4]&&arguments[4],o=r(),c=n||i?t-1:t;if(n){var d=new Date(a.getTime()-h*c);s(e,d.getDay())}for(var l=c;--l>=0;)if(a&&(n||i)){var u=new Date(a.getTime()-h*(l+1));o.push({text:u.getDate(),date:1,lunarDate:e?e.getLunarDay(u,"D"):null,pricedata:{},disabled:!0})}else o.push({text:"",date:1,pricedata:{}})}l.getStorageSync("train_show_chiness");new Promise((function(e){e(c.default)})).then((function(o){for(var c=a.data,d=c.datePrice,l=c.ranges,u=l.start,g=l.range,f=c.yushouDay,D=c.holidys,y=new Date(u),p=y.getTime(),m="train"===e.channel||"train-grabticket"===e.channel,v=m?f:g,b=function(a){var c=new Date(p+h*a);c-p==0?(n.push([]),s(o,c.getDate(),c,!0)):1===c.getDate()&&(n.push([]),s(o,c.getDay(),c,!1));var l=r(),u=m&&a>=g?"预约":"",f=0===a?"今天":1===a?"明天":c.getDate(),y={text:f,date:Number(c)};if("flight"===e.channel){var b=d[(0,i.default)(c,"yyyy-mm-dd")]||{},S=b.holiday,T=b.icon,k=b.price,q=void 0===k?"":k,x=b.isLowest;y=t(t({},y),{},{price:q,desc:S||T||"",isLowest:x})}else{var M=D.filter((function(e){return e.date===(0,i.default)(c,"yyyy-mm-dd")}))[0],j=M&&M.holiday||"",O=M&&M.icon||"",Y=M&&M.style||"";y=t(t({},y),{},{text:j||f,isReserve:a>=g,lunarDate:o?o.getLunarDay(c,"D"):null,desc:O||u||"",holidayStyle:Y,isWeekend:0===c.getDay()||6===c.getDay()})}if(l.push(y),a===v-1){var P=new Date(c.getFullYear(),c.getMonth()+1,0).getDate()-c.getDate()+1;s(o,P,new Date(c.getTime()+h*P),!1,!0)}w=a+=1},w=0;w<v;)b(w);a.setData({firstMonth:y.getMonth(),firstYear:y.getFullYear(),currentMonth:y.getMonth(),currentYear:y.getFullYear(),dates:n}),a.scrollToSelectedMonth()}))},clickDate:function(e){var t=this.data.options.channel,a=e.currentTarget.dataset||{},n=a.date,s=a.price,o=a.text;if(1!==n&&o){var c={};if("hotel"===t){var d=!1,u=this.data,h=u.state,g=u.chosenStart;if(1===h||g>=n?Object.assign(c,{chosenStart:n,chosenEnd:0,state:2}):(Object.assign(c,{chosenEnd:n,state:1}),d=!0),this.setData(c),!d)return;var f=this.data.chosenStart,D=this.data.chosenEnd,y=getApp().globalData;Object.assign(y,{checkInTime:f,checkOutTime:D})}else{if("train-grabticket"===t){var p=this.data.grabDates;return!p[n]&&Object.keys(p).filter((function(e){return p[e]})).length>=5?void l.showToast({title:"所选日期不能超过5个",icon:"none"}):(p[n]=!p[n],void this.setData({grabDates:p,isShowGrabBtn:0!==Object.keys(p).filter((function(e){return p[e]})).length}))}Object.assign(c,{date:n}),this.setData(c);var m=(0,i.default)(n,"yyyy-mm-dd");r.default.set("date.".concat(t),{chosenStart:{date:n,dateStr:m,price:s}})}setTimeout((function(){l.navigateBack()}),300)}},onTapPage:function(e){n.default.t(e)},onTouchMovePage:function(e){n.default.m(e)},setGrabDates:function(){var e=this.data.grabDates,t=Object.keys(e).filter((function(t){return e[t]})).map((function(e){return(0,a.default)(new Date(parseInt(e)),"YYYY-MM-DD")})).sort((function(e,t){return e.replace(/-/g,"")-t.replace(/-/g,"")}));r.default.set("/train/selectDates",t),l.navigateBack()}},u);
},{isPage:true,isComponent:true,currentFile:'train/pages/calendar/calendar.js'});require("train/pages/calendar/calendar.js");