$gwx48_XC_165=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_165 || [];
function gz$gwx48_XC_165_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_165_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_165_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_165_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'moduleDataFromModuleId']])
Z([3,'comback'])
Z([3,'navToLocSelect'])
Z([[7],[3,'geoError']])
Z([[7],[3,'latentuser']])
Z([[7],[3,'locName']])
Z([[7],[3,'locState']])
Z([[7],[3,'locTempName']])
Z([[7],[3,'locType']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_165_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_165_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_165=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_165=true;
var x=['./waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_165_1()
var oPGB=_v()
_(r,oPGB)
if(_oz(z,0,e,s,gg)){oPGB.wxVkey=1
var xQGB=_mz(z,'navBar',['bind:comeback',1,'bindnavloc',1,'geoError',2,'latentuser',3,'locName',4,'locState',5,'locTemp',6,'locType',7],[],e,s,gg)
_(oPGB,xQGB)
}
oPGB.wxXCkey=1
oPGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_165";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_165();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.wxml'] = [$gwx48_XC_165, './waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.wxml'] = $gwx48_XC_165( './waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/guideModule/navBar_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.js";define("waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../adapter/base/baseComponent/index.js"),a=e(require("../_common_behavior/moduleBehavior.js")),r=require("./constant.js"),o=require("../../utils/getRocksModuleData.js"),n=require("../../constants.js");(0,t.baseComponent)({behaviors:[a.default],data:{navbarData:null,module_id:r.NAV_BAR_MODULE_ID,observerDataId:r.HEADER_DATA_NAME.NAV_BAR_DATA,observerDataName:"navbarData",backUpData:null,errorContent:"拼好饭首页-顶部栏-首页初始化顶部栏数据错误",latentuser:!1},properties:{locState:{type:String,value:"loading"},locName:{type:String,value:""},locTemp:{type:String,value:""},locType:{type:String,value:""},geoError:{value:!1,type:Boolean}},methods:{comback:function(){this.triggerEvent("comeback")},navToLocSelect:function(){this.triggerEvent("navloc")},otherMethod:function(e){var t=(0,o.getDataFromModuleId)(e,n.INDEX_CONTAINER_MODULES.LATENTUSER_AREA,null,(function(){}));this.setData({latentuser:!!t})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.js'});require("waimai-bargain-sub1/pages/index/guideModule/navBar_module/index.js");