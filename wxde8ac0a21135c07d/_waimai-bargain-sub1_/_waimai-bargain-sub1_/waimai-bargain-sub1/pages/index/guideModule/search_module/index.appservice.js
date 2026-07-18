$gwx48_XC_174=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_174 || [];
function gz$gwx48_XC_174_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_174_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_174_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_174_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'searchData']])
Z([[7],[3,'latentuser']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_174_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_174_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_174=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_174=true;
var x=['./waimai-bargain-sub1/pages/index/guideModule/search_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_174_1()
var t7HB=_v()
_(r,t7HB)
if(_oz(z,0,e,s,gg)){t7HB.wxVkey=1
var e8HB=_n('search')
_rz(z,e8HB,'latentuser',1,e,s,gg)
_(t7HB,e8HB)
}
t7HB.wxXCkey=1
t7HB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_174";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_174();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/guideModule/search_module/index.wxml'] = [$gwx48_XC_174, './waimai-bargain-sub1/pages/index/guideModule/search_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/guideModule/search_module/index.wxml'] = $gwx48_XC_174( './waimai-bargain-sub1/pages/index/guideModule/search_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/guideModule/search_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/guideModule/search_module/index.js";define("waimai-bargain-sub1/pages/index/guideModule/search_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../adapter/base/baseComponent/index.js"),a=e(require("../../../../utils/handleBaseError.js")),r=require("../../constants.js"),s=require("../../utils/getRocksModuleData.js"),o=require("./constant.js");(0,t.baseComponent)({data:{searchData:null,latentuser:!1},lifetimes:{attached:function(){this.observerModuleListData()}},methods:{observerModuleListData:function(){var e=this;this.$base.observerData(r.INDEX_PAGE_DATA_OBSERVER.MODULE_DATA,(function(t){var r=t.moduleData,n=t.isStorage,u=(0,s.getDataFromModuleId)(r,o.SEARCH_MODULE_ID,null,(function(t){e.$base.error("content: ".concat((0,a.default)(t)),"L","拼好饭首页-搜索框-首页初始化搜索框数据错误")}));e.setData({searchData:u}),e.$base.setObserverData(o.SEARCH_DATA_NAME.SEARCH_DATA,{searchData:u,isStorage:n}),e.otherMethod(r),u||e.$base.setObserverData("".concat(o.SEARCH_MODULE_ID,"-rendered"),{searchData:u})}))},otherMethod:function(e){var t=(0,s.getDataFromModuleId)(e,r.INDEX_CONTAINER_MODULES.LATENTUSER_AREA,null,(function(){}));this.setData({latentuser:!!t})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/guideModule/search_module/index.js'});require("waimai-bargain-sub1/pages/index/guideModule/search_module/index.js");