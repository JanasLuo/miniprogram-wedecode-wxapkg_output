$gwx71_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx71_XC_35 || [];
function gz$gwx71_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx71_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx71_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx71_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'isShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx71_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx71_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx71_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx71_XC_35=true;
var x=['./waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx71_XC_35_1()
var c5N=_v()
_(r,c5N)
if(_oz(z,0,e,s,gg)){c5N.wxVkey=1
}
c5N.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx71_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx71_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.wxml'] = [$gwx71_XC_35, './waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.wxml'];else __wxAppCode__['waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.wxml'] = $gwx71_XC_35( './waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.wxml' );
	;__wxRoute = "waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.js";define("waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../store/store.js"),e=require("../../../../miniprogram_npm/mobx-miniprogram-bindings/index.js"),n=require("../../../utils/lxCore.js");(0,require("../../../../../../../waimai-mt/mt-app-adaptor.js").Component)({behaviors:[e.storeBindingsBehavior],storeBindings:{store:o.store,fields:{isShow:function(){return o.store.editInfoModel.isShowRecommendModal},locInfo:function(){return o.store.editInfoModel.locInfo},recommendModal:function(){return o.store.editInfoModel.recommendModal}},actions:{}},methods:{onUseRecommend:function(){var e,d,r;o.store.editInfoModel.changeIsShowRecommendModal(!1),null===(e=o.store.editInfoModel.recommendModal)||void 0===e||e.onTapUseBtn(),null===(d=o.store.editInfoModel.recommendModal)||void 0===d||d.saveNowStateData();var i=null===(r=o.store.editInfoModel.recommendModal)||void 0===r?void 0:r.useClickBid;n.lxCore.moduleClick(i,{},"c_hyc0orm")},onNotUseRecommend:function(){var e,d;o.store.editInfoModel.changeIsShowRecommendModal(!1),null===(e=o.store.editInfoModel.recommendModal)||void 0===e||e.saveNowStateData();var r=null===(d=o.store.editInfoModel.recommendModal)||void 0===d?void 0:d.notUseClickBid;n.lxCore.moduleClick(r,{},"c_hyc0orm")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.js'});require("waimai-mt-sub-6/sub_address/address/pages/editInfo/components/RecommandModal/RecommandModal.js");