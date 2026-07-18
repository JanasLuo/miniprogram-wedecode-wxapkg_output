$gwx_XC_65=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_65 || [];
function gz$gwx_XC_65_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_65_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_65_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_65_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_65=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_65=true;
var x=['./pages/middleConsultationIsLogin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_65_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_65";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_65();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/middleConsultationIsLogin/index.wxml'] = [$gwx_XC_65, './pages/middleConsultationIsLogin/index.wxml'];else __wxAppCode__['pages/middleConsultationIsLogin/index.wxml'] = $gwx_XC_65( './pages/middleConsultationIsLogin/index.wxml' );
	;__wxRoute = "pages/middleConsultationIsLogin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/middleConsultationIsLogin/index.js";define("pages/middleConsultationIsLogin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../@babel/runtime/helpers/objectSpread2"),a=require("../../util/util"),i=t(require("../../public/loginUtil")),r=t(require("../../pages/login/util")),o=require("../../util/sgm-log"),n=require("../../util/miniReport").miniReport,u=require("../../api/index.js"),d=getApp();Page({data:{},onLoad:function(t){var a=d.globalData.query,i=void 0===a?{}:a;this.setData({query:e(e({},i),t)})},onShow:function(){var t=this;console.log("进入到login"),wx.getStorage({key:"wxUserData",success:function(e){var a=e.data,i=a.openId,r=a.unionId;t.initWxBind(r,i)},fail:function(){t.getWXCode()}})},filterBuinessSource:function(){return"surveyService"===this.data.query.businessSource?1:"askDoctor"===this.data.query.businessSource?2:"prescriptionClinic"===this.data.query.businessSource?3:void 0},pvReport:function(t){var e={doctorId:this.data.query.doctorId,scenedid:this.filterBuinessSource(),status:(0,a.getPtPin)()?1:2,pageId:"InternetHospital_DoctorConsultRoomBack",appId:this.data.query.appId,openId:t};n("pv",{pageId:"InternetHospital_DoctorConsultRoomBack",pname:"医生诊室后空页面",pparam:JSON.stringify(e)})},getWXCode:function(){var t=this;wx.login({success:function(e){if(e.code){var a=e.code;t.getWXApplet(a)}else t.rootStrategy()},fail:function(){t.rootStrategy()}})},getWXApplet:function(t){var e=this,a=this;u.requestApi("queryWXApplet",{appId:this.data.query.appId||"wx86d0797d34f56442",code:t},"POST").then((function(t){try{(0,o.sgmLog)(3,"静默授权-后置中转页获取unionid",{res:t,appId:appId,query:a.data.query})}catch(t){}if("0000"===t.code&&"{}"!==JSON.stringify(t.data)){var i=t.data.openid,r=t.data.unionid;wx.setStorage({key:"wxUserData",data:{appId:e.data.query.appId,openId:i,unionId:r}}),e.initWxBind(r,i)}else e.rootStrategy()}))},initWxBind:function(t,e){var a=this,i={appId:this.data.query.appId,unionId:t,openId:e};this.pvReport(e),u.requestApi("addWxBind",i,"POST").then((function(t){a.initData()}))},initData:function(){var t=this,e=this.data.query;u.requestApi("queryAuthDiagUrl",e,"POST").then((function(e){if("0000"===e.code){var a=e.data.url,o=t.data.query.scanChannel;o&&(a="".concat(a).concat(encodeURIComponent("&scanChannel=".concat(o)))),a?r.default.redirectToH5({page:a}):t.rootStrategy()}else"1023"===e.code?i.default.toLogin(!0):t.rootStrategy()}))},rootStrategy:function(){var t=this.data.query,e=t.doctorId,a=t.hy_entry;if(e){var i="/pages/webview/index?h5_url=https://m.healthjd.com/doctor/".concat(e,"?doctorId=").concat(e),r=a?"".concat(i,"&hy_entry=").concat(a):i;wx.redirectTo({url:r})}else wx.switchTab({url:"/pages/home/index"})}});
},{isPage:true,isComponent:true,currentFile:'pages/middleConsultationIsLogin/index.js'});require("pages/middleConsultationIsLogin/index.js");