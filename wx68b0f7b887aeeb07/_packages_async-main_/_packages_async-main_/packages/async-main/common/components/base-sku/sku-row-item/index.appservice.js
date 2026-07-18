$gwx58_XC_68=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_68 || [];
function gz$gwx58_XC_68_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_68_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_68_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_68_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'isActive']],[1,'main-bg'],[1,'']])
Z([3,'onSkuSelect'])
Z([[2,'?:'],[[7],[3,'isActive']],[1,'general'],[1,'']])
Z([[7],[3,'rowItemClass']])
Z([3,'0.1'])
Z([[6],[[7],[3,'value']],[3,'imgUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_68_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_68_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_68=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_68=true;
var x=['./packages/async-main/common/components/base-sku/sku-row-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_68_1()
var hEQ=_mz(z,'a',['bg',0,'bindtap',1,'color',1,'customClass',2,'opacity',3],[],e,s,gg)
var oFQ=_v()
_(hEQ,oFQ)
if(_oz(z,5,e,s,gg)){oFQ.wxVkey=1
}
oFQ.wxXCkey=1
_(r,hEQ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_68";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_68();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-main/common/components/base-sku/sku-row-item/index.wxml'] = [$gwx58_XC_68, './packages/async-main/common/components/base-sku/sku-row-item/index.wxml'];else __wxAppCode__['packages/async-main/common/components/base-sku/sku-row-item/index.wxml'] = $gwx58_XC_68( './packages/async-main/common/components/base-sku/sku-row-item/index.wxml' );
	;__wxRoute = "packages/async-main/common/components/base-sku/sku-row-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="packages/async-main/common/components/base-sku/sku-row-item/index.js";define("packages/async-main/common/components/base-sku/sku-row-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("sSRx",Object.assign({},require("../../../../c.js").modules,require("~/v.js").modules,require("~/c.js").modules,{sSRx:function(e,t,s){s.r(t);var a=s("Fcif"),i=s("u8kV"),u=s("4k4N"),r=s("Hhx2"),o=s("SdHa");Object(i.c)({behaviors:[u.a],properties:{skuValue:{type:Object,observer:"updateRowItemValue"},skuKeyStr:String,selectedSku:{type:Object,observer:"updateRowItemClass"},disableSoldoutSku:{type:Boolean,value:!0},skuList:{type:Object}},data:{rowItemClass:"van-sku-row__item",isActive:!1,value:{}},relations:{"../sku-row/index":{type:"parent"}},methods:{updateRowItemValue(){var{skuValue:e}=this.data;e.imgUrl&&(e.imgUrl=Object(o.a)(e.imgUrl)),this.setYZData({value:e})},updateRowItemClass(){var e="van-sku-row__item",t=!1;this.isChoosable()?this.isChoosed()&&(e="van-sku-row__item--active",t=!0):e="van-sku-row__item--disabled",this.setYZData({rowItemClass:e,isActive:t})},isChoosed(){return+this.data.skuValue.id==+this.data.selectedSku[this.data.skuKeyStr]},isChoosable(){var{skuList:e,selectedSku:t,skuKeyStr:s,skuValue:a}=this.data;return!this.data.disableSoldoutSku||Object(r.i)(e,t,{key:s,valueId:a.id})},onSkuSelect(){this.isChoosable()&&this.triggerEvent("sku:select",Object(a.a)({},this.data.skuValue,{skuKeyStr:this.data.skuKeyStr}))}}})}}));
},{isPage:false,isComponent:true,currentFile:'packages/async-main/common/components/base-sku/sku-row-item/index.js'});require("packages/async-main/common/components/base-sku/sku-row-item/index.js");