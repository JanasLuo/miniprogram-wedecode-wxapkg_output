$gwx63_XC_156=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_156 || [];
function gz$gwx63_XC_156_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_156_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_156_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_156_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeBottomModal'])
Z([3,'price_desc'])
Z([[7],[3,'modalStatus']])
Z([1,true])
Z([3,'type-actionsheet'])
Z([1,1000])
Z([3,'bottom-modal'])
Z([3,'dialog-content'])
Z([3,'content-wrapper'])
Z([3,'true'])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_156_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_156_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_156=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_156=true;
var x=['./sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_156_1()
var cDWB=_mz(z,'modal-rich',['bind:onCommonAction',0,'modalID',1,'modalStatus',1,'showClose',2,'type',3,'zIndex',4],[],e,s,gg)
var hEWB=_mz(z,'view',['class',6,'slot',1],[],e,s,gg)
var oFWB=_mz(z,'scroll-view',['class',8,'scrollY',1],[],e,s,gg)
_(hEWB,oFWB)
_(cDWB,hEWB)
_(r,cDWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_156";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_156();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.wxml'] = [$gwx63_XC_156, './sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.wxml'];else __wxAppCode__['sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.wxml'] = $gwx63_XC_156( './sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.wxml' );
	;__wxRoute = "sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.js";define("sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../../../../@babel/runtime/helpers/interopRequireDefault").default,o=require("../../../../../../../base/zIndex.js"),t=e(require("../../../../../../../base/commonComponent-require.js")),i=e(require("../../../../../../../msc-components/component/modal-rich/modal-require.js"));Component({behaviors:[i.default,t.default],properties:{modalData:{type:Object,observer:function(e){e&&this.onClickQuestion()}}},data:{zIndex:o.MSCZIndex.ZINDEX_MASK_XXL},methods:{onClickQuestion:function(){this.showModalRich("price_desc")},closeBottomModal:function(){this.closeModalRich("price_desc")}}});
},{isPage:false,isComponent:true,currentFile:'sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.js'});require("sub_medicine_pages/medicine/pages/msc/drug-goods-detail/components/price-description/components/price-description-modal/index.js");