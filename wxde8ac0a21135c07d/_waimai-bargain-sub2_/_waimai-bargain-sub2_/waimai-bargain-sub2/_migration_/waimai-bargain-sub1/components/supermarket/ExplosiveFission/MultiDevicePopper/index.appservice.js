$gwx47_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_54 || [];
function gz$gwx47_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'confirmToSubmit'])
Z([[7],[3,'cate_id']])
Z([1,false])
Z([3,'skuActionSheet'])
Z([3,'1'])
Z([[7],[3,'poi_id']])
Z([[7],[3,'spu_id']])
Z([[7],[3,'spuInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_54=true;
var x=['./waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_54_1()
var oH4=_mz(z,'productOptionsPopup',['bind:confirmToSubmit',0,'cate_id',1,'has_original_price',1,'id',2,'is_multiple_people',3,'poi_id',4,'spu_id',5,'spu_info',6],[],e,s,gg)
_(r,oH4)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.wxml'] = [$gwx47_XC_54, './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.wxml'] = $gwx47_XC_54( './waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.js";define("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var i=require("../../../../../../../waimai-bargain-sub1/utils/supermarket/index.js"),e=require("../../../../../../../waimai-bargain-sub1/adapter/base/baseComponent/index.js"),t=require("../common/submitOrder.js");(0,i.SComponent)({properties:{moduleData:{type:Object,value:null},poi_id:{type:String,value:""},cate_id:{type:String,value:""},spu_id:{type:String,value:""}},data:{moduleData:null,marketingActivityInfo:null,spuInfo:null},methods:{show:function(i){var e,o,s=this,n=null==i||null===(e=i.marketingActivityInfo)||void 0===e||null===(o=e.module_list[0])||void 0===o?void 0:o.jsonData;n&&(n.poiInfo=null==n?void 0:n.firstProductInfo,n.spuInfo.poiIdStr=this.properties.poi_id,this.setData({spuInfo:n.spuInfo,hot_selling_scene:n.hot_selling_scene,override_hot_selling_scene:n.override_hot_selling_scene},(function(){t.handleSubmitClick.call(s,n),s.mvReport()})))},getActType:function(){return 7},confirmToSubmit:function(i){t.confirmToSubmit.call(this,i),this.mcReport()},mvReport:function(){var i,e,t,o;this.$base.lxmv("b_waimai_ypjiy0ys_mv","c_waimai_chfs1vtb",{is_multiple_people:1,cate_id:null===(i=this.properties)||void 0===i?void 0:i.cate_id,poi_id:null===(e=this.properties)||void 0===e?void 0:e.poi_id,sc_spu_id:null===(t=this.properties)||void 0===t?void 0:t.spu_id,spu_id:null===(o=this.properties)||void 0===o?void 0:o.spu_id})},mcReport:function(){var i,e,t,o;this.$base.lxmc("b_waimai_ypjiy0ys_mc","c_waimai_chfs1vtb",{is_multiple_people:1,cate_id:null===(i=this.properties)||void 0===i?void 0:i.cate_id,poi_id:null===(e=this.properties)||void 0===e?void 0:e.poi_id,sc_spu_id:null===(t=this.properties)||void 0===t?void 0:t.spu_id,spu_id:null===(o=this.properties)||void 0===o?void 0:o.spu_id})}}},e.baseComponent);
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.js'});require("waimai-bargain-sub2/_migration_/waimai-bargain-sub1/components/supermarket/ExplosiveFission/MultiDevicePopper/index.js");