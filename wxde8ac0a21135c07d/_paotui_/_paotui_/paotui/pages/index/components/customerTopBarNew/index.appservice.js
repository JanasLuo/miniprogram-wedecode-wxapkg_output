$gwx102_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_72 || [];
function gz$gwx102_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'topBar'])
Z([[7],[3,'showNavigatorBarSpecialStyle']])
Z([[2,'!'],[[7],[3,'is_paotui']]])
Z([3,'debounce'])
Z([3,'cityContainer'])
Z([3,'onTapCity-1000'])
Z([3,'cityIcon'])
Z([3,'aspectFit'])
Z([3,'https://p0.meituan.net/paotui/ktv6qbohc5a.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_72=true;
var x=['./paotui/pages/index/components/customerTopBarNew/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_72_1()
var h7X=_mz(z,'view',['class',0,'hidden',1],[],e,s,gg)
var o8X=_v()
_(h7X,o8X)
if(_oz(z,2,e,s,gg)){o8X.wxVkey=1
}
var c9X=_mz(z,'view',['bind:tap',3,'class',1,'data-tap-method',2],[],e,s,gg)
var o0X=_mz(z,'image',['class',6,'mode',1,'src',2],[],e,s,gg)
_(c9X,o0X)
_(h7X,c9X)
o8X.wxXCkey=1
_(r,h7X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/pages/index/components/customerTopBarNew/index.wxml'] = [$gwx102_XC_72, './paotui/pages/index/components/customerTopBarNew/index.wxml'];else __wxAppCode__['paotui/pages/index/components/customerTopBarNew/index.wxml'] = $gwx102_XC_72( './paotui/pages/index/components/customerTopBarNew/index.wxml' );
	;__wxRoute = "paotui/pages/index/components/customerTopBarNew/index";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/pages/index/components/customerTopBarNew/index.js";define("paotui/pages/index/components/customerTopBarNew/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireDefault").default,t=e(require("../../../../modules/api/lx.js")),a=require("../../store/data/pageName.js"),i=require("../../store/index.js"),r=e(require("../../../../modules/customComponent.js")),u=require("../../../../constants.js");(0,r.default)({data:{is_paotui:u.IS_PAOTUI},attached:function(){(0,i.useStore)(this,["cityNameDisplayed","showNavigatorBarSpecialStyle"])},methods:{onTapCity:function(){t.default.click("b_yk1vsexh"),(0,i.dispatch)((function(e){return e.navigateTo}),{pageName:a.PAGE_CITY_LIST})},goBack:function(){(0,i.dispatch)((function(e){return e.goBackHandle}))}}});
},{isPage:false,isComponent:true,currentFile:'paotui/pages/index/components/customerTopBarNew/index.js'});require("paotui/pages/index/components/customerTopBarNew/index.js");