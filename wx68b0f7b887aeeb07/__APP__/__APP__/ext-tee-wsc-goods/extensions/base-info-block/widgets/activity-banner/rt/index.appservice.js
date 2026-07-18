$gwx_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_89 || [];
function gz$gwx_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'opt']],[3,'show']])
Z([3,'c65ef0'])
Z([[7],[3,'showBannerBg']])
Z([[6],[[6],[[7],[3,'opt']],[3,'activityPrice']],[3,'showPrice']])
Z([3,'_tic'])
Z([[6],[[7],[3,'opt']],[3,'depositPriceText']])
Z([[6],[[7],[3,'opt']],[3,'isCoupon']])
Z([[6],[[7],[3,'opt']],[3,'isEstimatePrice']])
Z([[6],[[6],[[7],[3,'opt']],[3,'activityPrice']],[3,'isRange']])
Z([[6],[[6],[[7],[3,'opt']],[3,'currentActivity']],[3,'priceLabel']])
Z([[6],[[6],[[7],[3,'opt']],[3,'activityPrice']],[3,'originPrice']])
Z([[6],[[6],[[7],[3,'opt']],[3,'activityPrice']],[3,'preText']])
Z([[6],[[6],[[7],[3,'opt']],[3,'activityPrice']],[3,'priceTag']])
Z([[6],[[7],[3,'opt']],[3,'showOriginPrice']])
Z([3,'c7c4f2'])
Z([[6],[[7],[3,'opt']],[3,'currentActivity']])
Z(z[4])
Z([[6],[[7],[3,'opt']],[3,'goodsActivity']])
Z(z[15])
Z(z[15])
Z([[6],[[7],[3,'opt']],[3,'alias']])
Z(z[4])
Z([3,'_p'])
Z([[8],'auctioinPriceUpdate',[[8],'en',[1,'handleAuctionPriceUpdate']]])
Z(z[17])
Z([[6],[[7],[3,'opt']],[3,'showCountDownTime']])
Z([[6],[[7],[3,'opt']],[3,'showStockCountDown']])
Z([[6],[[7],[3,'opt']],[3,'skuData']])
Z([[7],[3,'umpPriceInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_89=true;
var x=['./ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_89_1()
var hYY=_v()
_(r,hYY)
if(_oz(z,0,e,s,gg)){hYY.wxVkey=1
var oZY=_n('view')
_rz(z,oZY,'class',1,e,s,gg)
var c1Y=_v()
_(oZY,c1Y)
if(_oz(z,2,e,s,gg)){c1Y.wxVkey=1
}
var o2Y=_mz(z,'a',['activityPrice',3,'bind:_init',1,'depositPriceText',2,'isCoupon',3,'isEstimate',4,'isRange',5,'label',6,'originPrice',7,'preText',8,'priceTag',9,'showOriginPrice',10],[],e,s,gg)
_(oZY,o2Y)
var l3Y=_n('view')
_rz(z,l3Y,'class',14,e,s,gg)
var t5Y=_mz(z,'c',['activity',15,'bind:_init',1,'goodsActivity',2],[],e,s,gg)
_(l3Y,t5Y)
var a4Y=_v()
_(l3Y,a4Y)
if(_oz(z,18,e,s,gg)){a4Y.wxVkey=1
var e6Y=_mz(z,'b',['activity',19,'alias',1,'bind:_init',2,'bind:auctioin-price-update',3,'data-t',4,'goodsActivity',5,'showCountDownTime',6,'showStockCountDown',7,'sku',8,'umpPriceInfo',9],[],e,s,gg)
_(a4Y,e6Y)
}
a4Y.wxXCkey=1
a4Y.wxXCkey=3
_(oZY,l3Y)
c1Y.wxXCkey=1
_(hYY,oZY)
}
hYY.wxXCkey=1
hYY.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.wxml'] = [$gwx_XC_89, './ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.wxml'];else __wxAppCode__['ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.wxml'] = $gwx_XC_89( './ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.wxml' );
	;__wxRoute = "ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.js";define("ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("1UlK",Object.assign({},require("~/v.js").modules,{"1UlK":function(e,t,i){i.r(t);var r=i("Fcif"),n={name:"activity-banner-block",props:{opt:{type:Object,default:()=>({})},cloudConfig:{type:Object,default:()=>({})}},data(){return{umpPriceInfo:this.opt.umpPriceInfo}},computed:{showBannerBg(){return"boolean"!=typeof this.cloudConfig.showBannerBgImage||this.cloudConfig.showBannerBgImage}},watch:{opt:{handler(){this.umpPriceInfo=this.opt.umpPriceInfo},immediate:!0}},methods:{handleAuctionPriceUpdate(e){var{umpPriceInfo:t,activity:i}=e,{minPrice:n,maxPrice:o}=t,{stepPrice:c}=i;this.umpPriceInfo=Object(r.a)({},this.umpPriceInfo,{minPrice:n-c,maxPrice:o-c})}}},o=i("9ZMt");t.default=o.default.component(n)}}));
},{isPage:false,isComponent:true,currentFile:'ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.js'});require("ext-tee-wsc-goods/extensions/base-info-block/widgets/activity-banner/rt/index.js");