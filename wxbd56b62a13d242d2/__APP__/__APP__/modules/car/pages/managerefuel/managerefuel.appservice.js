$gwx_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_67 || [];
function gz$gwx_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'head'])
Z([[2,'||'],[[7],[3,'brandName']],[[7],[3,'seriesName']]])
Z([1,true])
Z([3,'modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_67=true;
var x=['./modules/car/pages/managerefuel/managerefuel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_67_1()
var oNY=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var lOY=_v()
_(oNY,lOY)
if(_oz(z,2,e,s,gg)){lOY.wxVkey=1
}
lOY.wxXCkey=1
_(r,oNY)
var aPY=_mz(z,'modal',['customConfirm',3,'id',1],[],e,s,gg)
_(r,aPY)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/pages/managerefuel/managerefuel.wxml'] = [$gwx_XC_67, './modules/car/pages/managerefuel/managerefuel.wxml'];else __wxAppCode__['modules/car/pages/managerefuel/managerefuel.wxml'] = $gwx_XC_67( './modules/car/pages/managerefuel/managerefuel.wxml' );
	;__wxRoute = "modules/car/pages/managerefuel/managerefuel";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/pages/managerefuel/managerefuel.js";define("modules/car/pages/managerefuel/managerefuel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),a=i(require("./paymanage/FreeSignProcess")),n=i(require("./Refuel"));function i(e){return e&&e.__esModule?e:{default:e}}var o,s=getApp({allowDefault:!0}),r=s.tms.getLogManager(),c={"0#":2003,"92#":1001,"95#":1002,"98#":1003,"-10#":2002,"-20#":2001},l={"200元":2e4,"300元":3e4,"加满":0},u=Object.keys(c),d=Object.keys(l);Page({data:{brandName:"",seriesName:"",plate:"",serviceOpen:!0,fee:0,feeName:"",productId:0,productName:"",fullFlag:0,spList:[],bussClassify:3,carSecretFreeFlag:0,userSecretFreeFlag:0},wecarId:"",signingSpId:"",needToRefreshSignStatus:!1,onLoad:function(e){o||(o=new n.default);var t=e.brandName,a=e.seriesName,i=e.plate,c=e.wecarId;this.setData({brandName:t,seriesName:a,plate:s.tms.formatPlate(i)}),this.wecarId=c,c||(wx.showToast({title:"参数不完整",icon:"none"}),r.error("wecarId参数为空")),this.loadData()},onShow:function(){var e=this;if(this.signingSpId&&this.needToRefreshSignStatus){var t=null;if(wx.getEnterOptionsSync)t=wx.getEnterOptionsSync().referrerInfo.extraData;if(t&&(this.needToRefreshSignStatus=!1,"1"===t.isSuccess||"SUCCESS"===t.return_code)){var n={bussClassify:this.bussClassify,spId:this.signingSpId,loadingTitle:"签约中..."};a.default.checkSignStatus(n).then((function(t){"success"===t.taskResult&&a.default.setSwitchBtnStatus(1),e.signingSpId=null})).catch((function(){}))}}},loadData:function(){var e=this;wx.showLoading(),Promise.all([this.getDefaultSetting(),a.default.fetchSpList(3,null,this.wecarId)]).then((function(a){var n=t(a,2),i=n[0],o=n[1];wx.hideLoading(),e.renderRefuelSettingData(i),e.renderFreeSecretPayData(o&&o.vItems)})).catch((function(e){wx.showToast({title:"同步数据失败",icon:"none"}),r.error("同步数据失败：".concat(JSON.stringify(e)))}))},getDefaultSetting:function(){return o.getRefuelSetting(this.wecarId).catch((function(e){return 1105===(e||{}).errCode?{}:Promise.reject(e)}))},renderRefuelSettingData:function(e){var t=e||{},a=t.productId,n=void 0===a?0:a,i=t.carSecretFreeFlag,o=void 0===i?0:i,s=t.userSecretFreeFlag,r=void 0===s?0:s,c=t.fullFlag,l=void 0===c?0:c,u=t.fee,d=void 0===u?0:u,f=t.productName,h=0===n?"":void 0===f?"":f,g=0!==d?"".concat(d/100,"元"):"";this.setData({productId:n,fee:d,feeName:g,fullFlag:l,carSecretFreeFlag:o,userSecretFreeFlag:r,productName:h})},renderFreeSecretPayData:function(e){this.setData({spList:e||[]})},toggleRefuelService:function(e){e.detail.value?this.openService():this.closeService()},openService:function(){n.default.addService(this.wecarId).catch((function(){}))},closeService:function(){var e=this;wx.showModal({title:"服务关闭提示",content:"您即将关闭车辆".concat(this.data.plate,"的智慧加油服务"),confirmColor:"#1569f3",success:function(t){t.confirm?(wx.showLoading({title:"关闭中",mask:!0}),n.default.closeService(e.wecarId).then((function(){wx.showToast({title:"关闭成功",icon:"none"}),setTimeout(wx.navigateBack,2e3)})).catch((function(t){wx.hideLoading(),e.setData({serviceOpen:!0});var a=(t||{}).errMsg;wx.showModal({title:"关闭服务失败",content:a||"未知原因",showCancel:!1,confirmColor:"#1569f3",confirmText:"好的"}),r.error("关闭服务失败，".concat(JSON.stringify(t)))}))):e.setData({serviceOpen:!0})}})},toggleFreeSecretPay:function(e){var t=e.currentTarget.dataset;t.wecarId=this.wecarId,t.bussClassify=3,e.detail.value&&(this.signingSpId=t.spId),a.default.navSwitchChange(e,this.switchChangeCb,this.renderOpenMiniproModal)},switchChangeCb:function(e,t,a){r.log("switch开关状态变化回调：".concat(t));var n=this.data.spList.map((function(t){var n=Object.assign({},t);return t.spId===e&&(n.status=a),n}));this.setData({spList:n})},renderOpenMiniproModal:function(e){var t=this,a=e.appId,n=e.path,i=e.content,o=e.version;this.setData({appId:a,path:n,version:o||"release"}),r.info("Param to open guande minipro ",e),getApp({allowDefault:!0}).tms.showModal({title:"授权打开小程序",content:i,showCancel:!0,cancelText:"取消",cancelColor:"#000",success:function(e){e&&e.confirm||t.switchChangeCb(t.spId,3,0)}})},openMiniProgramComplete:function(){this.switchChangeCb(this.spId,3,0),getApp({allowDefault:!0}).tms.hideModal(),this.needToRefreshSignStatus=!0},chooseRefuel:function(){var e=this;wx.showActionSheet({itemList:u,success:function(t){var a=u[t.tapIndex],n=c[a];e.data.productId!==n&&(wx.showLoading({title:"设置中",mask:!0}),e.updateDefaultSetting({productId:n,productName:a}).then((function(){wx.showToast({title:"设置成功",icon:"none"}),e.setData({productId:n,productName:a})})).catch((function(e){wx.showToast({title:"设置油品失败",icon:"none"}),r.error("更新预设油品信息失败：".concat(JSON.stringify(e)))})))}})},chooseMoney:function(){var e=this;wx.showActionSheet({itemList:d,success:function(t){var a=d[t.tapIndex],n="加满"===a?1:0,i=n?0:l[a];i===e.data.fee&&n===e.data.fullFlag||(wx.showLoading({title:"设置中",mask:!0}),e.updateDefaultSetting({fee:i,fullFlag:n}).then((function(){wx.showToast({title:"设置成功",icon:"none"}),e.setData({fee:i,feeName:a,fullFlag:n})})).catch((function(e){wx.showToast({title:"设置金额失败",icon:"none"}),r.error("更新预设金额信息失败：".concat(JSON.stringify(e)))})))}})},updateDefaultSetting:function(t){var a=this.data,n=a.fee,i=a.carSecretFreeFlag,s=a.fullFlag,r=a.productId,c=a.productName,l=e({fee:n,carSecretFreeFlag:i,fullFlag:s,productId:r,productName:c},t);return o.setDefaultRefuel(l,this.wecarId)},tmsAutoReport:!0,tmsReportEvents:[{name:"toggleRefuelService",type:"bind:change"},{name:"toggleFreeSecretPay",type:"bind:change"},{name:"chooseRefuel",type:"bind:tap"},{name:"chooseMoney",type:"bind:tap"},{name:"openMiniProgramComplete",type:"bind:complete"}]});
},{isPage:true,isComponent:true,currentFile:'modules/car/pages/managerefuel/managerefuel.js'});require("modules/car/pages/managerefuel/managerefuel.js");