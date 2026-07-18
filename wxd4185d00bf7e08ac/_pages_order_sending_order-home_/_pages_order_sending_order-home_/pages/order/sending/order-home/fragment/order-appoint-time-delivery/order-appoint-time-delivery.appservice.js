$gwx24_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_19 || [];
function gz$gwx24_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickAppointTimeDeliveryService'])
Z([3,'appoint-time-delivery item-class'])
Z([3,'#333333'])
Z([3,'chevron-right'])
Z([3,'37'])
Z([3,'addServicePopupCancel'])
Z([3,'addServicePopupConfirm'])
Z([3,'onAddServicePopupClose'])
Z([3,'handleAddServicePopupLoad'])
Z([[7],[3,'expressType']])
Z([3,'add-service-popup'])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_19=true;
var x=['./pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_19_1()
var cVF=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var hWF=_mz(z,'svg',['color',2,'icon',1,'size',2],[],e,s,gg)
_(cVF,hWF)
_(r,cVF)
var oXF=_mz(z,'add-service-popup',['bind:cancel',5,'bind:confirm',1,'bind:onAddServicePopupClose',2,'bind:onAsyncLoad',3,'expressType',4,'id',5],[],e,s,gg)
_(r,oXF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.wxml'] = [$gwx24_XC_19, './pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.wxml'];else __wxAppCode__['pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.wxml'] = $gwx24_XC_19( './pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.wxml' );
	;__wxRoute = "pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.js";define("pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),i=require("../../../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../../../@babel/runtime/helpers/objectSpread2"),d=require("../../../../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../../../../static/libs/wx-app-redux/connect.js"),o=require("../../../../../../utils/util.js"),a=m(require("../../order-handler/index.js")),c=require("../../../../../../business/order/add-service/config.js"),p=require("../../../../../../constants/common/index.js"),u=m(require("../../order-handler/panels/add-service/timing-send.js")),s=require("../../../../../../service/api/order/common.js"),l=m(require("../../../../../../business/order/add-service/psds-add-service.js"));function m(e){return e&&e.__esModule?e:{default:e}}var v={properties:{},externalClasses:["item-class"],data:{deliveryLabel:"指定时间准时上门派送"},observers:{"timingSendAppointTime.**, timingSendDependOnSender.**":function(){var e=(0,a.default)().data,n=e.timingSendAppointTime,i=e.timingSendDependOnSender,t="指定时间准时上门派送";null!=n&&n.isSelect&&(t="指定时段"),null!=i&&i.isSelect&&(t="待通知"),this.setData({deliveryLabel:t})}},addServicePopupAsyncLoadPromise:new Promise((function(){})),addServicePopupAsyncLoadResolve:function(){},lifetimes:{attached:function(){var e=(0,o.usePromise)(),n=d(e,2),i=n[0],t=n[1];this.addServicePopupAsyncLoadPromise=i,this.addServicePopupAsyncLoadResolve=t}},methods:{handleAddServicePopupLoad:function(){this.addServicePopupAsyncLoadResolve()},checkPackageHandler:function(){var e=(0,a.default)().data.packageType;return!!(void 0===e?{}:e).name||(wx.showToast({title:"请先输入托寄物信息",icon:"none",duration:3e3}),!1)},mutualExclusion:function(){var e,n,d=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",r=(0,a.default)(),o=r.data,p=o.timingSendAppointTime,u=o.timingSendDependOnSender,s=t({},p),l=t({},u),m=l.isChecked||s.isChecked,v=Boolean(null===(e=r.data.punctualInfo)||void 0===e?void 0:e.isSelect),S=(i(n={},c.APPOINT_TIME_DELIVERY.APPOINT_TIME,v),i(n,"onTime",m),n);return S[d]},clickAppointTimeDeliveryService:function(){var i=this;return n(e().mark((function n(){var d,r,o,m,v,S,T,f,E,A,D,I;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(T=(0,a.default)(),i.checkPackageHandler()){e.next=3;break}return e.abrupt("return");case 3:if(!i.mutualExclusion(c.APPOINT_TIME_DELIVERY.APPOINT_TIME)){e.next=5;break}return e.abrupt("return",wx.showToast({title:"定时派送和准时宝服务不能同时选择",icon:"none",duration:3e3}));case 5:return f=p.CUSTOM_ADD_SERVICE.APPOINT_TIME,e.next=8,(0,s.queryVasInfoListForMini)();case 8:if(e.t0=e.sent,e.t0){e.next=11;break}e.t0=[];case 11:return E=e.t0,A=E.filter((function(e){return e.vasCode===f.fcode}))||[],D=t(t({},A[0]),{},{fcode:"IN26_IN04",introType:"DELIVERY_APPOINT_TIME",isNew:!1,name:"定时派送",priceText:"",recommendInfo:"派送时间你来定，邮寄更顺心",select:!1,showRecommend:!1}),I={appointTime:{isChecked:null===(d=T.data.timingSendAppointTime)||void 0===d?void 0:d.isSelect,isSupport:u.default.supportAppointTimeService(),productCode:"",time:null===(r=T.data.timingSendAppointTime)||void 0===r?void 0:r.value,weekDay:"",day:null===(o=T.data.timingSendAppointTime)||void 0===o?void 0:o.name,amt:c.ADD_SERVICE_LIST.DELIVERY_APPOINT_TIME.amt},deliveryTimeObj:{price:null===(m=T.data.timingSendAppointTime)||void 0===m?void 0:m.price},dependOnSender:{isChecked:!(null===(v=T.data)||void 0===v||null===(S=v.timingSendDependOnSender)||void 0===S||!S.isSelect),isSupport:u.default.supportDependOnSender(),productCode:"",amt:c.ADD_SERVICE_LIST.DELIVERY_DEPEND_ON_SENDER.amt}},e.next=17,i.addServicePopupAsyncLoadPromise;case 17:i.selectComponent("#add-service-popup").show(D,Object.assign({},{appointTimeDeliveryService:I,optionalTime:l.default.getInstance().deliveryAppointTimeList||[]}));case 18:case"end":return e.stop()}}),n)})))()},addServicePopupConfirm:function(e){var n,i,t,d,r,o=(0,a.default)(),p=(e.detail||{}).componentData,s=(void 0===p?{}:p).info,l=u.default.checkAppointTimeService,m=u.default.cancelAppointTimeService,v=null==s||null===(n=s.appointTime)||void 0===n?void 0:n.isChecked,S=(null==s||null===(i=s.deliveryTimeObj)||void 0===i?void 0:i.attr)||(null==s||null===(t=s.appointTime)||void 0===t?void 0:t.modifyOrderExtendAttr2);v&&S?(l({attr:S,date:null==s||null===(r=s.appointTime)||void 0===r?void 0:r.day}),o.$addService.addSeviceMutex(c.ADD_SERVICE_LIST.DELIVERY_APPOINT_TIME.fcode)):m();var T=u.default.checkDependOnSenderService,f=u.default.cancelDependOnSenderService;null!=s&&null!==(d=s.dependOnSender)&&void 0!==d&&d.isChecked?(T(),o.$addService.addSeviceMutex(c.ADD_SERVICE_LIST.DELIVERY_DEPEND_ON_SENDER.fcode)):f(),o.$coupon.getCoupon(),this.selectComponent("#add-service-popup").hide()},addServicePopupCancel:function(){var e=(0,a.default)(),n=u.default.cancelAppointTimeService,i=u.default.cancelDependOnSenderService;n(),i(),e.$coupon.getCoupon(),this.selectComponent("#add-service-popup").hide()},onAddServicePopupClose:function(){this.selectComponent("#add-service-popup").hide()}}};(0,o.compose)(Component,(0,r.connectComponent)((function(e){return{timingSendAppointTime:e.om.timingSendAppointTime,timingSendDependOnSender:e.om.timingSendDependOnSender}})))(v);
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.js'});require("pages/order/sending/order-home/fragment/order-appoint-time-delivery/order-appoint-time-delivery.js");