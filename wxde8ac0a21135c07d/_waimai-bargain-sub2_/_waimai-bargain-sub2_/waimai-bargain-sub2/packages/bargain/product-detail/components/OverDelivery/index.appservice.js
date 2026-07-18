$gwx47_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx47_XC_73 || [];
function gz$gwx47_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx47_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx47_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx47_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'shouldShow']])
Z([3,'lxClickChangePosition'])
Z([3,'lxClickUnreach'])
Z([[7],[3,'address']])
Z([1,2])
Z([[2,'!'],[[7],[3,'shouldShow']]])
})(__WXML_GLOBAL__.ops_cached.$gwx47_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx47_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx47_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx47_XC_73=true;
var x=['./waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx47_XC_73_1()
var oX9=_v()
_(r,oX9)
if(_oz(z,0,e,s,gg)){oX9.wxVkey=1
var xY9=_mz(z,'overDeliver',['bind:lxClickChangePosition',1,'bind:lxClickGoBargainIndex',1,'currentPosition',2,'freeStyleType',3,'inDeliveryRange',4],[],e,s,gg)
_(oX9,xY9)
}
oX9.wxXCkey=1
oX9.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx47_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx47_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.wxml'] = [$gwx47_XC_73, './waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.wxml'];else __wxAppCode__['waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.wxml'] = $gwx47_XC_73( './waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.wxml' );
	;__wxRoute = "waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.js";define("waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../waimai-bargain-sub1/utils/warden.config.js");Component({properties:{shouldShow:{type:Boolean,value:!1},address:{type:String,value:""},isFromStorage:{type:String,value:"normal"}},data:{},ready:function(){var r=this.properties,t=r.shouldShow,o=r.address,a=r.isFromStorage;t&&(0,e.customError)({level:e.LEVEL.WARN,tracer_type:"拼好饭兜底状态",error_level_sub:"拼好饭商详页",error_code:"拼好饭超配弹窗显示-".concat(a),content:{address:o||"无法获取地址"}})},methods:{lxClickUnreach:function(){this.triggerEvent("clickOdLaBtn")},lxClickChangePosition:function(){this.data.address&&this.triggerEvent("clickOdCpBtn")}}});
},{isPage:false,isComponent:true,currentFile:'waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.js'});require("waimai-bargain-sub2/packages/bargain/product-detail/components/OverDelivery/index.js");