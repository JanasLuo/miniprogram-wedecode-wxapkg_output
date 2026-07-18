$gwx39_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_25 || [];
function gz$gwx39_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__h'])
Z([3,'reachbottom'])
Z([3,'onAddToCartCompletely'])
Z([3,'recyclerView recycler-list'])
Z([3,'bjfe'])
Z([3,'iaia'])
Z([[7],[3,'itemList']])
Z([[9],[[9],[[8],'oftenBuyProductRecallRankingAB',[[6],[[7],[3,'abStrategyMap']],[3,'oftenBuyProductRecallRankingAB']]],[[8],'abStrategyMap',[[7],[3,'abStrategyMap']]]],[[10],[[7],[3,'itemProxyProps']]]])
Z([[7],[3,'itemKey']])
Z([[7],[3,'newItemLayout']])
Z([[7],[3,'lowerThreshold']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_25=true;
var x=['./youxuan-sub-4/2aa1.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_25_1()
var eBM=_n('view')
_rz(z,eBM,'catch:__scope',0,e,s,gg)
var bCM=_mz(z,'hdhb',['bind:loaddata',1,'catchitemaddToCartCompletely',1,'class',2,'initData',5,'itemProxyProps',6,'itemKey',7,'itemLayout',8,'lowerThreshold',9],['wx-bjfe',3,'wx-ebea',4],e,s,gg)
_(eBM,bCM)
_(r,eBM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/2aa1.wxml'] = [$gwx39_XC_25, './youxuan-sub-4/2aa1.wxml'];else __wxAppCode__['youxuan-sub-4/2aa1.wxml'] = $gwx39_XC_25( './youxuan-sub-4/2aa1.wxml' );
	;__wxRoute = "youxuan-sub-4/2aa1";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/2aa1.js";define("youxuan-sub-4/2aa1.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=require("./24f9.js"),a=e().yx_req("./7a87.js");e().yx_req("./b8a1.js")(t),(0,r.defineComponent)({properties:{itemList:{type:Object,value:[]},lowerThreshold:{type:Number,value:2e3},pageFrom:{type:String,value:""},abStrategyMap:{type:Object,value:{}},itemProxyProps:{type:Object,value:{}}},data:{newItemLayout:{getLayoutType:function(e,t){return t.abStrategyMap},getLayoutByType:function(e,t){return(0,a.getSkuSize)("row","gbc_grocery_exhibition_sku_card_row_normal_v2",t.sellOutSimilarSku||t.skuItem,e||{},{})}},itemKey:{getKey:function(e,t){return t.skuItem.skuId}}},methods:{reachbottom:function(){this.triggerEvent("loadMore")},appendData:function(e,t){this.selectComponent(".recyclerView").appendData(e,t)},loadMore:function(){this.selectComponent(".recyclerView").loadMore()},onAddToCartCompletely:function(e){var t=e.detail||{},r=t.cartOpType,a=void 0===r?"":r,o=t.operateCartResult,n=void 0===o?{}:o,i=t.index;this.triggerEvent("addToCartCompletely",{cartOpType:a,operateCartResult:n,index:i})},partialUpdate:function(e){var t=this;return{getData:function(){var r,a;return null==(r=t.selectComponent(".recyclerView"))||null==(a=r.partialUpdate(e))?void 0:a.getData()}}}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-4/2aa1.js'});require("youxuan-sub-4/2aa1.js");