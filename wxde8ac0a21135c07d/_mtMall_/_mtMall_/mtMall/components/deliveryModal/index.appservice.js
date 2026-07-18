$gwx96_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_17 || [];
function gz$gwx96_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closePopup'])
Z([3,'delivery-modal merge-style'])
Z([[7],[3,'display']])
Z([1,true])
Z([1,102])
Z(z[3])
Z([3,'delivery-content'])
Z([3,'fixedContent'])
Z([3,'address-list'])
Z([[7],[3,'addressScrollTop']])
Z(z[3])
Z([[7],[3,'addressListContentHeightStyle']])
Z([3,'addrIndex'])
Z([3,'addrItem'])
Z([[7],[3,'deliverableAddrList']])
Z([3,'handleAddrTap'])
Z([3,'address-item'])
Z([[7],[3,'addrItem']])
Z([[6],[[7],[3,'addrItem']],[3,'addressViewId']])
Z([[7],[3,'addrIndex']])
Z([[6],[[7],[3,'addrItem']],[3,'recipientAddress']])
Z([3,'address-info-wrap'])
Z([[2,'==='],[[7],[3,'deliverableDefaultAddressIndex']],[[7],[3,'addrIndex']]])
Z([[6],[[7],[3,'addrItem']],[3,'recipientName']])
Z(z[12])
Z(z[13])
Z([[7],[3,'notDeliverableAddrList']])
Z([3,'handleDisabledAddrTap'])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z(z[20])
Z([a,[3,'address-info-wrap '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[7],[3,'addrIndex']],[1,0]],[[2,'==='],[[6],[[7],[3,'deliverableAddrList']],[3,'length']],[1,0]]],[1,'no-border-top'],[1,'']]])
Z([3,'address-info disabled'])
Z([[2,'==='],[[7],[3,'addrIndex']],[1,0]])
Z([[2,'==='],[[7],[3,'notDeliverableDefaultAddressIndex']],[[7],[3,'addrIndex']]])
Z(z[23])
Z([3,'triggerGetAddressSuccess'])
Z([3,'closeAreaModal'])
Z([3,'triggerNoArea'])
Z([3,'triggerSelectArea'])
Z([[7],[3,'areaListContentHeightStyle']])
Z([[2,'==='],[[7],[3,'contentType']],[[6],[[7],[3,'DELIVERY_MODAL_CONTENT_TYPE']],[3,'AREA']]])
Z([[7],[3,'hotCities']])
Z([[7],[3,'selectedList']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'contentType']],[[6],[[7],[3,'DELIVERY_MODAL_CONTENT_TYPE']],[3,'AREA']]],[[2,'!'],[[7],[3,'noAddress']]]])
Z([3,'配送至'])
Z([3,'closeDialog'])
Z([3,'confirmDialog'])
Z([3,'调整地址'])
Z([3,'仍然保存'])
Z(z[3])
Z([[7],[3,'showNotDeliverableDialog']])
Z([1,false])
Z([3,'您所选的地址超出商品的配送范围'])
Z(z[54])
Z([3,'confirm'])
Z(z[54])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_17=true;
var x=['./mtMall/components/deliveryModal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_17_1()
var c6J=_mz(z,'popup',['bindclose',0,'class',1,'display',1,'fixedContent',2,'layerzIndex',3,'useSlotTitleBar',4],[],e,s,gg)
var h7J=_mz(z,'view',['class',6,'slot',1],[],e,s,gg)
var o8J=_mz(z,'scroll-view',['class',8,'scrollTop',1,'scrollY',2,'style',3],[],e,s,gg)
var c9J=_v()
_(o8J,c9J)
var o0J=function(aBK,lAK,tCK,gg){
var bEK=_mz(z,'view',['bindtap',15,'class',1,'data-address-item',2,'data-address-view-id',3,'data-index',4,'data-recipient-address',5],[],aBK,lAK,gg)
var oFK=_n('view')
_rz(z,oFK,'class',21,aBK,lAK,gg)
var xGK=_v()
_(oFK,xGK)
if(_oz(z,22,aBK,lAK,gg)){xGK.wxVkey=1
}
var oHK=_v()
_(oFK,oHK)
if(_oz(z,23,aBK,lAK,gg)){oHK.wxVkey=1
}
xGK.wxXCkey=1
oHK.wxXCkey=1
_(bEK,oFK)
_(tCK,bEK)
return tCK
}
c9J.wxXCkey=2
_2z(z,14,o0J,e,s,gg,c9J,'addrItem','addrIndex','')
var fIK=_v()
_(o8J,fIK)
var cJK=function(oLK,hKK,cMK,gg){
var lOK=_mz(z,'view',['bindtap',27,'class',1,'data-address-item',2,'data-address-view-id',3,'data-index',4,'data-recipient-address',5],[],oLK,hKK,gg)
var aPK=_n('view')
_rz(z,aPK,'class',33,oLK,hKK,gg)
var eRK=_n('view')
_rz(z,eRK,'class',34,oLK,hKK,gg)
var bSK=_v()
_(eRK,bSK)
if(_oz(z,35,oLK,hKK,gg)){bSK.wxVkey=1
}
var oTK=_v()
_(eRK,oTK)
if(_oz(z,36,oLK,hKK,gg)){oTK.wxVkey=1
}
bSK.wxXCkey=1
oTK.wxXCkey=1
_(aPK,eRK)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,37,oLK,hKK,gg)){tQK.wxVkey=1
}
tQK.wxXCkey=1
_(lOK,aPK)
_(cMK,lOK)
return cMK
}
fIK.wxXCkey=2
_2z(z,26,cJK,e,s,gg,fIK,'addrItem','addrIndex','')
_(h7J,o8J)
var xUK=_mz(z,'select-area-modal',['bindadminListShow',38,'bindclose',1,'bindnoData',2,'bindselectArea',3,'contentHeightStyle',4,'display',5,'hotCities',6,'selectedAdminList',7,'showBackBtn',8,'title',9],[],e,s,gg)
_(h7J,xUK)
_(c6J,h7J)
_(r,c6J)
var oVK=_mz(z,'mmp-dialog',['bind:close',48,'bind:confirm',1,'cancelText',2,'confirmText',3,'disableOverlayClick',4,'display',5,'loadingData',6,'message',7,'showClosedLine',8,'type',9,'useSlotBtn',10],[],e,s,gg)
_(r,oVK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/deliveryModal/index.wxml'] = [$gwx96_XC_17, './mtMall/components/deliveryModal/index.wxml'];else __wxAppCode__['mtMall/components/deliveryModal/index.wxml'] = $gwx96_XC_17( './mtMall/components/deliveryModal/index.wxml' );
	;__wxRoute = "mtMall/components/deliveryModal/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/deliveryModal/index.js";define("mtMall/components/deliveryModal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),s=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../utils/util.js"),i=require("../../utils/apiConfig.js"),d=e(require("../../utils/constantConfig.js")),a=require("../address/utils/api.js"),n=require("../address/utils/util.js"),o=require("../../utils/navigate.js"),c=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("mtMall",{privacyMode:!0}),l=d.default.DELIVERY_MODAL_CONTENT_TYPE,u={1:"一级",2:"二级",3:"三级"};Component({properties:{display:{type:Boolean,value:!1,observer:"handleDisplay"},startDeliveryModalFetch:{type:Boolean,value:!1,observer:"startFetch"},poiId:{type:String,value:""},spuId:{type:String,value:""},poiSpuList:{type:Array,value:[]},pageSource:{type:String,value:""},deliveryInfo:{type:Object,value:{}}},attached:function(){this.getHeight()},lifetimes:{attached:function(){this.getHeight()}},data:{DELIVERY_MODAL_CONTENT_TYPE:l,noAddress:!1,deliverableDefaultAddressIndex:-1,notDeliverableDefaultAddressIndex:-1,selectedAddressIndex:-1,contentType:l.ADDRESS,hotCities:[],showHotCities:!1,idxAdminList:[],currentSelectedAdmin:{},selectedList:[],deliverableAddrList:[],notDeliverableAddrList:[],addressScrollTop:0,areaScrollTop:0,isMergeAddressService:!1,notDeliverableTip:{COMMODITY_DETAIL:"以下地址超过配送范围",SHOPPING_CART:"以下地址购物车内的商品均不支持配送:"}},methods:{getHeight:function(){var e=this;(0,r.getSystemInfo)().then((function(t){var s=t||{},r=s.windowHeight,i=s.safeArea,d=Number.parseInt(.62*(r||667)),a="height: ".concat(d,"px;"),n=r-(i||{}).bottom;n=n>=0?n:0;var o="height: calc(".concat(d,"px + 124rpx + ").concat(n,"px);");e.setData({addressListContentHeightStyle:a,areaListContentHeightStyle:o})}))},handleDisplay:function(e,t){e&&e!==t&&(this.setMV(),this.getAddressList(),this.getHotCities(),this.getAreaInfo(!1))},setMV:function(){var e=this.data,t=e.contentType,s=e.poiId,i=e.spuId,d=e.pageSource;if("COMMODITY_DETAIL"===d){var a=t===l.ADDRESS?"b_shangou_ol_sp_group_731fsvkw_mv":"b_shangou_ol_sp_group_53foyjt7_mv";r.lxCore.lx.moduleView(a,{poi_id:s,spu_id:i})}"SHOPPING_CART"===d&&r.lxCore.lx.moduleView("b_shangou_ol_sp_group_rdi805ld_mv",{}),r.lxCore.lx.moduleView("b_shangou_ol_sp_group_8e5b96q7_mv",{})},setAddressMC:function(e){var t=this.data,s=t.poiId,i=t.spuId,d=t.pageSource;if("COMMODITY_DETAIL"===d&&r.lxCore.lx.moduleClick("b_shangou_ol_sp_group_731fsvkw_mc",{poi_id:s,spu_id:i,button_name:e}),"SHOPPING_CART"===d){var a="选择其他区域"===e?"b_shangou_ol_sp_group_i63bhbu1_mc":"b_shangou_ol_sp_group_rdi805ld_mc";r.lxCore.lx.moduleClick(a,{})}},setAreaMC:function(e,t){var s=this.data,i=s.poiId,d=s.spuId;r.lxCore.lx.moduleClick("b_shangou_ol_sp_group_53foyjt7_mc",{poi_id:i,spu_id:d,region_type:e,button_name:t})},triggerSelectArea:function(e){var t=e.detail,s=void 0===t?{}:t,r=s.levelCount,i=s.name;s.finish?this.setAreaMC("四级",i):this.setAreaMC(u[r]||"",i)},startFetch:function(e,r){var i=this;return s(t().mark((function s(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:e&&e!==r&&(i.getAddressList(),i.getHotCities(),i.getAreaInfo(!0));case 1:case"end":return t.stop()}}),s)})))()},getAddressList:function(){var e=this;return s(t().mark((function s(){var d,a,o,c,u,p,h,A,g,v,f,_,I,m,D,b;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,d=e.data,a=d.poiId,o=d.spuId,c=d.poiSpuList,u=d.pageSource,p=d.deliveryInfo,h=(p||{}).addressViewId,t.next=5,(0,r.distinguishAppName)();case 5:return A=t.sent,t.next=8,(0,r.requestPromise)({url:i.myAddressList,method:"POST",data:{clientId:A,poiId:a,spuId:o,poiSpuList:c,clientVersion:"8.1.0"}});case 8:if(g=t.sent,v=g.data,f=v.addressList,Array.isArray(f)&&0!==f.length){t.next=16;break}return e.setData({noAddress:!0,contentType:l.AREA}),t.abrupt("return");case 16:e.setData({noAddress:!1,contentType:l.ADDRESS});case 17:_=[],I=[],f.forEach((function(e){var t=e||{},s=t.addressViewId,r=t.addressName,i=t.defaultAddress,d=t.structuredAddressList,a=t.beyondDeliveryScope,o=t.recipientName,c=t.encryptedPhone,l=t.houseNumber,p=t.recipientAddress,h=d.reduce((function(e,t){var s=t.name,r=t.levelInfo,i=(void 0===r?{}:r).level;return i>=n.AdminLevel.PROVINCE&&i<=n.AdminLevel.TOWNSHIP?s===e.trim()?e:"".concat(e).concat(s," "):""}),""),A={addressText:"".concat(h).concat(r),addressViewId:s,defaultAddress:i,recipientAddress:"COMMODITY_DETAIL"===u?"".concat(h).concat(r).concat(l):p,structuredAddressList:d,recipientName:o,encryptedPhone:c};a?I.push(A):_.push(A)})),m=_.findIndex((function(e){return e.defaultAddress})),D=I.findIndex((function(e){return e.defaultAddress})),b=_.findIndex((function(e){return"".concat(h)===e.addressViewId})),e.setData({deliverableAddrList:_,notDeliverableAddrList:I,deliverableDefaultAddressIndex:m,notDeliverableDefaultAddressIndex:D,selectedAddressIndex:b}),t.next=29;break;case 26:t.prev=26,t.t0=t.catch(0),e.setData({noAddress:!0,contentType:l.AREA});case 29:case"end":return t.stop()}}),s,null,[[0,26]])})))()},getAreaInfo:function(e){this.levelCount=0,this.setData({showHotCities:0===this.levelCount}),this.getIdxAdminList("100000",void 0,e)},getIdxAdminList:function(e,r){var i=arguments,d=this;return s(t().mark((function s(){var r,n,o,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=i.length>2&&void 0!==i[2]&&i[2],!e){t.next=16;break}return t.prev=2,t.next=5,(0,a.getAdminChildren)({admincode:"".concat(e)});case 5:if(n=t.sent,o=n.idx_admin_list,l=void 0===o?[]:o,!r){t.next=10;break}return Array.isArray(l)&&0!==l.length?d.triggerGetAddressSuccess():d.triggerNoArea(),t.abrupt("return");case 10:d.setData({idxAdminList:l}),t.next=16;break;case 13:t.prev=13,t.t0=t.catch(2),r?d.triggerNoArea():c.showToast({title:"网络开小差，请刷新重试",icon:"none",duration:2e3});case 16:case"end":return t.stop()}}),s,null,[[2,13]])})))()},getHotCities:function(){var e=this;return s(t().mark((function s(){var d,a;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,(0,r.requestPromise)({url:i.addressHotCities,method:"POST"});case 3:d=t.sent,a=d.data,e.setData({hotCities:a||[]}),t.next=10;break;case 8:t.prev=8,t.t0=t.catch(0);case 10:case"end":return t.stop()}}),s,null,[[0,8]])})))()},handleAddrTap:function(e){var t=e.currentTarget.dataset,s=t.index,r=t.addressViewId,i=t.recipientAddress,d=t.addressItem,a=this.data.deliverableDefaultAddressIndex===s?"默认":"自定义地址";this.setAddressMC(a),this.setActiveAddressIndex(s),this.triggerEvent("confirmAddress",{addressViewId:r,recipientAddress:i,addressItem:d}),this.closePopup()},handleDisabledAddrTap:function(e){var t=e.currentTarget.dataset,s=t.index,r=t.addressViewId,i=t.recipientAddress,d=t.addressItem,a=this.data.notDeliverableDefaultAddressIndex===s?"默认":"自定义地址";this.setAddressMC(a),this.disabledAddressViewId=r,this.disableRecipientAddress=i,this.disableAddressItem=d,this.setData({showNotDeliverableDialog:!0})},closeDialog:function(){this.setData({showNotDeliverableDialog:!1})},confirmDialog:function(){this.setData({showNotDeliverableDialog:!1,selectedAddressIndex:-1}),this.triggerEvent("confirmAddress",{addressViewId:this.disabledAddressViewId||"",recipientAddress:this.disableRecipientAddress||"",addressItem:this.disableAddressItem||[]}),this.disabledAddressViewId="",this.disableRecipientAddress="",this.disableAddressItem=[],this.closePopup()},setActiveAddressIndex:function(e){this.setData({selectedAddressIndex:e})},closePopup:function(){var e=this;this.triggerEvent("closeDeliveryModal"),setTimeout((function(){e.getAreaInfo(!1),e.setData({contentType:l.ADDRESS,addressScrollTop:0,areaScrollTop:0})}),300)},addAddress:function(){var e=this;this.triggerEvent("addAddress"),setTimeout((function(){e.triggerEvent("closeDeliveryModal",{isFetch:!0}),e.setData({noAddress:!1,contentType:l.ADDRESS})}),500)},chooseArea:function(){var e=this;this.setAddressMC("选择其他区域"),this.setData({contentType:l.AREA,addressScrollTop:0,areaScrollTop:0},(function(){e.setMV()}))},handleBack:function(){var e=this;this.setData({contentType:l.ADDRESS,addressScrollTop:0,areaScrollTop:0},(function(){e.setMV()}))},handleToAddressLit:function(){var e=this;this.triggerEvent("toAddress"),r.lxCore.lx.moduleClick("b_shangou_ol_sp_group_8e5b96q7_mc",{}),(0,o.toAddressPage)({poiId:this.data.poiId,spuId:this.data.spuId}),setTimeout((function(){e.triggerEvent("closeDeliveryModal",{isFetch:!0})}),500)},confirmArea:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[];this.triggerEvent("confirmArea",{selectRegion:e}),this.setData({selectedAddressIndex:-1}),this.closePopup()},closeAreaModal:function(e){var t=e.detail,s=void 0===t?{}:t,r=s.selectedList,i=void 0===r?[]:r,d=s.isTapClose,a=s.isTapBack,n=i.filter((function(e){return"x"!==e.code}));this.setData({selectedList:n}),a?this.handleBack():d?this.closePopup():this.confirmArea(i)},triggerNoArea:function(){this.triggerEvent("noArea")},triggerGetAddressSuccess:function(){this.triggerEvent("getAddressSuccess")}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/deliveryModal/index.js'});require("mtMall/components/deliveryModal/index.js");