$gwx_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_32 || [];
function gz$gwx_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'head'])
Z([3,'onAvatarTap'])
Z([3,'avatar'])
Z([1,true])
Z([3,'userAvatarUrl'])
Z(z[1])
Z([3,'nickname'])
Z(z[3])
Z([3,'userNickName'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'ready']],[[7],[3,'showAmusement']]],[[2,'||'],[[2,'!'],[[7],[3,'isIOS']]],[[2,'!'],[[7],[3,'isNeedCheckIOSVersion']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_32=true;
var x=['./modules/car/components/me/me.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_32_1()
var cBL=_n('view')
_rz(z,cBL,'class',0,e,s,gg)
var oDL=_mz(z,'tms-user-profile',['bindtap',1,'class',1,'readOnly',2,'type',3],[],e,s,gg)
_(cBL,oDL)
var cEL=_mz(z,'tms-user-profile',['bindtap',5,'class',1,'readOnly',2,'type',3],[],e,s,gg)
_(cBL,cEL)
var hCL=_v()
_(cBL,hCL)
if(_oz(z,9,e,s,gg)){hCL.wxVkey=1
}
hCL.wxXCkey=1
_(r,cBL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/me/me.wxml'] = [$gwx_XC_32, './modules/car/components/me/me.wxml'];else __wxAppCode__['modules/car/components/me/me.wxml'] = $gwx_XC_32( './modules/car/components/me/me.wxml' );
	;__wxRoute = "modules/car/components/me/me";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/me/me.js";define("modules/car/components/me/me.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),r=i(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=i(require("./entity"));function i(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}),c=o.tms.getReporter(),u=wx.getAccountInfoSync(),s="wx65cc950f42e8fff1"===(u&&u.miniProgram&&u.miniProgram.appId),p=o.tms.getSystemInfoSync().platform;Component(e(e(e({properties:{showAmusement:{type:Boolean,value:!1},isNeedCheckIOSVersion:{type:Boolean,value:!0}},data:{isIOS:"ios"===p,ready:!1,isSinanMiniPro:s,questionUrl:"/modules/me/pages/faq/index?from=account",aiqutingInfo:{isTargetUser:!1,aiqutingText:"",AiHighLight:!1},vipInfo:{endTime:0,startTime:0,isVip:!1,vipStatus:0,bindType:0,nameSrc:""}},currentCar:null,created:function(){this.entity=new a.default},attached:function(){var e=this;return n(r.default.mark((function t(){return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.showLoading({mask:!0}),t.next=3,Promise.all([e.renderCouponCount(),e.renderAiqutingStatus()]);case 3:e.setData({ready:!0}),wx.hideLoading(),console.log("me attached",e.data.isIOS);case 6:case"end":return t.stop()}}),t)})))()},methods:{onAvatarTap:function(){this.data.isSinanMiniPro||wx.navigateTo({url:"/modules/account/pages/acctinfo/acctinfo"})},renderCouponCount:function(){var e=this;this.fetchCouponCount().then((function(t){return e.setData({couponCount:"".concat(t,"张可用")})})).catch((function(){return e.setData({couponCount:""})}))},fetchCouponCount:function(){return n(r.default.mark((function e(){var t,n,a;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,o.tms.createRequest().get("user/coupon/count",{status:"1"});case 3:if(t=e.sent,n=t.errCode,a=t.resData,0!==n){e.next=8;break}return e.abrupt("return",a.count);case 8:return e.abrupt("return",Promise.reject({errCode:n}));case 11:return e.prev=11,e.t0=e.catch(0),e.abrupt("return",Promise.reject(e.t0));case 14:case"end":return e.stop()}}),e,null,[[0,11]])})))()},navAiquting:function(){var e=this;return n(r.default.mark((function n(){var a,i;return r.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:e.report({26:"AE",27:"AE001",38:e.data.aiqutingInfo.aiqutingText,40:"centerClick"}),a=getCurrentPages(),(i=a[0]).setData({currentTab:1,amusementTab:"aiquting",options:t(t({},i.data.options),{},{wecarflowFrom:"center"})}),a.length>1&&wx.navigateBack({delta:10});case 5:case"end":return r.stop()}}),n)})))()},renderAiqutingStatus:function(){var e=this;return n(r.default.mark((function t(){var n,i,u,s,p,l,g,f,m,h,d,C,v;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isSinanMiniPro){t.next=2;break}return t.abrupt("return");case 2:return t.prev=2,n=o.tms.getCarManager().getCarInfo(),t.next=6,o.tms.getCarManager().getCarList();case 6:i=t.sent,t.next=12;break;case 9:t.prev=9,t.t0=t.catch(2),wx.hideLoading();case 12:return t.next=14,a.default.getWecarFlowAppInfo(i,n);case 14:if(u=t.sent,s=u.isTargetUser,p=u.earlyVersion,e.currentCar=n,l=n.channel,c.report2("personalCenterShow",l),s){t.next=22;break}return t.abrupt("return");case 22:return t.prev=22,t.next=25,a.default.queryWecarFlowVipInfo(p);case 25:g=t.sent,f=g.resData,m=g.errCode,h=e.formatAiquting(f,m),d=h.aiqutingText,C=h.AiHighLight,v=e.entity.formateVipInfo(f),e.setData({vipInfo:v,aiqutingInfo:{isTargetUser:s,aiqutingText:d,AiHighLight:C}}),console.log("me vipInfo",v),e.report({26:"AE",27:"AE001",38:d,40:"centerShow"}),t.next=39;break;case 35:t.prev=35,t.t1=t.catch(22),e.setData({aiqutingInfo:{isTargetUser:s}}),e.report({26:"AE",27:"AE001",38:"false",40:"centerShow"});case 39:case"end":return t.stop()}}),t,null,[[2,9],[22,35]])})))()},formatAiquting:function(e,t){if(11003===t)return{aiqutingText:"未绑定",AiHighLight:!1};if(11005===t||11006===t)return{aiqutingText:"绑定已失效",AiHighLight:!1};if(0===e.superGreenVipEndTime)return{aiqutingText:"未开通",AiHighLight:!1};var r=(new Date).getTime(),n=1e3*e.superGreenVipEndTime;if(n<=r)return{aiqutingText:"已过期",AiHighLight:!0};var a=this.formateTime(n);return n-r<6048e5?{aiqutingText:"".concat(a," 即将过期"),AiHighLight:!0}:{aiqutingText:"已开通",AiHighLight:!1}},formateTime:function(e){var t=new Date(e),r=t.getMonth()+1,n=t.getDate();return"".concat(r,"月").concat(n)},report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=o.tms.getCarManager().getCarInfo(),n=r.wecarId,a=r.channel;return o.tms.getReporter().report(t({4:n,11:a,32:"carDetail"},e))},navProtocol:function(){wx.navigateTo({url:"/modules/me/pages/protocol/protocol"})},onOrdersClick:function(){var e=this.currentCar.channel;c.report2("onOrdersClick",e),wx.navigateTo({url:"/modules/me/pages/orders/orders"})},onCarlistClick:function(){var e=this.currentCar.channel;c.report2("onCarlistClick",e),wx.navigateTo({url:"/modules/car/pages/carlist/carlist"})},onFaqClick:function(){var e=this.currentCar.channel;c.report2("onFaqClick",e),wx.navigateTo({url:"/modules/me/pages/faq/index?from=account"})},onProtocolClick:function(){var e=this.currentCar.channel;c.report2("onProtocolClick",e),wx.navigateTo({url:"/modules/me/pages/protocol/protocol"})}},tmsAutoReport:!0,tmsReportEvents:[{name:"onAvatarTap",type:"bind:tap"},{name:"navAiquting",type:"bind:tap"},{name:"onOrdersClick",type:"catch:tap"},{name:"onCarlistClick",type:"catch:tap"},{name:"onProtocolClick",type:"catch:tap"},{name:"onFaqClick",type:"catch:tap"}],tmsComponentName:"me"},"tmsAutoReport",!0),"tmsReportEvents",[{name:"onAvatarTap",type:"bind:tap"},{name:"navAiquting",type:"bind:tap"},{name:"onOrdersClick",type:"catch:tap"},{name:"onCarlistClick",type:"catch:tap"},{name:"onProtocolClick",type:"catch:tap"},{name:"onFaqClick",type:"catch:tap"}]),"tmsComponentName","me"));
},{isPage:false,isComponent:true,currentFile:'modules/car/components/me/me.js'});require("modules/car/components/me/me.js");