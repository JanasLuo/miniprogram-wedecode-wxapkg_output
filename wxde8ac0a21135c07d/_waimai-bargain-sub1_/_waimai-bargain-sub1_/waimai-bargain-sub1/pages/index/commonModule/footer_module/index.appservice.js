$gwx48_XC_130=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_130 || [];
function gz$gwx48_XC_130_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_130_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_130_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_130_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'baodanInfoData']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_130_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_130_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_130=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_130=true;
var x=['./waimai-bargain-sub1/pages/index/commonModule/footer_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_130_1()
var bM5=_v()
_(r,bM5)
if(_oz(z,0,e,s,gg)){bM5.wxVkey=1
var oN5=_n('baodanInfo')
_(bM5,oN5)
}
bM5.wxXCkey=1
bM5.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_130";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_130();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/commonModule/footer_module/index.wxml'] = [$gwx48_XC_130, './waimai-bargain-sub1/pages/index/commonModule/footer_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/commonModule/footer_module/index.wxml'] = $gwx48_XC_130( './waimai-bargain-sub1/pages/index/commonModule/footer_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/commonModule/footer_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/commonModule/footer_module/index.js";define("waimai-bargain-sub1/pages/index/commonModule/footer_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../../adapter/base/baseComponent/index.js"),t=require("../../constants.js"),s=require("./constants.js"),o=a(require("./service/getBaodanInfoData.js"));(0,e.baseComponent)({data:{baodanInfoData:null},lifetimes:{created:function(){this.observerModuleListData(),this.observerPageListData()}},methods:{observerModuleListData:function(){var a=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.MODULE_DATA,(function(e){var t=e.moduleData;a.getBaoDanModuleInfo(t)}))},observerPageListData:function(){var a=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.PAGE_LIST_DATA,(function(e){var t=e.pageListData;a.getBaoDanModuleInfo(t)}))},getBaoDanModuleInfo:function(a){var e=(0,o.default)(a);this.$base.setObserverData(s.FOOTER_DATA_NAME.BAODAN_INFO_DATA,{baodanInfoData:e}),this.setData({baodanInfoData:e||null})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/commonModule/footer_module/index.js'});require("waimai-bargain-sub1/pages/index/commonModule/footer_module/index.js");