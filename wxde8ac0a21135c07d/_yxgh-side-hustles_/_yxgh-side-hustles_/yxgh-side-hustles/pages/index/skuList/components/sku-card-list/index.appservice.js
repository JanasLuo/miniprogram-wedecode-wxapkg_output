$gwx103_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_11 || [];
function gz$gwx103_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'itemList']])
Z([3,'index'])
Z([3,'onCardClick'])
Z([[7],[3,'index']])
Z([[7],[3,'bidForSkuItemClicked']])
Z([[7],[3,'item']])
Z([[7],[3,'supplyId']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_11=true;
var x=['./yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_11_1()
var fWD=_v()
_(r,fWD)
var cXD=function(oZD,hYD,c1D,gg){
var l3D=_mz(z,'bbea',['bind:share',2,'index',1,'lxMcBid',2,'skuItem',3,'supplyId',4],[],oZD,hYD,gg)
_(c1D,l3D)
return c1D
}
fWD.wxXCkey=4
_2z(z,0,cXD,e,s,gg,fWD,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'] = [$gwx103_XC_11, './yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml'] = $gwx103_XC_11( './yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js";define("yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../../constant.js"),r=(e=require("../../../adaptor/index.js"))&&e.__esModule?e:{default:e};r.default.Component({properties:{itemList:{type:Array,value:[]},supplyId:{type:Number,value:0}},externalClasses:["custom-class"],data:{observer:null,viewReportedRecord:[],bidForSkuItemClicked:t.LX_CONFIG.SKU_LIST.SKU_CARD_MC_BID},lifetimes:{attached:function(){var e=this;this.data.observer=wx.createIntersectionObserver(this,{observeAll:!0}),this.data.observer.relativeToViewport({bottom:0}).observe(".sku-card-list >>> .report-card-mv",(function(s){var i=s.dataset||{},d=i.index,a=i.skuId;e.data.viewReportedRecord[d]||(r.default.lxModule.view(t.LX_CONFIG.SKU_LIST.SKU_CARD_MV_BID,{index_id:d,item_id:e.properties.supplyId,sku_id:a}),e.data.viewReportedRecord[d]=!0)}))},detached:function(){this.removeReportObserver()}},methods:{onCardClick:function(e){var t=e.detail||{},r=t.skuItem,s=t.supplyId,i=t.index;this.triggerEvent("onCardClick",{skuItem:r,supplyId:s,index:i})},removeReportObserver:function(){this.data.observer&&this.data.observer.disconnect()}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js'});require("yxgh-side-hustles/pages/index/skuList/components/sku-card-list/index.js");