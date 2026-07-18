$gwx63_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_5 || [];
function gz$gwx63_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_5=true;
var x=['./pages/cart_subpackage/promotion-tip/promotion-tip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_5_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_subpackage/promotion-tip/promotion-tip.wxml'] = [$gwx63_XC_5, './pages/cart_subpackage/promotion-tip/promotion-tip.wxml'];else __wxAppCode__['pages/cart_subpackage/promotion-tip/promotion-tip.wxml'] = $gwx63_XC_5( './pages/cart_subpackage/promotion-tip/promotion-tip.wxml' );
	;__wxRoute = "pages/cart_subpackage/promotion-tip/promotion-tip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_subpackage/promotion-tip/promotion-tip.js";define("pages/cart_subpackage/promotion-tip/promotion-tip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/component.js"),t=require("../../../common/navigator"),o=require("../../cart/pack_jd/models/model"),r=require("../../cart/pack_jd/common/zw-report"),a=require("../../cart/pack_jd/common/zw-constant");new e.JDComponent({properties:{topStrip:{type:Object,value:{}},bottomEntry:{type:Object,value:{}},curCartType:{type:Number,value:""}},attached:function(){r.REPORT.exposure({eid:a.KUADIAN_BAOGUANG})},methods:{goCollect:function(e){var c=e.target.dataset.item,p=c.promotionTitle,i=c.promotionId,n=c.promotionTag,s=(0,o.isPinGouCart)(this.data.curCartType);(0,t.goto)("/pages/search/subPackages/sales/sales",{actId:i,tips:p,promoType:0,pingouchannel:s,jxgoods:s,fromcart:1,ptag:a.KUADIAN_JUMP,sourceType:"wx_inter_cart_search",promotionTag:n}),r.REPORT.click({eid:a.KUADIAN_JUMP})}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_subpackage/promotion-tip/promotion-tip.js'});require("pages/cart_subpackage/promotion-tip/promotion-tip.js");