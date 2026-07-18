$gwx58_XC_87=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_87 || [];
function gz$gwx58_XC_87_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_87_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_87_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_87_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'formatComboDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_87_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_87_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_87=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_87=true;
var x=['./packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_87_1()
var oTS=_v()
_(r,oTS)
if(_oz(z,0,e,s,gg)){oTS.wxVkey=1
}
oTS.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_87";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_87();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.wxml'] = [$gwx58_XC_87, './packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.wxml'];else __wxAppCode__['packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.wxml'] = $gwx58_XC_87( './packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.wxml' );
	;__wxRoute = "packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.js";define("packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("k0DI",Object.assign({},require("~/v.js").modules,require("~/c.js").modules,{k0DI:function(e,t,r){r.r(t);var o=r("u8kV");Object(o.c)({properties:{themeClass:{type:String},sku:{type:Object,observer:"initData"},selectedSkuComb:{type:Object,observer:"initData"}},data:{formatComboDetail:null,formatTitle:"",singleSku:!1},methods:{initData(){var{sku:e,selectedSkuComb:t}=this.properties;if(e){var{itemDataModel:r={},tree:o=[]}=e||{},{comboMark:a={}}=r||{},{isCombo:i=!1}=a||{};if(i)if(t){o.length||this.setYZData({singleSku:!0});var s=this.chosedComboDetail(),l=this.formatComboDetail(s),m=this.formatTitle();this.setYZData({formatComboDetail:l,formatTitle:m})}else this.setYZData({formatComboDetail:null,formatTitle:""})}},chosedComboDetail(){var{sku:e={},selectedSkuComb:t}=this.properties,{comboDetailModel:r={}}=e.itemDataModel||{},{comboGroupModels:o=[]}=r;if(1===o.length)return o[0];if(!t||0===o.length)return null;var{id:a}=t;return o.find(e=>e.skuId===a)||{}},formatTitle(){var{selectedSkuComb:e={}}=this.properties;return e.sku?JSON.parse(e.sku)[0].v:""},formatComboDetail(e){var t=[];try{(e.comboSubItemModels||[]).forEach(e=>{if(1===e.isDisplay){var{skuRelatedModels:r=[],picture:o="[]",propModels:a=[]}=e,i=[];a.forEach(e=>{var{textModels:t=[]}=e,r=t.map(e=>e.textName);i.push(...r)});var s=JSON.parse(o);r.forEach(r=>{var{sku:o,combineNum:a=1}=r,l=(o&&JSON.parse(o)||[]).map(e=>e.v).concat(i).join(";");t.push({title:e.title+" ×"+a,picture:s,skuInfo:l})})}})}catch(e){}return t}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.js'});require("packages/async-main/components/feature-sku/components/combo-goods-sku-group-extra/index.js");