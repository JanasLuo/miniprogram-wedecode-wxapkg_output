$gwx46_XC_156=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_156 || [];
function gz$gwx46_XC_156_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_156_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_156_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_156_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coupon-content'])
Z([3,'getList'])
Z([3,'暂无可用优惠券'])
Z([3,'没有更多券了~'])
Z([[7],[3,'isEmpty']])
Z([[7],[3,'isEnd']])
Z([[7],[3,'isError']])
Z([[7],[3,'isListLoading']])
Z([[7],[3,'isUnavaliable']])
Z([3,'qq'])
Z([3,'listContent'])
Z([[7],[3,'promotionList']])
Z([3,'index'])
Z([[2,'!'],[[7],[3,'isUnavaliable']]])
Z([3,'onPromotionListActived'])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'promotionId']])
Z([[6],[[7],[3,'item']],[3,'status']])
Z([3,'toAvaliableGoodsPage'])
Z([3,'onUseRules'])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[7],[3,'item']])
Z([[2,'?:'],[[2,'||'],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,20]],[[2,'==='],[[6],[[7],[3,'item']],[3,'status']],[1,30]]],[1,false],[1,true]])
Z([1,false])
Z(z[11])
Z(z[12])
Z(z[8])
Z(z[18])
Z(z[19])
Z(z[15])
Z(z[23])
Z(z[24])
Z(z[25])
Z([3,'onClose'])
Z(z[18])
Z([[7],[3,'promotionItem']])
Z([[7],[3,'isPopupShow']])
Z(z[13])
Z([a,[3,'footer-content '],[[2,'?:'],[[7],[3,'isEmpty']],[1,'bottom'],[1,'']]])
Z([3,'toUseRulesPage'])
Z([3,'text'])
Z([3,'#666666'])
Z([3,'20'])
Z([3,'arrow-right'])
Z([3,'toUnavaliablePromotionList'])
Z(z[42])
Z(z[43])
Z(z[44])
Z(z[45])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_156_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_156_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_156=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_156=true;
var x=['./pepper/subPackages/pages/user/promotion/promotionList/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_156_1()
var t3YC=_n('view')
_rz(z,t3YC,'class',0,e,s,gg)
var b5YC=_mz(z,'mp-list',['isLoadLoading',-1,'bindonReset',1,'emptyTitle',1,'endText',2,'isEmpty',3,'isEnd',4,'isError',5,'isLoading',6,'isShowEnd',7,'loadingType',8],[],e,s,gg)
var o6YC=_n('view')
_rz(z,o6YC,'slot',10,e,s,gg)
var x7YC=_v()
_(o6YC,x7YC)
var o8YC=function(c0YC,f9YC,hAZC,gg){
var cCZC=_v()
_(hAZC,cCZC)
if(_oz(z,13,c0YC,f9YC,gg)){cCZC.wxVkey=1
var oDZC=_mz(z,'mp-dom-exposure',['bindonActived',14,'data-index',1,'data-promotion-id',2,'data-status',3],[],c0YC,f9YC,gg)
var lEZC=_mz(z,'promotionCard',['bindonUseChange',18,'bindonUseRules',1,'data-index',2,'data-promotion-id',3,'data-status',4,'info',5,'isCanUse',6,'isShowRadio',7],[],c0YC,f9YC,gg)
_(oDZC,lEZC)
_(cCZC,oDZC)
}
cCZC.wxXCkey=1
cCZC.wxXCkey=3
return hAZC
}
x7YC.wxXCkey=4
_2z(z,11,o8YC,e,s,gg,x7YC,'item','index','index')
var aFZC=_v()
_(o6YC,aFZC)
var tGZC=function(bIZC,eHZC,oJZC,gg){
var oLZC=_v()
_(oJZC,oLZC)
if(_oz(z,28,bIZC,eHZC,gg)){oLZC.wxVkey=1
var fMZC=_mz(z,'promotionCard',['bindonUseChange',29,'bindonUseRules',1,'data-index',2,'info',3,'isCanUse',4,'isShowRadio',5],[],bIZC,eHZC,gg)
_(oLZC,fMZC)
}
oLZC.wxXCkey=1
oLZC.wxXCkey=3
return oJZC
}
aFZC.wxXCkey=4
_2z(z,26,tGZC,e,s,gg,aFZC,'item','index','index')
_(b5YC,o6YC)
_(t3YC,b5YC)
var cNZC=_mz(z,'promotionRule',['bindonClose',35,'bindonUseChange',1,'info',2,'isPopupShow',3],[],e,s,gg)
_(t3YC,cNZC)
var e4YC=_v()
_(t3YC,e4YC)
if(_oz(z,39,e,s,gg)){e4YC.wxVkey=1
var hOZC=_n('view')
_rz(z,hOZC,'class',40,e,s,gg)
var oPZC=_mz(z,'view',['bindtap',41,'class',1],[],e,s,gg)
var cQZC=_mz(z,'mpIcon',['color',43,'size',1,'type',2],[],e,s,gg)
_(oPZC,cQZC)
_(hOZC,oPZC)
var oRZC=_mz(z,'view',['bindtap',46,'class',1],[],e,s,gg)
var lSZC=_mz(z,'mpIcon',['color',48,'size',1,'type',2],[],e,s,gg)
_(oRZC,lSZC)
_(hOZC,oRZC)
_(e4YC,hOZC)
}
e4YC.wxXCkey=1
e4YC.wxXCkey=3
_(r,t3YC)
var aTZC=_n('weapp-comp-privacy')
_(r,aTZC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_156";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_156();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/subPackages/pages/user/promotion/promotionList/index.wxml'] = [$gwx46_XC_156, './pepper/subPackages/pages/user/promotion/promotionList/index.wxml'];else __wxAppCode__['pepper/subPackages/pages/user/promotion/promotionList/index.wxml'] = $gwx46_XC_156( './pepper/subPackages/pages/user/promotion/promotionList/index.wxml' );
	;__wxRoute = "pepper/subPackages/pages/user/promotion/promotionList/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/subPackages/pages/user/promotion/promotionList/index.js";define("pepper/subPackages/pages/user/promotion/promotionList/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../@babel/runtime/helpers/interopRequireWildcard").default,e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),i=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),n=e(require("../../../../../services/promotion")),a=require("../../../../../utils/pepperGetApp"),r=require("../../../../../router/const"),s=require("../../../../../utils/utils"),l=require("../../../../../utils/path"),u=require("../../../../../services/statistics/lx/user"),d=t(require("../../../../../services/statistics/lx/index")),p=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),m=require("../../../../../../npm/@mtfe/archer/dist/es6/index.js").page,v=null;(0,d.MetricsPageWrapper)({data:{promotionList:[],listIndex:0,isEmpty:!1,isEnd:!1,isError:!1,isListLoading:!0,isPopupShow:!1,promotionItem:null,isUnavaliable:!1},type:"",onLoad:function(t){var e=this;p.hideShareMenu(),v=null!=v?v:(0,a.getPepperApp)();var o=(0,l.getQueryParams)(t);this.type=null==o?void 0:o.type,v.login().then((function(t){console.log("[promotion-list login success]",t),e.getList(!0,o.type),e.setData({isUnavaliable:"unavaliable"===(null==o?void 0:o.type)}),p.setNavigationBarTitle({title:"unavaliable"===(null==o?void 0:o.type)?"失效券":"优惠券"})})).catch((function(t){console.error("promotion-list  login error",t),(0,s.showToast)(t.errorMsg)}))},onShow:function(){"unavaliable"!==this.type&&d.default.pageView(u.LxPromotionListIds.cid)},getList:function(t,e){var a=this;return i(o().mark((function i(){var r,s,l,u,d;return o().wrap((function(o){for(;;)switch(o.prev=o.next){case 0:return r=a.data,s=r.isListLoading,l=r.isEmpty,a.listIndex=t?0:a.listIndex,u=10*a.listIndex,l&&!s&&a.setData({isListLoading:!0}),d={filterType:"unavaliable"===e?2:1,sortType:"unavaliable"===e?4:0,promotionType:1,limit:10,offset:u,returnUseRule:!1},o.abrupt("return",n.default.getPromotionList(d).then((function(e){var o,i=t?null==e?void 0:e.promotions:null===(o=a.data.promotionList)||void 0===o?void 0:o.concat(e.promotions);a.setData({promotionList:i,listIndex:a.listIndex++,isEmpty:!(null==i?void 0:i.length),isEnd:e.isLastPage||e.promotions.length<=10,isError:!1})})).catch((function(){a.setData({isError:!0})})).finally((function(){a.setData({isListLoading:!1})})));case 6:case"end":return o.stop()}}),i)})))()},toAvaliableGoodsPage:function(t){var e=null==t?void 0:t.detail,o=e.promotionId,i=e.status,n=e.toAvaliableGoodsPageUrl;(null==n?void 0:n.length)>0?(0,l.navigateTo)(n,{}):p.navigateTo({url:(0,l.getUrlParams)(r.Routes.avaliableGoods,{promotionId:o})}),d.default.commonReport(u.LxPromotionListIds.useBtnMC,{data:{coupon_id:o,status:10===i?1:0===i?2:""}})},toUnavaliablePromotionList:function(){d.default.commonReport(u.LxPromotionListIds.unavaliableBtnMC),p.navigateTo({url:(0,l.getUrlParams)(r.Routes.promotionList,{type:"unavaliable"})})},onUseRules:function(t){var e,o,i,n=null===(e=null==t?void 0:t.currentTarget)||void 0===e?void 0:e.dataset,a=n.index,r=n.promotionId,s=n.status;this.setData({promotionItem:null===(i=null===(o=this.data)||void 0===o?void 0:o.promotionList)||void 0===i?void 0:i[a],isPopupShow:!0}),d.default.commonReport(u.LxPromotionListIds.promotionItemUseRuleMC,{data:{coupon_id:r,status:10===s?1:0===s?2:""}})},toUseRulesPage:function(){d.default.commonReport(u.LxPromotionListIds.useRuleMC),p.navigateTo({url:null===r.Routes||void 0===r.Routes?void 0:r.Routes.useRules})},onReachBottom:function(){var t;this.getList(!1,(null===(t=this.data)||void 0===t?void 0:t.isUnavaliable)?"unavaliable":"")},onClose:function(){this.setData({isPopupShow:!1})},onPromotionListActived:function(t){var e,o=null===(e=null==t?void 0:t.currentTarget)||void 0===e?void 0:e.dataset,i=o.promotionId,n=o.status;d.default.commonReport(u.LxPromotionListIds.promotionListMV,{data:{coupon_id:i,status:10===n?1:0===n?2:""}})}},m);
},{isPage:true,isComponent:true,currentFile:'pepper/subPackages/pages/user/promotion/promotionList/index.js'});require("pepper/subPackages/pages/user/promotion/promotionList/index.js");