$gwx61_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_72 || [];
function gz$gwx61_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handelePopupClose'])
Z([3,'handelePopupOpen'])
Z(z[0])
Z([[7],[3,'config']])
Z([[7],[3,'defaultTabIndex']])
Z([[7],[3,'redemptionLevels']])
Z([[7],[3,'hasExchangeCount']])
Z([[7],[3,'isInvalid']])
Z([1,true])
Z([[7],[3,'promotionId']])
Z([[7],[3,'promotionType']])
Z([[7],[3,'isShowGift']])
Z([[7],[3,'sourcePage']])
Z([[7],[3,'totalExchangeCount']])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_72=true;
var x=['./maicai/componentsAsync/redemptionRecommendPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_72_1()
var hO9=_mz(z,'gift-dialog',['bind:close',0,'bind:reload',1,'bind:toggleGift',1,'config',2,'currentTabIndex',3,'giftSkuList',4,'hasExchangeCount',5,'isInvalid',6,'isRedemption',7,'promotionId',8,'promotionType',9,'show',10,'sourcePage',11,'totalExchangeCount',12],[],e,s,gg)
_(r,hO9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/componentsAsync/redemptionRecommendPopup/index.wxml'] = [$gwx61_XC_72, './maicai/componentsAsync/redemptionRecommendPopup/index.wxml'];else __wxAppCode__['maicai/componentsAsync/redemptionRecommendPopup/index.wxml'] = $gwx61_XC_72( './maicai/componentsAsync/redemptionRecommendPopup/index.wxml' );
	;__wxRoute = "maicai/componentsAsync/redemptionRecommendPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="maicai/componentsAsync/redemptionRecommendPopup/index.js";define("maicai/componentsAsync/redemptionRecommendPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../mt-app-adaptor").getApp,t=require("../../npm/@babel/runtime/helpers/interopRequireWildcard.js").default,n=require("../../npm/@babel/runtime/helpers/interopRequireDefault.js").default,r=n(require("../../npm/@babel/runtime/regenerator/index.js")),a=n(require("../../npm/@babel/runtime/helpers/asyncToGenerator.js")),o=n(require("../../npm/query-string/index.js")),i=require("../../utils/parse.js"),u=t(require("./services/index.js")),s=require("../../utils/component.js"),l=e();s({properties:{show:{type:Boolean,observer:function(e){var t=this;setTimeout((0,a.default)(r.default.mark((function n(){return r.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(!e){n.next=3;break}return n.next=3,t.handelePopupOpen();case 3:t.setData({isShowGift:!!e});case 4:case"end":return n.stop()}}),n)}))),50)}},sourcePage:{type:String,value:""},params:{type:Object,observer:function(e){e&&e.promotion_id&&this.handleParamsChange(e)}},config:{type:Object,value:{}}},data:{isShowGift:!1,defaultTabIndex:0,redemptionLevels:[],hasExchangeCount:0,totalExchangeCount:0,isInvalid:!1,promotionType:0,promotionId:0},pageLifetimes:{hide:function(){this.setData({isShowGift:!1})}},methods:{handleParamsChange:function(e){var t=o.default.parse(o.default.stringify(e),{parseBooleans:!0,parseNumbers:!0});(null==t?void 0:t.promotion_id)&&this.setData({promotionId:(null==t?void 0:t.promotion_id)||0,promotionType:(null==t?void 0:t.promotion_type)||0})},handelePopupOpen:function(){var e=this;return(0,a.default)(r.default.mark((function t(){var n;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,l.page().loading(!0),n=e.fetchRedemptionSku(),t.next=5,n;case 5:l.page().loading(!1),t.next=12;break;case 8:t.prev=8,t.t0=t.catch(0),console.warn(t.t0),l.page().loading(!1);case 12:case"end":return t.stop()}}),t,null,[[0,8]])})))()},handelePopupClose:function(e){var t,n="button"===(null==e||null===(t=e.detail)||void 0===t?void 0:t.source);this.triggerEvent("close",{refreshCart:n}),this.setData({isShowGift:!1})},fetchRedemptionSku:function(){var e=this;return(0,a.default)(r.default.mark((function t(){var n,a,o;return r.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,u.getRedemptionAddonInfo(e.data.promotionId);case 3:a=t.sent,o=(null==a||null===(n=a.levels)||void 0===n?void 0:n.every((function(e){return!e.valid})))||!1,e.setData({defaultTabIndex:(null==a?void 0:a.defaultTabIndex)||0,redemptionLevels:(null==a?void 0:a.levels)?(0,i.parse)(null==a?void 0:a.levels):[],hasExchangeCount:(null==a?void 0:a.hasExchangeCount)||0,totalExchangeCount:(null==a?void 0:a.totalExchangeCount)||0,isInvalid:o}),t.next=11;break;case 8:t.prev=8,t.t0=t.catch(0),console.warn(t.t0);case 11:case"end":return t.stop()}}),t,null,[[0,8]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'maicai/componentsAsync/redemptionRecommendPopup/index.js'});require("maicai/componentsAsync/redemptionRecommendPopup/index.js");