$gwx_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_29 || [];
function gz$gwx_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isloading']])
Z([3,'page-inner'])
Z([a,[3,'padding-top:'],[[7],[3,'STATUSBAR_HEIGHT']],[3,'px;']])
Z([3,'fixed-topbar'])
Z([1,true])
Z([[7],[3,'isMedicalRecordAudit']])
Z([3,'handleClickImg'])
Z([[6],[[7],[3,'medicalRecordAuditInfo']],[3,'doctorInfo']])
Z([[7],[3,'doctorRoom']])
Z([3,'index'])
Z([3,'handleChangeFigure'])
Z([a,[3,'header-box '],[[2,'?:'],[[2,'==='],[[7],[3,'active']],[[7],[3,'index']]],[1,'active-box'],[1,'']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'!=='],[[7],[3,'active']],[[7],[3,'index']]])
Z([[2,'!'],[[7],[3,'isMedicalRecordAudit']]])
Z([3,'handleFooterBtn'])
Z([3,'footer-btn'])
Z([[6],[[7],[3,'footerBtn']],[3,'buttonTip']])
Z([[6],[[7],[3,'footerBtn']],[3,'tag']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_29=true;
var x=['./pages/afterDiagnosis/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_29_1()
var oNI=_v()
_(r,oNI)
if(_oz(z,0,e,s,gg)){oNI.wxVkey=1
}
else{oNI.wxVkey=2
var cOI=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var aRI=_mz(z,'topBar',['class',3,'showNav',1],[],e,s,gg)
_(cOI,aRI)
var oPI=_v()
_(cOI,oPI)
if(_oz(z,5,e,s,gg)){oPI.wxVkey=1
var tSI=_mz(z,'doctor-consult-room-intro',['bind:avatarClick',6,'doctorInfo',1],[],e,s,gg)
_(oPI,tSI)
}
else{oPI.wxVkey=2
var eTI=_v()
_(oPI,eTI)
var bUI=function(xWI,oVI,oXI,gg){
var cZI=_mz(z,'view',['bindtap',10,'class',1,'data-index',2,'data-item',3],[],xWI,oVI,gg)
var h1I=_v()
_(cZI,h1I)
if(_oz(z,14,xWI,oVI,gg)){h1I.wxVkey=1
}
h1I.wxXCkey=1
_(oXI,cZI)
return oXI
}
eTI.wxXCkey=2
_2z(z,8,bUI,e,s,gg,eTI,'item','index','index')
}
var lQI=_v()
_(cOI,lQI)
if(_oz(z,15,e,s,gg)){lQI.wxVkey=1
}
var o2I=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,18,e,s,gg)){c3I.wxVkey=1
}
var o4I=_v()
_(o2I,o4I)
if(_oz(z,19,e,s,gg)){o4I.wxVkey=1
}
c3I.wxXCkey=1
o4I.wxXCkey=1
_(cOI,o2I)
oPI.wxXCkey=1
oPI.wxXCkey=3
lQI.wxXCkey=1
_(oNI,cOI)
}
oNI.wxXCkey=1
oNI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/afterDiagnosis/index.wxml'] = [$gwx_XC_29, './pages/afterDiagnosis/index.wxml'];else __wxAppCode__['pages/afterDiagnosis/index.wxml'] = $gwx_XC_29( './pages/afterDiagnosis/index.wxml' );
	;__wxRoute = "pages/afterDiagnosis/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/afterDiagnosis/index.js";define("pages/afterDiagnosis/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/objectSpread2"),e=require("../../util/util"),o=wx.getSystemInfoSync(),r=require("../../util/miniReport").miniReport,i=require("../../api/index.js"),a=getApp(),n=null;Page({data:{STATUSBAR_HEIGHT:o.statusBarHeight+44,doctorRoom:[],footerBtn:{},middleMsg:{},active:0,isloading:!0,isMedicalRecordAudit:!1,medicalRecordAuditInfo:{}},onLoad:function(e){console.log("options",e);var o=a.globalData.query,i=void 0===o?{}:o;this.setData({query:t(t({},i),e),isMedicalRecordAudit:!(!e||"medicalRecordAudit"!=e.businessSource)});var n={doctorId:e.doctorId,businessSource:e.businessSource};r("pv",{eid:"InternetHospital_NewDoctorConsultRoom",eparam:JSON.stringify(n),pageId:"InternetHospital_NewDoctorConsultRoom",pparam:JSON.stringify(n),ext:{event_name:"报到流程欢迎页",view_name:"报到流程欢迎页",page_id:"InternetHospital_NewDoctorConsultRoom",event_param:JSON.stringify(n)}})},onShow:function(){var t=this;this.pvReport(),this.initData(),n=setTimeout((function(){t.handleFooterBtn()}),2e3)},filterBuinessSource:function(){return"surveyService"===this.data.query.businessSource?1:"askDoctor"===this.data.query.businessSource?2:"prescriptionClinic"===this.data.query.businessSource?3:void 0},handleChangeFigure:function(t){var e={doctorId:this.data.query.doctorId,scenedid:this.filterBuinessSource(),Role:t.currentTarget.dataset.item.type,openid:this.data.query.openId};r("click",{eid:"MInternetHospital_DoctorConsultRoom_Avatar",eparam:JSON.stringify(e)}),this.setData({active:t.currentTarget.dataset.index})},handleClickImg:function(){var t={doctorId:this.data.query.doctorId};r("click",{eid:"MInternetHospital_NewDoctorConsultRoom_Avatar",eparam:JSON.stringify(t),pageId:"InternetHospital_NewDoctorConsultRoom",ext:{event_name:"新诊室页医生头像点击",view_name:"报到流程欢迎页",page_id:"InternetHospital_NewDoctorConsultRoom",event_param:JSON.stringify(t)}})},handleFooterBtn:function(){var t=this;n&&(clearTimeout(n),n=null);var e={doctorId:this.data.query.doctorId,scenedid:this.filterBuinessSource(),openid:this.data.query.openId};r("click",{eid:"MInternetHospital_DoctorConsultRoom_CheckInButton",eparam:JSON.stringify(e)});var o={doctorId:this.data.query.doctorId,businessSource:this.data.query.businessSource};r("click",{eid:"MInternetHospital_NewDoctorConsultRoom_Join",eparam:JSON.stringify(o),pageId:"InternetHospital_NewDoctorConsultRoom",ext:{event_name:"新诊室页“申请加入”按钮",view_name:"报到流程欢迎页",page_id:"InternetHospital_NewDoctorConsultRoom",event_param:JSON.stringify(o)}}),i.requestApi("doctorHaveAfterService",{doctorId:Number(this.data.query.doctorId)},"POST").then((function(e){if("0000"===e.code){if(e.data.errorMsg)return void wx.showToast({title:e.data.errorMsg,icon:"none"});if(e.data.havaAfterService){var o=t.data.query.scanChannel,r=t.data.footerBtn.url;o&&(r=r.includes("?")?"".concat(r,"&scanChannel=").concat(o):"".concat(r,"?scanChannel=").concat(o)),wx.redirectTo({url:r})}else wx.showToast({title:e.data.errorMsg,icon:"none"})}else t.rootStrategy()}))},pvReport:function(){var t={doctorId:this.data.query.doctorId,openId:this.data.query.openId,scenedid:this.filterBuinessSource(),status:(0,e.getPtPin)()?1:2,pageId:"InternetHospital_DoctorConsultRoom",touchstone_expids:"JDHNethpPatient_16351"};r("pv",{pageId:"InternetHospital_DoctorConsultRoom",pname:"医生诊室页",pparam:JSON.stringify(t)})},initData:function(){var e=this,o=t(t({},this.data.query),{},{tenantType:"JD8888"});i.requestApi("queryDoctorRoomData",o,"POST").then((function(t){if("0000"===t.code){if(t.data.jumpUrl)return wx.redirectTo({url:"".concat(t.data.jumpUrl)});if(t.data.doctorCancellation.isCancellation)return wx.showToast({title:t.data.doctorCancellation.toast,icon:"error",duration:2e3,success:function(){setTimeout((function(){e.rootStrategy()}),2e3)}});var o=t.data,r=o.doctorRoom,i=o.footerBtn,a=o.middleMsg,n=o.medicalRecordAuditInfo;e.setData({doctorRoom:r,footerBtn:i,middleMsg:a,medicalRecordAuditInfo:n,isloading:!1})}else e.rootStrategy()}))},rootStrategy:function(){wx.switchTab({url:"/pages/home/index"})}});
},{isPage:true,isComponent:true,currentFile:'pages/afterDiagnosis/index.js'});require("pages/afterDiagnosis/index.js");