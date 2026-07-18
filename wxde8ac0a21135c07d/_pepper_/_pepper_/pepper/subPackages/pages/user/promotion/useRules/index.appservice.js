$gwx46_XC_157=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_157 || [];
function gz$gwx46_XC_157_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_157_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_157_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_157_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_157_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_157_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_157=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_157=true;
var x=['./pepper/subPackages/pages/user/promotion/useRules/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_157_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_157";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_157();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/subPackages/pages/user/promotion/useRules/index.wxml'] = [$gwx46_XC_157, './pepper/subPackages/pages/user/promotion/useRules/index.wxml'];else __wxAppCode__['pepper/subPackages/pages/user/promotion/useRules/index.wxml'] = $gwx46_XC_157( './pepper/subPackages/pages/user/promotion/useRules/index.wxml' );
	;__wxRoute = "pepper/subPackages/pages/user/promotion/useRules/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/subPackages/pages/user/promotion/useRules/index.js";define("pepper/subPackages/pages/user/promotion/useRules/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../@babel/runtime/helpers/interopRequireDefault").default,r=require("../../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../../@babel/runtime/helpers/asyncToGenerator"),i=e(require("../../../../../services/promotion")),s=require("../../../../../utils/pepperGetApp"),n=require("../../../../../utils/utils"),o=require("../../../../../services/statistics/lx/index"),u=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0}),a=require("../../../../../../npm/@mtfe/archer/dist/es6/index.js").page,p=null;(0,o.MetricsPageWrapper)({data:{rulesList:[]},onLoad:function(){var e=this;u.hideShareMenu(),(p=null!=p?p:(0,s.getPepperApp)()).login().then((function(r){console.log("[promotion-list login success]",r),e.getUseRules()})).catch((function(e){console.error("promotion-list  login error",e),(0,n.showToast)(e.errorMsg)}))},getUseRules:function(){var e=this;return t(r().mark((function t(){var s;return r().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:return r.next=2,i.default.getPromotionList({filterType:1,sortType:0,platform:1,promotionType:1,limit:1,offset:0,returnUseRule:!0});case 2:s=r.sent,e.setData({rulesList:s.useRule});case 4:case"end":return r.stop()}}),t)})))()}},a);
},{isPage:true,isComponent:true,currentFile:'pepper/subPackages/pages/user/promotion/useRules/index.js'});require("pepper/subPackages/pages/user/promotion/useRules/index.js");