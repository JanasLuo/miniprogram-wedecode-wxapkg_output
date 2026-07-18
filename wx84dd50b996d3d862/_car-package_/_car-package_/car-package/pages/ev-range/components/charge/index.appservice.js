$gwx9_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_29 || [];
function gz$gwx9_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[6],[[7],[3,'calculatorinfo']],[3,'currentSeason']],[3,'nenghao100']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_29=true;
var x=['./car-package/pages/ev-range/components/charge/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_29_1()
var cZI=_v()
_(r,cZI)
if(_oz(z,0,e,s,gg)){cZI.wxVkey=1
}
cZI.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/ev-range/components/charge/index.wxml'] = [$gwx9_XC_29, './car-package/pages/ev-range/components/charge/index.wxml'];else __wxAppCode__['car-package/pages/ev-range/components/charge/index.wxml'] = $gwx9_XC_29( './car-package/pages/ev-range/components/charge/index.wxml' );
	;__wxRoute = "car-package/pages/ev-range/components/charge/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/ev-range/components/charge/index.js";define("car-package/pages/ev-range/components/charge/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/objectSpread2"),t=i(require("../../../../../utils/debounce")),a=i(require("../../../../../utils/throttle")),u=i(require("../../helper/inputQueue"));function i(e){return e&&e.__esModule?e:{default:e}}Component({properties:{charge:{type:Object,value:{},observer:function(t){this.setData(e({},t))}}},data:{bigtitle:"",calculatorinfo:{},poptitle:"",seasonDuration:{},seasonlist:[]},lifetimes:{attached:function(){var e=getCurrentPages();this.$page=e[e.length-1],this.inputQueue=new u.default},detached:function(){this.inputQueue=null}},methods:{explainTap:(0,t.default)((function(){var e=this.data.calculatorinfo,t=this.$page.selectComponent("#explainPopup");t&&t.showClick({content:e.tipslist})}),200),calculatorSeasonTap:(0,t.default)((function(e){var t=e.currentTarget.dataset.item;this.triggerEvent("season",t)}),200),calculatorInput:(0,a.default)((function(e){var t=this,a=e.currentTarget.dataset.type,u=e.detail.value;this.inputQueue.enqueue(u,(function(e){t.triggerEvent(a,e)}))}),200)}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/ev-range/components/charge/index.js'});require("car-package/pages/ev-range/components/charge/index.js");