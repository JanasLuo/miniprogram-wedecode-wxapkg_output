$gwx78_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_89 || [];
function gz$gwx78_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'deal-unit'])
Z([3,'openWeakDeal'])
Z([3,'deal-unit--left'])
Z([1,true])
Z([3,'rowTagIndex'])
Z([3,'rowTagItem'])
Z([[7],[3,'rowTags']])
Z([3,'`row-tag-${rowTagIndex}`'])
Z([[2,'&&'],[[7],[3,'rowTags']],[[6],[[7],[3,'rowTags']],[3,'length']]])
Z([3,'tagIndex'])
Z([3,'tagItem'])
Z([[6],[[7],[3,'rowTagItem']],[3,'tags']])
Z([3,'`tag-${rowTagIndex}-${tagIndex}`'])
Z([3,'lowestTagMC'])
Z([3,'showBuyModal'])
Z([3,'showCrowdPop'])
Z([3,'showPriceExplainPop'])
Z([[2,'+'],[1,'shelf-tag-line-'],[[6],[[7],[3,'rowTagItem']],[3,'renderType']]])
Z([[7],[3,'dealActivity']])
Z([[6],[[7],[3,'dealUnit']],[3,'id']])
Z([[7],[3,'dealStatus']])
Z([[7],[3,'expireTime']])
Z([[6],[[7],[3,'dealUnit']],[3,'freeBookingDesc']])
Z([[6],[[7],[3,'rowTagItem']],[3,'renderType']])
Z([[6],[[7],[3,'rowTagItem']],[3,'type']])
Z([[6],[[7],[3,'dealUnit']],[3,'needRefresh']])
Z([3,'normal'])
Z([[7],[3,'spikeActivityInfo']])
Z([[7],[3,'tagIndex']])
Z([[7],[3,'tagItem']])
Z([3,'`shelf-tag-${rowTagIndex}-${tagIndex}`'])
Z([3,'deal-unit--right'])
Z([[2,'!'],[[6],[[7],[3,'dealUnit']],[3,'freeBookingDesc']]])
Z(z[16])
Z([3,'price'])
Z([[6],[[7],[3,'dealUnit']],[3,'marketPrice']])
Z([3,'price-mt'])
Z([[2,'||'],[[6],[[7],[3,'dealUnit']],[3,'price']],[[2,'==='],[[6],[[7],[3,'dealUnit']],[3,'price']],[1,0]]])
Z(z[37])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'dealUnit']],[3,'freeBookingDesc']]],[[2,'||'],[[6],[[7],[3,'dealUnit']],[3,'preferentialTag']],[[6],[[7],[3,'dealUnit']],[3,'discountTag']]]],[[2,'==='],[[6],[[6],[[7],[3,'dealUnit']],[3,'hotButton']],[3,'clickShowType']],[1,0]]])
Z([3,'promotion-price-tag-container'])
Z([[6],[[7],[3,'dealUnit']],[3,'discountTag']])
Z([[6],[[7],[3,'dealUnit']],[3,'preferentialTag']])
Z(z[22])
Z([[6],[[7],[3,'subscribeInfo']],[3,'subscribeType']])
Z([3,'onClickSubscribe'])
Z([3,'onClickSubscribeMc'])
Z(z[18])
Z(z[19])
Z(z[20])
Z([[7],[3,'freeBookingDesc']])
Z([[7],[3,'poiId']])
Z([3,'0'])
Z(z[27])
Z([[7],[3,'subscribeInfo']])
Z(z[44])
Z([[7],[3,'subscribeNumStr']])
Z([3,'jumpToOrder'])
Z([3,'order'])
Z([[7],[3,'hotButton']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_89=true;
var x=['./ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_89_1()
var fC5=_n('view')
_rz(z,fC5,'class',0,e,s,gg)
var cD5=_mz(z,'view',['bindtap',1,'class',1,'data-nochecklogin',2],[],e,s,gg)
var hE5=_v()
_(cD5,hE5)
var oF5=function(oH5,cG5,lI5,gg){
var tK5=_v()
_(lI5,tK5)
if(_oz(z,8,oH5,cG5,gg)){tK5.wxVkey=1
var eL5=_v()
_(tK5,eL5)
var bM5=function(xO5,oN5,oP5,gg){
var cR5=_mz(z,'shelf-tag',['bind:lowestTagMC',13,'bind:showBuyModal',1,'bind:showCrowdPop',2,'bind:showPriceExplainPop',3,'class',4,'dealActivity',5,'dealId',6,'dealStatus',7,'expireTime',8,'freeBookingDesc',9,'lineRenderType',10,'lineType',11,'needRefresh',12,'source',13,'spikeActivityInfo',14,'tagIndex',15,'tagItem',16],[],xO5,oN5,gg)
_(oP5,cR5)
return oP5
}
eL5.wxXCkey=4
_2z(z,11,bM5,oH5,cG5,gg,eL5,'tagItem','tagIndex','`tag-${rowTagIndex}-${tagIndex}`')
}
tK5.wxXCkey=1
tK5.wxXCkey=3
return lI5
}
hE5.wxXCkey=4
_2z(z,6,oF5,e,s,gg,hE5,'rowTagItem','rowTagIndex','`row-tag-${rowTagIndex}`')
_(fC5,cD5)
var hS5=_n('view')
_rz(z,hS5,'class',31,e,s,gg)
var oT5=_v()
_(hS5,oT5)
if(_oz(z,32,e,s,gg)){oT5.wxVkey=1
var lW5=_mz(z,'view',['bindtap',33,'class',1],[],e,s,gg)
var aX5=_v()
_(lW5,aX5)
if(_oz(z,35,e,s,gg)){aX5.wxVkey=1
}
var eZ5=_n('view')
_rz(z,eZ5,'class',36,e,s,gg)
var b15=_v()
_(eZ5,b15)
if(_oz(z,37,e,s,gg)){b15.wxVkey=1
}
var o25=_v()
_(eZ5,o25)
if(_oz(z,38,e,s,gg)){o25.wxVkey=1
}
b15.wxXCkey=1
o25.wxXCkey=1
_(lW5,eZ5)
var tY5=_v()
_(lW5,tY5)
if(_oz(z,39,e,s,gg)){tY5.wxVkey=1
var x35=_mz(z,'promotion-price-tag',['containerClass',40,'discountTag',1,'preferentialTag',2],[],e,s,gg)
_(tY5,x35)
}
aX5.wxXCkey=1
tY5.wxXCkey=1
tY5.wxXCkey=3
_(oT5,lW5)
}
var cU5=_v()
_(hS5,cU5)
if(_oz(z,43,e,s,gg)){cU5.wxVkey=1
}
var oV5=_v()
_(hS5,oV5)
if(_oz(z,44,e,s,gg)){oV5.wxVkey=1
var f55=_mz(z,'subscribe-btn',['bind:onClick',45,'bind:onClickMc',1,'dealActivity',2,'dealId',3,'dealStatus',4,'freeBookingDesc',5,'poiId',6,'queryType',7,'spikeActivityInfo',8,'subscribeInfo',9],[],e,s,gg)
var c65=_v()
_(f55,c65)
if(_oz(z,55,e,s,gg)){c65.wxVkey=1
}
c65.wxXCkey=1
_(oV5,f55)
var o45=_v()
_(oV5,o45)
if(_oz(z,56,e,s,gg)){o45.wxVkey=1
}
o45.wxXCkey=1
}
else{oV5.wxVkey=2
var h75=_mz(z,'login-btn',['bind:wxMobileLogin',57,'identification',1],[],e,s,gg)
var o85=_v()
_(h75,o85)
if(_oz(z,59,e,s,gg)){o85.wxVkey=1
}
o85.wxXCkey=1
_(oV5,h75)
}
oT5.wxXCkey=1
oT5.wxXCkey=3
cU5.wxXCkey=1
oV5.wxXCkey=1
oV5.wxXCkey=3
oV5.wxXCkey=3
_(fC5,hS5)
_(r,fC5)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.wxml'] = [$gwx78_XC_89, './ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.wxml'];else __wxAppCode__['ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.wxml'] = $gwx78_XC_89( './ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.wxml' );
	;__wxRoute = "ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.js";define("ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../../../../../@babel/runtime/helpers/Objectvalues");var e=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticket",{privacyMode:!0}),t=l(require("../../../../../../../common/WXAPI")),i=require("../../utils/utils"),a=require("../../../../../../../common/enum/tagType"),n=l(require("../../../../../../../common/utils/getHotButton")),d=require("../../../../../../../common/utils/getJumpParams");function l(e){return e&&e.__esModule?e:{default:e}}Component({properties:{dealUnit:{type:Object,default:{},observer:function(t){var a=this,d=t||{},l=d.listTags,r=void 0===l?[]:l,s=d.displayTags,o=void 0===s?[]:s,u=d.descTags,c=void 0===u?[]:u,g=d.flagshipStoreTag,p=void 0===g?{}:g,f=d.flashTagList,h=void 0===f?{}:f,v=d.dealStatus,m=void 0===v?0:v,T=d.marketingLabels,b=void 0===T?[]:T,_=d.subscribeInfo,y=void 0===_?{}:_,I=d.dealActivity,E=void 0===I?{}:I,U=d.spikeActivityInfo,k=void 0===U?{}:U,x=d.rowTags,M=d.freeBookingDesc,S=(0,i.formatSubscribeNumber)(y),w=0,D=[r,o,c,p];D.forEach((function(e){Object.values(e).length&&w++}));var N=p.title||p.content,A=(0,i.getEffectActivityTag)(t),P=(0,n.default)(t),B=2-Number(Boolean(N))-Number(Boolean(A));this.setData({activityTag:A,expireTime:(0,i.getExpireTime)(t),tagLists:D,flagshipStoreTag:p,hasFlagshipTag:N,flashTagList:h,informLevel:w,dealStatus:m,hotButton:P,subscribeNumStr:S,subscribeInfo:y,dealActivity:E,spikeActivityInfo:k,showMarketingTags:b.slice(0,B),rowTags:(0,i.formatRowTags)(x,{independentByFlash:!0}),freeBookingDesc:M}),e.nextTick((function(){a.calcRenderOfDealInfo()}))}},shelfUnitId:{type:Number},dealUnitIndex:{type:Number,default:0},shelfUnitIndex:{type:Number},shelfUnitName:{type:String,default:""},poiId:{type:String,value:""}},data:{activityTag:null,expireTime:0,tagLists:[],hasFlagshipTag:!1,flashTagList:[],informLevel:0,dealStatus:0,subscribeNumStr:"",subscribeInfo:{},dealActivity:{},spikeActivityInfo:{},blankBtnText:"预订",showMarketingTags:[],subscribeBtnTitle:"",rowTags:null,ticketTagType:a.ticketTagType,freeBookingDesc:"",hotButton:{}},methods:{openWeakDeal:function(){var e=this.data.dealUnit,t=e.id,i=e.spuId,a=e.virtualSpuId,n=e.dealStatus,d=void 0===n?0:n,l=e.productType,r=e.clickUrl,s=e.cellButton,o=e.displayMode,u=e.mergedDealIds,c=this.data||{},g=c.shelfUnitId,p=c.dealUnitIndex,f=c.shelfUnitName,h=c.shelfUnitIndex,v=c.flagshipStoreTag,m="MERGE_TICKET"===o?"aggregation-calendar":"weak-deal";this.triggerEvent("clickDealLeftBtn",{info:{dealId:t,spuId:i,vSpuId:a,shelfUnitId:g,productType:l,clickUrl:r,cellButton:s,mergedDealIds:u},type:m,aggregationCalendarVisible:Boolean("MERGE_TICKET"===o),weakDealVisible:Boolean("MERGE_TICKET"!==o)}),this.triggerEvent("dealUnitMC",{type:"MP",item_type:l,deal_id:t,item_id:u||t,id:g,index:h,item_index:p,title:f,module:"-999",button_name:"卡片信息",label:v.title?"会员专享":"-999",bussi_id:"-999",content_id:"-999",module_id:"-999",query_id:"-999",tab_name:"-999",view_type:2,goods_status:d})},jumpToOrder:function(){var e=(0,d.getShelfJumpParams)(this.data.hotButton),t=e.type,i=e.orderUrl,a=e.canClick;if("unavailable"!==t){var n=this.data.dealUnit,l=n.id,r=n.dealStatus,s=n.productType,o=n.displayMode,u=n.mergedDealIds,c=this.data||{},g=c.shelfUnitId,p=c.dealUnitIndex,f=c.shelfUnitName,h=c.shelfUnitIndex,v=c.flagshipStoreTag;"MERGE_TICKET"!==o?"jumpToOrder"===t?(this.triggerEvent("jumpToOrder",{orderUrl:i,canClick:a}),this.triggerEvent("dealUnitMC",{type:"MP",item_type:s,deal_id:l,item_id:u||l,id:g,index:h,item_index:p,title:f,module:"-999",button_name:"预定",label:v.title?"会员专享":"-999",bussi_id:"-999",content_id:"-999",module_id:"-999",query_id:"-999",tab_name:"-999",view_type:2,goods_status:r})):"openWeakDeal"===t&&this.openWeakDeal():this.openWeakDeal()}},showBuyModal:function(){var e,t=(null===(e=this.data)||void 0===e?void 0:e.dealUnit).id,i=void 0===t?"-999":t;this.triggerEvent("showBuyModal",{source:"normal-shelf",trackParams:{deal_id:i}})},lowestTagMC:function(){var e,t=((null===(e=this.data)||void 0===e?void 0:e.dealUnit)||{}).id,i=void 0===t?"-999":t;this.triggerEvent("lowestTagMC",{deal_id:i})},showCrowdPop:function(){var e,t=(null===(e=this.data)||void 0===e?void 0:e.dealUnit).rowTags;t&&this.triggerEvent("showCrowdPop",{crowdTag:(0,i.findDealTag)(t,a.ticketTagType.CROWD_PREFERENCE)})},showPriceExplainPop:function(){var e,t=null===(e=this.data)||void 0===e?void 0:e.dealUnit,i=t.preferentialTag,a=t.discountTag,n=this.data.hotButton;(i||a)&&0===n.clickShowType&&this.openPriceModal()},openPriceModal:function(){var e,t=null===(e=this.data)||void 0===e?void 0:e.dealUnit,n=t.title,d=t.price,l=t.value,r=t.priceExplain,s=t.priceExtInfo,o=t.rowTags,u=this.data.hotButton,c=this.data||{},g=c.shelfUnitId,p=c.dealUnitIndex,f=c.shelfUnitName,h=c.shelfUnitIndex,v=c.subscribeInfo,m=this.data.dealUnit,T=m.id,b=m.freeBookingDesc,_=m.dealStatus,y=m.dealActivity,I=m.spikeActivityInfo;this.triggerEvent("showPriceExplainPop",{orderOptions:u||{},priceExplainInfo:{dealName:n,marketPrice:l,purchasePrice:d,priceExplain:r,priceExtInfo:s,lowestPriceTag:(0,i.findDealTag)(o,a.ticketTagType.LOWEST_PRICE)},subscribeParas:{id:g,index:h,item_index:p,title:f,subscribeInfo:v,dealId:T,poiId:this.data.poiId,freeBookingDesc:b,dealStatus:_,dealActivity:y,spikeActivityInfo:I},hotButton:u})},calcRenderOfDealInfo:function(){var e=this;this.createSelectorQuery().select("#shelf-tag-line-NORMAL_DEAL_INFO").boundingClientRect().selectAll(".shelf-tag-line-NORMAL_DEAL_INFO").boundingClientRect().exec((function(t){var i=t||[],a=i[0],n=i[1],d=e.data.rowTags;if(Array.isArray(d)){var l=d.filter((function(e){return"NORMAL_DEAL_INFO"===e.renderType}));if(a&&Array.isArray(n)&&0!==l.length&&Array.isArray(l[0].tags))if(!(n.filter((function(e){return e.left<=a.left})).length<=1)){var r=d.map((function(e){var t=e||{},i=t.renderType,d=t.tags;return"NORMAL_DEAL_INFO"===i&&(e.tags=d.map((function(e,t){var i=(n[t]||{}).left;return t>0&&i<=a.left&&(e.hiddenSplit=!0),e}))),e}));e.setData({rowTags:r})}}}))},onClickSubscribeMc:function(){var e=this.data.dealUnit||{},t=e.id,i=e.dealStatus,a=void 0===i?0:i,n=e.mergedDealIds,d=this.data||{},l=d.shelfUnitId,r=d.dealUnitIndex,s=d.shelfUnitName,o=d.shelfUnitIndex,u=d.flagshipStoreTag,c=d.subscribeInfo;this.triggerEvent("dealUnitMC",{type:"MP",item_type:"MP",deal_id:t,item_id:n||t,id:l,index:o,item_index:r,title:s,module:"-999",button_name:1===(null==c?void 0:c.subscribeType)?"提醒我":"取消提醒",label:u.title?"会员专享":"-999",bussi_id:"-999",content_id:"-999",module_id:"-999",query_id:"-999",tab_name:"-999",view_type:2,goods_status:a})},onClickSubscribe:function(e){this.triggerEvent("updateShelvesSubscriptionStatus",e.detail)}},attached:function(){var n=this;t.default.nextTick((function(){e.createIntersectionObserver(n).relativeToViewport({bottom:0}).observe(".deal-unit",(function(e){if(void 0===e&&(e={}),!(n.hasReported||e.intersectionRect.height<=0)){n.hasReported=!0;var t=n.data.dealUnit,d=t.id,l=t.dealStatus,r=void 0===l?0:l,s=t.productType,o=t.mergedDealIds,u=n.data||{},c=u.shelfUnitId,g=u.dealUnitIndex,p=u.shelfUnitName,f=u.shelfUnitIndex,h=u.flagshipStoreTag,v=u.rowTags,m=(0,i.findDealTag)(v,a.ticketTagType.LOWEST_PRICE),T=(0,i.findDealTag)(v,a.ticketTagType.INDEMNITY);n.triggerEvent("dealUnitMV",{type:"MP",item_type:"MP",item_id:o||d,id:c,index:f,item_index:g,title:p,label:h.title?"会员专享":"-999",module:"-999",view_type:2,goods_status:r,product_type:s,sparkle_label_text:-999,deal_id:d}),m&&m.title&&n.triggerEvent("lowestTagMV",{deal_id:d}),T&&T.prePicUrl&&n.triggerEvent("buyTagMV",{deal_id:d}),n.data.subscribeNumStr&&n.triggerEvent("dealUnitSubscribeNumMV",{deal_id:d})}}))}))}});
},{isPage:false,isComponent:true,currentFile:'ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.js'});require("ticket/mpvue-pages/pages/poi/components/shelves/components/ticket-deal-unit/index.js");