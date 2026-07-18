$gwx47_XC_91=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_91 || [];
function gz$gwx47_XC_91_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_91_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_91_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_91_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_91_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_91_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_91=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_91=true;
var x=['./waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_91_1()
var aZGB=_n('slot')
_(r,aZGB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_91";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_91();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.wxml'] = [$gwx47_XC_91, './waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.wxml'] = $gwx47_XC_91( './waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.js";define("waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js"),e=require("../../../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0});(0,t.baseComponent)({properties:{carouselHeight:{type:Number,value:164},interval:{type:Number,value:3e3},swiperItemBottom:{type:Number,value:0,observer:function(t){var e=this.rpx2px(t);this.setData({itemBottomPx:e})}},swiperList:{type:Array,value:[],observer:function(){var t=this;this.animation&&clearTimeout(this.animation),this.setData({animationEnd:!0},(function(){t.setData({translateY:0},(function(){t.createAnimation()}))}))}}},data:{animationEnd:!1,list:[],translateY:0,itemBottomPx:0},lifetimes:{detached:function(){this.animation&&clearTimeout(this.animation)}},methods:{createAnimation:function(){var t=this,e=this.data,i=e.swiperList,a=e.carouselHeight,n=e.itemBottomPx,o=e.interval;if(!(i.length<=1)){var r=i.length-1,s=this.rpx2px(a)+n;!function e(i,a){if(i>a)return i=1,t.setData({animationEnd:!0},(function(){t.setData({translateY:0})})),void setTimeout((function(){e(i,a)}),800);var n=-i*s;t.setData({translateY:n,animationEnd:!1}),t.animation=setTimeout((function(){e(i+=1,a)}),o)}(0,r)}},rpx2px:function(t){var i=e.getSystemInfoSync().windowWidth,a=void 0===i?375:i;return Math.floor(t*a/750)}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.js'});require("waimai-bargain-sub2/packages/bargain/product-detail/modules/near-group-buy/components/list-carousel/index.js");