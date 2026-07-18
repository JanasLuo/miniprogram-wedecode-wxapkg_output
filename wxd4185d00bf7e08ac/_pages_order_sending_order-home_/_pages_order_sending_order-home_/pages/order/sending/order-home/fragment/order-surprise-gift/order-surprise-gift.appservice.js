$gwx24_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_33 || [];
function gz$gwx24_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSurpriseChange'])
Z([3,'onSurpriseTap'])
Z([a,[[7],[3,'imageCDNPath']],[3,'new-surprise-bubble.png']])
Z([[7],[3,'giftDeliveryCardList']])
Z([[6],[[7],[3,'surpriseArriveObj']],[3,'isSelect']])
Z([[6],[[6],[[7],[3,'surpriseArriveObj']],[3,'surpriseGiftCardObj']],[3,'selectIcon']])
Z([[6],[[7],[3,'surpriseArriveObj']],[3,'surpriseGiftCardObj']])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_33=true;
var x=['./pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_33_1()
var bWN=_mz(z,'surprise-gift',['bind:onSurpriseChange',0,'bind:onSurpriseTap',1,'bubbleTipsImg',1,'cardList',2,'isActive',3,'surpriseCardImg',4,'surpriseGiftCardObj',5],[],e,s,gg)
_(r,bWN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.wxml'] = [$gwx24_XC_33, './pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.wxml'];else __wxAppCode__['pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.wxml'] = $gwx24_XC_33( './pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.wxml' );
	;__wxRoute = "pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.js";define("pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),s=require("../../../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../../../../@babel/runtime/helpers/defineProperty"),n=require("../../../../../../static/libs/wx-app-redux/connect.js"),t=require("../../../../../../utils/util.js"),a=require("../../../../../../config/hosts.js"),o=R(require("../../order-handler/index.js")),c=R(require("../../../../../../constants/event-channel-key/index.js")),u=require("../../../../../../constants/surprise-arrive-card/index.js"),d=require("../../../../../../business/common/sensors.js"),l=require("../../../../../../constants/event-tracking/sensors-event/event-name-map.js"),S=R(require("../../../../../../constants/cache-key/index.js")),E=require("../../../../../../utils/loadFontFamily.js"),p=require("../../../../../../constants/common/index.js"),_=require("../../../../../../business/order/add-service/config.js"),I=R(require("../../order-handler/panels/add-service/surprise-arrive.js"));function R(e){return e&&e.__esModule?e:{default:e}}var v={properties:{giftDeliveryCardList:{type:Array,value:[]}},data:{imageCDNPath:a.imageCDNPath},lifetimes:{attached:function(){(0,E.loadFontFamilyList)([p.FONT_FAMILY_MAP.FANG_HEI])}},methods:{onSurpriseTap:function(){var e=(0,o.default)(),r=e.data,n=r.initialOrderNo,t=void 0===n?"":n,a=r.sendAddress,S=void 0===a?{}:a,E=r.surpriseArriveObj,p=void 0===E?{}:E,I=r.receiveAddress,R=void 0===I?{}:I,v=p.surpriseGiftCardObj,C=void 0===v?{}:v,A=p.isSelect;wx.navigateTo({url:"/pages/common/surprise-gift/surprise-gift-choose/surprise-gift-choose",events:i({},c.default.SURPRISE_GIFT_CHOOSE,(function(r){var s=(r||{}).surpriseGiftCardObj||{},i=s.bannerBg,n=s.desc,t=s.cardId,a=s.aiCardId,o=s.selectIcon,c=s.contactClassId,d=s.blessId,l=s.theme,S=!!t||!!A;e.setData({"surpriseArriveObj.surpriseGiftCardObj":{bannerBg:i||"",desc:n||"",cardId:t||"",aiCardId:a||"",selectIcon:o||"",blessId:d||"",contactClassId:c||u.CONTACT_NAME_CLASS_ID.DISABLE,theme:l||""},"surpriseArriveObj.isSelect":S,"surpriseArriveObj.price":S?_.ADD_SERVICE_LIST.SRUPRISE_ARRIVE.amt:0})})),success:function(e){e.eventChannel&&e.eventChannel.emit&&e.eventChannel.emit(c.default.SURPRISE_GIFT_CHOOSE_PAGE_CARD_INIT,s(s({},C),{},{initialOrderNo:t,sendAddress:S,receiveAddress:R}))}}),C&&C.bannerBg?(0,d.sensorsTrack)(l.SENSORS_EVENT_NAME.SURPRISE_DELIVERY_CHANGE_GREETING_CARD_CLICK):(0,d.sensorsTrack)(l.SENSORS_EVENT_NAME.SURPRISE_DELIVERY_SERVICE_SELECT_GREETING_CARD_AND_CLICK)},onSurpriseChange:function(s){var i=this;return r(e().mark((function r(){var n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(n=s.detail)){e.next=7;break}return e.next=4,I.default.checkSurpriseArriveService();case 4:wx.showToast({title:"开启成功",icon:"none",duration:2e3}),e.next=8;break;case 7:I.default.cancelSurpriseArriveService();case 8:!wx.getStorageSync(S.default.SURPRISE_ARRIVE_HAS_OPENED)&&n&&(wx.setStorageSync(S.default.SURPRISE_ARRIVE_HAS_OPENED,!0),wx.setStorageSync(S.default.SURPRISE_ARRIVE_BUBBLE_TIPS_CLOSE,!0),i.onSurpriseTap()),(0,d.sensorsTrack)(l.SENSORS_EVENT_NAME.CLICK_THE_SURPRISE_DELIVERY_SERVICE_SWITCH,{result:n?"open":"close"});case 11:case"end":return e.stop()}}),r)})))()}}};(0,t.compose)(Component,(0,n.connectComponent)((function(e){return{expressType:e.om.expressType,waybillNo:e.om.waybillNo,initialOrderNo:e.om.initialOrderNo,packageType:e.om.packageType,surpriseArriveObj:e.om.surpriseArriveObj}})))(v);
},{isPage:false,isComponent:true,currentFile:'pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.js'});require("pages/order/sending/order-home/fragment/order-surprise-gift/order-surprise-gift.js");