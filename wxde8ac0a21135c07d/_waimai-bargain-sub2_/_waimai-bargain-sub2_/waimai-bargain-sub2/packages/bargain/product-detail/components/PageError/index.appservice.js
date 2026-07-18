$gwx47_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_74 || [];
function gz$gwx47_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'geoError']])
Z(z[0])
Z([3,'navLocSelect'])
Z([3,'openLocSettingCb'])
Z(z[0])
Z([3,'dealPageError'])
Z([[7],[3,'errConfig']])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_74=true;
var x=['./waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_74_1()
var f19=_v()
_(r,f19)
if(_oz(z,0,e,s,gg)){f19.wxVkey=1
var c29=_v()
_(f19,c29)
if(_oz(z,1,e,s,gg)){c29.wxVkey=1
var h39=_mz(z,'wm-geo',['bindnavloc',2,'bindreload',1,'error',2],[],e,s,gg)
_(c29,h39)
}
c29.wxXCkey=1
c29.wxXCkey=3
}
else{f19.wxVkey=2
var o49=_mz(z,'error',['bindreload',5,'config',1],[],e,s,gg)
_(f19,o49)
}
f19.wxXCkey=1
f19.wxXCkey=3
f19.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.wxml'] = [$gwx47_XC_74, './waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.wxml'] = $gwx47_XC_74( './waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.js";define("waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=(0,require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../../../../../waimai-bargain-sub1/adapter/apiHooks/index.js"));Component({properties:{geoError:{type:Object,value:void 0},errorConfig:{type:Object,value:void 0,observer:function(e){var r=e;r&&(r.errorCode="B1076"),this.setData({errConfig:r})}}},data:{errConfig:{}},methods:{navLocSelect:function(){e.default.navigateTo({url:"/packages/loc/loc-select/loc-select"})},dealPageError:function(){this.triggerEvent("dealPageError")},openLocSettingCb:function(){this.triggerEvent("openLocCb")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.js'});require("waimai-bargain-sub2/packages/bargain/product-detail/components/PageError/index.js");