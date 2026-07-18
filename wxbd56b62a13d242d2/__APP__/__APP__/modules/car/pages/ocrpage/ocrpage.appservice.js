$gwx_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_70 || [];
function gz$gwx_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCamera']])
Z([3,'onReportPageTouch'])
Z([3,'ocr-section'])
Z([[2,'!'],[[7],[3,'fitSmallScreen']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_70=true;
var x=['./modules/car/pages/ocrpage/ocrpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_70_1()
var bKZ=_v()
_(r,bKZ)
if(_oz(z,0,e,s,gg)){bKZ.wxVkey=1
}
var oLZ=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var xMZ=_v()
_(oLZ,xMZ)
if(_oz(z,3,e,s,gg)){xMZ.wxVkey=1
}
xMZ.wxXCkey=1
_(r,oLZ)
bKZ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/ocrpage/ocrpage.wxml'] = [$gwx_XC_70, './modules/car/pages/ocrpage/ocrpage.wxml'];else __wxAppCode__['modules/car/pages/ocrpage/ocrpage.wxml'] = $gwx_XC_70( './modules/car/pages/ocrpage/ocrpage.wxml' );
	;__wxRoute = "modules/car/pages/ocrpage/ocrpage";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/ocrpage/ocrpage.js";define("modules/car/pages/ocrpage/ocrpage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=r(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("./logic/Controller"));function r(e){return e&&e.__esModule?e:{default:e}}var o=getApp({allowDefault:!0}).tms;Page({data:{isIpx:!wx.getSystemInfoSync().model.search("iPhone X"),fitSmallScreen:!1,from:"",agreeCard:!1},carinfo:{},onLoad:function(e){var r=this;return a(t.default.mark((function a(){var c,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r.options=e,t.next=3,o.getLoginInfo();case 3:c=t.sent,u=c.userId,n.default.setWecarId(e.wecarId||""),n.default.setUserId(u||""),n.default.reportStat("A053",{30:e.from});case 8:case"end":return t.stop()}}),a)})))()},onShow:function(){var e=this;return a(t.default.mark((function a(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.clickedChooseAlbumPhoto){t.next=2;break}return t.abrupt("return");case 2:return t.next=4,e.queryAuthorization();case 4:e.initDeviceScreenFit();case 5:case"end":return t.stop()}}),a)})))()},takePhoto:function(){var e=this;n.default.reportStat("A054",{30:"takephoto"}),wx.showLoading({mask:!0,title:"识别中..."}),wx.createCameraContext().takePhoto({quality:"high",success:function(r){e.setData({tempImagePath:r.tempImagePath}),n.default.takePhotoOcr(r.tempImagePath,e.options.wecarId).then(function(){var r=a(t.default.mark((function a(r){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.setCarinfoDefault(r),e.renderIdentifyRes(),n.default.reportOCRResult("api","camera","ocrpage","vehicleLicense",!0);case 3:case"end":return t.stop()}}),a)})));return function(e){return r.apply(this,arguments)}}()).catch((function(){wx.hideLoading(),e.showModal(),n.default.reportOCRResult("api","camera","ocrpage","vehicleLicense",!1)}))}})},uploadLicence:function(){var e=this;this.clickedChooseAlbumPhoto=!0,n.default.reportStat("A054",{30:"upload"}),n.default.getDriverLicenceOcrInfo(this.options.wecarId).then(function(){var r=a(t.default.mark((function a(r){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e.clickedChooseAlbumPhoto=!1,e.setCarinfoDefault(r),e.setData({tempImagePath:r.tempFilePaths}),e.renderIdentifyRes(),n.default.reportOCRResult("api","album","ocrpage","vehicleLicense",!0);case 5:case"end":return t.stop()}}),a)})));return function(e){return r.apply(this,arguments)}}()).catch((function(t){console.log(t),e.clickedChooseAlbumPhoto=!1,e.showModal(),n.default.reportOCRResult("api","album","ocrpage","vehicleLicense",!1)}))},manualInput:function(){n.default.reportStat("A054",{30:"carInfo"}),wx.navigateBack()},renderIdentifyRes:function(){var e=this;return a(t.default.mark((function a(){var r;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.options.wecarId,t.next=3,n.default.emptyOccupyCarInfo({wecarId:r,plate:e.carinfo.plate});case 3:e.changePrePageData(e.carinfo),wx.navigateBack();case 5:case"end":return t.stop()}}),a)})))()},setCarinfoDefault:function(e){var t=e.vin,a=e.plate,r=e.registDate,o=e.useCharacter,c=e.engineno,u=e.issueDate,i=e.vehicleType,s=n.default.calInsuranceStartDate(r);this.carinfo={vin:t,engineNo:c,plate:a,carType:i,usage:o,issuingDate:u,registrationDate:r,insuranceStartDate:s}},changePrePageData:function(r){var o=this;return a(t.default.mark((function a(){var c,u,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return c=getCurrentPages(),u=c[c.length-2],t.next=4,n.default.uploadUserMaterial("5",o.options.wecarId,o.data.tempImagePath);case 4:i=t.sent,u&&u.setData({defaultValues:e(e({},r),{},{imageKey:(null==i?void 0:i.key)||"",evidenceType:(null==i?void 0:i.type)||""})});case 6:case"end":return t.stop()}}),a)})))()},queryAuthorization:function(){var e=this;return a(t.default.mark((function a(){var r,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n.default.queryCarInfoProtocolStatus();case 2:if(r=t.sent,o=e.options.from,r){t.next=8;break}return e.setData({agreeCard:!0}),n.default.reportStat("A055",{30:o}),t.abrupt("return");case 8:return t.next=10,e.getSetting();case 10:case"end":return t.stop()}}),a)})))()},initDeviceScreenFit:function(){var e=wx.getSystemInfoSync(),t=e.windowHeight;(e.windowWidth/t).toFixed(3)>=.55?this.setData({fitSmallScreen:!0}):this.setData({fitSmallScreen:!1})},getSetting:function(){var e,n=this;wx.getSetting({success:(e=a(t.default.mark((function e(r){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:r.authSetting["scope.camera"]?n.setData({showCamera:!0}):wx.authorize({scope:"scope.camera",success:function(e){"authorize:ok"===e.errMsg&&n.setData({showCamera:!0})},fail:function(){var e=a(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n.setData({showCamera:!1}),e.next=3,n.getOpenSetting();case 3:case 4:case"end":return e.stop()}}),e)})));return function(){return e.apply(this,arguments)}}()});case 1:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)})})},getOpenSetting:function(){var e,n=this;wx.showModal({title:"",content:"您可能没有打开相机的权限，是否现在去打开？",cancelText:"取消",cancelColor:"#4a89ff",confirmText:"去打开",confirmColor:"#333333",success:(e=a(t.default.mark((function e(a){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!a.cancel){e.next=3;break}return e.abrupt("return");case 3:return e.next=5,wx.openSetting({success:function(e){e.authSetting["scope.camera"]&&n.setData({showCamera:!0})}});case 5:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)})})},showModal:function(){wx.showModal({title:"行驶证解析失败",content:"请选择重新识别还是手动输入信息",showCancel:!0,cancelText:"手动输入",confirmText:"重新识别",confirmColor:"#1569f3",success:function(e){e.cancel&&wx.navigateBack()}})},tmsAutoReport:!0,tmsReportEvents:[{name:"uploadLicence",type:"bind:tap"},{name:"takePhoto",type:"bind:tap"},{name:"manualInput",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/ocrpage/ocrpage.js'});require("modules/car/pages/ocrpage/ocrpage.js");