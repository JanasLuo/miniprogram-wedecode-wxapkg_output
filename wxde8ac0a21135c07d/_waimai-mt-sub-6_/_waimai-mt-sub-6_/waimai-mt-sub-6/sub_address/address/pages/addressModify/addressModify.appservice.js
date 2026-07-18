$gwx71_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_15 || [];
function gz$gwx71_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loading']])
Z([[7],[3,'appType']])
Z([[7],[3,'LOADINGIMG']])
Z([3,'努力加载中...'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[7],[3,'error']]])
Z([3,'errorListener'])
Z([3,'您的网络不给力，请稍后再试'])
Z([3,'page-container'])
Z([[7],[3,'isWXmp']])
Z([3,'true'])
Z([3,'onActionBarClick'])
Z([3,'background:#fff'])
Z([3,'修改收货信息'])
Z([3,'center'])
Z(z[10])
Z([3,'新增地址'])
Z(z[11])
Z(z[12])
Z(z[13])
Z([3,'addressInfo-container'])
Z([a,[3,'margin-top:'],[[7],[3,'navBarHeight']],[3,'px']])
Z([3,''])
Z(z[21])
Z(z[21])
Z([3,'addresslist-scroll'])
Z([3,'false'])
Z([3,'50'])
Z(z[21])
Z([3,'0'])
Z(z[28])
Z(z[25])
Z(z[25])
Z(z[25])
Z(z[26])
Z([[7],[3,'tipShown']])
Z([3,'tips-img'])
Z([3,'https://p0.meituan.net/travelcube/8c9140067906330b81e4dee14741d977390.png'])
Z([[6],[[7],[3,'addressListResponse']],[3,'curr_address']])
Z([[6],[[7],[3,'addressListResponse']],[3,'enableAddressList']])
Z([3,'onAdd'])
Z([3,'onModify'])
Z([3,'onSelectedAddressInfoChanged'])
Z([1,true])
Z(z[8])
Z([[6],[[7],[3,'addressListResponse']],[3,'tip']])
Z([[6],[[7],[3,'addressListResponse']],[3,'disableAddressList']])
Z([3,'showCannotChangeDialog'])
Z([1,false])
Z([3,'modifySubmit'])
Z([[2,'?:'],[[7],[3,'comfirmText']],[1,'修改提交中'],[1,'确认修改']])
Z([[2,'!=='],[[7],[3,'checkedAddressInfo']],[1,null]])
Z([3,'addressModifyBtn'])
Z([3,'cancelBeforeUnload'])
Z([3,'payConfirmSuccess'])
Z([3,'mPayConfirmDialog'])
Z([3,'position:absolute;bottom:100px'])
Z(z[52])
Z([3,'onClickModalBtn'])
Z([3,'知道了'])
Z([3,'mAlertDialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_15=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_15_1()
var cIH=_v()
_(r,cIH)
if(_oz(z,0,e,s,gg)){cIH.wxVkey=1
var oJH=_mz(z,'LoadingView',['appType',1,'loadImg',1,'message',2],[],e,s,gg)
_(cIH,oJH)
}
else if(_oz(z,4,e,s,gg)){cIH.wxVkey=2
var lKH=_mz(z,'ErrorView',['binderror',5,'message',1],[],e,s,gg)
_(cIH,lKH)
}
else{cIH.wxVkey=3
var aLH=_n('view')
_rz(z,aLH,'class',7,e,s,gg)
var tMH=_v()
_(aLH,tMH)
if(_oz(z,8,e,s,gg)){tMH.wxVkey=1
var eNH=_mz(z,'navBar',['addressStyleIsDone',9,'bindcustomevent',1,'style',2,'title',3,'titleAlign',4],[],e,s,gg)
_(tMH,eNH)
}
else{tMH.wxVkey=2
var bOH=_mz(z,'navBar',['bindcustomevent',14,'rightTxt',1,'style',2,'title',3,'titleAlign',4],[],e,s,gg)
_(tMH,bOH)
}
var oPH=_mz(z,'view',['class',19,'style',1],[],e,s,gg)
var xQH=_mz(z,'scroll-view',['bindscroll',21,'bindscrolltolower',1,'bindscrolltoupper',2,'class',3,'enableBackToTop',4,'lowerThreshold',5,'scrollIntoView',6,'scrollLeft',7,'scrollTop',8,'scrollWithAnimation',9,'scrollX',10,'scrollY',11,'upperThreshold',12],[],e,s,gg)
var oRH=_v()
_(xQH,oRH)
if(_oz(z,34,e,s,gg)){oRH.wxVkey=1
var fSH=_mz(z,'image',['class',35,'src',1],[],e,s,gg)
_(oRH,fSH)
}
var cTH=_n('currentAddressBlockView')
_rz(z,cTH,'addressInfo',37,e,s,gg)
_(xQH,cTH)
var hUH=_mz(z,'AddressListBlockView',['addresslist',38,'bindonAdd',1,'bindonModify',2,'bindonSelectedAddressInfoChanged',3,'enableAddress',4,'isWXmp',5,'tip',6],[],e,s,gg)
_(xQH,hUH)
var oVH=_mz(z,'AddressListBlockView',['addresslist',45,'bindshowCannotChangeDialog',1,'enableAddress',2],[],e,s,gg)
_(xQH,oVH)
oRH.wxXCkey=1
oRH.wxXCkey=3
_(oPH,xQH)
var cWH=_mz(z,'BtnView',['bindmodifySubmit',48,'btnText',1,'enable',2,'id',3],[],e,s,gg)
_(oPH,cWH)
_(aLH,oPH)
var oXH=_mz(z,'PayConfirmDialog',['bindcancelBeforeUnload',52,'bindpayConfirmSuccess',1,'id',2,'style',3],[],e,s,gg)
_(aLH,oXH)
var lYH=_mz(z,'AlertDialog',['bindcancelBeforeUnload',56,'binddidClickBtn',1,'btnText',2,'id',3],[],e,s,gg)
_(aLH,lYH)
tMH.wxXCkey=1
tMH.wxXCkey=3
tMH.wxXCkey=3
_(cIH,aLH)
}
cIH.wxXCkey=1
cIH.wxXCkey=3
cIH.wxXCkey=3
cIH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'] = [$gwx71_XC_15, './waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml'] = $gwx71_XC_15( './waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.wxml' );
	;__wxRoute = "waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.js";define("waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/defineProperty"),t=require("../utils/funcKit.js"),o=require("../../miniprogram_npm/mobx-miniprogram-bindings/index.js"),a=require("../store/store.js"),n=require("../utils/lxCore.js"),s=require("../utils/addressModifyManager.js"),i=require("../../../../../waimai-mt/mt-app-adaptor.js"),r=i.Component,d=i.wx,c=i.getCurrentPages;r({behaviors:[o.storeBindingsBehavior],data:{appType:"waimai"===(0,t.getSystemInfo)().app?0:1,LOADINGIMG:"waimai"===(0,t.getSystemInfo)().app?"https://p1.meituan.net/travelcube/4096439c6189c60c5428a8b67e3266cf39507.gif":"https://p1.meituan.net/travelcube/0a902de7e1aae69d3701319da15c17ef61478.gif",addressViewList:[],loading:!0,error:!1,navBarHeight:(0,t.navBarHeight)(),checkedAddressInfo:null,comfirmText:!1,cannotDialogMsg:"",beforeUnload:!0},storeBindings:{store:a.store,fields:{isWXmp:function(){return a.store.isWXmp},addressListResponse:function(){return a.store.addressModifyModel.addressListResponse},tipShown:function(){return a.store.addressModifyModel.tipShown},orderId:function(){return a.store.addressModifyModel.orderId},poiId:function(){return a.store.addressModifyModel.poiId},poiIdStr:function(){return a.store.addressModifyModel.poiIdStr}},actions:{}},created:function(){},methods:e(e(e(e(e(e(e(e(e(e({onBeforeUnload:function(e){},cancelBeforeUnload:function(){this.disableBeforeUnload&&this.disableBeforeUnload()},onLoad:function(e){this.pageName="address-modify",a.store.clearAllCache(),(0,n.initLx)();try{this.pagePVAction()}catch(e){}console.info("storrrrr",e),console.log("storrrrr",a.store),a.store.initParam(e),a.store.addressModifyModel.initData(e),this.param=e,this.loadData(!1)},onReady:function(){},onRefresh:function(){var e=this;this.setData({pulling:!0}),this.fetchData().then((function(){e.setData({pulling:!1})}))},onShow:function(){0!==a.store.backToListOption&&(a.store.backToListOption=0,this.setData({checkedAddressInfo:null}),this.loadData(!0))},onUnload:function(){this._observer&&this._observer.disconnect(),a.store.clearAllCache()},onRetryClick:function(){this.fetchData()},errorListener:function(e){this.loadData(!0)},loadData:function(e){var t=this;e&&this.setData({loading:!0}),a.store.addressModifyModel.requestAddressListInfo(a.store.addressModifyModel.orderId).then((function(e){console.info("list",e),t.setData({loading:!1,error:!1})})).catch((function(e){console.info("list-error",e);var o=null;o=e&&e.message?e.message:"当前访问的人太多啦，请稍后重试",d.showToast({title:o,icon:"none"}),t.setData({loading:!1,error:!0})}))},modifySubmit:function(){var e=this;if(this.data.checkedAddressInfo&&!this.data.submitting){this.setData({comfirmText:!0}),this.selectComponent("#addressModifyBtn").setEnable(!1);var t=this.data.checkedAddressInfo;console.info("submitttt"),a.store.addressModifyModel.modifyOrderAddress(a.store.addressModifyModel.orderId,t).then((function(o){e.selectComponent("#addressModifyBtn").setEnable(!0);var n=o[0],s=o[1],i=o[2],r=o[3];n?e.exit(n):s?(console.info("needPay"),e.enableBeforeUnload&&e.enableBeforeUnload(),e.selectComponent("#mPayConfirmDialog")&&e.selectComponent("#mPayConfirmDialog").open(t,i.pay_money,a.store.addressModifyModel.orderId,a.store.addressModifyModel.poiId,a.store.addressModifyModel.poiIdStr,i.modify_token)):r?(e.enableBeforeUnload&&e.enableBeforeUnload(),e.selectComponent("#mAlertDialog")&&e.selectComponent("#mAlertDialog").open(r)):d.showToast({title:"修改失败",icon:"none",duration:1e3}),e.selectComponent("#addressModifyBtn")&&(e.setData({comfirmText:!1}),e.selectComponent("#addressModifyBtn").setEnableWithBtnText(null!==e.data.checkedAddressInfo,"确认修改"))})).catch((function(t){var o=null;o=t&&t.message?t.message:"修改失败，请稍后再试",d.showToast({title:o,icon:"none",duration:1e3}),e.selectComponent("#addressModifyBtn")&&(e.setData({comfirmText:!1}),e.selectComponent("#addressModifyBtn").setEnableWithBtnText(null!==e.data.checkedAddressInfo,"确认修改"))}))}else d.showToast({title:"修改中",icon:"none",duration:1e3})},payConfirmSuccess:function(e){var t=this;console.info("payConfirmSuccess",e);var o=e.detail,n=(o.addressInfo,o.response);if(a.store.isWXmp){var s=n.wx_pay_params,i="string"==typeof s?JSON.parse(s):s||{};i&&d.requestPayment({timeStamp:i.timeStamp,nonceStr:i.nonceStr,package:i.package,signType:i.signType,paySign:i.paySign,success:function(e){a.store.isWXmp&&d.navigateBack()},fail:function(e){this.selectComponent("#mPayConfirmDialog").close(),this.setData({comfirmText:!1})}})}else d.mtRequestPayment({tradeno:n.tradeno,payToken:n.pay_token,fail:function(e){t.selectComponent("#mPayConfirmDialog").close(),t.setData({comfirmText:!1}),t.cancelBeforeUnload()},success:function(e){t.cancelBeforeUnload(),t.exit(!0)}})},exit:function(e){a.store.isWXmp?d.navigateBack():e?(d.showToast({title:"修改地址成功",icon:"none",duration:1e3}),a.store.clearAllCache(),d.navigateBackNative({extraData:{modify_type:e},success:function(e){}})):(a.store.clearAllCache(),d.navigateBackNative({extraData:{},success:function(e){}}))}},"errorListener",(function(e){this.loadData()})),"onSelect",(function(e){var t=e.currentTarget.dataset.id;this.onAddrSelect&&this.onAddrSelect(t)})),"onActionBarClick",(function(e){var t=e.detail&&e.detail.type;if(1===t){if(a.store.isWXmp)return a.store.clearAllCache(),void d.navigateBack();a.store.clearAllCache(),d.navigateBackNative({extraData:{},success:function(e){}})}else 2===t&&this.onAdd()})),"getApiExtra",(function(){var e={scenes:2,order_view_id:a.store.addressModifyModel.orderId};return JSON.stringify(e)})),"onAdd",(function(){a.store.clearAllCache(!0);var e=(this.param||{}).phoneList,t=void 0===e?"":e,o=this.getApiExtra(),i=c(),r=i[i.length-1].route.replace("addressModify/addressModify","");n.lxCore.moduleClick(s.JudasConstant.MODIFY_ADDRESS_ADD_ADDRESS_CLICK_BID,null,s.JudasConstant.MODIFY_ADDRESS_ACTIVITY_PV_CID),d.navigateTo({url:"/".concat(r,"index/index?apiExtra=").concat(o,"&addressBean=").concat("","&phoneList=").concat(t,"&from=").concat("address_modify")})})),"onModify",(function(e){var t=e.detail.dataset,o=void 0===t?{}:t,i=o.address||{};i.address_name,i.house_number,i.latitude,i.longitude,i.abnormalType;n.lxCore.moduleClick(s.JudasConstant.MODIFY_ADDRESS_SUPPORT_LIST_CLICK_BID,null,s.JudasConstant.MODIFY_ADDRESS_ACTIVITY_PV_CID),a.store.clearAllCache(!0);var r=encodeURIComponent(JSON.stringify(o.address)),l=(this.param||{}).phoneList,f=void 0===l?"":l,u=this.getApiExtra(),m=c(),h=m[m.length-1].route.replace("addressModify/addressModify","");d.navigateTo({url:"/".concat(h,"index/index?apiExtra=").concat(u,"&addressBean=").concat(r,"&phoneList=").concat(f,"&from=").concat("address_modify")})})),"onSelectedAddressInfoChanged",(function(e){this.setData({checkedAddressInfo:e.detail.addressInfo,btnStatus:null!==e.detail.addressInfo})})),"showCannotChangeDialog",(function(e){var t=e.detail.addressInfo;if(this.shouldShowCannotChangeDialog(t)){var o=t.addressInfoExtra.msg;o||(o="该地址超出可更改范围，暂不支持选择"),this.enableBeforeUnload&&this.enableBeforeUnload(),this.selectComponent("#mAlertDialog").open(o)}})),"shouldShowCannotChangeDialog",(function(e){return e&&e.addressInfoExtra&&(1===e.addressInfoExtra.code||2===e.addressInfoExtra.code)})),"pagePVAction",(function(){n.lxCore.pageView(s.JudasConstant.MODIFY_ADDRESS_ACTIVITY_PV_CID)}))});
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.js'});require("waimai-mt-sub-6/sub_address/address/pages/addressModify/addressModify.js");