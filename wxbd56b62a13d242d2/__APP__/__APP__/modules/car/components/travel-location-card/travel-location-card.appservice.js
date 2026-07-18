$gwx_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_46 || [];
function gz$gwx_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[12],[[6],[[7],[3,'helper']],[3,'showTravelMap']],[[5],[[5],[[7],[3,'appName']]],[[7],[3,'currentCar']]]],[[12],[[6],[[7],[3,'helper']],[3,'showSendLocation']],[[5],[[7],[3,'currentCar']]]]])
Z([3,'wrap'])
Z([[7],[3,'loading']])
Z([[12],[[6],[[7],[3,'helper']],[3,'showTravelMap']],[[5],[[5],[[7],[3,'appName']]],[[7],[3,'currentCar']]]])
Z([[7],[3,'showSendCar']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_46=true;
var x=['./modules/car/components/travel-location-card/travel-location-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_46_1()
var eFP=_v()
_(r,eFP)
if(_oz(z,0,e,s,gg)){eFP.wxVkey=1
var bGP=_n('view')
_rz(z,bGP,'class',1,e,s,gg)
var oHP=_v()
_(bGP,oHP)
if(_oz(z,2,e,s,gg)){oHP.wxVkey=1
}
else{oHP.wxVkey=2
var xIP=_v()
_(oHP,xIP)
if(_oz(z,3,e,s,gg)){xIP.wxVkey=1
}
var oJP=_v()
_(oHP,oJP)
if(_oz(z,4,e,s,gg)){oJP.wxVkey=1
}
xIP.wxXCkey=1
oJP.wxXCkey=1
}
oHP.wxXCkey=1
_(eFP,bGP)
}
eFP.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/travel-location-card/travel-location-card.wxml'] = [$gwx_XC_46, './modules/car/components/travel-location-card/travel-location-card.wxml'];else __wxAppCode__['modules/car/components/travel-location-card/travel-location-card.wxml'] = $gwx_XC_46( './modules/car/components/travel-location-card/travel-location-card.wxml' );
	;__wxRoute = "modules/car/components/travel-location-card/travel-location-card";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/travel-location-card/travel-location-card.js";define("modules/car/components/travel-location-card/travel-location-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,r=require("../../../../@babel/runtime/helpers/objectSpread2"),a=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},t=require("../../../../@babel/runtime/helpers/asyncToGenerator");var n,o=getApp({allowDefault:!0}),c=o.tms.getReporter(),i=o.tms.createRequest({withAuth:!0});Component({properties:{currentCar:{type:Object,value:{}},appName:{type:String,value:""},loading:{type:Boolean,value:!1}},observers:{currentCar:(n=t(a.default.mark((function e(r){var t,n,o,c,s,l,d,u;return a.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=r.wecarId,n=r.channel,e.next=3,a="car/getbasicinfo",p={wecarId:t},i.post(a,p).then((function(e){var r=e.errCode,a=e.resData;return 0!==r?Promise.reject(e):Promise.resolve(a)})).catch((function(e){return Promise.reject(e)}));case 3:o=e.sent,c=(o||{}).config,s=void 0===c?{}:c,l=Number(s.iotPolicy),d=Number(s.wxIotChannel),u=Number(s.deviceId),(0!==d&&d||2!==l)&&(0!==u&&u||1!==l)&&n&&"720000"!==n?this.setData({showSendCar:!0}):this.setData({showSendCar:!1});case 9:case"end":return e.stop()}var a,p}),e,this)}))),function(e){return n.apply(this,arguments)})},data:{},methods:{onTravelServiceClick:function(){var e=this.data.currentCar,r=e.wecarId,a=e.channel,t=e.cardData,n=(void 0===t?{}:t).travel,o=void 0===n?{}:n,c=o.stravelid,i=void 0===c?"":c,s=o.passwd,l=void 0===s?"":s,d="",u="720000"===a?"":r;d=i?"/modules/travelmap/pages/travelmap?from=index&travelid=".concat(i,"&passwd=").concat(l,"&wecarId=").concat(u||"","&channel=").concat(a||""):"/modules/travelmap/pages/travelmap?from=index&wecarId=".concat(u||"","&channel=").concat(a||""),wx.navigateTo({url:d}),this.report({26:"F",27:"F001",36:i})},onSendCarClick:function(){var e=this.data.currentCar.wecarId;wx.navigateTo({url:"/modules/trails/pages/send2carintro/send2carintro?wecarId=".concat(e)}),this.report({26:"7",27:"7030"})},report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},a=this.data.currentCar,t=a.wecarId,n=a.channel;return c.report(r({4:t,11:n,32:"carDetail"},e))}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTravelServiceClick",type:"bind:tap"},{name:"onSendCarClick",type:"bind:tap"}],tmsComponentName:"travel-location-card"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/travel-location-card/travel-location-card.js'});require("modules/car/components/travel-location-card/travel-location-card.js");