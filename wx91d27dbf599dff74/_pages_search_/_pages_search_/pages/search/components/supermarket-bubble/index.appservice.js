$gwx29_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_21 || [];
function gz$gwx29_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onSkip'])
Z([a,[3,'supermarket-bubble '],[[2,'?:'],[[7],[3,'openSilverHair']],[1,'supermarket-bubble-silverhair'],[1,'']]])
Z([[6],[[7],[3,'conponInfo']],[3,'displayText']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_21=true;
var x=['./pages/search/components/supermarket-bubble/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_21_1()
var t5K=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var e6K=_v()
_(t5K,e6K)
if(_oz(z,2,e,s,gg)){e6K.wxVkey=1
}
e6K.wxXCkey=1
_(r,t5K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/supermarket-bubble/index.wxml'] = [$gwx29_XC_21, './pages/search/components/supermarket-bubble/index.wxml'];else __wxAppCode__['pages/search/components/supermarket-bubble/index.wxml'] = $gwx29_XC_21( './pages/search/components/supermarket-bubble/index.wxml' );
	;__wxRoute = "pages/search/components/supermarket-bubble/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/search/components/supermarket-bubble/index.js";define("pages/search/components/supermarket-bubble/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../common/wqvue/indexv1.2"),r=require("../../list/managers/report.manager.js"),o=require("../../common/js/base"),t={props:{conponInfo:{type:Object,default:{}},openSilverHair:{type:Boolean,value:!1}},methods:{onClose:function(){this.$emit("close-supermarket",!0)},onSkip:function(){var e=this.conponInfo;e.url&&((0,r.reportClick)("W_jdgwxcx_searchresult_ThreeOrdFloorClick",{},{eparam:e.recomInfo,pageId:"W_jdgwxcx_searchresult_views"}),(0,o.xgoto)({xcx:{url:e.url},h5:e.url}))}},mounted:function(){var e=this,o=this.conponInfo;o&&Object.values(o).length&&(0,r.reportExposure)("W_jdgwxcx_searchresult_ThreeOrdFloorExpo",{},{eparam:o.recomInfo,pageId:"W_jdgwxcx_searchresult_views"}),setTimeout(function(){e.$emit("close-supermarket",!0)},5e3)},created:function(){}};new e.WqComponent(t,"supermarket-bubble");
},{isPage:false,isComponent:true,currentFile:'pages/search/components/supermarket-bubble/index.js'});require("pages/search/components/supermarket-bubble/index.js");