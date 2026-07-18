$gwx63_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_1 || [];
function gz$gwx63_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'giftFloor']],[[6],[[7],[3,'giftFloor']],[3,'mzGiftSkuList']]],[[2,'>'],[[6],[[6],[[7],[3,'giftFloor']],[3,'mzGiftSkuList']],[3,'length']],[1,0]]])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_1=true;
var x=['./pages/cart_subpackage/gifts-tip/gifts-tip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_1_1()
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cart_subpackage/gifts-tip/gifts-tip.wxml'] = [$gwx63_XC_1, './pages/cart_subpackage/gifts-tip/gifts-tip.wxml'];else __wxAppCode__['pages/cart_subpackage/gifts-tip/gifts-tip.wxml'] = $gwx63_XC_1( './pages/cart_subpackage/gifts-tip/gifts-tip.wxml' );
	;__wxRoute = "pages/cart_subpackage/gifts-tip/gifts-tip";__wxRouteBegin = true;__wxAppCurrentFile__="pages/cart_subpackage/gifts-tip/gifts-tip.js";define("pages/cart_subpackage/gifts-tip/gifts-tip.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&(t[o]=r[o])}return t},e=require("../../../bases/component.js"),r=require("../../../common/navigator"),o=require("../../cart/pack_jd/common/zw-report"),a=require("../../cart/pack_jd/common/zw-constant"),i=require("../../../common/utils.js");new e.JDComponent({properties:{cartBottomFloor:{type:Object,value:{}},curCartType:{type:Number,value:""}},data:{giftFloor:{}},attached:function(){o.REPORT.exposure({eid:a.CART_KUDIANMANZENG_EXPO})},observers:{cartBottomFloor:function(t){t&&t.mzGiftSkuList&&t.mzGiftSkuList.length>0&&t.mzGiftSkuList.map(function(t){t.image=(0,i.getImg)(t.image)}),this.setData({giftFloor:t})}},methods:{_getDataSet:function(e){return t({},e.currentTarget&&e.currentTarget.dataset,e.target&&e.target.dataset,e.detail,e)},gotoGiftDetail:function(t){var e=this._getDataSet(t).item.id;if(!e)return console.error("sku:"+e+"，未找到赠品");this.$gotoItem({sku:e,sourceType:"wx-cart"})},goCollect:function(t){var e=this._getDataSet(t).url;(0,r.goto)(e),o.REPORT.click({eid:a.CART_KUDIANMANZENG_CLK})}}});
},{isPage:false,isComponent:true,currentFile:'pages/cart_subpackage/gifts-tip/gifts-tip.js'});require("pages/cart_subpackage/gifts-tip/gifts-tip.js");