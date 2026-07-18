$gwx39_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_56 || [];
function gz$gwx39_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reachbottom'])
Z([3,'recyclerView recycler-list'])
Z([3,'bjfe'])
Z([3,'hafi'])
Z([[7],[3,'skuItemList']])
Z([[7],[3,'itemKey']])
Z([[9],[[8],'getLayoutType',[[7],[3,'getLayoutType']]],[[8],'getLayoutByType',[[7],[3,'getLayoutByType']]]])
Z([[7],[3,'itemProxyProps']])
Z([[7],[3,'lowerThreshold']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_56=true;
var x=['./youxuan-sub-4/61e5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_56_1()
var c1Y=_mz(z,'hdhb',['bind:loaddata',0,'class',1,'initData',3,'itemKey',4,'itemLayout',5,'itemProxyProps',6,'lowerThreshold',7],['wx-bjfe',1,'wx-ebea',2],e,s,gg)
_(r,c1Y)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-4/61e5.wxml'] = [$gwx39_XC_56, './youxuan-sub-4/61e5.wxml'];else __wxAppCode__['youxuan-sub-4/61e5.wxml'] = $gwx39_XC_56( './youxuan-sub-4/61e5.wxml' );
	;__wxRoute = "youxuan-sub-4/61e5";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-4/61e5.js";define("youxuan-sub-4/61e5.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=require("./24f9.js"),n=e().yx_req("./f818.js"),a=e().yx_req("./7a87.js"),i=require("./bf2d.js");e().yx_req("./b8a1.js")(t),(0,r.defineComponent)({properties:{skuItemList:{type:Array,value:[]},lowerThreshold:{type:Number,value:800},skuParentIndex:{type:Number},isSendKey:{type:Boolean},itemProxyProps:{type:Object,value:{}}},data:{skuType:n.ListTypes.specialSubjectList,getLayoutType:function(e,t){return t.abTestStrategy},getLayoutByType:function(e){return(0,a.getSkuSize)("row","gbc_grocery_exhibition_sku_card_row_normal_v2",null,e,(0,i.getSkuConfig)())},itemKey:{getKey:function(e,t){return t.skuId}}},methods:{reachbottom:function(){this.triggerEvent("reachbottom")},appendData:function(e){this.selectComponent(".recyclerView").appendData(e),this.selectComponent(".recyclerView").syncData(this,"skuItemList")},getSkuItemListLength:function(){return this.data.skuItemList.length},syncData:function(e,t){for(var r=t.split("."),n=e.data,a=0;a<r.length;a++){var i=r[a];a===r.length-1?n[i]=this.data.skuItemList.map((function(e){return e.data})):n=n[i]}}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-4/61e5.js'});require("youxuan-sub-4/61e5.js");