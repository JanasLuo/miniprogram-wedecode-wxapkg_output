$gwx_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_5 || [];
function gz$gwx_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'https://moss.tai.qq.com/src/mycar/car/icon_close2.png'])
Z([3,'width:36rpx;height:36rpx;right:32rpx;top:32rpx;'])
Z([3,'car-list-drawer'])
Z([3,'drawer-wrap'])
Z([[2,'>='],[[6],[[7],[3,'cars']],[3,'length']],[1,3]])
Z([3,'scrollCars'])
Z([3,'scrollBottom'])
Z([3,'drawer-cars'])
Z([1,true])
Z(z[8])
Z([[7],[3,'cars']])
Z([3,'index'])
Z([3,'onDrawerCarClick'])
Z([a,[3,'dw-car-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'currentCar']],[3,'wecarId']],[[6],[[7],[3,'item']],[3,'wecarId']]],[1,'select-car'],[1,'']],[3,' '],[[2,'?:'],[[2,'!=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'cars']],[3,'length']],[1,1]]],[1,'dw-after'],[1,'']]])
Z([[7],[3,'item']])
Z([3,'btn-hover'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'wecarId']],[[6],[[7],[3,'currentCar']],[3,'wecarId']]])
Z([[2,'==='],[[7],[3,'popMenuActiveCar']],[[6],[[7],[3,'item']],[3,'wecarId']]])
Z([[12],[[6],[[7],[3,'helper']],[3,'showSetting']],[[5],[[5],[[7],[3,'item']]],[[7],[3,'appName']]]])
Z([[7],[3,'popMenuActiveCar']])
Z(z[10])
Z(z[11])
Z(z[12])
Z([a,z[13][1],z[13][2],z[13][3],z[13][4]])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([3,'onClearCancel'])
Z([3,'onClearConfirm'])
Z([3,'取消'])
Z([3,'删除'])
Z([3,'clearModal'])
Z([[7],[3,'clearModalShow']])
Z([3,'删除确认'])
Z([3,'9999'])
Z([3,'clearmodal-slot-body'])
Z([3,'slot-body'])
Z([[6],[[7],[3,'modalCarInfo']],[3,'canClearCarInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_5=true;
var x=['./dry/cars-drawer/cars-drawer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_5_1()
var a4D=_mz(z,'tms-popup',['closeIcon',0,'closeIconStyle',1,'id',1],[],e,s,gg)
var t5D=_n('view')
_rz(z,t5D,'class',3,e,s,gg)
var e6D=_v()
_(t5D,e6D)
if(_oz(z,4,e,s,gg)){e6D.wxVkey=1
var b7D=_mz(z,'scroll-view',['bindscroll',5,'bindscrolltolower',1,'class',2,'enableFlex',3,'scrollY',4],[],e,s,gg)
var x9D=_v()
_(b7D,x9D)
var o0D=function(cBE,fAE,hCE,gg){
var cEE=_mz(z,'view',['catchtap',12,'class',1,'data-carinfo',2,'hoverClass',3],[],cBE,fAE,gg)
var oFE=_v()
_(cEE,oFE)
if(_oz(z,16,cBE,fAE,gg)){oFE.wxVkey=1
}
var lGE=_v()
_(cEE,lGE)
if(_oz(z,17,cBE,fAE,gg)){lGE.wxVkey=1
var aHE=_v()
_(lGE,aHE)
if(_oz(z,18,cBE,fAE,gg)){aHE.wxVkey=1
}
aHE.wxXCkey=1
}
oFE.wxXCkey=1
lGE.wxXCkey=1
_(hCE,cEE)
return hCE
}
x9D.wxXCkey=2
_2z(z,10,o0D,e,s,gg,x9D,'item','index','index')
var o8D=_v()
_(b7D,o8D)
if(_oz(z,19,e,s,gg)){o8D.wxVkey=1
}
o8D.wxXCkey=1
_(e6D,b7D)
}
else{e6D.wxVkey=2
var tIE=_n('view')
var bKE=_v()
_(tIE,bKE)
var oLE=function(oNE,xME,fOE,gg){
var hQE=_mz(z,'view',['catchtap',22,'class',1,'data-carinfo',2,'hoverClass',3],[],oNE,xME,gg)
var oRE=_v()
_(hQE,oRE)
if(_oz(z,26,oNE,xME,gg)){oRE.wxVkey=1
}
var cSE=_v()
_(hQE,cSE)
if(_oz(z,27,oNE,xME,gg)){cSE.wxVkey=1
var oTE=_v()
_(cSE,oTE)
if(_oz(z,28,oNE,xME,gg)){oTE.wxVkey=1
}
oTE.wxXCkey=1
}
oRE.wxXCkey=1
cSE.wxXCkey=1
_(fOE,hQE)
return fOE
}
bKE.wxXCkey=2
_2z(z,20,oLE,e,s,gg,bKE,'item','index','index')
var eJE=_v()
_(tIE,eJE)
if(_oz(z,29,e,s,gg)){eJE.wxVkey=1
}
eJE.wxXCkey=1
_(e6D,tIE)
}
e6D.wxXCkey=1
_(a4D,t5D)
_(r,a4D)
var lUE=_mz(z,'tms-dialog',['showCancelButton',-1,'bind:on-cancel',30,'bind:on-confirm',1,'cancelText',2,'confirmText',3,'id',4,'show',5,'title',6,'zIndex',7],[],e,s,gg)
var aVE=_mz(z,'view',['class',38,'slot',1],[],e,s,gg)
var tWE=_v()
_(aVE,tWE)
if(_oz(z,40,e,s,gg)){tWE.wxVkey=1
}
tWE.wxXCkey=1
_(lUE,aVE)
_(r,lUE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dry/cars-drawer/cars-drawer.wxml'] = [$gwx_XC_5, './dry/cars-drawer/cars-drawer.wxml'];else __wxAppCode__['dry/cars-drawer/cars-drawer.wxml'] = $gwx_XC_5( './dry/cars-drawer/cars-drawer.wxml' );
	;__wxRoute = "dry/cars-drawer/cars-drawer";__wxRouteBegin = true;__wxAppCurrentFile__="dry/cars-drawer/cars-drawer.js";define("dry/cars-drawer/cars-drawer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=n(require("../../@babel/runtime/regenerator")),a=require("../../@babel/runtime/helpers/asyncToGenerator"),r=n(require("./logic/Controller")),t=n(require("./utils"));function n(e){return e&&e.__esModule?e:{default:e}}getApp({allowDefault:!0}).tms.getReporter();Component({properties:{cars:{type:Array,value:[]},appName:{type:String,value:""},currentCar:{type:Object,value:{}}},data:{cars:[],modalCarInfo:{},clearCarInfoChecked:!1,popMenuActiveCar:"",scrollTop:0,showShadow:!1,clearModalShow:!1},observers:{cars:function(e){e.length>=4?this.asyncSetData({showShadow:!0}):this.asyncSetData({showShadow:!1})}},methods:{closePop:function(){t.default.toggleDrawer(!1,this)},asyncSetData:function(r){var t=this;return a(e.default.mark((function a(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Promise((function(e){return t.setData(r,e)})));case 1:case"end":return e.stop()}}),a)})))()},scrollCars:function(e){var a=e.detail.scrollTop;a<this.data.scrollTop&&!this.data.showShadow&&this.asyncSetData({showShadow:!0}),this.asyncSetData({scrollTop:a})},scrollBottom:function(){this.asyncSetData({showShadow:!1})},onDrawerCarClick:function(r){var n=this;return a(e.default.mark((function a(){var c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.default.toggleDrawer(!1,n),c=r.currentTarget.dataset.carinfo,n.triggerEvent("car-click",{carinfo:c});case 3:case"end":return e.stop()}}),a)})))()},onDrawerEditCarClick:function(e){var a=e.currentTarget.dataset.carinfo,r=a.wecarId,n=a.v2BrandName,c=a.plate;if(-1===a.v2BrandId)wx.navigateTo({url:"/modules/car/pages/carinfo/carinfo?required=modelId,plate&wecarId=".concat(r,"&focus=plate&from=carCardFill")});else if(!n&&c){var o=encodeURIComponent("required=modelId,plate&wecarId=".concat(r,"&from=carCardFill"));wx.navigateTo({url:"/modules/car/pages/carbrands/carbrands?navPage=carinfo&navParam=".concat(o)})}else wx.navigateTo({url:"/modules/car/pages/carinfo/carinfo?required=modelId,plate&wecarId=".concat(r,"&focus=plate&from=carCardFill")});t.default.toggleDrawer(!1,this)},onDrawerMoreClick:function(e){var a=this.data.popMenuActiveCar,r=e.currentTarget.dataset.wecarid;a?this.setData({popMenuActiveCar:""}):this.setData({popMenuActiveCar:r})},onDrawerDeleteCarClick:function(r){var t=this;return a(e.default.mark((function a(){var n;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.currentTarget.dataset.carinfo,e.next=3,t.asyncSetData({modalCarInfo:n});case 3:t.setData({clearModalShow:!0});case 4:case"end":return e.stop()}}),a)})))()},onClearConfirm:function(){var n=this;return a(e.default.mark((function a(){var c,o,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return c=n.data,o=c.clearCarInfoChecked,i=c.modalCarInfo,n.setData({clearCarInfoChecked:!1,clearModalShow:!1}),wx.showLoading({title:"删除中...",mask:!0}),e.prev=3,e.next=6,r.default.deleteCar(i.wecarId,o);case 6:wx.hideLoading(),n.triggerEvent("refresh",{}),setTimeout((function(){t.default.toggleDrawer(!1,n)}),500),n.updateNoticeShowCacheMap(i.wecarId),e.next=16;break;case 12:e.prev=12,e.t0=e.catch(3),wx.hideLoading(),wx.showModal({title:"无法删除",content:e.t0,showCancel:!1,confirmText:"好的"});case 16:case"end":return e.stop()}}),a,null,[[3,12]])})))()},onClearCancel:function(){this.setData({clearCarInfoChecked:!1,clearModalShow:!1})},onAddCarClick:function(){var r=this;return a(e.default.mark((function a(){var t,n,c,o,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r.triggerEvent("add-car"),!(r.data.cars.length>=5)){e.next=4;break}return wx.showModal({title:"\r\n",content:"已达车辆绑定数上限,如需添加请先删除已有车辆\r\n\r\n",showCancel:!1,confirmText:"我知道了"}),e.abrupt("return");case 4:return t=!1,e.prev=5,e.next=8,getApp({allowDefault:!0}).tms.getConfig("/mycar/addcar/lastconfig");case 8:n=e.sent,c=n.singular,t=!!(void 0!==c&&c),e.next=16;break;case 14:e.prev=14,e.t0=e.catch(5);case 16:"required=modelId,plate",i="".concat(o=t?"/modules/car/pages/carbrands/carbrands":"/modules/car/pages/carinfo/carinfo","?navPage=carinfo&navParam=").concat(encodeURIComponent("".concat("required=modelId,plate","&focus=plate&from=carcarddetail&defaultCreate=true")),"&focus=plate&from=carcarddetail"),r.isNeedBack(o,i);case 20:case"end":return e.stop()}}),a,null,[[5,14]])})))()},isNeedBack:function(e,a){var r=getCurrentPages()||[],n=-1;r.forEach((function(a,t){-1!==e.indexOf(a.route)&&(n=r.length-t-1)})),-1===n?wx.navigateTo({url:a}):wx.navigateBack({delta:n}),t.default.toggleDrawer(!1,this)},onAddTaiCarClick:function(){if(this.data.cars.length>=5)wx.showModal({title:"\r\n",content:"已达车辆绑定数上限,如需添加请先删除已有车辆\r\n\r\n",showCancel:!1,confirmText:"我知道了"});else{wx.navigateTo({url:"/modules/car/pages/addtaicar/addtaicar"}),t.default.toggleDrawer(!1,this)}},onDrawerServiceEditClick:function(e){var a=e.currentTarget.dataset.carinfo.wecarId,r="/modules/car/pages/carservice/carservice?wecarId=".concat(a);wx.navigateTo({url:r}),t.default.toggleDrawer(!1,this)},toggleClearCarInfo:function(){this.setData({clearCarInfoChecked:!this.data.clearCarInfoChecked})},updateNoticeShowCacheMap:function(e){var a=wx.getStorageSync("noticeShowCacheMap")||{};delete a[e],wx.setStorageSync("noticeShowCacheMap",a)}}});
},{isPage:false,isComponent:true,currentFile:'dry/cars-drawer/cars-drawer.js'});require("dry/cars-drawer/cars-drawer.js");