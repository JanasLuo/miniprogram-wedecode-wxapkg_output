$gwx_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_56 || [];
function gz$gwx_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([3,'onReportPageTouch'])
Z([3,'wrap'])
Z([3,'cars'])
Z([1,false])
Z([1,true])
Z([[6],[[7],[3,'cars']],[3,'length']])
Z([[7],[3,'cars']])
Z([3,'index'])
Z([3,'onCarClick'])
Z([a,[3,'car-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'wecarId']],[[7],[3,'wecarId']]],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'wecarId']])
Z([3,'btn-hover'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'wecarId']],[[7],[3,'wecarId']]])
Z([[2,'==='],[[7],[3,'popMenuActiveCar']],[[6],[[7],[3,'item']],[3,'wecarId']]])
Z([[12],[[6],[[7],[3,'helper']],[3,'showSetting']],[[5],[[5],[[7],[3,'item']]],[[7],[3,'appName']]]])
Z([[7],[3,'popMenuActiveCar']])
Z([[2,'<'],[[6],[[7],[3,'cars']],[3,'length']],[1,5]])
Z(z[4])
Z([3,'modal'])
Z([[7],[3,'clearModalShow']])
Z([[6],[[7],[3,'modalCarInfo']],[3,'canClearCarInfo']])
Z([3,'carlist'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_56=true;
var x=['./modules/car/pages/carlist/carlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_56_1()
var cXR=_v()
_(r,cXR)
if(_oz(z,0,e,s,gg)){cXR.wxVkey=1
var hYR=_mz(z,'view',['bind:touchstart',1,'class',1],[],e,s,gg)
var c1R=_mz(z,'scroll-view',['class',3,'scrollX',1,'scrollY',2],[],e,s,gg)
var o2R=_v()
_(c1R,o2R)
if(_oz(z,6,e,s,gg)){o2R.wxVkey=1
var l3R=_v()
_(o2R,l3R)
var a4R=function(e6R,t5R,b7R,gg){
var x9R=_mz(z,'view',['catchtap',9,'class',1,'data-id',2,'hoverClass',3],[],e6R,t5R,gg)
var o0R=_v()
_(x9R,o0R)
if(_oz(z,13,e6R,t5R,gg)){o0R.wxVkey=1
}
var fAS=_v()
_(x9R,fAS)
if(_oz(z,14,e6R,t5R,gg)){fAS.wxVkey=1
var hCS=_v()
_(fAS,hCS)
if(_oz(z,15,e6R,t5R,gg)){hCS.wxVkey=1
}
hCS.wxXCkey=1
}
var cBS=_v()
_(x9R,cBS)
if(_oz(z,16,e6R,t5R,gg)){cBS.wxVkey=1
}
o0R.wxXCkey=1
fAS.wxXCkey=1
cBS.wxXCkey=1
_(b7R,x9R)
return b7R
}
l3R.wxXCkey=2
_2z(z,7,a4R,e,s,gg,l3R,'item','index','index')
}
else{o2R.wxVkey=2
}
o2R.wxXCkey=1
_(hYR,c1R)
var oZR=_v()
_(hYR,oZR)
if(_oz(z,17,e,s,gg)){oZR.wxVkey=1
}
oZR.wxXCkey=1
_(cXR,hYR)
}
var oDS=_mz(z,'tms-overlay',['hideOnTap',18,'id',1,'show',2],[],e,s,gg)
var cES=_v()
_(oDS,cES)
if(_oz(z,21,e,s,gg)){cES.wxVkey=1
}
cES.wxXCkey=1
_(r,oDS)
var oFS=_n('tms-service-pop')
_rz(z,oFS,'page',22,e,s,gg)
_(r,oFS)
cXR.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/carlist/carlist.wxml'] = [$gwx_XC_56, './modules/car/pages/carlist/carlist.wxml'];else __wxAppCode__['modules/car/pages/carlist/carlist.wxml'] = $gwx_XC_56( './modules/car/pages/carlist/carlist.wxml' );
	;__wxRoute = "modules/car/pages/carlist/carlist";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/carlist/carlist.js";define("modules/car/pages/carlist/carlist.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../@babel/runtime/helpers/slicedToArray"),e=n(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),t=n(require("../../logic/Controller"));function n(a){return a&&a.__esModule?a:{default:a}}var c=getApp({allowDefault:!0}),o=c.tms.getEnvInfo().client;Page({data:{appName:o,loading:!0,popMenuActiveCar:"",cars:[],wecarId:"",modalCarInfo:{},canClearCarInfo:!1,clearCarInfoChecked:!1,clearModalShow:!1},asyncSetData:function(a){var t=this;return r(e.default.mark((function r(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){return t.setData(a,e)})));case 1:case"end":return e.stop()}}),r)})))()},onShow:function(){var a=this;return r(e.default.mark((function r(){var n,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.showLoading({title:"加载中..."}),n=c.tms.getCarManager().getCarInfo(),o=n.wecarId,a.asyncSetData({wecarId:o,popMenuActiveCar:""}),e.next=5,a.renderCars();case 5:wx.hideLoading(),t.default.report({26:"7",27:"7041"});case 7:case"end":return e.stop()}}),r)})))()},renderCars:function(){var a=this;return r(e.default.mark((function r(){var n,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t.default.getCars();case 2:return n=e.sent,n.some((function(e){return e.wecarId===a.data.wecarId}))||(o=n[0]||{},c.tms.getCarManager().setCarInfo(o)),e.next=7,a.asyncSetData({cars:n,loading:!1});case 7:case"end":return e.stop()}}),r)})))()},onDrawerMoreClick:function(a){var e=this.data.popMenuActiveCar,r=a.currentTarget.dataset.wecarid;e?this.asyncSetData({popMenuActiveCar:""}):this.asyncSetData({popMenuActiveCar:r})},onDrawerServiceEditClick:function(a){var e=a.currentTarget.dataset.carinfo.wecarId;this.asyncSetData({popMenuActiveCar:""});var r="/modules/car/pages/carservice/carservice?wecarId=".concat(e);wx.navigateTo({url:r})},onCarClick:function(a){var n=this;return r(e.default.mark((function r(){var d,i,l,u,s,f,p;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:for(d=a.currentTarget.dataset.id,i=getCurrentPages(),l=!1,u=0,s="mycar"===o?"modules/car/index/index":"modules/carcard/pages/carindex/carindex",f=0;f<i.length;f++)i[f].route===s&&(l=!0,u=i.length-1-f);t.default.report({26:"7",27:"7042"}),l?(n.data.cars.forEach((function(a){a.wecarId===d&&c.tms.getCarManager().setCarInfo(a)})),wx.navigateBack({delta:u})):(p="/".concat(s,"?wecarId=").concat(d),wx.navigateTo({url:p}));case 9:case"end":return e.stop()}}),r)})))()},onEditCarClick:function(a){var e=a.currentTarget.dataset.carinfo,r=e.wecarId,n=e.channel,c=e.v2BrandName,o=e.plate;if(-1===e.v2BrandId)wx.navigateTo({url:"/modules/car/pages/carinfo/carinfo?required=modelId,plate&wecarId=".concat(r,"&focus=plate&from=carCardFill")});else if(!c&&o){var d=encodeURIComponent("required=modelId,plate&wecarId=".concat(r,"&from=carCardFill"));wx.navigateTo({url:"/modules/car/pages/carbrands/carbrands?navPage=carinfo&channel=".concat(n,"&navParam=").concat(d)})}else wx.navigateTo({url:"/modules/car/pages/carinfo/carinfo?required=modelId,plate&wecarId=".concat(r,"&focus=plate&from=carCardFill")});t.default.report({4:r,5:n,26:"7",27:"7043"})},onDeleteCarClick:function(a){var n=this;return r(e.default.mark((function r(){var c,o,d,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=a.currentTarget.dataset.carinfo,e.next=3,n.asyncSetData({modalCarInfo:c});case 3:d=(o=c||{}).wecarId,i=o.channel,t.default.report({4:d,5:i,26:"7",27:"7044"}),n.setData({clearModalShow:!0});case 6:case"end":return e.stop()}}),r)})))()},onClearConfirm:function(){var n=this;return r(e.default.mark((function r(){var c,o,d,i,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=n.data,o=c.clearCarInfoChecked,d=c.modalCarInfo,n.setData({clearCarInfoChecked:!1,clearModalShow:!1}),wx.showLoading({title:"删除中...",mask:!0}),e.prev=3,e.next=6,t.default.deleteCar(d.wecarId,o);case 6:return wx.hideLoading(),e.next=9,n.renderCars();case 9:n.data.cars.length>0&&(i=a(n.data.cars,1),l=i[0].wecarId,n.setData({wecarId:l})),n.updateNoticeShowCacheMap(d.wecarId),e.next=17;break;case 13:e.prev=13,e.t0=e.catch(3),wx.hideLoading(),wx.showModal({title:"无法删除",content:e.t0,showCancel:!1,confirmText:"好的"});case 17:case"end":return e.stop()}}),r,null,[[3,13]])})))()},onClearCancel:function(){this.setData({clearCarInfoChecked:!1,clearModalShow:!1})},toggleClearCarInfo:function(){this.setData({clearCarInfoChecked:!this.data.clearCarInfoChecked})},onAddCarClick:function(){var a="/modules/car/pages/carbrands/carbrands?navPage=carinfo&navParam=".concat(encodeURIComponent("".concat("required=modelId,plate","&focus=plate&from=carmanagement&defaultCreate=true")));wx.navigateTo({url:a}),t.default.report({26:"7",27:"7045"})},onAddTaiCarClick:function(){wx.navigateTo({url:"/modules/car/pages/addtaicar/addtaicar"}),t.default.report({26:"7",27:"7046"})},updateNoticeShowCacheMap:function(a){var e=wx.getStorageSync("noticeShowCacheMap")||{};delete e[a],wx.setStorageSync("noticeShowCacheMap",e)},tmsAutoReport:!0,tmsReportEvents:[{name:"onCarClick",type:"catch:tap"},{name:"onEditCarClick",type:"catch:tap"},{name:"onDrawerMoreClick",type:"catch:tap"},{name:"onDeleteCarClick",type:"catch:tap"},{name:"onDrawerServiceEditClick",type:"catch:tap"},{name:"onAddCarClick",type:"bind:tap"},{name:"onAddTaiCarClick",type:"bind:tap"},{name:"onClearCancel",type:"bind:tap"},{name:"onClearConfirm",type:"bind:tap"},{name:"toggleClearCarInfo",type:"bind:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/carlist/carlist.js'});require("modules/car/pages/carlist/carlist.js");