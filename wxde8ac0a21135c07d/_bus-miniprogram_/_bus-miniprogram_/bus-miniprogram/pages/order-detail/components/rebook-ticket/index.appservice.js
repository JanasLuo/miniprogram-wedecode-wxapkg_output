$gwx72_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_66 || [];
function gz$gwx72_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShowTicketModule']])
Z([3,'clickConfirmBtn'])
Z([3,'getPageFrom'])
Z([[7],[3,'btnText']])
Z([1,30])
Z([[7],[3,'cityData']])
Z([[7],[3,'startDate']])
Z([[7],[3,'withBubble']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_66=true;
var x=['./bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_66_1()
var eP1=_v()
_(r,eP1)
if(_oz(z,0,e,s,gg)){eP1.wxVkey=1
var bQ1=_mz(z,'select-city-calendar',['bind:clickBtn',1,'bind:getPageFrom',1,'btnText',2,'calendarRange',3,'cityData',4,'startDate',5,'withBubble',6],[],e,s,gg)
_(eP1,bQ1)
}
eP1.wxXCkey=1
eP1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'] = [$gwx72_XC_66, './bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml'] = $gwx72_XC_66( './bus-miniprogram/pages/order-detail/components/rebook-ticket/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/rebook-ticket/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js";define("bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../../@babel/runtime/helpers/objectSpread2"),a=t(require("../../order-status")),r=t(require("../../../../../npm/date-fns/format/index.js")),i=require("../../../../common/route"),d=t(require("../../../../common/lx"));Component({properties:{orderInfo:{type:Object,value:{},observer:function(){this.initStatus()}},withBubble:{type:Boolean,value:!1}},options:{},data:{departureCityName:"",arrivalCityName:"",cityData:{departureCityName:"",departureCityCode:"",departureStationName:"",departureStationCode:"",arrivalCityName:"",arrivalCityCode:"",arrivalStationName:"",arrivalStationCode:""},startDate:"",btnText:"",isShowTicketModule:!1},methods:{initStatus:function(){var t=this,r=this.data.orderInfo&&this.data.orderInfo.orderStatus,i=this.getStationAndDate(),o=i.departureCityName,n=void 0===o?"":o,u=i.arrivalCityName,s=void 0===u?"":u,f=i.departureCityCode,C=void 0===f?"":f,l=i.arrivalCityCode,y=void 0===l?"":l,m=i.startDate,c=void 0===m?"":m,v=i.btnText,h=void 0===v?"":v;this.setData({departureCityName:n,arrivalCityName:s,cityData:e(e({},this.data.cityData),{},{departureCityName:n,arrivalCityName:s,departureCityCode:C,arrivalCityCode:y}),startDate:c,isShowTicketModule:!([a.default.TO_PAY,a.default.TICKET_REFUND_FAIL].indexOf(r)>-1),btnText:h},(function(){t.data.isShowTicketModule&&d.default.trafficModuleView("b_traffic_ju59lsjs_mv")}))},getPageFrom:function(t){this.triggerEvent("getPageFrom",t.detail)},getStationAndDate:function(){var t=this.data.orderInfo||{},e=t.orderStatus,i="",d="",o="",n="",u=t.returnjourneyDate||(0,r.default)(new Date,"YYYY-MM-DD"),s="";switch(e){case a.default.TICKET_SUCCESS:case a.default.PAID:case a.default.TICKETING:i=this.data.orderInfo&&this.data.orderInfo.arrivalCityName,d=this.data.orderInfo&&this.data.orderInfo.departureCityName,o=this.data.orderInfo&&this.data.orderInfo.arrivalCityCode,n=this.data.orderInfo&&this.data.orderInfo.departureCityCode,s="购买返程车票";break;case a.default.TO_PAY:case a.default.TICKET_REFUND_FAIL:break;default:i=this.data.orderInfo&&this.data.orderInfo.departureCityName,d=this.data.orderInfo&&this.data.orderInfo.arrivalCityName,o=this.data.orderInfo&&this.data.orderInfo.departureCityCode,n=this.data.orderInfo&&this.data.orderInfo.arrivalCityCode,s="重新购买车票"}return{departureCityName:i,arrivalCityName:d,departureCityCode:o,arrivalCityCode:n,startDate:u,btnText:s}},clickConfirmBtn:function(t){var r=t&&t.detail,o=r.departureCityName,n=void 0===o?"":o,u=r.arrivalCityName,s=void 0===u?"":u,f=r.startDate,C=void 0===f?"":f,l=this.data.orderInfo&&this.data.orderInfo.orderStatus;[a.default.TICKET_SUCCESS,a.default.TICKETING].indexOf(l)>-1?d.default.trafficModuleClick("b_hdKFd",{arrive_city_name:s,depart_city_name:n,go_date:C}):d.default.trafficModuleClick("b_traffic_85sqt5en_mc",{arrive_city_name:s,depart_city_name:n,go_date:C}),(0,i.goListPage)(e({},t.detail))}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js'});require("bus-miniprogram/pages/order-detail/components/rebook-ticket/index.js");