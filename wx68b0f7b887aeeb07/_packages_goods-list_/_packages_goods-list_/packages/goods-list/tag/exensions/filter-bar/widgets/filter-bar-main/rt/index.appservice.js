$gwx3_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_45 || [];
function gz$gwx3_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChangeLayoutType'])
Z([3,'handleFilterChange'])
Z([3,'filters'])
Z([[7],[3,'layoutType']])
Z([[7],[3,'filters']])
Z([[7],[3,'isShowLayoutChange']])
Z([3,'theme-border-color'])
Z([[7],[3,'themeClass']])
Z([3,'theme-color'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_45=true;
var x=['./packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_45_1()
var tOM=_mz(z,'a',['bind:handleChangeLayoutType',0,'bindchange',1,'class',1,'currentLayoutType',2,'filters',3,'isShowLayoutChange',4,'themeBorderColor',5,'themeClass',6,'themeColor',7],[],e,s,gg)
_(r,tOM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'] = [$gwx3_XC_45, './packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'];else __wxAppCode__['packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml'] = $gwx3_XC_45( './packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.wxml' );
	;__wxRoute = "packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js";define("packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("lORy",Object.assign({},require("../../../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{lORy:function(t,e,a){a.r(e);var o=a("Fcif"),i=a("7/pW"),s=a("9mFz"),r=a("oNZJ");Object(i.a)({data:{filters:[{title:"综合",value:""},{title:"上新",value:"createdTime"}],layoutType:"two",themeClass:""},properties:{isShowLayoutChange:{type:Boolean,value:!1}},methods:{handleFilterChange(t){this.ctx.process.invoke("handleFilterChange",t)},handleChangeLayoutType(){var t="two"===this.data.goodsOpt.layoutOpt.type;if(this.data.goodsOpt.items.length){this.setYZData({layoutType:t?"one":"two"});var e={};this.data.goodsOpt.isTagPage||(t?e.default=Object(o.a)({},Object(r.n)({oneHeight:16,twoWidth:16,threeWidth:73,threeMargin:"60px 0 12px 0",areaHeight:0}),{layoutType:"one",layout:"horizontal"}):e.two=Object(r.n)());var a=t?{type:"one",itemMargin:16,layoutMargin:12}:{type:"two",itemMargin:8,layoutMargin:8};this.ctx.process.invoke("handleChangeLayoutType",{"goodsOpt.itemCardOpt.type":"card","goodsOpt.itemCardOpt.layout":t?"horizontal":"vertical","goodsOpt.itemCardOpt.layoutType":t?"one":"two","goodsOpt.layoutOpt":Object(o.a)({},this.data.goodsOpt.layoutOpt,a),"goodsOpt.skeletonOpt":e})}}},observers:{},attached(){this.setYZData({commonFilters:this.data.filters.map(t=>Object(o.a)({},t)),currentFilter:parseInt(this.data.defaultFilter,10)}),Object(s.b)(this,["filters","themeClass","goodsOpt"])}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js'});require("packages/goods-list/tag/exensions/filter-bar/widgets/filter-bar-main/rt/index.js");