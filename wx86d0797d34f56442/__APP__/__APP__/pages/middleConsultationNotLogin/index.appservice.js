$gwx_XC_66=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_66 || [];
function gz$gwx_XC_66_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_66_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_66_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_66=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_66=true;
var x=['./pages/middleConsultationNotLogin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_66_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_66";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_66();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/middleConsultationNotLogin/index.wxml'] = [$gwx_XC_66, './pages/middleConsultationNotLogin/index.wxml'];else __wxAppCode__['pages/middleConsultationNotLogin/index.wxml'] = $gwx_XC_66( './pages/middleConsultationNotLogin/index.wxml' );
	;__wxRoute = "pages/middleConsultationNotLogin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/middleConsultationNotLogin/index.js";define("pages/middleConsultationNotLogin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../util/util"),r=require("../../util/sgm-log"),o=require("../../api/index.js"),a=require("../../util/miniReport").miniReport,i=getApp();Page({data:{},onLoad:function(e){var r=i.globalData.query,o=void 0===r?{}:r;this.setData({query:t(t({},o),e)})},onShow:function(){var t=this;wx.getStorage({key:"wxUserData",success:function(e){var r=e.data.openId;t.getReportingStatus(r)},fail:function(){t.getWXCode()}})},getWXCode:function(){var t=this;wx.login({success:function(e){if(e.code){var r=e.code;t.getWXApplet(r)}else t.rootStrategy()},fail:function(){t.rootStrategy()}})},filterBuinessSource:function(){return"surveyService"===this.data.query.businessSource?1:"askDoctor"===this.data.query.businessSource?2:"prescriptionClinic"===this.data.query.businessSource?3:void 0},pvReport:function(t){var r=this.data.query||{},o=r.channel,i=void 0===o?"-100":o,n=r.doctorId,s=void 0===n?"-100":n,d=r.appId,u={channel:i,doctorId:s,appId:void 0===d?"-100":d,openid:t||"-100",scenedid:this.filterBuinessSource(),status:(0,e.getPtPin)()?1:2,pageId:"InternetHospital_DoctorConsultRoomForward"};a("pv",{pageId:"InternetHospital_DoctorConsultRoomForward",pname:"医生诊室前空页面",pparam:JSON.stringify(u)})},getWXApplet:function(t){var e=this,a=this;o.requestApi("queryWXApplet",{appId:this.data.query.appId||"wx86d0797d34f56442",code:t},"POST").then((function(t){try{(0,r.sgmLog)(3,"静默授权-前置中转页获取unionid",{res:t,appId:appId,query:a.data.query})}catch(t){}if("0000"===t.code&&"{}"!==JSON.stringify(t.data)){var o=t.data.openid,i=t.data.unionid;wx.setStorage({key:"wxUserData",data:{appId:e.data.query.appId,openId:o,unionId:i}}),e.getReportingStatus(o)}else e.rootStrategy()}))},getReportingStatus:function(t){var e=this,r=this.data.query,a=r.appId,i=r.businessSource,n=r.doctorId,s=r.hy_entry,d={appId:a,openId:t,businessSource:i,doctorId:n,tenantType:"JD8888",hy_entry:s};o.requestApi("queryDiagUrl",d,"POST").then((function(r){"0000"===r.code?r.data.url?(e.pvReport(t),wx.redirectTo({url:r.data.url})):(e.pvReport(t),e.rootStrategy()):e.rootStrategy()}))},rootStrategy:function(){var t=this.data.query,e=t.businessSource,r=t.doctorId,o=t.appId,a=t.hy_entry;if("askDoctor"===e&&r){var i="/pages/middleConsultationIsLogin/index?doctorId=".concat(r,"&businessSource=").concat(e,"&appId=").concat(o),n=a?"".concat(i,"&hy_entry=").concat(a):i;wx.redirectTo({url:n})}wx.switchTab({url:"/pages/home/index"})}});
},{isPage:true,isComponent:true,currentFile:'pages/middleConsultationNotLogin/index.js'});require("pages/middleConsultationNotLogin/index.js");