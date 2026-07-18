$gwx48_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_23 || [];
function gz$gwx48_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'productList']],[[6],[[7],[3,'productList']],[3,'length']]])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_23=true;
var x=['./waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_23_1()
var cGJ=_v()
_(r,cGJ)
if(_oz(z,0,e,s,gg)){cGJ.wxVkey=1
}
cGJ.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.wxml'] = [$gwx48_XC_23, './waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.wxml'] = $gwx48_XC_23( './waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.js";define("waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../../@babel/runtime/helpers/asyncToGenerator"),a=e(require("../../../utils/baseComponent.js")),n=require("../../../api/apiService/phf-api.js"),s=require("../../../utils/waimai-version.js"),o=e(require("../../../adapter/globalData/getAppPHF.js")),u=n.PhfRequest.create({requestDomain:"market",url:"tsp/marketing/phf/api/v1/baopin/group/productList/banner",apiDesc:"爆品商品列表接口",method:"POST",normalCode:{1:"无商品推荐",7:"用户未登录"}}),p={HAS_GOODS:1,NO_GOODS:0};(0,a.default)({properties:{pictureUrl:{type:String,value:""},sourceId:{type:Number},sourceType:{type:Number},actid:{type:String,value:""},index:{type:Number,value:0},isStorage:{type:Boolean,value:!1}},data:{BANNER_TYPE:p,spu_id_str:""},lifetimes:{attached:function(){}},ready:function(){this.getDataInfo(),this.getDataInfo=this.getDataInfo.bind(this),(0,o.default)().eventBus.on("location:changed",this.getDataInfo)},detached:function(){(0,o.default)().eventBus.off("location:changed",this.getDataInfo)},methods:{getDataInfo:function(){var e=this;return i(t().mark((function i(){var a,n,s,o,c,d,l;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!e.data.isStorage){t.next=2;break}return t.abrupt("return");case 2:return e.pageIndex=0,e.rankTraceId="",t.next=5,u({rankTraceId:e.rankTraceId,pageIndex:e.pageIndex,actType:7});case 5:if(a=t.sent,n=r(a,2),s=n[0],o=n[1],!s){t.next=11;break}return t.abrupt("return",void e.reportMV(p.NO_GOODS));case 11:if(!((c=o.productList||[]).length<3)){t.next=14;break}return t.abrupt("return",void e.reportMV(p.NO_GOODS));case 14:d=c.slice(0,3),e.setData({productList:d}),e.triggerEvent("loadFinished"),l=d.map((function(e){return e.spuInfo})).map((function(e){return e.spuId})).join(","),e.setData({spu_id_str:l}),e.reportMV(p.HAS_GOODS,l);case 18:case"end":return t.stop()}}),i)})))()},reportMV:function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";this.$base.lxmv("b_waimai_o08s0u4y_mv","",{index:this.properties.index||0,activity_id:this.properties.actid,layout_type:(0,s.getDefaultAppVersion)(),channel_id:(0,s.getVersionChannelCode)(),wm_client:1,sourceId:this.properties.sourceId,source_type:this.properties.sourceType,pic_type:e,spu_id:t||""})},onClick:function(){this.$base.lxmc("b_waimai_o08s0u4y_mc","",{index:this.properties.index||0,activity_id:this.properties.actid,layout_type:(0,s.getDefaultAppVersion)(),channel_id:(0,s.getVersionChannelCode)(),wm_client:1,sourceId:this.properties.sourceId,source_type:this.properties.sourceType,pic_type:this.data.productList?1:0,spu_id:this.data.spu_id_str||""})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.js'});require("waimai-bargain-sub1/async-market-components/product_c_baopin/index-banner/index.js");