$gwx48_XC_112=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_112 || [];
function gz$gwx48_XC_112_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_112_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_112_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_112_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'geoErrorData']],[[7],[3,'error']]])
Z([3,'navloc'])
Z([3,'opensetting'])
Z([3,'reload'])
Z([[7],[3,'geoErrorData']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_112_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_112_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_112=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_112=true;
var x=['./waimai-bargain-sub1/packages/index/geo_module/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_112_1()
var eN3=_v()
_(r,eN3)
if(_oz(z,0,e,s,gg)){eN3.wxVkey=1
var bO3=_mz(z,'home-geo-error-module',['bindnavloc',1,'bindopensetting',1,'bindreload',2,'errorData',3],[],e,s,gg)
_(eN3,bO3)
}
eN3.wxXCkey=1
eN3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_112";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_112();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub1/packages/index/geo_module/index.wxml'] = [$gwx48_XC_112, './waimai-bargain-sub1/packages/index/geo_module/index.wxml'];else __wxAppCode__['waimai-bargain-sub1/packages/index/geo_module/index.wxml'] = $gwx48_XC_112( './waimai-bargain-sub1/packages/index/geo_module/index.wxml' );
	;__wxRoute = "waimai-bargain-sub1/packages/index/geo_module/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub1/packages/index/geo_module/index.js";define("waimai-bargain-sub1/packages/index/geo_module/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../utils/baseComponent.js")),t=require("../../../pages/index/constants.js"),r=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("phf",{privacyMode:!0});(0,e.default)({properties:{error:{type:Boolean,value:!1}},lifetimes:{attached:function(){this.observerGeoErrorData()}},data:{geoErrorData:null},methods:{observerGeoErrorData:function(){var e=this;this.$base.observerData(t.INDEX_PAGE_DATA_OBSERVER.GEO_ERROR_DATA,(function(t){var r=t.geoErrorData;e.setData({geoErrorData:r})}))},reload:function(){this.triggerEvent("reload")},navloc:function(e){var t;this.triggerEvent("navloc",{status:null==e||null===(t=e.detail)||void 0===t?void 0:t.status})},opensetting:function(){var e=this;r.openSetting({success:function(t){var r=t.authSetting;r["scope.userLocation"]&&e.reload(),e.triggerEvent("openlocsetting",{detail:r})}}),this.triggerEvent("opensettingtap")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub1/packages/index/geo_module/index.js'});require("waimai-bargain-sub1/packages/index/geo_module/index.js");