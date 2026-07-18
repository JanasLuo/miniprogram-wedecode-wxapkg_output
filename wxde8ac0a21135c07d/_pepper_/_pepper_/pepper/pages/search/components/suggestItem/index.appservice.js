$gwx46_XC_136=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_136 || [];
function gz$gwx46_XC_136_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onActivated'])
Z([3,'onSuggestItemTap'])
Z([a,[3,'suggest-item-word br1_top '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[1,0]],[1,'no-border'],[1,'']]])
Z([3,'suggest-text'])
Z([3,'#ccc'])
Z([3,'26'])
Z([3,'searchsmall'])
Z([3,'#696969'])
Z([3,'20'])
Z([3,'arrow-right'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_136_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_136=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_136=true;
var x=['./pepper/pages/search/components/suggestItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_136_1()
var oRMC=_n('mp-dom-exposure')
_rz(z,oRMC,'bindonActived',0,e,s,gg)
var fSMC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var cTMC=_n('view')
_rz(z,cTMC,'class',3,e,s,gg)
var hUMC=_mz(z,'mpIcon',['color',4,'size',1,'type',2],[],e,s,gg)
_(cTMC,hUMC)
var oVMC=_mz(z,'mpIcon',['color',7,'size',1,'type',2],[],e,s,gg)
_(cTMC,oVMC)
_(fSMC,cTMC)
_(oRMC,fSMC)
_(r,oRMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_136";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_136();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/search/components/suggestItem/index.wxml'] = [$gwx46_XC_136, './pepper/pages/search/components/suggestItem/index.wxml'];else __wxAppCode__['pepper/pages/search/components/suggestItem/index.wxml'] = $gwx46_XC_136( './pepper/pages/search/components/suggestItem/index.wxml' );
	;__wxRoute = "pepper/pages/search/components/suggestItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/search/components/suggestItem/index.js";define("pepper/pages/search/components/suggestItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../model/search");Component({properties:{info:{type:Object,value:null},index:{type:Number,value:0}},data:{type:e.SearchType.query},methods:{onSuggestItemTap:function(){var e=this.properties,t=e.info,i=e.index;this.triggerEvent("onSuggestItemTap",{info:t,index:i,type:"suggestItem"})},onActivated:function(){var e=this.properties,t=e.info,i=e.index;this.triggerEvent("onActivated",{info:t,index:i,type:"suggestItem"})}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/search/components/suggestItem/index.js'});require("pepper/pages/search/components/suggestItem/index.js");