$gwx48_XC_157=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_157 || [];
function gz$gwx48_XC_157_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_157_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_157_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_157_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'navToLocSelect'])
Z([3,'onMmpHomepageBack'])
Z([3,'reloadPage'])
Z([[7],[3,'geoError']])
Z([[7],[3,'latentuser']])
Z([[7],[3,'locName']])
Z([[7],[3,'locState']])
Z([[7],[3,'locTempName']])
Z([[7],[3,'locType']])
Z([[7],[3,'navBarHeight']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_157_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_157_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_157=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_157=true;
var x=['./waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_157_1()
var eXDB=_mz(z,'home-header',['bind:navToLocSelect',0,'bind:onMmpHomepageBack',1,'bind:reloadPage',1,'geoError',2,'latentuser',3,'locName',4,'locState',5,'locTemp',6,'locType',7,'navBarHeight',8],[],e,s,gg)
_(r,eXDB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_157";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_157();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.wxml'] = [$gwx48_XC_157, './waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.wxml'] = $gwx48_XC_157( './waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/pages/index/guideModule/home_header_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.js";define("waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../../adapter/base/baseComponent/index.js"),a=e(require("../_common_behavior/moduleBehavior.js")),r=require("./constant.js"),o=require("../../utils/getRocksModuleData.js"),n=require("../../constants.js");(0,t.baseComponent)({behaviors:[a.default],data:{module_id:r.HOME_BACKGROUND_MODULE_ID,observerDataId:r.HOME_BACKGROUND_DATA_NAME.HOME_BACKGROUND_DATA,observerDataName:"homeBackgroundData",backUpData:null,errorContent:"拼好饭首页-背景图-获取首页背景图模块报错",latentuser:!1},properties:{geoError:{value:!1,type:Boolean},navBarHeight:{type:Number,value:0},locState:{type:String,value:"loading"},locName:{type:String,value:""},locTemp:{type:String,value:""},locType:{type:String,value:""}},methods:{navToLocSelect:function(){this.triggerEvent("navToLocSelect")},reloadPage:function(){this.triggerEvent("reloadPage")},onMmpHomepageBack:function(){this.triggerEvent("onMmpHomepageBack")},otherMethod:function(e){var t=(0,o.getDataFromModuleId)(e,n.INDEX_CONTAINER_MODULES.LATENTUSER_AREA,null,(function(){}));this.setData({latentuser:!!t})}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.js'});require("waimai-bargain-sub1/pages/index/guideModule/home_header_module/index.js");