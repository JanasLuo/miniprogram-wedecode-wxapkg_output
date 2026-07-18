$gwx76_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx76_XC_15 || [];
function gz$gwx76_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTapPage'])
Z([3,'onTouchMovePage'])
Z([3,'index'])
Z([3,'month'])
Z([[7],[3,'dates']])
Z(z[2])
Z([3,'cal-month-days'])
Z([3,'it'])
Z([[7],[3,'month']])
Z([3,'date'])
Z([3,'clickDate'])
Z([a,[3,'cal-date '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'chosenStart']],[[7],[3,'chosenEnd']]],[[2,'>='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]],[[2,'<='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenEnd']]]],[[2,'&&'],[[7],[3,'chosenStart']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'chosenStart']]]]],[[2,'&&'],[[7],[3,'date']],[[2,'==='],[[6],[[7],[3,'it']],[3,'date']],[[7],[3,'date']]]]],[1,'cal-colored'],[1,'']]])
Z([[6],[[7],[3,'it']],[3,'date']])
Z([[6],[[7],[3,'it']],[3,'price']])
Z([[6],[[7],[3,'it']],[3,'text']])
Z([[6],[[7],[3,'it']],[3,'desc']])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[2,'==='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']]])
Z([[2,'&&'],[[6],[[7],[3,'it']],[3,'date']],[[6],[[7],[3,'it']],[3,'price']]])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'options']],[3,'channel']],[1,'hotel']],[[2,'!'],[[2,'&&'],[[2,'==='],[[7],[3,'state']],[1,1]],[[7],[3,'chosenEnd']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx76_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx76_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx76_XC_15=true;
var x=['./flight/platform/calendar/calendar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx76_XC_15_1()
var tKJ=_mz(z,'view',['bindtap',0,'bindtouchmove',1],[],e,s,gg)
var eLJ=_v()
_(tKJ,eLJ)
var bMJ=function(xOJ,oNJ,oPJ,gg){
var cRJ=_n('view')
_rz(z,cRJ,'class',6,xOJ,oNJ,gg)
var oTJ=_v()
_(cRJ,oTJ)
var cUJ=function(lWJ,oVJ,aXJ,gg){
var eZJ=_mz(z,'view',['bindtap',10,'class',1,'data-date',2,'data-price',3,'data-text',4],[],lWJ,oVJ,gg)
var b1J=_v()
_(eZJ,b1J)
if(_oz(z,15,lWJ,oVJ,gg)){b1J.wxVkey=1
}
var o2J=_v()
_(eZJ,o2J)
if(_oz(z,16,lWJ,oVJ,gg)){o2J.wxVkey=1
}
var x3J=_v()
_(eZJ,x3J)
if(_oz(z,17,lWJ,oVJ,gg)){x3J.wxVkey=1
}
b1J.wxXCkey=1
o2J.wxXCkey=1
x3J.wxXCkey=1
_(aXJ,eZJ)
return aXJ
}
oTJ.wxXCkey=2
_2z(z,8,cUJ,xOJ,oNJ,gg,oTJ,'it','index','date')
var hSJ=_v()
_(cRJ,hSJ)
if(_oz(z,18,xOJ,oNJ,gg)){hSJ.wxVkey=1
}
hSJ.wxXCkey=1
_(oPJ,cRJ)
return oPJ
}
eLJ.wxXCkey=2
_2z(z,4,bMJ,e,s,gg,eLJ,'month','index','index')
_(r,tKJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx76_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx76_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['flight/platform/calendar/calendar.wxml'] = [$gwx76_XC_15, './flight/platform/calendar/calendar.wxml'];else __wxAppCode__['flight/platform/calendar/calendar.wxml'] = $gwx76_XC_15( './flight/platform/calendar/calendar.wxml' );
	;__wxRoute = "flight/platform/calendar/calendar";__wxRouteBegin = true;__wxAppCurrentFile__="flight/platform/calendar/calendar.js";define("flight/platform/calendar/calendar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../utils/request")),a=e(require("../../utils/rohr-1.0.1")),i=e(require("../../utils/service/storage")),n=e(require("../../utils/date-format")),r=e(require("./lxstat")),s=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("flight",{privacyMode:!1}),d=require("../../../npm/@mtfe/archer/dist/es6/index.js").page;getApp().globalData.lx;d({data:{date:"",dates:[],ranges:{start:"",end:"",range:0},options:{},datePrice:{},state:1},onLoad:function(e){s.hideShareMenu();var t,a=e.date,i=e.checkInTime,r=e.checkOutTime,d=e.start,c=void 0===d?new Date:d,o=e.end,u=e.range,h=void 0===u?60:u;c=(0,n.default)(new Date(c),"yyyy-mm-dd"),t=(0,n.default)(new Date(c).getTime()+864e5*h,"yyyy-mm-dd"),a=new Date(a).getTime(),this.setData({date:a,options:e,ranges:{start:c,end:t,range:h},chosenStart:Number(i),chosenEnd:Number(r)}),this.getPrice(e)},getPrice:function(e){"flight"===e.channel?this.getPriceFlight(e):this.initialize()},getPriceFlight:function(e){var i=this,n={depart:e.depart,arrive:e.arrive};n._token=encodeURIComponent(a.default.r(n)),t.default.get("flight.calendarPrice",n).then((function(e){var t=e.data.dataList,a=void 0===t?[]:t,n={},r=a.map((function(e){return e.price?Number(e.price):99999})),s=String(Math.min.apply(Math,r));a.forEach((function(e){e.isLowest=Boolean(String(e.price)===s),n[e.date]=e})),i.setData({datePrice:n}),i.initialize()})).catch((function(){}))},initialize:function(){var e=[];function t(){return e[e.length-1]}function a(e){for(var a=t(),i=e;--i>=0;)a.push({text:"",date:1,pricedata:{}})}for(var i=this.data,r=i.datePrice,s=i.ranges,d=s.start,c=s.range,o=new Date(d),u=o.getTime(),h=0;h<c;){var l=new Date(u+864e5*h);1!==l.getDate()&&l-u!=0||(e.push([]),a(l.getDay()));var f=r[(0,n.default)(l,"yyyy-mm-dd")]||{},g=f.holiday,p=f.icon,m=f.price,v=void 0===m?"":m,y=f.isLowest;t().push({text:l.getDate(),date:Number(l),price:v,desc:g||p||"",isLowest:y}),h+=1}this.setData({firstMonth:o.getMonth(),firstYear:o.getFullYear(),currentMonth:o.getMonth(),currentYear:o.getFullYear(),dates:e})},clickDate:function(e){r.default.dateClick();var t=this.data.options.channel,a=e.currentTarget.dataset||{},d=a.date,c=a.price,o=a.text;if(1!==d&&o){var u={};if("hotel"===t){var h=!1,l=this.data,f=l.state,g=l.chosenStart;if(1===f||g>=d?Object.assign(u,{chosenStart:d,chosenEnd:0,state:2}):(Object.assign(u,{chosenEnd:d,state:1}),h=!0),this.setData(u),!h)return;var p=this.data.chosenStart,m=this.data.chosenEnd,v=getApp().globalData;Object.assign(v,{checkInTime:p,checkOutTime:m})}else{Object.assign(u,{date:d}),this.setData(u);var y=(0,n.default)(d,"yyyy-mm-dd");i.default.set("date.".concat(t),{chosenStart:{date:d,dateStr:y,price:c}})}setTimeout((function(){s.navigateBack()}),300)}},onTapPage:function(e){a.default.t(e)},onTouchMovePage:function(e){a.default.m(e)},onShow:function(){r.default.pv()},onHide:function(){r.default.pd()},onUnload:function(){r.default.pd()}});
},{isPage:true,isComponent:true,currentFile:'flight/platform/calendar/calendar.js'});require("flight/platform/calendar/calendar.js");