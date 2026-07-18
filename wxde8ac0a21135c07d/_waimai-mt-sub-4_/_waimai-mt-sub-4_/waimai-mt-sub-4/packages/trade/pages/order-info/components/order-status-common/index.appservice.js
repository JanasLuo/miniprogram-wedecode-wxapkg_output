$gwx69_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_45 || [];
function gz$gwx69_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[6],[[7],[3,'contentData']],[3,'render_mode']],[1,'mach']])
Z([[6],[[7],[3,'contentData']],[3,'json_data']])
Z([[6],[[7],[3,'contentData']],[3,'data_id']])
Z([[7],[3,'contentData']])
Z([[6],[[7],[3,'contentData']],[3,'template_id']])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_45=true;
var x=['./waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_45_1()
var b7R=_v()
_(r,b7R)
if(_oz(z,0,e,s,gg)){b7R.wxVkey=1
var o8R=_mz(z,'custom-mach-container',['data',1,'key',1,'modules',2,'templateId',3],[],e,s,gg)
_(b7R,o8R)
}
b7R.wxXCkey=1
b7R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.wxml'] = [$gwx69_XC_45, './waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.wxml'] = $gwx69_XC_45( './waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.js";define("waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../../waimai-mt/mt-app-adaptor.js").Component;require("../../../../runtime.js"),function(){var e={id:1466,ids:[1466]};e.modules={5509:function(){},7741:function(){},6426:function(){function e(t,e){var a=Object.keys(t);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(t);e&&(r=r.filter((function(e){return Object.getOwnPropertyDescriptor(t,e).enumerable}))),a.push.apply(a,r)}return a}function a(t){for(var a=1;a<arguments.length;a++){var n=null!=arguments[a]?arguments[a]:{};a%2?e(Object(n),!0).forEach((function(e){r(t,e,n[e])})):Object.getOwnPropertyDescriptors?Object.defineProperties(t,Object.getOwnPropertyDescriptors(n)):e(Object(n)).forEach((function(e){Object.defineProperty(t,e,Object.getOwnPropertyDescriptor(n,e))}))}return t}function r(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}t({properties:{jsonData:{type:Object}},data:{contentData:{isShow:!1,layoutInfo:{left:10,top:0},json_data:{layoutInfo:{left:0,top:0,width:0},machData:{}}}},observers:{jsonData:function(t){this.updateJsonData(t)}},methods:{updateJsonData:function(t){if(t){var e={};t.machData?e=t.machData:t.json_data?e=t.json_data:t.string_data&&(e=t.string_data);var r;r=t.page?a(a(a({},this.data.contentData.json_data),e),{},{page:a({},t.page),index:t.index||0,before_poi_id:t.before_poi_id,isFromOrder:!0}):a(a(a({},this.data.contentData.json_data),e),{},{isFromOrder:!0}),this.setData({contentData:a(a(a({},this.data.contentData),t),{},{json_data:r})})}}}})},6369:function(t){t.exports={}}};var a=require("../../../../runtime.js");a.C(e);var r=function(t){return a(a.s=t)};r(6426),r(5509),r(6369),r(7741)}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.js'});require("waimai-mt-sub-4/packages/trade/pages/order-info/components/order-status-common/index.js");