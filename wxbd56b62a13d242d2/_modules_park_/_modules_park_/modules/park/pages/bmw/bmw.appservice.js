$gwx14_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_0 || [];
function gz$gwx14_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'gotOpenResult']])
Z([[7],[3,'shownTipMsg']])
Z([[7],[3,'canGobackToApp']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_0=true;
var x=['./modules/park/pages/bmw/bmw.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
if(_oz(z,1,e,s,gg)){xC.wxVkey=1
}
var oD=_v()
_(oB,oD)
if(_oz(z,2,e,s,gg)){oD.wxVkey=1
}
xC.wxXCkey=1
oD.wxXCkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/park/pages/bmw/bmw.wxml'] = [$gwx14_XC_0, './modules/park/pages/bmw/bmw.wxml'];else __wxAppCode__['modules/park/pages/bmw/bmw.wxml'] = $gwx14_XC_0( './modules/park/pages/bmw/bmw.wxml' );
	;__wxRoute = "modules/park/pages/bmw/bmw";__wxRouteBegin = true;__wxAppCurrentFile__="modules/park/pages/bmw/bmw.js";define("modules/park/pages/bmw/bmw.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../../@babel/runtime/helpers/objectSpread2"),o=(e=require("../../BmwPark"))&&e.__esModule?e:{default:e};var s=getApp({allowDefault:!0}).tms,n=s.getLogManager(),a=s.formatPlate,r="1",i="2",u="3";Page({data:{gotOpenResult:!1,canGobackToApp:!1,isSuccessful:!0,title:"",retStatusCode:0,retStatusMsg:"",retOpenType:"",shownStatusMsg:"",shownTipMsg:""},isFirstShow:!0,options:{vin:"",plate:"",plateColor:"",openType:"",scene:""},openServiceRet:0,isSigningAutoPay:!1,onLoad:function(e){wx.redirectTo({url:"/modules/park/pages/closeservice/closeservice"})},onShow:function(){if(this.isFirstShow){this.isFirstShow=!1,wx.showLoading({title:"开通中..."});var e=this.options.openType;e===r?this.openService():e===i?this.openAutoPay():e===u?this.openServiceAndAutoPay():(o.default.reportOpenServiceResult(!0,this.options.plate,"".concat(o.default.STATUS.ERR_PARAM," 车牌号不合法 invalid param type")),this.setResult(!1,"开通失败",o.default.STATUS.ERR_PARAM,"type参数不合法","参数错误"))}},appLaunchByApp:function(){var e=wx.getStorageSync("appShowScene");return 1036===e||1069===e},openService:function(){var e=this,t=this.options,s=t.vin,r=t.plate,i=t.plateColor,u=t.scene;o.default.openService(s,r,i,u).then((function(){return e.setResult(!0,"开通成功",o.default.STATUS.OK,"开通停车服务成功","您的车辆 ".concat(a(r)," 已成功开通智慧停车服务"))})).catch((function(t){n.error("开通服务失败：".concat(JSON.stringify(t)));var s=o.default.formatServiceOpenErr(t,r),a=s.retStatusCode,i=s.retStatusMsg,u=s.shownStatusMsg;e.setResult(!1,"开通失败",a,i,u)}))},openAutoPay:function(){var e=this,t=this.options,s=t.vin,a=t.plate,r=t.scene;o.default.getSignAutoPayParam(s,a,r).then(this.startOpenAutoPayProgress).catch((function(t){n.error("开通免密支付失败：".concat(JSON.stringify(t)));var s=o.default.formatServiceOpenErr(t,a),r=s.retStatusCode,i=s.retStatusMsg,u=s.shownStatusMsg;r===o.default.STATUS.ERR_OTHER_LOGGING?e.setResult(!1,"开通失败",r,i,"请使用开通智慧停车服务同一账号开通免密支付"):e.setResult(!1,"开通失败",r,i,u)}))},openServiceAndAutoPay:function(){var e=this,t=this.options,s=t.vin,r=t.plate,i=t.plateColor,u=t.scene;o.default.openService(s,r,i,u).then((function(){e.openServiceRet=o.default.STATUS.OK})).catch((function(t){n.warn("同时开通服务和免密，开通服务失败：".concat(JSON.stringify(t)));var s=t&&t.errCode;return s===o.default.STATUS.ERR_SERVICE_OPEN?(e.openServiceRet=s,null):Promise.reject(t)})).then((function(){o.default.getSignAutoPayParam(s,r,u).then(e.startOpenAutoPayProgress).catch((function(t){if(n.error("同时开通服务和免密，获取免密签约参数失败：".concat(JSON.stringify(t))),o.default.formatServiceOpenErr(t,r).retStatusCode===o.default.STATUS.ERR_AUTOPAY_OPEN)if(e.openServiceRet===o.default.STATUS.ERR_SERVICE_OPEN){var s="车辆已开通停车服务及免密支付，请勿重复开通";e.setResult(!1,"开通失败",o.default.STATUS.ERR_REPEAT_OPEN,s,s)}else if(e.openServiceRet===o.default.STATUS.OK){var i="您的车辆 ".concat(a(r)," 已成功开通智慧停车服务及免密支付");e.setResult(!0,"开通成功",o.default.STATUS.OK,"开通智慧停车服务及免密支付成功",i)}else e.setResult(!1,"开通失败",o.default.STATUS.ERR_UNKNOWN,"免密支付已开通，停车服务开通状态未知");else{var u="您的车辆 ".concat(a(r)," 已成功开通智慧停车服务"),c=o.default.STATUS.ERR_SERVICE_OPEN_AUTOPAY_NOT;e.setResult(!0,"智慧停车开通成功",c,"停车服务开通成功，免密支付开通失败",u,"*免密支付开通失败，请稍后重试")}}))})).catch((function(t){n.error("同时开通服务和免密，开通服务失败：".concat(JSON.stringify(t)));var s=o.default.formatServiceOpenErr(t,r),a=s.retStatusCode,i=s.retStatusMsg,u=s.shownStatusMsg;e.setResult(!1,"开通失败",a,i,u)}))},startOpenAutoPayProgress:function(e){var s=this,r=(e||{}).preOpenId,c=void 0===r?"":r;if(""!==c){wx.hideLoading();var l={businessType:"wxpayIncarRoute",extraData:{preopen_id:c}};n.log("尝试拉起小程序，参数：".concat(JSON.stringify(l))),wx.openBusinessView(t(t({},l),{},{success:function(){n.log("拉起success"),s.updateOpenAutoPayResult()},fail:function(e){n.error("拉起微信车主服务小程序失败：".concat(JSON.stringify(e)));var t=e&&e.errCode;if(s.options.openType===i)if(-3===t)s.setResult(!1,"开通失败",o.default.STATUS.ERR_AUTOPAY_NOT_OPEN,"用户取消了免密支付开通","您已取消开通免密支付");else{var r="打开微信车主服务小程序开通免密支付流程异常";s.setResult(!1,"开通失败",o.default.STATUS.ERR_AUTOPAY_NOT_OPEN,r,r)}else{if(s.options.openType!==u)throw new Error("打开小程序失败，非法openType ".concat(s.options.openType));if(-3===t){var c="您的车辆 ".concat(a(s.options.plate)," 已成功开通智慧停车服务");s.setResult(!0,"智慧停车开通成功",o.default.STATUS.ERR_SERVICE_OPEN_AUTOPAY_NOT,"停车服务开通成功，免密支付开通失败，用户取消了免密支付开通",c,"*您已取消开通免密支付")}else{var l="您的车辆 ".concat(a(s.options.plate)," 已成功开通智慧停车服务");s.setResult(!0,"智慧停车开通成功",o.default.STATUS.ERR_SERVICE_OPEN_AUTOPAY_NOT,"停车服务开通成功，免密支付开通失败",l,"*免密支付开通失败，请稍后重试")}}},complete:function(){n.log("拉起complete"),s.options.scene&&o.default.setQrCodeComplete(s.options.scene)}}))}else{n.error("获取签约数据失败，参数不完整：".concat(JSON.stringify(e)));this.setResult(!1,"开通失败",o.default.STATUS.ERR_AUTOPAY_NOT_OPEN,"获取签约数据失败","获取签约数据失败")}},setResult:function(e,t,o,s){var n=arguments.length>4&&void 0!==arguments[4]?arguments[4]:"",a=arguments.length>5&&void 0!==arguments[5]?arguments[5]:"";wx.hideLoading(),this.setData({isSuccessful:e,title:t,retStatusCode:o,retStatusMsg:s,shownStatusMsg:n,shownTipMsg:a,gotOpenResult:!0})},updateOpenAutoPayResult:function(){var e=this;wx.showLoading({title:"开通中..."}),o.default.getServiceStatus(this.options.plate,this.options.vin).then((function(t){if(e.options.openType===i)if(t.autoPay){var s="您的车辆 ".concat(a(e.options.plate)," 已成功开通免密支付");e.setResult(!0,"开通成功",o.default.STATUS.OK,"开通免密支付成功",s)}else{e.setResult(!1,"开通失败",o.default.STATUS.ERR_AUTOPAY_NOT_OPEN,"免密支付未开通","免密支付未开通")}else if(e.options.openType===u)if(t.autoPay){var r="您的车辆 ".concat(a(e.options.plate)," 已成功开通智慧停车服务及免密支付");e.setResult(!0,"开通成功",o.default.STATUS.OK,"开通停车服务及免密支付成功",r)}else{var c="您的车辆 ".concat(a(e.options.plate)," 已成功开通智慧停车服务");e.setResult(!0,"智慧停车开通成功",o.default.STATUS.ERR_SERVICE_OPEN_AUTOPAY_NOT,"停车服务开通成功，免密支付开通失败",c,"*免密支付开通失败，请稍后重试")}else e.setResult(!1,"开通失败",o.default.STATUS.ERR_UNKNOWN,"未知错误","未知错误"),n.error("非法开通服务类型：".concat(e.options.openType))})).catch((function(t){n.error("查询服务开通状态失败：".concat(JSON.stringify(t))),e.setResult(!1,"开通失败",o.default.STATUS.ERR_SERVER,"查询服务开通状态失败","查询服务开通状态失败")}))},returnToAppError:function(e){wx.showToast({title:"返回到APP失败",icon:"none"}),n.error("跳转回APP失败：".concat(e.detail.errMsg)),this.setData({canGobackToApp:!1})},tmsAutoReport:!0,tmsReportEvents:[{name:"returnToAppError",type:"bind:error"}]});
},{isPage:true,isComponent:true,currentFile:'modules/park/pages/bmw/bmw.js'});require("modules/park/pages/bmw/bmw.js");