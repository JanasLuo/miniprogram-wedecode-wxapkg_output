$gwx102_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_73 || [];
function gz$gwx102_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'||'],[[2,'||'],[[2,'==='],[[7],[3,'pageMode']],[1,'delivery-fetch']],[[2,'==='],[[7],[3,'pageMode']],[1,'delivery-send']]],[[2,'==='],[[7],[3,'pageMode']],[1,'delivery']]])
Z([3,'list-wrap'])
Z([3,'delivery-form'])
Z([3,'addrBlock infoContainer'])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'sendAddress']],[3,'address']]],[[7],[3,'nearPoiAddress']]],[[2,'!=='],[[7],[3,'pageMode']],[1,'delivery-fetch']]])
Z([[7],[3,'nearPoiAddress']])
Z([[2,'?:'],[[7],[3,'noNearPoi']],[1,'color: #333333;'],[1,'']])
Z([3,'handleSendAddressContentTap'])
Z([3,'handleSendAddressNoteTap'])
Z([3,'near'])
Z([[2,'?:'],[[7],[3,'nearPoiWarn']],[1,'color: #FB4E44;'],[1,'']])
Z([3,'index'])
Z([[2,'!'],[[7],[3,'isAddressDegrade']]])
Z([1,false])
Z([1,true])
Z([3,'1'])
Z([3,'填写取件地址'])
Z([[2,'==='],[[7],[3,'pageMode']],[1,'delivery-fetch']])
Z([[7],[3,'sendAddress']])
Z(z[7])
Z(z[8])
Z([[7],[3,'sendAddressErrorTip']])
Z(z[11])
Z(z[12])
Z([[7],[3,'fasle']])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'receiveAddress']],[3,'address']]],[[7],[3,'nearPoiAddress']]],[[2,'==='],[[7],[3,'pageMode']],[1,'delivery-fetch']]])
Z(z[5])
Z(z[6])
Z([3,'handleReceiveAddressContentTap'])
Z([3,'handleReceiveAddressNoteTap'])
Z(z[9])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[24])
Z(z[14])
Z([3,'2'])
Z([3,'填写收件地址'])
Z([[2,'==='],[[7],[3,'pageMode']],[1,'delivery-send']])
Z([[7],[3,'receiveAddress']])
Z(z[32])
Z(z[33])
Z([[7],[3,'receiveAddressErrorTip']])
Z(z[11])
Z(z[12])
Z(z[24])
Z(z[14])
Z(z[40])
Z(z[41])
Z(z[42])
Z([[2,'&&'],[[7],[3,'directSendSwitchStatus']],[[7],[3,'directDeliveryContent']]])
Z([[2,'&&'],[[7],[3,'showRecommendAddress']],[[6],[[7],[3,'recommendAddress']],[3,'address']]])
Z([a,[3,'recommendAddr '],[[2,'?:'],[[2,'==='],[[7],[3,'pageMode']],[1,'delivery-fetch']],[1,'fetch'],[1,'']]])
Z([3,'debounce'])
Z([3,'leftAddr'])
Z([3,'onTapRecommendAddress-1000'])
Z([[6],[[7],[3,'recommendAddress']],[3,'name']])
Z(z[57])
Z([3,'rightBtn'])
Z([3,'closeRecommendAddress-1000'])
Z([3,'deleteBtn'])
Z([3,'https://p0.meituan.net/paotui/kunu9y9ggv.png'])
Z([3,'loginSuccess'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_73=true;
var x=['./paotui/pages/index/components/deliveryNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_73_1()
var aBY=_v()
_(r,aBY)
if(_oz(z,0,e,s,gg)){aBY.wxVkey=1
var tCY=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var eDY=_n('view')
_rz(z,eDY,'class',3,e,s,gg)
var bEY=_v()
_(eDY,bEY)
if(_oz(z,4,e,s,gg)){bEY.wxVkey=1
var fIY=_mz(z,'address-item',['address',5,'addressStyle',1,'bind:tapAddressContent',2,'bind:tapAddressNote',3,'class',4,'contactStyle',5,'fromPage',6,'hasAddressNote',7,'hasAddressNoteBox',8,'hasArrow',9,'iconType',10,'placeholder',11,'shouldShowShadow',12],[],e,s,gg)
_(bEY,fIY)
}
else{bEY.wxVkey=2
var cJY=_mz(z,'address-item',['address',18,'bind:tapAddressContent',1,'bind:tapAddressNote',2,'errorTip',3,'fromPage',4,'hasAddressNote',5,'hasAddressNoteBox',6,'hasArrow',7,'iconType',8,'placeholder',9,'shouldShowShadow',10],[],e,s,gg)
_(bEY,cJY)
}
var oFY=_v()
_(eDY,oFY)
if(_oz(z,29,e,s,gg)){oFY.wxVkey=1
var hKY=_mz(z,'address-item',['address',30,'addressStyle',1,'bind:tapAddressContent',2,'bind:tapAddressNote',3,'class',4,'contactStyle',5,'fromPage',6,'hasAddressNote',7,'hasAddressNoteBox',8,'hasArrow',9,'iconType',10,'placeholder',11,'shouldShowShadow',12],[],e,s,gg)
_(oFY,hKY)
}
else{oFY.wxVkey=2
var oLY=_mz(z,'address-item',['address',43,'bind:tapAddressContent',1,'bind:tapAddressNote',2,'errorTip',3,'fromPage',4,'hasAddressNote',5,'hasAddressNoteBox',6,'hasArrow',7,'iconType',8,'placeholder',9,'shouldShowShadow',10],[],e,s,gg)
_(oFY,oLY)
}
var xGY=_v()
_(eDY,xGY)
if(_oz(z,54,e,s,gg)){xGY.wxVkey=1
}
var oHY=_v()
_(eDY,oHY)
if(_oz(z,55,e,s,gg)){oHY.wxVkey=1
var cMY=_n('view')
_rz(z,cMY,'class',56,e,s,gg)
var oNY=_mz(z,'view',['bind:tap',57,'class',1,'data-tap-method',2],[],e,s,gg)
var lOY=_v()
_(oNY,lOY)
if(_oz(z,60,e,s,gg)){lOY.wxVkey=1
}
lOY.wxXCkey=1
_(cMY,oNY)
var aPY=_mz(z,'view',['bind:tap',61,'class',1,'data-tap-method',2],[],e,s,gg)
var tQY=_mz(z,'image',['class',64,'src',1],[],e,s,gg)
_(aPY,tQY)
_(cMY,aPY)
_(oHY,cMY)
}
bEY.wxXCkey=1
bEY.wxXCkey=3
bEY.wxXCkey=3
oFY.wxXCkey=1
oFY.wxXCkey=3
oFY.wxXCkey=3
xGY.wxXCkey=1
oHY.wxXCkey=1
oHY.wxXCkey=3
_(tCY,eDY)
var eRY=_n('login-btn')
_rz(z,eRY,'bind:on-success',66,e,s,gg)
_(tCY,eRY)
_(aBY,tCY)
}
aBY.wxXCkey=1
aBY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/index/components/deliveryNew/index.wxml'] = [$gwx102_XC_73, './paotui/pages/index/components/deliveryNew/index.wxml'];else __wxAppCode__['paotui/pages/index/components/deliveryNew/index.wxml'] = $gwx102_XC_73( './paotui/pages/index/components/deliveryNew/index.wxml' );
	;__wxRoute = "paotui/pages/index/components/deliveryNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/index/components/deliveryNew/index.js";define("paotui/pages/index/components/deliveryNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,s=require("../../../../npm/tslib/tslib.es6.js"),d=require("../../../../modules/api/login.js"),r=e(require("../../../../modules/api/lx.js")),t=require("../../../../modules/utils/deliveryOrderDuringTime.js"),i=require("../../../../modules/utils/serialize.js"),n=require("../../../../modules/utils/storage.js"),a=require("../../interface/index.js"),c=require("../../store/state/index.js"),o=require("../../store/index.js"),u=require("../../store/util.js"),l=require("../../store/data/pageName.js"),h=require("../../../../modules/utils/featureRaptorMonitor.js"),v=e(require("../../../../modules/customComponent.js")),p=require("../../../../constants.js"),A=require("../../../../interface/orderType.js");(0,v.default)({options:{pureDataPattern:/^_/},data:{_sendAddress:void 0,_receiveAddress:void 0},attached:function(){(0,o.useStore)(this,["pageMode","sendAddress","nearPoiAddress","isAddressDegrade","noNearPoi","nearPoiWarn","sendAddressErrorTip","receiveAddress","receiveAddressErrorTip","showRecommendAddress","recommendAddress","isLogin","directSendSwitchStatus","directDeliveryContent"]),r.default.view("b_banma_1evvfphp_mv",this.getOrderTypeForReport())},methods:{loginSuccess:function(){this.triggerEvent("on-success")},goToOrder:function(){var e=(0,o.getState)(),s=e.directSendSwitchStatus,t=e.isLoading;if((0,d.checkIsLogin)()){if(t)return;(0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_DELIVERY_ORDER_EDIT_NEW,urlSuffix:{directSendSwitchStatus:s}})}r.default.click("b_banma_1evvfphp_mc",this.getOrderTypeForReport())},getOrderTypeForReport:function(){var e=(0,o.getState)().pageMode;return{businessType:A.BusinessType.Delivery,businessTypeTag:e===c.IPageMode.deliveryFetch?A.BusinessTypeTag.Fetch:A.BusinessTypeTag.Send,paotuiSceneType:e===c.IPageMode.deliveryFetch?A.PaotuiSceneType.Fetch:A.PaotuiSceneType.Send,is_direct_service:this.data.directSendSwitchStatus?1:0}},checkHasCheckAddress:function(e){var s=(0,o.getState)(),d=s.sendAddress,r=s.receiveAddress,t="send"===e?r:d;return void 0===(null==t?void 0:t.id)?0:1},dealAddrListRes:function(e){switch(e.sign){case"addrList.select":(0,o.immediateDispatch)({mapClass:"centerPoint normalStatus"}),(0,o.dispatch)({mapClass:"centerPoint popUp"}),this.changeAddr(e);break;case"addrEdit.save":this.changeAddr(e);break;case"addrList.delete":var s=e.data.deletedAddr,d=(0,o.getState)((function(e){return e.addressHasChanged}));this.addrListDelete(s),d&&this.onDeliveryFormChange()}},addrListDelete:function(e){var s=(0,o.getState)(),d=e.id,r=!1;d===s.sendAddress.id?(d===(0,n.getItem)("sendAddr").id&&(r=!0,(0,n.removeItem)("sendAddr")),(0,o.dispatch)({addressHasChanged:r,sendAddress:{}})):d===s.receiveAddress.id&&(d===(0,n.getItem)("receiveAddr").id&&(r=!0,(0,n.removeItem)("receiveAddr")),(0,o.dispatch)({addressHasChanged:r,receiveAddress:{}}))},allNoPoiFetchHandle:function(){var e=(0,o.getState)(),s=e.sendAddress,d=e.receiveAddress,r=e.nearPoiAddress,t=e.pageMode,n=s.address,a=d.address;return!(n||a||(null==r?void 0:r.address)||"delivery-fetch"!==t||((0,i.toast)("请先填写收件地址"),0))},allNoPoiReceiveHandle:function(){var e=(0,o.getState)(),s=e.sendAddress,d=e.receiveAddress,r=e.nearPoiAddress,t=e.pageMode,n=s.address,a=d.address;return!(n||a||(null==r?void 0:r.address)||"delivery-send"!==t||((0,i.toast)("请先填写取件地址"),0))},handleSendAddressNoteTap:function(){return(0,s.__awaiter)(this,void 0,void 0,(function(){var e=this;return(0,s.__generator)(this,(function(){return this.allNoPoiFetchHandle()||((0,d.checkIsLogin)()&&(0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_SEND_ADDRESS_LIST,urlSuffix:{addrType:a.IAddressType.SendAddress,hasSaveOption:!(0,o.getState)((function(e){return e.isAddressDegrade}))}}).then((function(s){return e.dealAddrListRes(s)})),r.default.click("b_5tjt3tm9",{click_hasvalue:this.checkHasCheckAddress("send")})),[2]}))}))},handleSendAddressContentTap:function(){return(0,s.__awaiter)(this,void 0,void 0,(function(){var e=this;return(0,s.__generator)(this,(function(){return this.allNoPoiFetchHandle()||((0,d.checkIsLogin)()&&(0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_SEND_ADDRESS_EDIT,urlSuffix:{addrType:a.IAddressType.SendAddress}}).then((function(s){e.changeAddr(s)})),r.default.click("b_gxik855o",{click_hasvalue:this.checkHasCheckAddress("send")})),[2]}))}))},handleReceiveAddressNoteTap:function(){return(0,s.__awaiter)(this,void 0,void 0,(function(){var e=this;return(0,s.__generator)(this,(function(){return this.allNoPoiReceiveHandle()||((0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_RECEIVE_ADDRESS_LIST,urlSuffix:{addrType:a.IAddressType.ReceiveAddress,hasSaveOption:!(0,o.getState)((function(e){return e.isAddressDegrade}))}}).then((function(s){return e.dealAddrListRes(s)})),r.default.click("b_u9qdhkpp",{click_hasvalue:this.checkHasCheckAddress("receive")})),[2]}))}))},handleReceiveAddressContentTap:function(){return(0,s.__awaiter)(this,void 0,void 0,(function(){var e=this;return(0,s.__generator)(this,(function(){return this.allNoPoiReceiveHandle()||((0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_RECEIVE_ADDRESS_EDIT,urlSuffix:{addrType:a.IAddressType.ReceiveAddress}}).then((function(s){return e.changeAddr(s)})),r.default.click("b_mmy6eqdg",{click_hasvalue:this.checkHasCheckAddress("receive")})),[2]}))}))},checkAddressReady:function(){var e=(0,o.getState)(),s=e.pageMode,d=e.receiveAddress,r=e.sendAddress,t=e.nearPoiAddress;return"delivery-fetch"===s&&((null==d?void 0:d.address)||(null==t?void 0:t.address))&&(null==r?void 0:r.address)||"delivery-fetch"!==s&&((null==r?void 0:r.address)||(null==t?void 0:t.address))&&(null==d?void 0:d.address)},onDeliveryFormChange:function(e){return(0,o.dispatch)((function(e){return e.updateIndexPage}),e)},changeAddr:function(e){return(0,s.__awaiter)(this,void 0,void 0,(function(){var d,r,t,i,n,u;return(0,s.__generator)(this,(function(v){switch(v.label){case 0:return console.log(e),d=(0,o.getState)(),r=d.pageMode,t=d.receiveAddress,i=d.nearPoiAddress,n=d.sendAddress,u=d.directSendSwitchStatus,(0,o.dispatch)((function(e){return e.changeAddr}),(0,s.__assign)((0,s.__assign)({},e),{locate:"delivery-fetch"===r&&2===e.addressType||"delivery-fetch"!==r&&1===e.addressType})),this.checkAddressReady()||(e.addressType===a.IAddressType.SendAddress?(0,o.dispatch)({selectedType:c.ISelectType.sendAddress}):(0,o.dispatch)({selectedType:c.ISelectType.receiveAddress})),(0,o.dispatch)({showRecommendAddress:!1}),this.setCityNameByReverse({lat:e.data.lat,lng:e.data.lng}),[4,this.onDeliveryFormChange(!0)];case 1:return v.sent(),this.checkAddressReady()&&((0,h.reportBusinessMetric)(h.IndexMetrics.addrComplAutoJump),(0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_DELIVERY_ORDER_EDIT_NEW,urlSuffix:{directSendSwitchStatus:u}}),(0,o.dispatch)((function(e){return e.clearAddress}),"delivery-fetch"===r?{receiveAddress:t.address?t:i}:{sendAddress:n.address?n:i})),[2]}}))}))},setCityNameByReverse:function(e){var s=e.lat,d=e.lng;(0,o.dispatch)((function(e){return e.reverseCity}),{lat:s,lng:d}).then((function(e){return(0,o.dispatch)({cityName:e,cityNameDisplayed:(0,u.cutCityName)(e)})}))},onTapRecommendAddress:function(){return(0,s.__awaiter)(this,void 0,void 0,(function(){var e,d,i,n,u,h,v;return(0,s.__generator)(this,(function(p){switch(p.label){case 0:return e=(0,o.getState)(),d=e.recommendAddress,i=e.pageMode,n=e.directSendSwitchStatus,r.default.click("b_rtesh12q"),t.deliveryOrderReportAddressType.setTypeWithPriority(i===c.IPageMode.deliveryFetch?a.IAddressType.ReceiveAddress:a.IAddressType.SendAddress,t.IDeliveryAddressSelectType.selectCommonAddress),u=(0,s.__assign)((0,s.__assign)({},d),{isRecommend:!0}),h=i===c.IPageMode.deliveryFetch?"receiveAddress":"sendAddress",(0,o.dispatch)((function(e){return e.setAddressAndActPoint}),((v={})[h]=u,v)),(0,o.dispatch)({showRecommendAddress:!1,selectedType:i===c.IPageMode.deliveryFetch?2:1}),[4,this.onDeliveryFormChange(!0)];case 1:return p.sent(),this.checkAddressReady()&&(0,o.dispatch)((function(e){return e.navigateTo}),{pageName:l.PAGE_DELIVERY_ORDER_EDIT_NEW,urlSuffix:{directSendSwitchStatus:n}}),[2]}}))}))},closeRecommendAddress:function(){r.default.click("b_6m2pzj7l"),(0,o.dispatch)({showRecommendAddress:!1})},reportAddressChange:function(e,d){var t,i=(0,o.getState)().pageMode,n=e===p.ADDRESS_TYPE_SEND,a=n?this.data._sendAddress:this.data._receiveAddress;console.log(n?"sendAddress":"receiveAddress",d);var c={businessType:p.BUSINESS_TYPE_DELIVERY,businessTypeTag:"delivery-send"===i?100:101,paotuiSceneType:"delivery-send"===i?1e3:2e3};(null==d?void 0:d.phone)&&!(null==a?void 0:a.phone)?r.default.view(n?"b_banma_4x9sckwy_mv":"b_banma_c7hehpwl_mv",(0,s.__assign)((0,s.__assign)({},c),{address_type:e})):!(null==d?void 0:d.phone)&&(null==a?void 0:a.phone)&&r.default.view("b_banma_1dk69pmf_mv",(0,s.__assign)((0,s.__assign)({},c),{address_type:e})),this.setData(((t={})[n?"_sendAddress":"_receiveAddress"]=Object.assign({},d),t))}},observers:{"sendAddress.**":function(e){this.reportAddressChange(p.ADDRESS_TYPE_SEND,e)},"receiveAddress.**":function(e){this.reportAddressChange(p.ADDRESS_TYPE_RECEIVE,e)},"nearPoiAddress.**":function(e){console.log("nearPoiAddress",e)}}});
},{isPage:false,isComponent:true,currentFile:'paotui/pages/index/components/deliveryNew/index.js'});require("paotui/pages/index/components/deliveryNew/index.js");