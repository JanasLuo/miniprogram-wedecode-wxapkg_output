$gwx58_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_19 || [];
function gz$gwx58_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClickClose'])
Z([3,'preventTouchMove'])
Z([3,'price-description-pop'])
Z([[2,'!'],[[7],[3,'show']]])
Z([3,'price-description-scroll-content'])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_19=true;
var x=['./shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_19_1()
var c5N=_mz(z,'view',['bindtap',0,'catchtouchmove',1,'class',1,'hidden',2],[],e,s,gg)
var o6N=_mz(z,'scroll-view',['class',4,'scrollY',1],[],e,s,gg)
_(c5N,o6N)
_(r,c5N)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'] = [$gwx58_XC_19, './shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'];else __wxAppCode__['shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.wxml'] = $gwx58_XC_19( './shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.wxml' );
	;__wxRoute = "shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop";__wxRouteBegin = true;__wxAppCurrentFile__="shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.js";define("shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{markOffDescription:"划线价为参考价，并非原价或线下实体门店销售价。该划线价坑是商品（含服务）的网络零售指导价、品牌供应商提供的正品零售价（如厂商指导价、建议零售价等）或该商品在美团闪购平台上增加展示过的销售价等，由于地区、时间的差异性和市场行情波动，零售指导价、销售价等可能会与您购物时展示的不一致，该价格仅供您参考",unMarkOffDescription:"未划线价是当前商品或服务在美团闪购平台的销售价（不含包装费价格），是您最终决定是否购买商品的依据。",notice:"*此说明仅当出现价格比较时有效，若商家单独对划线价格进行说明的，以商家的表述为准。"},properties:{show:{type:Boolean,value:!1,observer:function(e,o){e!==o&&this.setData({show:e})}},priceDescription:Object},methods:{preventTouchMove:function(){},onClickClose:function(){this.triggerEvent("clickPricePopClose")}}});
},{isPage:false,isComponent:true,currentFile:'shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.js'});require("shangou2/package/goods-details-dynamic/price-description-pop/price-description-pop.js");