$gwx_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_36 || [];
function gz$gwx_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'service-container '],[[2,'?:'],[[12],[[6],[[7],[3,'helper']],[3,'isOddCount']],[[5],[[5],[[7],[3,'currentCar']]],[[7],[3,'showSendCar']]]],[1,'odd'],[1,'']]])
Z([[7],[3,'showSendCar']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'currentCar']],[3,'config']],[[6],[[6],[[7],[3,'currentCar']],[3,'config']],[3,'trails']]],[[2,'!'],[[12],[[6],[[7],[3,'helper']],[3,'isTrailValid']],[[5],[[7],[3,'currentCar']]]]]])
Z([[2,'!'],[[12],[[6],[[7],[3,'helper']],[3,'isTraveling']],[[5],[[7],[3,'currentCar']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_36=true;
var x=['./modules/car/components/send2car-service-card/send2car-service-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_36_1()
var l1M=_n('view')
_rz(z,l1M,'class',0,e,s,gg)
var a2M=_v()
_(l1M,a2M)
if(_oz(z,1,e,s,gg)){a2M.wxVkey=1
}
var t3M=_v()
_(l1M,t3M)
if(_oz(z,2,e,s,gg)){t3M.wxVkey=1
}
var e4M=_v()
_(l1M,e4M)
if(_oz(z,3,e,s,gg)){e4M.wxVkey=1
}
a2M.wxXCkey=1
t3M.wxXCkey=1
e4M.wxXCkey=1
_(r,l1M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/send2car-service-card/send2car-service-card.wxml'] = [$gwx_XC_36, './modules/car/components/send2car-service-card/send2car-service-card.wxml'];else __wxAppCode__['modules/car/components/send2car-service-card/send2car-service-card.wxml'] = $gwx_XC_36( './modules/car/components/send2car-service-card/send2car-service-card.wxml' );
	;__wxRoute = "modules/car/components/send2car-service-card/send2car-service-card";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/send2car-service-card/send2car-service-card.js";define("modules/car/components/send2car-service-card/send2car-service-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,a=require("../../../../@babel/runtime/helpers/objectSpread2"),r=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");var n,c=getApp({allowDefault:!0}),o=c.tms.getReporter(),i=c.tms.createRequest({withAuth:!0}),s=c.tms.getLogManager(),l=c.tms.getRealtimeLogManager(),d=!1;function u(){var e;(e=console).log.apply(e,arguments),s.log.apply(s,arguments),l.info.apply(l,arguments)}Component({behaviors:[],properties:{currentCar:{type:Object,value:{}},loading:{type:Boolean,value:!1}},observers:{currentCar:(n=t(r.default.mark((function e(a){var t,n,c,s,l,p,v,h;return r.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t=a.wecarId,n=a.channel,t){e.next=4;break}return this.setData({showSendCar:!1}),e.abrupt("return");case 4:return e.next=6,r="car/getbasicinfo",m={wecarId:t},i.post(r,m).then((function(e){var a=e.errCode,r=e.resData;return 0!==a?Promise.reject(e):Promise.resolve(r)})).catch((function(e){return Promise.reject(e)}));case 6:c=e.sent,s=(c||{}).config,l=void 0===s?{}:s,p=Number(l.iotPolicy),v=Number(l.wxIotChannel),h=Number(l.deviceId),(0!==v&&v||2!==p)&&(0!==h&&h||1!==p)&&n&&"720000"!==n?(u("showSendCar",!0),this.setData({showSendCar:!0}),d||(o.report2("send2carStaticCardShow",n),d=!0)):(u("showSendCar",!1),this.setData({showSendCar:!1}));case 12:case"end":return e.stop()}var r,m}),e,this)}))),function(e){return n.apply(this,arguments)})},data:{cdnPath:"https://moss.tai.qq.com/src/mycar/car/",showSendCar:!1},pageLifetimes:{hide:function(){d=!1}},lifetimes:{created:function(){},attached:function(){},moved:function(){},detached:function(){}},methods:{report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=this.data.currentCar,t=r.wecarId,n=r.channel;return o.report(a({4:t,11:n,32:"carDetail"},e))},onSendCarClick:function(){var e=this.data.currentCar,a=e.wecarId,r=e.channel;wx.navigateTo({url:"/modules/trails/pages/send2carintro/send2carintro?wecarId=".concat(a)}),o.report2("send2carStaticCardClick",r)},onTrailsClick:function(){var e=this.data.currentCar,a=e.wecarId,r=e.config,t=e.cardData,n=void 0===t?{}:t,c=e.channel,i=n.trail,s=(void 0===i?{}:i).traceOn,l=n.trailCloudTripSwitch,d=(void 0===l?{}:l).cloudTripSwitch;if(a&&r.trails){var u="";u=s&&2===d?"/modules/trails/pages/index/index?wecarId=".concat(a):"/modules/trails/pages/unavailable/unavailable?title=途迹功能暂未开启&btnTxt=激活功能&wecarId=".concat(a),wx.navigateTo({url:u}),o.report2("onTrailStaticCardClick",c)}},onParkingClick:function(){var e=this.data.currentCar,a=e.wecarId,r=e.channel,t="/modules/car/pages/parking/parking?source=homepage&channelId=".concat(r);a&&"720000"!==r&&(t="".concat(t,"&wecarId=").concat(a)),wx.navigateTo({url:t}),o.report2("onParkingStaticCardClick",r)},onTravelServiceClick:function(){var e=this.data.currentCar,a=e.wecarId,r=e.channel,t=e.cardData,n=(void 0===t?{}:t).travel,c=void 0===n?{}:n,i=c.stravelid,s=void 0===i?"":i,l=c.passwd,d=void 0===l?"":l,u="",p="720000"===r?"":a;u=s?"/modules/travelmap/pages/travelmap?from=index&travelid=".concat(s,"&passwd=").concat(d,"&wecarId=").concat(p||"","&channel=").concat(r||""):"/modules/travelmap/pages/travelmap?from=index&wecarId=".concat(p||"","&channel=").concat(r||""),wx.navigateTo({url:u}),o.report2("onTravelStaticCardClick",r)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onSendCarClick",type:"bind:tap"},{name:"onTrailsClick",type:"catch:tap"},{name:"onParkingClick",type:"catch:tap"},{name:"onTravelServiceClick",type:"bind:tap"}],tmsComponentName:"send2car-service-card"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/send2car-service-card/send2car-service-card.js'});require("modules/car/components/send2car-service-card/send2car-service-card.js");