$gwx48_XC_175=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_175 || [];
function gz$gwx48_XC_175_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showPage']])
Z([3,'rocksContainer'])
Z([3,'navToLocSelect'])
Z([3,'onMmpHomepageBack'])
Z([3,'reloadPage'])
Z([[2,'||'],[[7],[3,'geoError']],[[7],[3,'geoErrorData']]])
Z([[7],[3,'locName']])
Z([[7],[3,'locState']])
Z([[7],[3,'locTempName']])
Z([[7],[3,'locType']])
Z([[7],[3,'navBarHeight']])
Z([[7],[3,'HOME_BACKGROUND_MODULE_ID']])
Z([3,'feedModule'])
Z([3,'list'])
Z([[7],[3,'FOOTER_MODULE_ID']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'geoError']]],[[2,'!'],[[7],[3,'geoErrorData']]]])
Z([[7],[3,'HOME_UNSERVICE_MODUlE_ID']])
Z(z[15])
Z([[7],[3,'HOME_PRODUCT_WITHOUT_MODUlE_ID']])
Z([[7],[3,'BAEGAIN_SHARE_COUPON']])
Z([3,'guessLocationSuccess'])
Z([3,'guessLocationFail'])
Z([[6],[[7],[3,'maskData']],[3,'maskShow']])
Z([3,'onMaskClose'])
Z([[7],[3,'maskData']])
Z([3,'home'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'indexError']],[[2,'!'],[[7],[3,'geoError']]]],[[2,'!'],[[7],[3,'geoErrorData']]]])
Z(z[4])
Z([[7],[3,'indexError']])
Z([3,'navLocSelect'])
Z([3,'geoOpenSettingCb'])
Z([3,'geoOpenSettingTap'])
Z([3,'geoReload'])
Z(z[5])
Z([[7],[3,'showSendRightsComp']])
Z([3,'handleRefreshWithoutPopup'])
Z([3,'handleRefreshProductList'])
Z([[7],[3,'cacheLoadingVisible']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_175_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_175=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_175=true;
var x=['./waimai-bargain-sub1/pages/index/index.wxml','../basePage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_175_1()
var o0HB=_v()
_(r,o0HB)
if(_oz(z,0,e,s,gg)){o0HB.wxVkey=1
var cDIB=_n('loginCard')
_(o0HB,cDIB)
var hEIB=_n('rocks-container')
_rz(z,hEIB,'id',1,e,s,gg)
var oHIB=_mz(z,'header-container',['bind:navToLocSelect',2,'bind:onMmpHomepageBack',1,'bind:reloadPage',2,'geoError',3,'locName',4,'locState',5,'locTemp',6,'locType',7,'navBarHeight',8,'slot',9],[],e,s,gg)
_(hEIB,oHIB)
var lIIB=_mz(z,'feed-module',['id',12,'slot',1],[],e,s,gg)
_(hEIB,lIIB)
var aJIB=_n('footer')
_rz(z,aJIB,'slot',14,e,s,gg)
_(hEIB,aJIB)
var oFIB=_v()
_(hEIB,oFIB)
if(_oz(z,15,e,s,gg)){oFIB.wxVkey=1
var tKIB=_n('home-unservice')
_rz(z,tKIB,'slot',16,e,s,gg)
_(oFIB,tKIB)
}
var cGIB=_v()
_(hEIB,cGIB)
if(_oz(z,17,e,s,gg)){cGIB.wxVkey=1
var eLIB=_n('home-product-without')
_rz(z,eLIB,'slot',18,e,s,gg)
_(cGIB,eLIB)
}
var bMIB=_n('banner_share_coupon_module')
_rz(z,bMIB,'slot',19,e,s,gg)
_(hEIB,bMIB)
oFIB.wxXCkey=1
oFIB.wxXCkey=3
cGIB.wxXCkey=1
cGIB.wxXCkey=3
_(o0HB,hEIB)
var oNIB=_n('pindan-notification')
_(o0HB,oNIB)
var xOIB=_n('pindan-invite')
_(o0HB,xOIB)
var oPIB=_mz(z,'guess-location',['bind:foundLocation',20,'bind:noFoundLocation',1],[],e,s,gg)
_(o0HB,oPIB)
var oBIB=_v()
_(o0HB,oBIB)
if(_oz(z,22,e,s,gg)){oBIB.wxVkey=1
var fQIB=_mz(z,'navigate-mask-container',['bind:onClickMask',23,'maskData',1],[],e,s,gg)
_(oBIB,fQIB)
}
var cRIB=_n('float-marker-buttom-module')
_(o0HB,cRIB)
var hSIB=_n('subscribe-guide')
_rz(z,hSIB,'page',25,e,s,gg)
_(o0HB,hSIB)
var fCIB=_v()
_(o0HB,fCIB)
if(_oz(z,26,e,s,gg)){fCIB.wxVkey=1
var oTIB=_mz(z,'errorview',['bind:onRefreshClick',27,'error',1],[],e,s,gg)
_(fCIB,oTIB)
}
var cUIB=_n('market-popup-module')
_(o0HB,cUIB)
var oVIB=_n('tm')
_(o0HB,oVIB)
var lWIB=_n('switch-popup')
_(o0HB,lWIB)
var aXIB=_n('back-modal')
_(o0HB,aXIB)
var tYIB=_n('custom-tab-bar')
_(o0HB,tYIB)
var eZIB=_mz(z,'geo-module',['bindnavloc',29,'bindopenlocsetting',1,'bindopensettingtap',2,'bindreload',3,'error',4],[],e,s,gg)
_(o0HB,eZIB)
var b1IB=_n('guide-popup')
_(o0HB,b1IB)
oBIB.wxXCkey=1
oBIB.wxXCkey=3
fCIB.wxXCkey=1
fCIB.wxXCkey=3
}
var xAIB=_v()
_(r,xAIB)
if(_oz(z,34,e,s,gg)){xAIB.wxVkey=1
var o2IB=_mz(z,'send-rights-comp',['bind:pageRefresh',35,'bind:productListRefresh',1],[],e,s,gg)
_(xAIB,o2IB)
}
var x3IB=_n('roo-mini-dy-loading')
_rz(z,x3IB,'visible',37,e,s,gg)
var o4IB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,x3IB,gg);
o4IB.pop()
_(r,x3IB)
o0HB.wxXCkey=1
o0HB.wxXCkey=3
xAIB.wxXCkey=1
xAIB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_175";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_175();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/index.wxml'] = [$gwx48_XC_175, './waimai-bargain-sub1/pages/index/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/index.wxml'] = $gwx48_XC_175( './waimai-bargain-sub1/pages/index/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/index.js";define("waimai-bargain-sub1/pages/index/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/interopRequireDefault").default;require("../../appForSub/app.js");var a=require("../../adapter/base/basePage/index.js"),t=e(require("../../adapter/globalData/globalPHF.js")),i=e(require("../../adapter/globalData/getAppPHF.js")),r=e(require("./mixin/common.js")),n=e(require("./mixin/wmwx_common.js")),s=e(require("./mixin/mtwx_common.js")),o=e(require("./mixin/guide.js")),u=e(require("./mixin/market.js")),l=require("./store.js"),c=require("../../utils/order-attribution.js"),p=require("./utils/checkMMPUpdate.js"),d=require("./constants.js"),h=require("../../utils/waimai-version.js"),_=require("../../utils/async-packages-retry/index.js"),m=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0}),E=require("../../npm/@wmfe/getapp-polyfill/dist/index.js"),g=require("../../components/bargain-shareFromCardCollection/index.js").getShareCardId,f=require("../../components/midas/midas.outlet.js"),A=require("../../constants.js"),P=A.PINHAOFAN_ORIGINAL_APPID,N=A.SHARE_MESSAGES,b=require("../../utils/mix.js"),S=require("../../utils/random-item.js"),D=(0,i.default)().globalData.system,I=D.statusBarHeight+D.rightNavHeight||60,O=(0,a.basePageType)({CID:"c_waimai_4doz7gra",pageName:"index",unLoginFresh:!1,hasPopup:!1,data:{indexError:null,showPage:!1,locState:"loading",navBarHeight:I,showSendRights:!1},pageScrolling:!1,hasInited:!1,onLoad:function(e){this.options=e,this.$base.fire(d.INDEX_PAGE_EVENT.ON_LOAD,d.INDEX_PAGE_SCOPE),m.hideShareMenu({menus:["shareAppMessage","shareTimeline"]})},onShow:function(){var e;(0,p.checkMMPUpdate)(),this.$base.fire(d.INDEX_PAGE_EVENT.ON_SHOW,d.INDEX_PAGE_SCOPE),this.$base.setObserverData(d.INDEX_PAGE_DATA_OBSERVER.ON_SHOW,{});var a=(0,c.getUnplInfo)(),t=a.unpl,i=void 0===t?"":t,r=a.tcpStr,n=void 0===r?"":r;if(this.$base.lxpv("c_waimai_4doz7gra",{layout_type:(0,h.getDefaultAppVersion)(),channel_id:(0,h.getVersionChannelCode)(),unpl:i,tcp:n,wm_client:1,link_parameter:this.options}),this.data.showPage){var s=(null===(e=E().globalData.appShowOption)||void 0===e?void 0:e.scene)||0;this.$base.setObserverData(d.INDEX_PAGE_DATA_OBSERVER.SCENE,{queryScene:s})}},onReady:function(){},onHide:function(){this.$base.lxpd(),this.$base.fire(d.INDEX_PAGE_EVENT.ON_HIDE,d.INDEX_PAGE_SCOPE)},onUnload:function(){this.$base.fire(d.INDEX_PAGE_EVENT.ON_UNLOAD,d.INDEX_PAGE_SCOPE)},onShareAppMessage:function(e){var a=e.target,i=e.from,r=g(1);if("button"===i&&a.id&&a.id.startsWith("mmb"))return t.default.mmb.getShareAppMessage(a.id);var n=S(N),s=d.BARGAIN_SHARE_OPTIONS,o="";s=d.MTWX_BARGAIN_SHARE_OPTIONS;var u=encodeURIComponent("/waimai-bargain-sub1/pages/index/index?shareCardId=".concat(r));return o+="".concat(s.path,"?path=").concat(u,"&from=from_share_").concat(this.pageName,"&").concat((0,h.getBargainShareMark)(),"&shareCardId=").concat(r),this.$base.lxmc("b_waimai_4qns6lrw_mc","c_waimai_4doz7gra",{channel_id:(0,h.getVersionChannelCode)(),layout_type:(0,h.getDefaultAppVersion)()}),{title:s.title,desc:n,path:o,imageUrl:s.imageUrl,type:1,appId:P}},isGeoAvailable:function(){var e=t.default.mmb.location.getCachedLocation("actual"),a=t.default.mmb.location.getCachedLocation("chosen");return e||a},onPullDownRefresh:function(){this.isGeoAvailable()?(this.$base.fire(d.INDEX_PAGE_EVENT.ON_PULL_DOWN_REFRESH,d.INDEX_PAGE_SCOPE),this.loadHomeData(),m.stopPullDownRefresh()):m.stopPullDownRefresh()},onReachBottom:function(){this.$base.fire(d.INDEX_PAGE_EVENT.ON_REACH_BOTTOM,d.INDEX_PAGE_SCOPE)},prePageShow:function(){f.clearImpression(),f.triggerScroll()},onTabItemTap:function(){},onPageTap:function(){},loadAsync:function(){var e=this;(0,_.loadAsyncSubPackage)("async-market-components/new-user-giftpacks").then((function(){e.setData({showSendRights:!0})})).catch((function(){e.setData({showSendRights:!1})}))}}),q=[r.default,n.default,s.default,o.default,u.default,l.pageConnect];(0,a.basePage)(b.apply(void 0,[O].concat(q)));
},{isPage:true,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/index.js'});require("waimai-bargain-sub1/pages/index/index.js");