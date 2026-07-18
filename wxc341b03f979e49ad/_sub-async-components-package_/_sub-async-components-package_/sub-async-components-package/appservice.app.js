/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx6 || [];
__WXML_GLOBAL__.ops_set.$gwx6=z;
__WXML_GLOBAL__.ops_init.$gwx6=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx6();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("sub-async-components-package/async-components/pop-group-a-common/poster-config.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2"),e={posterHeight:796,bgUrl:"https://p0.meituan.net/travelcube/b20f8d6c5078afbe421f7fe0f486b61f43830.png",mainImgBottomHeight:95,qrCodeLeftY:648},o={posterHeight:864,bgUrl:"https://p1.meituan.net/travelcube/cbe8677c45678ca2ef0532c6fbc90a6b45541.png",mainImgBottomHeight:160,qrCodeLeftY:715},i={posterHeight:905,bgUrl:"https://p1.meituan.net/travelcube/a3fa851bae0025ef109e6d6b5434a27846081.png",mainImgBottomHeight:205,qrCodeLeftY:756},r={poi:e,poiWithCoupon:o,goods:i},n={poi:t(t({},e),{},{posterHeight:Math.round(e.posterHeight/.8),mainImgBottomHeight:e.mainImgBottomHeight/.8,qrCodeLeftY:e.qrCodeLeftY/.8}),poiWithCoupon:t(t({},o),{},{posterHeight:Math.round(o.posterHeight/.8),mainImgBottomHeight:o.mainImgBottomHeight/.8,qrCodeLeftY:o.qrCodeLeftY/.8}),goods:t(t({},i),{},{posterHeight:Math.round(i.posterHeight/.8),mainImgBottomHeight:i.mainImgBottomHeight/.8,qrCodeLeftY:i.qrCodeLeftY/.8})};module.exports={UI_RATIO:.8,posterStyleMap:r,posterCanvasStyleMap:n,getTags:function(t){var e=t.ctx,o=t.font,i=t.poi_label,r=t.poi_additional_label;e.font=o;var n=(i||[]).concat(r||[]).concat(["","",""]),a=n.map((function(t){return e.measureText(t).width}));return{firstTag:n[0],secondTag:n[1],firstTagWidth:a[0],secondTagWidth:a[1]}},getSuffixText:function(t,e){var o=[];return t&&o.push(t),e&&e>1&&o.push("/件"),o.join("")},getUnderlinePriceVisible:function(t){var e=t.prefix,o=t.price,i=t.suffix,r=t.cnt;return(e||"").length+String(o||"").split(".").join("").length+(i||"").length+(r>1?1:0)<12}};
},{isPage:false,isComponent:false,currentFile:'sub-async-components-package/async-components/pop-group-a-common/poster-config.js'});