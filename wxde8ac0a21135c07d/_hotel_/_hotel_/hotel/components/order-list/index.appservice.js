$gwx35_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_38 || [];
function gz$gwx35_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'order-container '],[[7],[3,'className']]])
Z([a,[3,'padding-top: '],[[2,'?:'],[[7],[3,'isBaidu']],[[2,'?:'],[[7],[3,'className']],[1,0],[1,140]],[[2,'?:'],[[2,'&&'],[[7],[3,'paddingTop']],[[6],[[7],[3,'paddingTop']],[3,'height']]],[[6],[[7],[3,'paddingTop']],[3,'height']],[[2,'?:'],[[7],[3,'className']],[1,0],[1,40]]]],[3,'rpx']])
Z([[7],[3,'showFocusWX']])
Z([3,'ORDER_LIST'])
Z([3,'2'])
Z([[2,'!=='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]])
Z([3,'moreOrders'])
Z([3,'scroll-view'])
Z([3,'200'])
Z([[7],[3,'scrollTop']])
Z([1,true])
Z([a,[3,'height:'],[[7],[3,'scrollHeight']],[3,'px']])
Z([[7],[3,'adDataArray']])
Z([3,'clickAd'])
Z([3,'reportMV'])
Z([[7],[3,'isShowAdvert']])
Z([3,'index'])
Z([[7],[3,'orderList']])
Z([3,'item'])
Z([3,'gotoOrder'])
Z([3,'order-item'])
Z([[6],[[7],[3,'item']],[3,'bizType']])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'stringOrderId']])
Z([3,''])
Z([3,'order-item-img'])
Z([[6],[[7],[3,'item']],[3,'dealpic']])
Z([[2,'&&'],[[7],[3,'hasLoad']],[[2,'==='],[[6],[[7],[3,'orderList']],[3,'length']],[1,0]]])
Z([3,'holder'])
Z([3,'scaleToFill'])
Z([3,'https://p0.meituan.net/travelcube/2ff587c4f636a7c054fc7e344279b44a22950.png@471w_378h_80q'])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_38=true;
var x=['./hotel/components/order-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_38_1()
var hGO=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oHO=_v()
_(hGO,oHO)
if(_oz(z,2,e,s,gg)){oHO.wxVkey=1
var lKO=_mz(z,'focus-wx',['pageSource',3,'type',1],[],e,s,gg)
_(oHO,lKO)
}
var cIO=_v()
_(hGO,cIO)
if(_oz(z,5,e,s,gg)){cIO.wxVkey=1
var aLO=_mz(z,'scroll-view',['bindscrolltolower',6,'class',1,'lowerThreshold',2,'scrollTop',3,'scrollY',4,'style',5],[],e,s,gg)
var tMO=_mz(z,'order-list-advert',['adDataArray',12,'bind:clickAd',1,'bind:reportMV',2,'isShowAdvert',3],[],e,s,gg)
_(aLO,tMO)
var eNO=_v()
_(aLO,eNO)
var bOO=function(xQO,oPO,oRO,gg){
var cTO=_mz(z,'view',['bindtap',19,'class',1,'data-biztype',2,'data-detail',3,'data-orderid',4],[],xQO,oPO,gg)
var hUO=_mz(z,'image',['alt',24,'class',1,'src',2],[],xQO,oPO,gg)
_(cTO,hUO)
_(oRO,cTO)
return oRO
}
eNO.wxXCkey=4
_2z(z,17,bOO,e,s,gg,eNO,'item','index','item')
_(cIO,aLO)
}
var oJO=_v()
_(hGO,oJO)
if(_oz(z,27,e,s,gg)){oJO.wxVkey=1
var oVO=_mz(z,'image',['class',28,'mode',1,'src',2],[],e,s,gg)
_(oJO,oVO)
}
oHO.wxXCkey=1
oHO.wxXCkey=3
cIO.wxXCkey=1
cIO.wxXCkey=3
oJO.wxXCkey=1
oJO.wxXCkey=3
_(r,hGO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/order-list/index.wxml'] = [$gwx35_XC_38, './hotel/components/order-list/index.wxml'];else __wxAppCode__['hotel/components/order-list/index.wxml'] = $gwx35_XC_38( './hotel/components/order-list/index.wxml' );
	;__wxRoute = "hotel/components/order-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/components/order-list/index.js";define("hotel/components/order-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t,r=require("../../../@babel/runtime/helpers/regeneratorRuntime"),o=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),n=(require("../../npm/regenerator-runtime/runtime.js"),(e=require("./api"))&&e.__esModule?e:{default:e}),a=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js"),i=require("../../npm/@nibfe/hotel-mini-programs-entity/dist/entity.esm-bundler.js"),d=require("../../npm/@nibfe/hotel-mini-programs-shared/dist/shared.esm-bundler.js"),s=require("../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js"),u=require("../../npm/@nibfe/hotel-mini-programs-core/dist/core.esm-bundler.js");function l(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var r=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null==r)return;var o,n,a=[],i=!0,d=!1;try{for(r=r.call(e);!(i=(o=r.next()).done)&&(a.push(o.value),!t||a.length!==t);i=!0);}catch(e){d=!0,n=e}finally{try{i||null==r.return||r.return()}finally{if(d)throw n}}return a}(e,t)||function(e,t){if(!e)return;if("string"==typeof e)return c(e,t);var r=Object.prototype.toString.call(e).slice(8,-1);"Object"===r&&e.constructor&&(r=e.constructor.name);if("Map"===r||"Set"===r)return Array.from(e);if("Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return c(e,t)}(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function c(e,t){(null==t||t>e.length)&&(t=e.length);for(var r=0,o=new Array(t);r<t;r++)o[r]=e[r];return o}function g(e,t){var r=Object.keys(e);if(Object.getOwnPropertySymbols){var o=Object.getOwnPropertySymbols(e);t&&(o=o.filter((function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable}))),r.push.apply(r,o)}return r}function p(e){for(var t=1;t<arguments.length;t++){var r=null!=arguments[t]?arguments[t]:{};t%2?g(Object(r),!0).forEach((function(t){f(e,t,r[t])})):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(r)):g(Object(r)).forEach((function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(r,t))}))}return e}function f(e,t,r){return t in e?Object.defineProperty(e,t,{value:r,enumerable:!0,configurable:!0,writable:!0}):e[t]=r,e}function h(e,t,r,o,n,a,i){try{var d=e[a](i),s=d.value}catch(e){return void r(e)}d.done?t(s):Promise.resolve(s).then(o,n)}function v(e){return function(){var t=this,r=arguments;return new Promise((function(o,n){var a=e.apply(t,r);function i(e){h(a,o,n,i,d,"next",e)}function d(e){h(a,o,n,i,d,"throw",e)}i(void 0)}))}}var b=function(e){var t=a.Nifty.Core.env.getEnv().hostEnv;return"dp"===t?"/packages/dynamic-zhenguo-hybrid/subpackage/dynamic-page/index?case=subpackage-secondary-order-order&orderId="+e+"&phx_wake_up_type=dp_wxapp_entry&phx_wake_up_source=order_center":"mt"===t?"/zhenguo/subpackage/dynamic-page/index?case=subpackage-secondary-order-order&orderId="+e+"&phx_wake_up_type=group_wxapp_entry&phx_wake_up_source=order_center":"/pkg/zhenguo/subpackage/dynamic-page/index?case=subpackage-secondary-order-order&orderId="+e+"&phx_wake_up_type=hotel_wxapp_entry&phx_wake_up_source=order_center"},m=function(e,t){!function(e,t){o.navigateToMiniProgram({appId:"wxc147016e2b3bf9d6",path:e,extraData:{tokenToMinsu:t}})}("/subpackage/secondary/order/order?orderId="+e,t)},y="/oversea-hotel",_=a.Nifty.Core.env.getEnv().hostEnv,x=null===(t=a.Nifty.Core.config.getConfig())||void 0===t?void 0:t.prefix[_],w=new u.OrderCommonService,k="dp"===_?2:1;Component({properties:{orderList:{type:Array,default:[]},scrollTop:{type:Number,default:140},className:{type:String,default:""},paddingTop:{type:Object,default:{}}},data:{scrollHeight:0,page:0,hasLoad:!1,listLoadEnd:!1,isLoading:!1,toastTimer:null,showFocusWX:"wx"===a.Nifty.Core.env.getEnv().miniAppEnv,isBaidu:"swan"===a.Nifty.Core.env.getEnv().miniAppEnv,isShowAdvert:!1,adDataArray:[],adDataLxFlag:[]},lifetimes:{ready:function(){a.Nifty.Core.lx.pageView("c_hotel_w10wr0jc"),this.getHeight(),this.getOrderData(0),this.handleAdsCollection()}},pageLifetimes:{show:function(){this.getOrderData(0)}},methods:{handleAdsCollection:function(){var e=this;return v(r().mark((function t(){var o,n,i,d,s,l,c,g,p,f;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return d=12,s=new u.CommonService_AD,t.next=4,s.singleGetAD(d);case 4:l=t.sent,c=null===(o=a.Nifty.Config.getConfig().ADIds)||void 0===o||null===(n=o[a.Nifty.Core.env.getEnv().platFormEnv])||void 0===n?void 0:n[d],(g=(null==l||null===(i=l.data)||void 0===i?void 0:i.map((function(e){return{imgUrl:e.imgUrl,boothResourceId:e.boothResourceId,url:e.url,boothId:c}})))||[]).length>0&&(e.data.adDataLxFlag[0]=!0,a.Nifty.Core.lx.moduleView("b_hotel_5egr2o50_mv",{booth_id:(null==g||null===(p=g[0])||void 0===p?void 0:p.boothId)||-999,boothresource_id:(null==g||null===(f=g[0])||void 0===f?void 0:f.boothResourceId)||-999,boothresource_index:0}),e.data.isShowAdvert=!0),e.setData({adDataArray:g,isShowAdvert:e.data.isShowAdvert});case 9:case"end":return t.stop()}}),t)})))()},reportMV:function(e){var t,r,o,n,i,d=null==e||null===(t=e.detail)||void 0===t?void 0:t.current;this.data.adDataLxFlag[d]||(this.data.adDataLxFlag[d]=!0,a.Nifty.Core.lx.moduleView("b_hotel_5egr2o50_mv",{booth_id:(null===(r=this.data.adDataArray)||void 0===r||null===(o=r[d])||void 0===o?void 0:o.boothId)||-999,boothresource_id:(null===(n=this.data.adDataArray)||void 0===n||null===(i=n[d])||void 0===i?void 0:i.boothResourceId)||-999,boothresource_index:d||-999}))},clickAd:function(e){var t=(null==e?void 0:e.detail)||{},r=t.index,n=void 0===r?"":r,i=t.item,d=void 0===i?{}:i,s=(null==d?void 0:d.url)||"",u={booth_id:d.boothId||-999,boothresource_id:d.boothResourceId||-999,boothresource_index:n||-999};if(a.Nifty.Core.lx.setTag("hotel",{c_hotel_w10wr0jc:p({bid:"b_hotel_5egr2o50_mc"},u)}),a.Nifty.Core.lx.moduleClick("b_hotel_5egr2o50_mc",u),s){var l=s.match(/^(http)/)?x+"/pages/h5/index?q="+encodeURIComponent(d.url)+"&disableRisk=true":""+this.routerPrefix+s;o.navigateTo({url:l})}},getOrderData:function(e){var t=this;if(this.data.isLoading)return!1;this.data.isLoading=!0,this.data.toastTimer=setTimeout((function(){t.showToast("loading","加载中")}),200),n.default.getData(e).then((function(r){var o=r.orderList,a=r.len;o=0===e?o:t.data.orderList.concat(o),a>=n.default.perCount?e++:t.data.listLoadEnd=!0,t.setData({orderList:o,hasLoad:!0,page:e}),t.data.isLoading=!1,t.closeToast(),o.length<n.default.perCount&&!t.data.listLoadEnd&&t.getOrderData(e)}),(function(){t.showToast("none","当前网络不好, 请下拉刷新")}))},showToast:function(e,t){o.showToast({title:t,icon:e,duration:1e4})},closeToast:function(){clearTimeout(this.data.toastTimer),o.hideToast()},getHeight:function(){var e=a.Nifty.Core.env.getDiviceInfo().windowHeight;this.setData({scrollHeight:e-this.data.scrollTop})},moreOrders:function(){this.data.listLoadEnd||this.getOrderData(this.data.page)},gotoOrder:function(e){return v(r().mark((function t(){var n,u,c,g,p,f,h,v,_,x,C,T,I,O,D;return r().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return n=e.currentTarget.dataset.orderid,u=e.currentTarget.dataset.biztype,c=e.currentTarget.dataset.detail,t.next=5,a.Nifty.Core.login.login();case 5:if(g=t.sent,a.Nifty.Core.lx.setTag("hotel",{c_hotel_w10wr0jc:{bid:"b_hotel_qzsbfr6d_mc",order_id:n,goods_id:-999,open_id:g.openId||-999,page_source:(0,d.getPageSource)()}}),a.Nifty.Core.lx.click("b_hotel_qzsbfr6d_mc",{order_id:n,goods_id:-999,open_id:g.openId||-999,page_source:(0,d.getPageSource)()}),61!==c.partnerid){t.next=15;break}p=getApp(),f=a.Nifty.Core.env.getEnv(),"hotel"===(h=f.hostEnv)?null!==(v=(0,s.getLoginGlobalData)())&&void 0!==v&&v.token?m(n,null===(_=(0,s.getLoginGlobalData)())||void 0===_?void 0:_.token):a.Nifty.Core.baseInfo.getBaseInfo().then((function(e){var t=l(e,2),r=(t[0],t[1]);m(n,null==r?void 0:r.token)})):"dp"===h?(x="",p&&p.userData&&p.userData.$dpAccessToken?x=p.userData.$dpAccessToken:p&&p.bridge&&p.bridge.getToken&&(x=p.bridge.getToken()),m(n,x)):o.navigateTo({url:b(n)}),t.next=41;break;case 15:if(307!==c.subCateId){t.next=19;break}o.navigateTo({url:y+"/pages/order-detail/index?orderId="+n}),t.next=41;break;case 19:if(5401!==c.subCateId){t.next=24;break}C=i.EMboxOrderUrl.OLD+"?id="+n,a.Nifty.Core.navigate.navigateTo("/pages/h5/index?q="+encodeURIComponent(C)),t.next=41;break;case 24:if(5402!==c.subCateId){t.next=29;break}T=i.EMboxOrderUrl.NEW+"?id="+n,a.Nifty.Core.navigate.navigateTo("/pages/h5/index?q="+encodeURIComponent(T)),t.next=41;break;case 29:if(306!==c.subCateId){t.next=33;break}a.Nifty.Core.navigate.navigateTo((0,s.getRoomservicePreFix)()+"/pkg/customer/roomFeeOrderDetail/index?orderId="+n,void 0,!0),t.next=41;break;case 33:return t.next=35,w.getOrderBaseInfo({orderId:n,bizType:u,platformid:k,fromOffline:!1});case 35:if(O=t.sent,null==(D=O.body)||null===(I=D.hotelOrderMark)||void 0===I||!I.poiMemberV2){t.next=40;break}return a.Nifty.Core.navigate.navigateTo("/pkg/offline-order-detail/index?orderId="+n+"&bizType="+u),t.abrupt("return");case 40:a.Nifty.Core.navigate.navigateTo("/pages/order/order?orderId="+n+"&bizType="+u);case 41:case"end":return t.stop()}}),t)})))()},gotoList:function(){getCurrentPages().length>1?a.Nifty.Core.navigate.navigateBack():a.Nifty.Core.navigate.redirectTo(a.Nifty.Config.getConfig().shareUrls[a.Nifty.Core.env.getEnv().hostEnv])}}});
},{isPage:false,isComponent:true,currentFile:'hotel/components/order-list/index.js'});require("hotel/components/order-list/index.js");