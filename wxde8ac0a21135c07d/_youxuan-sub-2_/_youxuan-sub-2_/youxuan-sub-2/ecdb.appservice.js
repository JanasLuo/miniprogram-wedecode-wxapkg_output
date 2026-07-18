$gwx45_XC_183=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_183 || [];
function gz$gwx45_XC_183_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_183_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_183_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_183_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'subjectData']])
Z([3,'closeCard'])
Z(z[0])
Z([3,'row'])
Z([3,'onAddToCartCompletely'])
Z([3,'color: #000000E5;'])
Z([1,714])
Z([[7],[3,'index']])
Z([1,1])
Z([[7],[3,'requestId']])
Z([3,'orderList'])
Z([[7],[3,'showClose']])
Z([[6],[[7],[3,'oftenBuyData']],[3,'abStrategyMap']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_183_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_183_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_183=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_183=true;
var x=['./youxuan-sub-2/ecdb.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_183_1()
var cS6B=_v()
_(r,cS6B)
if(_oz(z,0,e,s,gg)){cS6B.wxVkey=1
var oT6B=_mz(z,'ccic',['bind:closeCard',1,'cardData',1,'cardType',2,'catchaddToCartCompletely',3,'customAllStyle',4,'customWidth',5,'idx',6,'pageNumber',7,'requestId',8,'scene',9,'showClose',10,'strategies',11],[],e,s,gg)
_(cS6B,oT6B)
}
cS6B.wxXCkey=1
cS6B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_183";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_183();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/ecdb.wxml'] = [$gwx45_XC_183, './youxuan-sub-2/ecdb.wxml'];else __wxAppCode__['youxuan-sub-2/ecdb.wxml'] = $gwx45_XC_183( './youxuan-sub-2/ecdb.wxml' );
	;__wxRoute = "youxuan-sub-2/ecdb";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/ecdb.js";define("youxuan-sub-2/ecdb.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,n=e().yx_req("./7ad3.js"),i=e().yx_req("./1838.js"),r=i(e().yx_req("./8e21.js")),s=i(e().yx_req("./9af8.js")),a=require("./24f9.js"),o=e().yx_req("./69aa.js"),u=e().yx_req("./ea0a.js"),d=e().yx_req("./2ed2.js"),f=i(e().yx_req("./8fba.js")),l=(e().yx_req("./b8a1.js")(t),e());(0,a.defineComponent)({properties:{oftenBuyData:{type:Object,value:{}},moveAble:{type:Boolean,value:!1},index:{type:Number}},data:{subjectData:null,requestId:"",showClose:!1},attached:function(){var e=this.data.oftenBuyData;this.mappingSubject(e),this.initSkuCardPriceRefreshListener()},detached:function(){this.offEventListeners()},pageLifetimes:{show:function(){this.refreshOftenBuyListPrice(u.PartRefreshType.PAGE_SHOW),this.initSkuCardPriceRefreshListener()},hide:function(){this.offEventListeners()}},methods:{closeOftenBuy:function(){this.triggerEvent("close")},mappingSubject:function(e){var t,n;if(e){var i=null==(t=e.abStrategyMap)?void 0:t.oftenBuyEntranceShowPriceRecommendTagAb,r=(null==(n=e.pageStyleConfig)?void 0:n.showTurnOffButton)||!1,s={jumperVO:e.jumpUrl,singleRowCoverBgImgUrl:e.singleRowCoverBgImgUrl,encodeMain2SimilarSkuMap:e.encodeMain2SimilarSkuMap,itemList:(e.itemList||[]).map((function(e){return e.skuItem})),subType:"a"===i?29:30,moduleTitle:e.moduleTitle};this.setData({subjectData:s,requestId:e.M_TraceId||"",showClose:r})}},closeCard:function(){this.triggerEvent("closeCard")},onAddToCartCompletely:function(e){var t,n,i,r,s;l.$event.emit(o.OPERATE_CART_REFRESH);var a=null==e||null==(t=e.detail)?void 0:t.skuParentIndex,d=null==(n=this.data.subjectData)||null==(i=n.itemList)||null==(r=i[a])||null==(s=r.skuItem)?void 0:s.skuId,f=Date.now();(!this.lastRefreshTime||f-this.lastRefreshTime>u.REFRESH_INTERVAL)&&(this.lastRefreshTime=f,this.refreshOftenBuyListPrice(u.PartRefreshType.OPERATE_CART,d))},refreshOftenBuyListPrice:function(e,t){var i=this;return(0,s.default)(n.mark((function s(){var a,o,l,c,h,p,R,C,m,T,_,y;return n.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(n.prev=0,"a"===((null==(a=i.data.oftenBuyData)||null==(o=a.abStrategyMap)?void 0:o.oftenBuyPriceConsistencyAb)||"")){n.next=4;break}return n.abrupt("return");case 4:return h="SHOPPING_CART_OFTEN_ENTRANCE_CARD",p=(null==(l=i.data.subjectData)||null==(c=l.itemList)?void 0:c.filter((function(e){return e.skuId})))||[],R=p.map((function(e){return e.skuId}))||[],C=[{type:e,operateSkuId:t,skuIds:R,detailScene:h}],n.next=10,(0,u.getSkuPartInfoNew)({batchQueryRequest:C,villagerVersionMode:f.default.getVillagerVersionMode()});case 10:if(n.t0=n.sent,n.t0){n.next=13;break}n.t0={};case 13:if(m=n.t0,T=m.detailSceneSkuPartInfoMap){n.next=17;break}return n.abrupt("return");case 17:_=T[h],y={},p.map((function(e,t){var n=e.skuId,i=_[n];return i?(0,u.getDiffPropertyListForSku)(t,e,"",i):[]})).reduce((function(e,t){return e.concat(t)}),[]).forEach((function(e){var t=e.index,n=e.key,i=e.value;y["subjectData.itemList["+t+"]."+n]=i})),i.setData((0,r.default)({},y)),n.next=27;break;case 24:n.prev=24,n.t1=n.catch(0),d.log.error("<OrderList> oftenbuy refresh price failed",n.t1);case 27:case"end":return n.stop()}}),s,null,[[0,24]])})))()},onAddRecommendListAddCart:function(){this.refreshOftenBuyListPrice(u.PartRefreshType.OPERATE_OUTER_CART)},onCartPopClose:function(){this.refreshOftenBuyListPrice(u.PartRefreshType.CLOSE_CART_POP)},initSkuCardPriceRefreshListener:function(){this.onAddRecommendListAddCartBindThis||(this.onAddRecommendListAddCartBindThis=this.onAddRecommendListAddCart.bind(this),l.$event.on("OPERATE_CART_FROM_REC_LIST",this.onAddRecommendListAddCartBindThis)),this.onCartPopCloseBindThis||(this.onCartPopCloseBindThis=this.onCartPopClose.bind(this),l.$event.on(o.CLOSE_CART_POP_REFRESH,this.onCartPopCloseBindThis))},offEventListeners:function(){l.$event.off("OPERATE_CART_FROM_REC_LIST"),l.$event.off(o.CLOSE_CART_POP_REFRESH),this.onAddRecommendListAddCartBindThis=null,this.onCartPopCloseBindThis=null}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/ecdb.js'});require("youxuan-sub-2/ecdb.js");