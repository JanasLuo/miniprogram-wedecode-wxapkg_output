/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx35 || [];
__WXML_GLOBAL__.ops_set.$gwx35=z;
__WXML_GLOBAL__.ops_init.$gwx35=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx35();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mktshelves/legaocards/utils/behavior.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes"),module.exports=Behavior({methods:{handleMarketPrice:function(e){if(wx.j("NzM"),e.marketPrice&&e.price){var r,t,i=Number(e.price),c=Number(e.marketPrice);try{0===i||0===c||c===i?e.discount={showMarketPrice:!1,count:""}:e.discount?"0.0"===(r=(Math.ceil(i/c*100)/10).toFixed(1))||r.includes("-")?e.discount={showMarketPrice:!1,count:r}:e.discount={showMarketPrice:!0,count:r}:(("0.0"===(r=(Math.ceil(i/c*100)/10).toFixed(1))||r.includes("-"))&&(showMarketPrice=!1,e.marketPrice=""),e.discount=r>9?{showMarketPrice:!1,count:""}:{showMarketPrice:!0,count:r},"0"===(t=(c-i).toFixed(0))||t.includes("-")?e.reduction={showMarketPrice:!1,count:""}:e.reduction={showMarketPrice:!0,count:t})}catch(r){return e}return e}return e},handleAddToCart:function(e){wx.j("Wcx");try{var r={component:{name:"diyField_addToCart"},product:this.properties.item,detail:e.detail};this.triggerEvent("clickHandlers",r)}catch(e){}}}});
},{isPage:false,isComponent:false,currentFile:'pages/mktshelves/legaocards/utils/behavior.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/mktshelves/legaocards/utils/bll.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=function(r){wx.j("0ZS");try{if((r=function(r){if(wx.j("eis"),!r||r&&!r.goodsId)return r;function t(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"";return wx.j("dXp"),e}function c(e){return wx.j("FKV"),e&&e.score&&parseFloat(e.score)>0}function i(e){return wx.j("dMr"),e&&e.rankTag&&e.rankTag.length>0}function n(e){return wx.j("3zp"),e&&e.customerTags&&e.customerTags.length>0}r.originVal=e({},r),(r=function(e){if(wx.j("ySE"),e.marketPrice&&e.price){var r,t,c=Number(e.price),i=Number(e.marketPrice);try{0===c||0===i||i===c?e.discount={showMarketPrice:!1,count:""}:e.discount?"0.0"===(r=(Math.ceil(c/i*100)/10).toFixed(1))||r.includes("-")?e.discount={showMarketPrice:!1,count:r}:e.discount={showMarketPrice:!0,count:r}:(("0.0"===(r=(Math.ceil(c/i*100)/10).toFixed(1))||r.includes("-"))&&(showMarketPrice=!1,e.marketPrice=""),e.discount=r>9?{showMarketPrice:!1,count:""}:{showMarketPrice:!0,count:r},"0"===(t=(i-c).toFixed(0))||t.includes("-")?e.reduction={showMarketPrice:!1,count:""}:e.reduction={showMarketPrice:!0,count:t})}catch(r){return e}return e}return e}(r)).titleLineNum=(o=r,wx.j("kFw"),function(e){var r=arguments.length>1&&void 0!==arguments[1]?arguments[1]:20;return wx.j("KEy"),!(r<20&&!e.reducedPrice&&!e.discount||!c(e)&&!i(e)&&!n(e))}(o)?2:o.reducedPrice||o.discount?1:2),r.priceText=function(e,r){return wx.j("zT3"),e.fromPrice&&e.fromPrice.price?1==e.priceType?t(e.fromPrice.price,r):2==e.priceType?function(e,r){if(wx.j("oBu"),"push_shop_card"==r){if((e+"").length>=6)return!0}return!1}(e.fromPrice.price,r)?t(e.fromPrice.price,r):t(e.fromPrice.price,r)+(e.toPrice.price?"-"+t(e.toPrice.price,r):""):3==e.priceType?t(e.fromPrice.price,r):"":""}(r,"push_shop_card"),r.scoreBigThan45=c(r),r.hasRankInfo=i(r),r.commentNumBigThan200=function(e){return wx.j("oTR"),e&&e.commentNum&&e.commentNum>200}(r),r.hasTagInfo=n(r),r.saleStatusText=function(e){return wx.j("8rN"),e.saleStatus,3==e.saleStatus?"- 已抢光 -":4==e.saleStatus?"- 已下架 -":""}(r)||"",r.disableShopCard=function(e){return wx.j("8ot"),2==e.saleStatus||3==e.saleStatus||4==e.saleStatus}(r);var o;var u=function(e,r){if(wx.j("MMV"),e&&r&&e>r){var t=(r/e*10).toFixed(1);return t>9?"":t}return""}((a=r,wx.j("HPN"),r=a&&""==a.priceText&&!a.price&&a.originVal&&!a.originVal.price&&a.originVal.priceText?(a.priceText=a.originVal.priceText,a):a).marketPrice,r.price);var a;return r.prizeDiscount=u,r}(r)).imageUrl=r.imageUrl||"https://images3.c-ctrip.com/marketing/2022/11/sk/defalt_product.png",r.customerTags&&r.customerTags.length>0){var t=r.customerTags.reduce((function(e,r){return e+r})).length;t>=16&&(r.customerTags.length=4,t>=17&&(r.customerTags.length=r.customerTags.length>=4?3:r.customerTags.length)),t<13&&(r.customerTags.length=r.customerTags.length),r.customerTags=r.customerTags.filter((function(e){return null!=e}))}return r.marketPrice&&"免费"==r.priceText&&(r.marketPrice=""),r}catch(e){console.log("legaocards bll error,",e)}},require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/objectSpread2");
},{isPage:false,isComponent:false,currentFile:'pages/mktshelves/legaocards/utils/bll.js'});