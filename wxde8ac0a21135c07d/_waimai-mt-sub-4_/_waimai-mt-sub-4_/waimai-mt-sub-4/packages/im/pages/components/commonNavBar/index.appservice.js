$gwx69_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx69_XC_10 || [];
function gz$gwx69_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx69_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx69_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx69_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'action-bar-container'])
Z([a,[3,'height:'],[[2,'?:'],[[7],[3,'navBarHeight']],[[7],[3,'navBarHeight']],[1,108]],[3,'px; background:'],[1,'#EFEFEF']])
Z([3,'返回，按钮'])
Z([3,'text'])
Z([3,'onBack'])
Z([3,'back'])
Z([3,'https://p0.meituan.net/travelcube/364de04a36864354aaa2b227331dd34c768.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx69_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx69_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx69_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx69_XC_10=true;
var x=['./waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx69_XC_10_1()
var hCE=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var oDE=_mz(z,'image',['ariaLabel',2,'ariaRole',1,'bindtap',2,'class',3,'src',4],[],e,s,gg)
_(hCE,oDE)
var cEE=_n('slot')
_(hCE,cEE)
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx69_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx69_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.wxml'] = [$gwx69_XC_10, './waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.wxml'];else __wxAppCode__['waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.wxml'] = $gwx69_XC_10( './waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.wxml' );
	;__wxRoute = "waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index";__wxRouteBegin = true;__wxAppCurrentFile__="waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.js";define("waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../waimai-mt/mt-app-adaptor.js").Component;require("../../../runtime.js"),require("../../utils/funcKit.js"),function(){var e={id:580,ids:[580]};e.modules={2326:function(){},5551:function(){},1218:function(e,i,r){var n=r(7914);t({properties:{secondTitleBarHeight:{type:Number}},data:{screenWidth:0,statusBarHeight:20,firstTitleBarHeight:44,navBarHeight:108,secondTitleBarHeight:44},attached:function(){var t=this,e=(0,n.So)(),i=this.properties.secondTitleBarHeight||44;this.setData({screenWidth:e.screenWidth,statusBarHeight:e.statusBarHeight,firstTitleBarHeight:(0,n.LQ)(),secondTitleBarHeight:i,navBarHeight:(0,n.OC)()+i},(function(){var e=t.data;e.screenWidth,e.statusBarHeight,e.firstTitleBarHeight,e.secondTitleBarHeight,e.navBarHeight}))},ready:function(){},observers:{buttonList:function(t){}},methods:{onBack:function(){this.triggerEvent("back")}}})},4291:function(t){t.exports={}}};var i=require("../../../runtime.js");i.C(e);var r=function(t){return i(i.s=t)};i.X(0,[434],(function(){return r(1218),r(2326),r(4291),r(5551)}))}();
},{isPage:false,isComponent:true,currentFile:'waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.js'});require("waimai-mt-sub-4/packages/im/pages/components/commonNavBar/index.js");