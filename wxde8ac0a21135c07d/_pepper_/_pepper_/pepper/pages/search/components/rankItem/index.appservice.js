$gwx46_XC_133=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_133 || [];
function gz$gwx46_XC_133_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_133_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_133_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_133_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onActivated'])
Z([3,'goRankPage'])
Z([3,'suggest'])
Z([3,'#696969'])
Z([3,'20'])
Z([3,'arrow-right'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_133_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_133_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_133=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_133=true;
var x=['./pepper/pages/search/components/rankItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_133_1()
var fMLC=_n('mp-dom-exposure')
_rz(z,fMLC,'bindonActived',0,e,s,gg)
var cNLC=_mz(z,'view',['bind:tap',1,'class',1],[],e,s,gg)
var hOLC=_mz(z,'mpIcon',['color',3,'size',1,'type',2],[],e,s,gg)
_(cNLC,hOLC)
_(fMLC,cNLC)
_(r,fMLC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_133";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_133();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/search/components/rankItem/index.wxml'] = [$gwx46_XC_133, './pepper/pages/search/components/rankItem/index.wxml'];else __wxAppCode__['pepper/pages/search/components/rankItem/index.wxml'] = $gwx46_XC_133( './pepper/pages/search/components/rankItem/index.wxml' );
	;__wxRoute = "pepper/pages/search/components/rankItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/search/components/rankItem/index.js";define("pepper/pages/search/components/rankItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/interopRequireWildcard").default,r=require("../../../../router/const"),a=require("../../../../utils/path"),t=e(require("../../../../services/statistics/lx/search")),o=require("../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("pepper",{privacyMode:!0});Component({properties:{info:{type:Object,value:{}},keyword:{type:String,value:""}},data:{},attached:function(){},methods:{goRankPage:function(){var e,i,n=this.properties.info,s={rankType:null===(e=null==n?void 0:n.rank)||void 0===e?void 0:e.rankType,rankCategory:null===(i=null==n?void 0:n.rank)||void 0===i?void 0:i.rankCategory},d=this.getData();t.default.commonReport(null===t.searchIds||void 0===t.searchIds?void 0:t.searchIds.consumerRankingMC,{data:d}),o.navigateTo({url:(0,a.getUrlParams)(r.Routes.consumerRankPage,s)})},onActivated:function(){var e=this.getData();t.default.commonReport(null===t.searchIds||void 0===t.searchIds?void 0:t.searchIds.consumerRankingMV,{data:e})},getData:function(){var e,r=this.properties,a=r.info,t=r.keyword;return console.log(a,"getData"),{board_name:(null===(e=null==a?void 0:a.rank)||void 0===e?void 0:e.text)||-999,keyword:t||-999,sug_type:2}}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/search/components/rankItem/index.js'});require("pepper/pages/search/components/rankItem/index.js");