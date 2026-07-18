$gwx_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_41 || [];
function gz$gwx_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-and-search-box'])
Z([3,'box'])
Z([3,'selectTip'])
Z([1,true])
Z([[7],[3,'tipAction']])
Z([[7],[3,'tipObj']])
Z([3,'doctor-tab'])
Z([[2,'=='],[[7],[3,'tipAction']],[1,1]])
Z([[2,'>'],[[6],[[7],[3,'doctorsByDepartmentList']],[3,'length']],[1,0]])
Z([[2,'=='],[[7],[3,'tipAction']],[1,2]])
Z([[2,'>'],[[6],[[7],[3,'hospitalList']],[3,'length']],[1,0]])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tipAction']],[1,1]],[[2,'<='],[[6],[[7],[3,'doctorsByDepartmentList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'loding']]]],[[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'tipAction']],[1,2]],[[2,'<='],[[6],[[7],[3,'hospitalList']],[3,'length']],[1,0]]],[[2,'!'],[[7],[3,'loding']]]]])
Z([3,'pitInfoUseIndex'])
Z([3,'pitInfoUseItem'])
Z([[7],[3,'searchTypeListArr']])
Z(z[12])
Z([3,'pitInfoIndex'])
Z([3,'pitInfo'])
Z([[7],[3,'pitInfoUseItem']])
Z(z[16])
Z([3,'searchTypeClickEntry'])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pitInfo']],[3,'isOnlyLine']],[1,true]],[1,'entry-items-use-line'],[1,'entry-items-use-bottom']])
Z([[7],[3,'pitInfoIndex']])
Z([[7],[3,'pitInfo']])
Z([[2,'=='],[[6],[[7],[3,'pitInfo']],[3,'isOnlyLine']],[1,true]])
Z([[2,'!='],[[6],[[7],[3,'pitInfo']],[3,'isOnlyLine']],[1,true]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_41=true;
var x=['./pages/home/home-department-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_41_1()
var fWK=_n('view')
_rz(z,fWK,'class',0,e,s,gg)
var cXK=_n('view')
_rz(z,cXK,'class',1,e,s,gg)
var hYK=_mz(z,'commonGuide',['bind:selectTip',2,'isShowSubTitle',1,'tipAction',2,'tipObj',3],[],e,s,gg)
_(cXK,hYK)
var oZK=_n('view')
_rz(z,oZK,'class',6,e,s,gg)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,7,e,s,gg)){c1K.wxVkey=1
var a4K=_v()
_(c1K,a4K)
if(_oz(z,8,e,s,gg)){a4K.wxVkey=1
}
a4K.wxXCkey=1
}
var o2K=_v()
_(oZK,o2K)
if(_oz(z,9,e,s,gg)){o2K.wxVkey=1
var t5K=_v()
_(o2K,t5K)
if(_oz(z,10,e,s,gg)){t5K.wxVkey=1
}
t5K.wxXCkey=1
}
var l3K=_v()
_(oZK,l3K)
if(_oz(z,11,e,s,gg)){l3K.wxVkey=1
}
c1K.wxXCkey=1
o2K.wxXCkey=1
l3K.wxXCkey=1
_(cXK,oZK)
_(fWK,cXK)
var e6K=_v()
_(fWK,e6K)
var b7K=function(x9K,o8K,o0K,gg){
var cBL=_v()
_(o0K,cBL)
var hCL=function(cEL,oDL,oFL,gg){
var aHL=_mz(z,'view',['bindtap',20,'class',1,'data-index',2,'data-item',3],[],cEL,oDL,gg)
var tIL=_v()
_(aHL,tIL)
if(_oz(z,24,cEL,oDL,gg)){tIL.wxVkey=1
}
var eJL=_v()
_(aHL,eJL)
if(_oz(z,25,cEL,oDL,gg)){eJL.wxVkey=1
}
tIL.wxXCkey=1
eJL.wxXCkey=1
_(oFL,aHL)
return oFL
}
cBL.wxXCkey=2
_2z(z,18,hCL,x9K,o8K,gg,cBL,'pitInfo','pitInfoIndex','pitInfoIndex')
return o0K
}
e6K.wxXCkey=2
_2z(z,14,b7K,e,s,gg,e6K,'pitInfoUseItem','pitInfoUseIndex','pitInfoUseIndex')
_(r,fWK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/home/home-department-list/index.wxml'] = [$gwx_XC_41, './pages/home/home-department-list/index.wxml'];else __wxAppCode__['pages/home/home-department-list/index.wxml'] = $gwx_XC_41( './pages/home/home-department-list/index.wxml' );
	;__wxRoute = "pages/home/home-department-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/home/home-department-list/index.js";define("pages/home/home-department-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=t(require("../../../public/loginUtil")),o=require("../../../util/util"),s=require("../../config/text-config.js"),d=t(require("../../login/util")),p=require("../../../api/index.js"),c=require("../../../util/miniReport").miniReport,u=requirePlugin("loginPlugin");Component({options:{},properties:{pitInfo:{type:Array,value:function(){return[]}},floorId:{type:Number||String,value:function(){return""}},findDoctorAb:{type:Boolean},findDoctorAbTouchstone_expids:{type:String},hyEntry:{type:String,value:""}},data:{pageText:{},tipObj:{},tipAction:1,departmentList:[],selectedDepartment:{},doctorsByDepartment:{},doctorsByDepartmentList:[],prevSelectedDepartmentId:0,latitude:"",longitude:"",hospitalList:[],loding:!0,deparmentPos:1,searchTypeListArr:[]},lifetimes:{attached:function(){if(this.data.pitInfo){var t=this.data.pitInfo.find((function(t){return 9101728374==t.id})),e=this.data.pitInfo.filter((function(t){return 9101728374!=t.id}));t||(t=this.data.pitInfo[0],e=this.data.pitInfo.slice(1)),t&&(this.setTitle(t),this.homePageInfoDepartmentDetail(),this.getPageText(),this.getHospitalList(),this.searchTypeList(e))}}},methods:{selectTip:function(t){var e=(t||{}).detail,i=(e||{}).i,a=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorTab",eparam:JSON.stringify({floorId:a,tabName:e.title,tabPos:i,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层科室/医院tab点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:a,tabName:e.title,tabPos:i,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}}),this.setData({tipAction:i})},getHospitalList:function(){var t=this;return r(a().mark((function e(){var i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.requestApi("getPageFloorElement",{channel:13,page:"home",floorName:"FindHospital"},"POST");case 2:"0000"==(i=e.sent).code&&i.data&&t.setData({hospitalList:i.data});case 4:case"end":return e.stop()}}),e)})))()},setTitle:function(t){if(t){var e={title:t.firstInterestPoint||"",subTitle:t.secondInterestPoint||""};this.data.findDoctorAb||(e.title=t.pictureName,e.subTitle=t.firstInterestPoint,e.rightList=[{title:t.findDoctorCopywrite||"按医生",i:1},{title:t.findHospitalCopywrite||"按医院",i:2}]),t.moreDepartmentCopywrite&&(e.moreText=t.moreDepartmentCopywrite),t.moreDepartmentJumpUrl&&(e.moreJumpUrl=t.moreDepartmentJumpUrl),this.setData({tipObj:e})}},getPageText:function(){var t=this;p.requestApi("getPageTexts",{pageKey:"NEWNETHP_HYFE_DOCTOR_TAGLIST"},"POST").then((function(e){if(e&&"0000"===e.code){var i=JSON.parse(e.data);t.setData({pageText:i})}})).catch((function(){t.setData({pageText:s.docTagList})}))},homePageInfoDepartmentDetail:function(){var t=this;return r(a().mark((function e(){var i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.requestApi("homePageInfoDepartmentDetail",{},"POST");case 2:if("0000"===(i=e.sent).code){e.next=5;break}return e.abrupt("return");case 5:t.setData({departmentList:i.data},(function(){t.setSelectedDepartment(i.data[0],"init")}));case 6:case"end":return e.stop()}}),e)})))()},setSelectedDepartment:function(t,e){var i,a,r,n=this;r="init"===e?t.departName:t.currentTarget.dataset.item.departName;var o=(this.properties||{}).floorId,s=(null==t||null===(i=t.currentTarget)||void 0===i||null===(a=i.dataset)||void 0===a?void 0:a.index)+1||1;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorChildTab",eparam:JSON.stringify({floorId:o,tabName:r,tabPos:s,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层科室/医院下子tab点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:o,tabName:r,tabPos:s,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}});var d="init"===e?t.departId:t.currentTarget.dataset.item.departId,p=Object.keys(this.data.doctorsByDepartment).findIndex((function(t){return t==d}))<0;this.setData({prevSelectedDepartmentId:this.data.selectedDepartment.departId||0,selectedDepartment:"init"===e?t:t.currentTarget.dataset.item,deparmentPos:s,loding:p},(function(){n.homePageInfoDoctorDetail()}))},homePageInfoDoctorDetail:function(){var t=this;return r(a().mark((function e(){var r,n,o,s,d;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.data.selectedDepartment.departId,n=t.data,o=n.latitude,s=n.longitude,e.next=4,p.requestApi("homePageInfoDoctorDetailV2",{channel:"h5",page:"home",floorName:"FindDoctor",paramType:3,departId:r,lat:o,lon:s},"POST");case 4:if("0000"===(d=e.sent).code&&d.data.homePageDoctorDetailDTOList){e.next=7;break}return e.abrupt("return");case 7:t.setData({doctorsByDepartment:Object.assign({},t.data.doctorsByDepartment,i({},r,d.data.homePageDoctorDetailDTOList))},(function(){t.getDoctorsByDepartmentList()}));case 8:case"end":return e.stop()}}),e)})))()},getDoctorsByDepartmentList:function(){var t=this.data.doctorsByDepartment[this.data.selectedDepartment.departId],e=this.data.doctorsByDepartment[this.data.prevSelectedDepartmentId]||[],i=t||e;this.setData({doctorsByDepartmentList:i,loding:!1})},goMoreDeparment:function(){var t=(this.properties||{}).floorId;if(c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorChildTabMore",eparam:JSON.stringify({floorId:t,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层科室/医院下子tab更多按钮点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:t,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}}),this.data.tipObj&&this.data.tipObj.moreJumpUrl){var e=this.data.hyEntry,i=(0,o.addEntryParam)(this.data.tipObj.moreJumpUrl,e);d.default.configurePositionJump(i)}else this.data.findDoctorAb?n.default.toHealthJD({pathname:"/doctorList/1",params:{subFilterTab:"doctorDepartment",hy_entry:this.data.hyEntry}}):n.default.toHealthJD({pathname:"/departmentList",params:{hy_inner:"Homepage_icon",hy_entry:this.data.hyEntry}})},handleClickJumpDoctorDetail:function(t){var e=t.currentTarget.dataset.item,i=e.doctorId,a=(e.doctorName,e.jobType),r=(this.properties||{}).floorId,o=this.data||{},s=o.selectedDepartment,d=o.deparmentPos,p=(s||{}).departName;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorClick",eparam:JSON.stringify({floorId:r,tabName:p,tabPos:d,doctorId:i,doctorType:a,pos:t.currentTarget.dataset.index+1,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层医生点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:r,tabName:p,tabPos:d,doctorId:i,doctorType:a,pos:t.currentTarget.dataset.index+1,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}}),n.default.toHealthJD({pathname:"/doctor/".concat(i),params:{hy_entry:this.data.hyEntry}},!1,!0)},handleClickJumpAllDoctorDetail:function(){var t=this.data.selectedDepartment,i=t.departId,a=t.departName,r=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorMore",eparam:JSON.stringify({floorId:r,tabName:"按医生",tabPos:1,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层更多内容推荐",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:r,tabName:"按医生",tabPos:1,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}});var o={departmentId:i,departName:a};"呼吸内科"==a&&(o.departmentId=33,o.secondDepartId=7300072),n.default.toHealthJD({pathname:"/doctorList/2",params:e(e({},o),{},{hy_entry:this.data.hyEntry})})},handleClickJumpHospitalDetail:function(t){var e=t.currentTarget.dataset.item.hospitalId,i=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorHospital",eparam:JSON.stringify({floorId:i,hospitalId:e,pos:t.currentTarget.dataset.index+1}),ext:{event_name:"找医生楼层医院点击",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:i,hospitalId:e,pos:t.currentTarget.dataset.index+1}),click_type:1,is_order:"是",sku_position:"否"}}),n.default.toHealthJD({pathname:"/hospital/detail",params:{hospitalId:e,hy_entry:this.data.hyEntry}})},handleClickJumpAllHospitalDetail:function(){var t=(this.properties||{}).floorId;c("click",{eid:"MInternetHospitalXCX_Home_FindDoctorMore",eparam:JSON.stringify({floorId:t,tabName:"按医院",tabPos:2,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),ext:{event_name:"找医生楼层更多内容推荐",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({floorId:t,tabName:"按医院",tabPos:2,openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids}),click_type:1,is_order:"是",sku_position:"否"}}),n.default.toHealthJD({pathname:"/doctorHospitalList/1",params:{fromEntry:"home",saveDoctorListClickHistory:"true",hy_entry:this.data.hyEntry}},!1,!0)},getDaiShu:function(t,e){var i=this;t&&e&&this.setData({latitude:t,longitude:e},(function(){i.getDaiShuData()}))},getDaiShuData:function(){var t=this;return r(a().mark((function e(){var i;return a().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,p.requestApi("homePageInfoDepartmentDetail",{},"POST");case 2:if("0000"===(i=e.sent).code){e.next=5;break}return e.abrupt("return");case 5:t.setData({departmentList:i.data},(function(){var e=t.data.departmentList;t.setData({prevSelectedDepartmentId:0,selectedDepartment:e[0]},(function(){t.homePageInfoDoctorDetail()}))}));case 6:case"end":return e.stop()}}),e)})))()},searchTypeList:function(t){var e=this;if(t){var i=t,a=(0,o.chunkArray)(i,2)||[];a.forEach((function(t,i){var r=[],n=t.length;t.forEach((function(t,i){c("click",{eid:"MInternetHospitalXCX_Home_ModuleFindExpo",eparam:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:e.data.findDoctorAbTouchstone_expids,PitId:e.data.floorId+"",materialid:t.id+"",title:t.firstInterestPoint,url:t.pictureJumpUrl}),ext:{event_name:"按模块找",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:e.data.findDoctorAbTouchstone_expids,PitId:e.data.floorId+"",materialid:t.id+"",title:t.firstInterestPoint,url:t.pictureJumpUrl}),click_type:1,is_order:"是",sku_position:"否"}}),r.push(t),i+1>n-1||r.push({isOnlyLine:!0})})),a[i]=r})),this.setData({searchTypeListArr:a})}},searchTypeClickEntry:function(t){var e=t.currentTarget.dataset,i=(e.index,e.item);console.log(i);var a=i||{},r=a.pictureJumpUrl,n=a.firstInterestPoint,s=a.secondInterestPoint;c("click",{eid:"MInternetHospitalXCX_Home_ModuleFind",eparam:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids,PitId:this.data.floorId+"",materialid:i.id+"",title:i.firstInterestPoint,url:i.pictureJumpUrl}),ext:{event_name:"按模块找",view_name:"互医小程序首页",page_id:"MInternetHospitalXCX_Home",page_no:"99010830",event_param:JSON.stringify({openid:wx.getStorageSync("openid"),user_pin:u.getPtPin(),touchstone_expids:this.data.findDoctorAbTouchstone_expids,PitId:this.data.floorId+"",materialid:i.id+"",title:i.firstInterestPoint,url:i.pictureJumpUrl}),click_type:1,is_order:"是",sku_position:"否"}});var p=this.data.hyEntry,l=(0,o.addEntryParam)(r,p);d.default.configurePositionJump(l,"",n,s)}}});
},{isPage:false,isComponent:true,currentFile:'pages/home/home-department-list/index.js'});require("pages/home/home-department-list/index.js");