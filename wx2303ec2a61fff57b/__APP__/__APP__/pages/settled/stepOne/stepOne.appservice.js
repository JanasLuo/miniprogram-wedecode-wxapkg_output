$gwx_XC_164=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_164 || [];
function gz$gwx_XC_164_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_164_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_164_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_164_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([[7],[3,'error']])
Z(z[1])
Z([3,'onProvincesChange'])
Z([3,'form__picker'])
Z([[6],[[7],[3,'form']],[3,'city']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_164_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_164_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_164=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_164=true;
var x=['./pages/settled/stepOne/stepOne.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_164_1()
var eHTB=_n('view')
_rz(z,eHTB,'class',0,e,s,gg)
var bITB=_mz(z,'toptips',['msg',1,'show',1],[],e,s,gg)
_(eHTB,bITB)
var oJTB=_mz(z,'area-picker',['bindchange',3,'class',1,'value',2],[],e,s,gg)
_(eHTB,oJTB)
_(r,eHTB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_164";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_164();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/settled/stepOne/stepOne.wxml'] = [$gwx_XC_164, './pages/settled/stepOne/stepOne.wxml'];else __wxAppCode__['pages/settled/stepOne/stepOne.wxml'] = $gwx_XC_164( './pages/settled/stepOne/stepOne.wxml' );
	;__wxRoute = "pages/settled/stepOne/stepOne";__wxRouteBegin = true;__wxAppCurrentFile__="pages/settled/stepOne/stepOne.js";define("pages/settled/stepOne/stepOne.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/toConsumableArray"),t=require("../../../@babel/runtime/helpers/objectSpread2"),a=i(require("async-validator")),r=i(require("@/storage/StorageVar")),n=require("@/request/coach-server");function i(e){return e&&e.__esModule?e:{default:e}}var o=getApp(),c=new a.default({categoryId:{required:!0,message:"请选择授课科目"},city:{required:!0,message:"请选择授课城市"},courseDistricts:{type:"array",required:!0,message:"请选择授课区域"},teachingSite:{required:!0,message:"请选择授课场地"},teachingStart:{required:!0,message:"请选择从业时间"},courseChargeSettings:{type:"array",required:!0,message:"请配置至少一个收费规则"}});Page({data:{error:"",currentYear:"",specs:[],teachingVenueIndex:"",teachingVenueLabel:"",teachingVenueRange:[{name:"上门服务",value:"1"},{name:"教练指定",value:"2"},{name:"双方协商",value:"3"}],categoryName:"",provincesName:"",region:"",form:{categoryId:"",province:"",city:"",courseDistricts:[],teachingSite:"",teachingStart:"",courseChargeSettings:[]},rejectFields:[]},onLoad:function(){var e=this;wx.removeStorageSync(r.default.SETTLED),(0,n.reqGetApplyCoachInfo)().then((function(t){var a=t.data;a&&(o.globalData.coachApplyForm.source=a,e.initializeForm())})),this.setData({currentYear:this.getCurrentDate()})},initializeForm:function(){if(o.globalData.coachApplyForm.source){var e=this.data.teachingVenueRange,a=o.globalData.coachApplyForm.source,r=a.categoryId,n=a.province,i=a.provinceName,c=a.city,s=a.cityName,u=a.courseDistricts,g=void 0===u?[]:u,h=a.teachingSite,d=a.teachingStart,l=a.courseChargeSettings,m=a.categoryName,p=a.status,f=a.rejectFields,v="",y=e.findIndex((function(e){return e.value===h}));y>-1&&(v=e[y].name);var S=[];Array.isArray(l)&&(S=l.map((function(e){return t(t({},e),{},{desc:e.quantities.map((function(e){return e+"个课时"})).join("、")})}))),this.setData({"form.categoryId":r,"form.province":n,"form.city":c,"form.courseDistricts":g.map((function(e){return e.district})),"form.teachingSite":h,"form.teachingStart":String(d),"form.courseChargeSettings":l||[],categoryName:m,region:g.map((function(e){return e.districtName})).join("、"),provincesName:i+s,teachingVenueIndex:y,teachingVenueLabel:v,specs:S,rejectFields:3===p?f:[]})}},removeRejectFields:function(e){for(var t=this.data.rejectFields,a=0;a<e.length;a++){var r=t.indexOf(e[a]);-1!==r&&t.splice(r,1)}this.setData({rejectFields:t})},onNextStep:function(){var e=this;c.validate(this.data.form).then((function(){o.globalData.coachApplyForm.data=Object.assign(o.globalData.coachApplyForm.data,e.data.form),wx.navigateTo({url:"/pages/settled/stepTwo/stepTwo"})})).catch((function(t){var a=t.errors;console.log(a,"errors"),e.setData({error:a[0].message})}))},onProvincesChange:function(t){var a=t.detail,r=a.value,n=a.code;r=e(new Set(r)).splice(0,2),this.data.form.province===n[0]&&this.data.form.city===n[1]||(this.setData({provincesName:r.join(""),"form.province":n[0],"form.city":n[1],"form.courseDistricts":[],region:"",courseDistricts:[]}),this.removeRejectFields(["teachingScope"]))},onWorkingSeniorityChange:function(e){this.setData({"form.teachingStart":e.detail.value}),this.removeRejectFields(["teachingStart"])},onSportTypeChange:function(e){var t=e.selectItem;this.setData({"form.categoryId":t.id,categoryName:t.text}),this.removeRejectFields(["category"])},onChooseSportType:function(){var e=this,t=this.data.form.categoryId;wx.navigateTo({url:"/pages/chooseSportType/chooseSportType?activeId="+t,events:{select:function(t){e.onSportTypeChange(t)}}})},onChooseRegion:function(){var e=this,t=this.data.form.city;t?wx.navigateTo({url:"/pages/chooseRegion/chooseRegion",events:{save:function(t){var a=t.selected;e.setData({region:a.map((function(e){return e.name})).join("、"),"form.courseDistricts":a.map((function(e){return e.value}))}),e.removeRejectFields(["teachingScope"])},cancel:function(){}},success:function(a){var r=e.data.form.courseDistricts;a.eventChannel.emit("acceptDataFromOpenerPage",{code:t,value:r||[]})}}):wx.showToast({title:"请先选择授课城市",icon:"none"})},onAddProductSpec:function(){var e=this;wx.navigateTo({url:"/pages/addProductSpec/addProductSpec",events:{save:function(t){var a=t.selected;a.forEach((function(e){e.desc=e.quantities.map((function(e){return e+"个课时"})).join("、")}));var r=a.map((function(e){return{teachingWay:e.teachingWay,price:e.price,quantities:e.quantities}}));e.setData({specs:t.selected,"form.courseChargeSettings":r}),e.removeRejectFields(["courseChargeSettings"])},cancel:function(){}},success:function(t){t.eventChannel.emit("acceptDataFromOpenerPage",{selected:e.data.specs})}})},onTeachingVenueChange:function(e){var t=e.detail.value,a=this.data.teachingVenueRange;this.setData({teachingVenueIndex:t,teachingVenueLabel:a[t].name,"form.teachingSite":a[t].value}),this.removeRejectFields(["teachingSite"])},getCurrentDate:function(){var e=new Date,t=e.getFullYear(),a=e.getMonth()+1,r=e.getDate();return"".concat(t,"-").concat(a,"-").concat(r)},onSaveExitState:function(){return{data:this.data,expireTimeStamp:Date.now()+864e5}},onShow:function(){},onHide:function(){},onUnload:function(){this.setData({error:""})}});
},{isPage:true,isComponent:true,currentFile:'pages/settled/stepOne/stepOne.js'});require("pages/settled/stepOne/stepOne.js");