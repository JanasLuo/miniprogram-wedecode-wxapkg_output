$gwx_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_40 || [];
function gz$gwx_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-and-search-box'])
Z([3,'box'])
Z([3,'selectTip'])
Z([1,true])
Z([[7],[3,'tipAction']])
Z([[7],[3,'tipObj']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'recommendedDoctorFloorNewData']],[[6],[[7],[3,'recommendedDoctorFloorNewData']],[3,'recommendedDoctorFloorNewData']]],[[6],[[6],[[7],[3,'recommendedDoctorFloorNewData']],[3,'recommendedDoctorFloorNewData']],[3,'recommendDoctorLocation']]])
Z([[7],[3,'floorId']])
Z([[7],[3,'recommendedDoctorFloorNewData']])
Z([3,'doctor-tab'])
Z([[2,'=='],[[7],[3,'tipAction']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'doctorsByDepartmentList']],[3,'length']],[1,0]])
Z([[2,'=='],[[7],[3,'tipAction']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'hospitalList']],[3,'length']],[1,0]])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tipAction']],[1,1]],[[2,'<='],[[6],[[7],[3,'doctorsByDepartmentList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'loding']]]],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tipAction']],[1,2]],[[2,'<='],[[6],[[7],[3,'hospitalList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'loding']]]]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'recommendedDoctorFloorNewData']],[[6],[[7],[3,'recommendedDoctorFloorNewData']],[3,'recommendedDoctorFloorNewData']]],[[2,'=='],[[6],[[6],[[7],[3,'recommendedDoctorFloorNewData']],[3,'recommendedDoctorFloorNewData']],[3,'recommendDoctorLocation']],[1,false]]])
Z(z[7])
Z(z[8])
Z([3,'pitInfoUseIndex'])
Z([3,'pitInfoUseItem'])
Z([[7],[3,'searchTypeListArr']])
Z(z[18])
Z([3,'pitInfoIndex'])
Z([3,'pitInfo'])
Z([[7],[3,'pitInfoUseItem']])
Z(z[22])
Z([3,'searchTypeClickEntry'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pitInfo']],[3,'isOnlyLine']],[1,true]],[1,'entry-items-use-line'],[1,'entry-items-use-bottom']])
Z([[7],[3,'pitInfoIndex']])
Z([[7],[3,'pitInfo']])
Z([[2,'=='],[[6],[[7],[3,'pitInfo']],[3,'isOnlyLine']],[1,true]])
Z([[2,'!='],[[6],[[7],[3,'pitInfo']],[3,'isOnlyLine']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_40=true;
var x=['./pages/home/home-department-list-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_40_1()
var o4J=_n('view')
_rz(z,o4J,'class',0,e,s,gg)
var f5J=_n('view')
_rz(z,f5J,'class',1,e,s,gg)
var o8J=_mz(z,'commonGuide',['bind:selectTip',2,'isShowSubTitle',1,'tipAction',2,'tipObj',3],[],e,s,gg)
_(f5J,o8J)
var c6J=_v()
_(f5J,c6J)
if(_oz(z,6,e,s,gg)){c6J.wxVkey=1
var c9J=_mz(z,'searchDocNew',['floorId',7,'recommendedDoctorFloorNewData',1],[],e,s,gg)
_(c6J,c9J)
}
var o0J=_n('view')
_rz(z,o0J,'class',9,e,s,gg)
var lAK=_v()
_(o0J,lAK)
if(_oz(z,10,e,s,gg)){lAK.wxVkey=1
var eDK=_v()
_(lAK,eDK)
if(_oz(z,11,e,s,gg)){eDK.wxVkey=1
}
eDK.wxXCkey=1
}
var aBK=_v()
_(o0J,aBK)
if(_oz(z,12,e,s,gg)){aBK.wxVkey=1
var bEK=_v()
_(aBK,bEK)
if(_oz(z,13,e,s,gg)){bEK.wxVkey=1
}
bEK.wxXCkey=1
}
var tCK=_v()
_(o0J,tCK)
if(_oz(z,14,e,s,gg)){tCK.wxVkey=1
}
lAK.wxXCkey=1
aBK.wxXCkey=1
tCK.wxXCkey=1
_(f5J,o0J)
var h7J=_v()
_(f5J,h7J)
if(_oz(z,15,e,s,gg)){h7J.wxVkey=1
var oFK=_mz(z,'searchDocNew',['floorId',16,'recommendedDoctorFloorNewData',1],[],e,s,gg)
_(h7J,oFK)
}
c6J.wxXCkey=1
c6J.wxXCkey=3
h7J.wxXCkey=1
h7J.wxXCkey=3
_(o4J,f5J)
var xGK=_v()
_(o4J,xGK)
var oHK=function(cJK,fIK,hKK,gg){
var cMK=_v()
_(hKK,cMK)
var oNK=function(aPK,lOK,tQK,gg){
var bSK=_mz(z,'view',['bindtap',26,'class',1,'data-index',2,'data-item',3],[],aPK,lOK,gg)
var oTK=_v()
_(bSK,oTK)
if(_oz(z,30,aPK,lOK,gg)){oTK.wxVkey=1
}
var xUK=_v()
_(bSK,xUK)
if(_oz(z,31,aPK,lOK,gg)){xUK.wxVkey=1
}
oTK.wxXCkey=1
xUK.wxXCkey=1
_(tQK,bSK)
return tQK
}
cMK.wxXCkey=2
_2z(z,24,oNK,cJK,fIK,gg,cMK,'pitInfo','pitInfoIndex','pitInfoIndex')
return hKK
}
xGK.wxXCkey=2
_2z(z,20,oHK,e,s,gg,xGK,'pitInfoUseItem','pitInfoUseIndex','pitInfoUseIndex')
_(r,o4J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/home-department-list-new/index.wxml'] = [$gwx_XC_40, './pages/home/home-department-list-new/index.wxml'];else __wxAppCode__['pages/home/home-department-list-new/index.wxml'] = $gwx_XC_40( './pages/home/home-department-list-new/index.wxml' );
	;__wxRoute = "pages/home/home-department-list-new/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/home-department-list-new/index.js";define("pages/home/home-department-list-new/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/defineProperty"),o=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=t(require("../../../public/loginUtil")),n=require("../../../util/util"),s=require("../../config/text-config.js"),d=t(require("../../login/util")),p=require("../../../api/index.js"),c=require("../../../util/miniReport").miniReport,l=requirePlugin("loginPlugin");Component({options:{},properties:{pitInfo:{type:Array,value:function(){return[]}},floorId:{type:Number||String,value:function(){return""}},findDoctorAb:{type:Boolean},findDoctorAbTouchstone_expids:{type:String},hyEntry:{type:String,value:""}},data:{pageText:{},tipObj:{},tipAction:1,departmentList:[],selectedDepartment:{},doctorsByDepartment:{},doctorsByDepartmentList:[],prevSelectedDepartmentId:0,latitude:"",longitude:"",hospitalList:[],loding:!0,deparmentPos:1,searchTypeListArr:[],getDoctorTagClass:{3:"self",2:"sanjia"},recommendedDoctorFloorNewData:{},floorId:""},lifetimes:{attached:function(){if(this.data.pitInfo){var t=this.data.pitInfo.find((function(t){return 9101728374==t.id})),e=this.data.pitInfo.filter((function(t){return 9101728374!=t.id}));t||(t=this.data.pitInfo[0],e=this.data.pitInfo.slice(1)),t&&(this.setData({recommendedDoctorFloorNewData:t,floorId:this.properties.floorId}),console.log("findDoctorItem===",t),this.setTitle(t),this.homePageInfoDepartmentDetail(),this.getPageText(),this.getHospitalList(),this.searchTypeList(e))}}},methods:{selectTip:function(t){var e=((t||{}).detail||{}).i;(this.properties||{}).floorId;this.setData({tipAction:e})},getHospitalList:function(){var t=this;return a(o().mark((function e(){var i;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.requestApi("getPageFloorElement",{channel:13,page:"home",floorName:"FindHospital"},"POST");case 2:"0000"==(i=e.sent).code&&i.data&&t.setData({hospitalList:i.data});case 4:case"end":return e.stop()}}),e)})))()},setTitle:function(t){var e,i;if(t){var o,a,r={title:t.firstInterestPoint||"",subTitle:t.secondInterestPoint||""};if(this.data.findDoctorAb||(r.title=t.pictureName,r.subTitle=t.firstInterestPoint),t.moreDepartmentCopywrite&&(r.moreText=t.moreDepartmentCopywrite),null!=t&&null!==(e=t.recommendedDoctorFloorNewData)&&void 0!==e&&null!==(i=e.recommendDoctor)&&void 0!==i&&i.moreDepartmentJumpUrl)r.moreJumpUrl=null==t||null===(o=t.recommendedDoctorFloorNewData)||void 0===o||null===(a=o.recommendDoctor)||void 0===a?void 0:a.moreDepartmentJumpUrl;console.log("=====findDoctorItemfindDoctorItem",r,t),this.setData({tipObj:r})}},getPageText:function(){var t=this;p.requestApi("getPageTexts",{pageKey:"NEWNETHP_HYFE_DOCTOR_TAGLIST"},"POST").then((function(e){if(e&&"0000"===e.code){var i=JSON.parse(e.data);t.setData({pageText:i})}})).catch((function(){t.setData({pageText:s.docTagList})}))},homePageInfoDepartmentDetail:function(){var t=this;return a(o().mark((function e(){var i;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.requestApi("homePageInfoDepartmentDetailNew",{scriptScene:"GetIndexDepartScript"},"POST");case 2:i=e.sent,console.log("----科室列表==",i),i&&"0000"==i.code&&i.data&&i.data.deptInfoList&&i.data.deptInfoList.length&&t.setData({departmentList:i.data.deptInfoList},(function(){t.setSelectedDepartment(i.data.deptInfoList[0],"init")}));case 5:case"end":return e.stop()}}),e)})))()},setSelectedDepartment:function(t,e){var i,o,a,r=this;a="init"===e?t.departName:t.currentTarget.dataset.item.departName;var n=(this.properties||{}).floorId,s=(null==t||null===(i=t.currentTarget)||void 0===i||null===(o=i.dataset)||void 0===o?void 0:o.index)+1||1;"init"!==e&&c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorChildTab",eparam:JSON.stringify({floorid:String(n),tab_name:a,tabPos:String(s),openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:[this.data.findDoctorAbTouchstone_expids]}),ext:{event_name:"找医生楼层科室/医院下子tab点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorid:String(n),tab_name:a,tabPos:s,openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}});var d="init"===e?t.departId:t.currentTarget.dataset.item.departId,p=Object.keys(this.data.doctorsByDepartment).findIndex((function(t){return t==d}))<0;this.setData({prevSelectedDepartmentId:this.data.selectedDepartment.departId||0,selectedDepartment:"init"===e?t:t.currentTarget.dataset.item,deparmentPos:s,loding:p},(function(){r.homePageInfoDoctorDetail()}))},homePageInfoDoctorDetail:function(){var t=this;return a(o().mark((function e(){var a,r,n,s,d;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=t.data.selectedDepartment.departId,r=t.data,n=r.latitude,s=r.longitude,e.next=4,p.requestApi("getDoctorListByDepIdNew",{page:"home",floorName:"FindDoctor",paramType:3,departId:a,lat:n,lon:s,scriptScene:"HomePageRecommendDoctorScript",tenantId:"JD8888"},"POST");case 4:if(d=e.sent,console.log("getDoctorListByDepIdNew=-===",d),"0000"===d.code&&d.data&&d.data.doctorList){e.next=8;break}return e.abrupt("return");case 8:t.setData({doctorsByDepartment:Object.assign({},t.data.doctorsByDepartment,i({},a,d.data.doctorList))},(function(){t.getDoctorsByDepartmentList()}));case 9:case"end":return e.stop()}}),e)})))()},getDoctorsByDepartmentList:function(){var t=this.data.doctorsByDepartment[this.data.selectedDepartment.departId],e=this.data.doctorsByDepartment[this.data.prevSelectedDepartmentId]||[],i=t||e;this.setData({doctorsByDepartmentList:i,loding:!1})},goMoreDeparment:function(){var t=(this.properties||{}).floorId;if(c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorChildTabMore",eparam:JSON.stringify({floorid:String(t),openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:[this.data.findDoctorAbTouchstone_expids]}),ext:{event_name:"找医生楼层科室/医院下子tab更多按钮点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorid:t,openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:[this.data.findDoctorAbTouchstone_expids]}),click_type:1,is_order:"是",sku_position:"否"}}),this.data.tipObj&&this.data.tipObj.moreJumpUrl){var e=this.data.hyEntry,i=(0,n.addEntryParam)(this.data.tipObj.moreJumpUrl,e);d.default.configurePositionJump(i)}else this.data.findDoctorAb?r.default.toHealthJD({pathname:"/doctorList/1",params:{subFilterTab:"doctorDepartment",hy_entry:this.data.hyEntry}}):r.default.toHealthJD({pathname:"/departmentList",params:{hy_inner:"Homepage_icon",hy_entry:this.data.hyEntry}})},getDoctorType:function(t){return t.some((function(t){return 3==t.tagType}))?2:t.some((function(t){return 4==t.tagType}))?3:1},handleClickJumpDoctorDetail:function(t){var e,o,a=t.currentTarget.dataset.item,n=a.doctorId,s=(a.doctorName,a.jobType,a.doctorTagList),d=void 0===s?[]:s,p=t.currentTarget.dataset.index,u=this.getDoctorType(d),m=((this.properties||{}).floorId,this.data||{}),h=m.selectedDepartment;m.deparmentPos,(h||{}).departName;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorClick",eparam:JSON.stringify((e={pos:p,doctorId:String(n),doctorType:String(u)},i(e,"pos",t.currentTarget.dataset.index+1),i(e,"openid",wx.getStorageSync("openid")),i(e,"user_pin",l.getPtPin()),i(e,"touchstone_expids",[this.data.findDoctorAbTouchstone_expids]),e)),ext:{event_name:"找医生楼层医生点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify((o={pos:p,doctorId:String(n),doctorType:String(u)},i(o,"pos",t.currentTarget.dataset.index+1),i(o,"openid",wx.getStorageSync("openid")),i(o,"user_pin",l.getPtPin()),i(o,"touchstone_expids",this.data.findDoctorAbTouchstone_expids),o)),click_type:1,is_order:"是",sku_position:"否"}}),r.default.toHealthJD({pathname:"/doctor/".concat(n),params:{hy_entry:this.data.hyEntry}},!1,!0)},handleClickJumpAllDoctorDetail:function(){var t=this.data.selectedDepartment,i=t.departName,o=t.moreDoctorButtonJumpUrl;console.log("=====",this.data.selectedDepartment);var a=(0,n.getUrlParam)(o),s=a.departmentId,d=a.secondDepartId,p=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorMore",eparam:JSON.stringify({floorid:String(p),tab_name:"按医生",tabPos:String(1),openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:[this.data.findDoctorAbTouchstone_expids]}),ext:{event_name:"找医生楼层更多内容推荐",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorid:String(p),tab_name:"按医生",tabPos:1,openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:[this.data.findDoctorAbTouchstone_expids]}),click_type:1,is_order:"是",sku_position:"否"}});var u={departmentId:s,secondDepartId:d};"呼吸内科"==i&&(u.departmentId=33,u.secondDepartId=7300072),r.default.toHealthJD({pathname:"/doctorList/2",params:e(e({},u),{},{hy_entry:this.data.hyEntry})})},handleClickJumpHospitalDetail:function(t){var e=t.currentTarget.dataset.item.hospitalId,i=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorHospital",eparam:JSON.stringify({floorId:i,hospitalId:e,pos:t.currentTarget.dataset.index+1}),ext:{event_name:"找医生楼层医院点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:i,hospitalId:e,pos:t.currentTarget.dataset.index+1}),click_type:1,is_order:"是",sku_position:"否"}}),r.default.toHealthJD({pathname:"/hospital/detail",params:{hospitalId:e,hy_entry:this.data.hyEntry}})},handleClickJumpAllHospitalDetail:function(){var t=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorMore",eparam:JSON.stringify({floorId:t,tabName:"按医院",tabPos:2,openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层更多内容推荐",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:t,tabName:"按医院",tabPos:2,openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}}),r.default.toHealthJD({pathname:"/doctorHospitalList/1",params:{fromEntry:"home",saveDoctorListClickHistory:"true",hy_entry:this.data.hyEntry}},!1,!0)},getDaiShu:function(t,e){var i=this;t&&e&&this.setData({latitude:t,longitude:e},(function(){i.getDaiShuData()}))},getDaiShuData:function(){var t=this;return a(o().mark((function e(){var i;return o().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.requestApi("homePageInfoDepartmentDetailNew",{scriptScene:"GetIndexDepartScript"},"POST");case 2:(i=e.sent)&&"0000"==i.code&&i.data&&i.data.deptInfoList&&i.data.deptInfoList.length&&t.setData({departmentList:i.data.deptInfoList},(function(){var e=t.data.departmentList;t.setData({prevSelectedDepartmentId:0,selectedDepartment:e[0]},(function(){t.homePageInfoDoctorDetail()}))}));case 4:case"end":return e.stop()}}),e)})))()},searchTypeList:function(t){var e=this;if(t){var i=t,o=(0,n.chunkArray)(i,2)||[];o.forEach((function(t,i){var a=[],r=t.length;t.forEach((function(t,i){c("click",{eid:"MInternetHospitalXCX_Home_ModuleFindExpo",eparam:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:e.data.findDoctorAbTouchstone_expids,PitId:e.data.floorId+"",materialid:t.id+"",title:t.firstInterestPoint,url:t.pictureJumpUrl}),ext:{event_name:"按模块找",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:e.data.findDoctorAbTouchstone_expids,PitId:e.data.floorId+"",materialid:t.id+"",title:t.firstInterestPoint,url:t.pictureJumpUrl}),click_type:1,is_order:"是",sku_position:"否"}}),a.push(t),i+1>r-1||a.push({isOnlyLine:!0})})),o[i]=a})),this.setData({searchTypeListArr:o})}},searchTypeClickEntry:function(t){var e=t.currentTarget.dataset,i=(e.index,e.item);console.log(i);var o=i||{},a=o.pictureJumpUrl,r=o.firstInterestPoint,s=o.secondInterestPoint;c("click",{eid:"MInternetHospitalXCX_Home_ModuleFind",eparam:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids,PitId:this.data.floorId+"",materialid:i.id+"",title:i.firstInterestPoint,url:i.pictureJumpUrl}),ext:{event_name:"按模块找",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:l.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids,PitId:this.data.floorId+"",materialid:i.id+"",title:i.firstInterestPoint,url:i.pictureJumpUrl}),click_type:1,is_order:"是",sku_position:"否"}});var p=this.data.hyEntry,u=(0,n.addEntryParam)(a,p);d.default.configurePositionJump(u,"",r,s)}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/home-department-list-new/index.js'});require("pages/home/home-department-list-new/index.js");