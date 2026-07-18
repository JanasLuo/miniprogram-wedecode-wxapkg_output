$gwx67_XC_77=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx67_XC_77 || [];
function gz$gwx67_XC_77_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx67_XC_77_1)return __WXML_GLOBAL__.ops_cached.$gwx67_XC_77_1
__WXML_GLOBAL__.ops_cached.$gwx67_XC_77_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'myverifyEvent'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx67_XC_77_1);return __WXML_GLOBAL__.ops_cached.$gwx67_XC_77_1
}
__WXML_GLOBAL__.ops_set.$gwx67_XC_77=z;
__WXML_GLOBAL__.ops_init.$gwx67_XC_77=true;
var x=['./waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx67_XC_77_1()
var xELB=_mz(z,'yoda',['bind:yodaevent',0,'id',1,'ref',1],[],e,s,gg)
_(r,xELB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx67_XC_77";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx67_XC_77();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.wxml'] = [$gwx67_XC_77, './waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.wxml'];else __wxAppCode__['waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.wxml'] = $gwx67_XC_77( './waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.wxml' );
	;__wxRoute = "waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.js";define("waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../waimai-mt/mt-app-adaptor.js"),a=e.Page,t=e.wx,n=e.getApp,o=e.getCurrentPages,i=require("../../../../waimai-mt/utils/warden.config.js");a({yodaRef:function(e){this.Yoda=e},pageName:"验证中心",data:{},onShow:function(){},onLoad:function(e){},onReady:function(){},showSlider:function(){var e=this,a=n().store.getState().dev.env;a="qa"===a?"test":a,this.selectComponent&&(this.Yoda=this.selectComponent("#yoda"));var o=t.getStorageSync("yodaOptionsData").requestCode;global.jsguardInstance.finger.g((function(t){var n=t;e.Yoda.init({requestCode:o,env:a,appletsfp:n,helpUrl:"/packages/yoda/modules/index/public"})}))},myverifyEvent:function(e){var a=e.detail||{},r=a.status,s=a.code;if(1===r)n().yodaVerifyData=e.detail,this.successCallback();else{if(33333===s){var d=o(),u=d.length-2,c="/"+d[u].route+"?"+function(e){for(var a=Object.keys(e),t=[],n=a.length-1;n>-1;--n){var o=a[n],i=e[o];""!==i&&null!=i&&t.push(o+"="+i)}return t.join("&")}(d[u].options);["sub_inner_pages/qualification/qualification","sub_inner_pages/r2x/pages/qualification_new/qualification","packages/shop/product-detail/product-detail","sub_inner_pages/non-delivery/non-delivery","pages/index/index"].indexOf(d[u].route)>=0?t.reLaunch({url:c}):t.navigateBack({delta:1})}else t.showToast({title:99999===s?"滑块异常":"滑块验证异常",icon:"none",duration:2e3,complete:function(){}});(0,i.customError)({tracer_type:"yoda err",error_level_sub:"yoda反爬验证失败",content:{code:s,status:r}})}},successCallback:function(){t.redirectTo({url:"/packages/yoda/yoda-middle/yoda-middle"})},onHide:function(){}});
},{isPage:true,isComponent:true,currentFile:'waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.js'});require("waimai-mt-sub-2/packages/yoda/yoda-silder/yoda-silder.js");