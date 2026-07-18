$gwx23_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx23_XC_25 || [];
function gz$gwx23_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx23_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx23_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx23_XC_25=true;
var x=['./pages/mendian_taro/components/productCountTips/productCountTips.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx23_XC_25_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx23_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx23_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/mendian_taro/components/productCountTips/productCountTips.wxml'] = [$gwx23_XC_25, './pages/mendian_taro/components/productCountTips/productCountTips.wxml'];else __wxAppCode__['pages/mendian_taro/components/productCountTips/productCountTips.wxml'] = $gwx23_XC_25( './pages/mendian_taro/components/productCountTips/productCountTips.wxml' );
	;__wxRoute = "pages/mendian_taro/components/productCountTips/productCountTips";__wxRouteBegin = true;__wxAppCurrentFile__="pages/mendian_taro/components/productCountTips/productCountTips.js";define("pages/mendian_taro/components/productCountTips/productCountTips.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";new(require("../../../../bases/component").JDComponent)({properties:{arrowType:String,promotionLimitType:Number,promotionLimitNum:Number,stockLimit:Number},data:{promotionLimitText:""},methods:{updatePromotionLimitText:function(t){var i=this.data.promotionLimitType;if(i||t){var o="",e=this.data.promotionLimitNum;switch(i){case 9:o="购买超过"+e+"件时，不再享受优惠！";break;case 6:o="活动期间最多只能购买"+e+"件哦";break;case 5:o="每日最多只能购买"+e+"件哦";break;default:t&&(o="最多只能买"+t+"件哦！")}this.setData({promotionLimitText:o,show:!!o})}},updateStockLimit:function(t){var i="库存紧张，最多只能买"+t+"件哦！";this.setData({promotionLimitText:i,show:!0})},updateStatus:function(t,i){this.setData({show:!1});var o=this.data,e=o.stockLimit,a=o.promotionLimitNum,r=o.promotionLimitType;if(a>0){if(-1==e){if(t<a)return}else if(t<e&&t<a)return}else if(t<e)return;if(e<=5&&-1!=e&&(!a||e<a))this.updateStockLimit(e);else{if(9==r&&t!=a+1)return;this.updatePromotionLimitText(i)}},specTip:function(){this.setData({show:!1}),this.setData({promotionLimitText:"多规格商品请在购物车中删减哦",show:!0})},animationEnd:function(){this.triggerEvent("animationEnd")}}});
},{isPage:false,isComponent:true,currentFile:'pages/mendian_taro/components/productCountTips/productCountTips.js'});require("pages/mendian_taro/components/productCountTips/productCountTips.js");