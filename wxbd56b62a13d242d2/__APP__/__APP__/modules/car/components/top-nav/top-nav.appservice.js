$gwx_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_43 || [];
function gz$gwx_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0, 0, 0,0);'])
Z([3,'navBarCreated'])
Z([[2,'==='],[[7],[3,'appName']],[1,'mycar']])
Z([3,'#fff'])
Z([[2,'&&'],[[7],[3,'currentCar']],[[6],[[7],[3,'currentCar']],[3,'wecarId']]])
Z([3,'plate'])
Z([3,'back-btn'])
Z([[6],[[6],[[6],[[6],[[6],[[7],[3,'currentCar']],[3,'cardData']],[3,'driverLimit']],[3,'data']],[3,'hitInfo']],[3,'highLight']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_43=true;
var x=['./modules/car/components/top-nav/top-nav.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_43_1()
var cWO=_mz(z,'car-nav-bar',['backgroundColor',0,'bind:navBarCreated',1,'customBackBtn',1,'frontColor',2],[],e,s,gg)
var oXO=_v()
_(cWO,oXO)
if(_oz(z,4,e,s,gg)){oXO.wxVkey=1
var lYO=_mz(z,'view',['class',5,'slot',1],[],e,s,gg)
var aZO=_v()
_(lYO,aZO)
if(_oz(z,7,e,s,gg)){aZO.wxVkey=1
}
aZO.wxXCkey=1
_(oXO,lYO)
}
oXO.wxXCkey=1
_(r,cWO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/top-nav/top-nav.wxml'] = [$gwx_XC_43, './modules/car/components/top-nav/top-nav.wxml'];else __wxAppCode__['modules/car/components/top-nav/top-nav.wxml'] = $gwx_XC_43( './modules/car/components/top-nav/top-nav.wxml' );
	;__wxRoute = "modules/car/components/top-nav/top-nav";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/top-nav/top-nav.js";define("modules/car/components/top-nav/top-nav.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../../@babel/runtime/helpers/objectSpread2"),t=o(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=o(require("../../../../dry/cars-drawer/utils"));function o(e){return e&&e.__esModule?e:{default:e}}var i=getApp({allowDefault:!0}).tms.getReporter(),c=!1;Component({properties:{appName:{type:String,value:""},currentCar:{type:Object,value:{}},wecarFlowInfo:{type:Object,value:{}},pageScrollTop:{type:Number,value:0}},observers:{currentCar:function(e){if(!c){console.log("top-nav-currentCar:",e);var r=e.wecarId,t=e.plate,a=e.channel;e&&r&&!t&&(console.log("onUpdateCarPlateShow:",a),i.report2("onUpdateCarPlateShow",a),c=!0)}}},data:{},pageLifetimes:{onUnload:function(){c=!1}},attached:function(){var e=this;return a(t.default.mark((function r(){return t.default.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:console.log("top-nav attached",e.properties.currentCar);case 1:case"end":return r.stop()}}),r)})))()},methods:{onCarinfoClick:function(){var e=getCurrentPages(),r=e[e.length-1].selectComponent("#carTabIndex").selectComponent("#cars-drawer");n.default.toggleDrawer(!0,r),console.log("onCarinfoClick-currentCar",this.data.currentCar);var t=this.data.currentCar,a=t.plate,o=t.channel;a?i.report2("onCarPlateClick",o):i.report2("onUpdateCarinfoClick",o)},onLimitClick:function(){var e=this.data,r=e.currentCar,t=e.appName,a=r.cardData,n=r.wecarId,o=r.plate,i=a.driverLimit.data,c=i.cityName,p=i.cityCode,u=i.longitude,l=i.latitude,d="/modules/limit/pages/detail/detail?wecarId=".concat(n||"","&cityName=").concat(c,"&cityCode=").concat(p,"&longitude=").concat(u,"&latitude=").concat(l,"&plate=").concat(o||"");"mycar"===t&&wx.openEmbeddedMiniProgram?wx.openEmbeddedMiniProgram({appId:"wx65cc950f42e8fff1",path:"".concat(d,"&from=mycarV2")}):wx.navigateTo({url:d}),this.report({26:"7",27:"7017",36:"driverlimit",37:d})},navToMeIndex:function(){wx.navigateTo({url:"/modules/account/pages/me/me"})},navBarCreated:function(e){var t=e.detail;this.triggerEvent("navBarCreated",r({},t))},redirectToAiquting:function(e){var t=getCurrentPages();if(t.length&&t.length<2){var a=t[0],n=a.data.options,o=void 0===n?{}:n;a.setData({currentTab:1,amusementTab:"aiquting",options:r(r({},o),e)})}},viewWecarFlowVipDetail:function(){var r=this;return a(t.default.mark((function a(){var n,o,i,c,p,u,l,d;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:n=r.data,o=n.currentCar,i=n.wecarFlowInfo,p=(c=void 0===i?{}:i).validCarList,u=void 0===p?[]:p,l=o.wecarId,u.every((function(e){return e.wecarId!==o.wecarId}))&&(d=e(u,1),l=d[0].wecarId),r.redirectToAiquting({wecarId:l,from:"topnav"}),r.report({26:"AE",27:"AE012",31:c,32:"navbar",99:{wecarFlowInfo:c,click_type:"navbar"}});case 6:case"end":return t.stop()}}),a)})))()},report:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=this.data.currentCar,a=t.wecarId,n=t.channel,o=this.data.wecarFlowInfo.vipInfo,c=void 0===o?{}:o,p=e[99]||{},u=(new Date).getTime(),l=1e3*(null==c?void 0:c.superGreenVipEndTime)||0,d=l<u,s=0;return c.superGreenVipEndTime&&d?s=2:c.superGreenVipEndTime&&c.superGreenVipFlag&&(s=1),i.report(r({4:a,11:n,30:r({superGreenVipFlag:s,superGreenVipStartTime:c.superGreenVipStartTime,superGreenVipEndTime:c.superGreenVipEndTime,btn_show:"",wecarFlowInfo:{},click_type:""},p),32:"carDetail"},e))}},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarCreated",type:"bind:navBarCreated"},{name:"onCarinfoClick",type:"catch:tap"}],tmsComponentName:"top-nav"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/top-nav/top-nav.js'});require("modules/car/components/top-nav/top-nav.js");