$gwx_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_45 || [];
function gz$gwx_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onTravelServiceClick'])
Z([3,'in-travel'])
Z([3,'idx'])
Z([[6],[[6],[[6],[[7],[3,'currentCar']],[3,'cardData']],[3,'travel']],[3,'users']])
Z([3,'index'])
Z([[2,'<'],[[7],[3,'idx']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_45=true;
var x=['./modules/car/components/travel-info-card/travel-info-card.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_45_1()
var f7O=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var c8O=_v()
_(f7O,c8O)
var h9O=function(cAP,o0O,oBP,gg){
var aDP=_v()
_(oBP,aDP)
if(_oz(z,5,cAP,o0O,gg)){aDP.wxVkey=1
}
aDP.wxXCkey=1
return oBP
}
c8O.wxXCkey=2
_2z(z,3,h9O,e,s,gg,c8O,'item','idx','index')
_(r,f7O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/car/components/travel-info-card/travel-info-card.wxml'] = [$gwx_XC_45, './modules/car/components/travel-info-card/travel-info-card.wxml'];else __wxAppCode__['modules/car/components/travel-info-card/travel-info-card.wxml'] = $gwx_XC_45( './modules/car/components/travel-info-card/travel-info-card.wxml' );
	;__wxRoute = "modules/car/components/travel-info-card/travel-info-card";__wxRouteBegin = true;__wxAppCurrentFile__="modules/car/components/travel-info-card/travel-info-card.js";define("modules/car/components/travel-info-card/travel-info-card.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=getApp({allowDefault:!0}).tms.getReporter();Component({properties:{currentCar:{type:Object,value:{}}},data:{},methods:{onTravelServiceClick:function(){var e=this.data.currentCar,t=e.wecarId,a=e.channel,r=e.cardData.travel,n=void 0===r?{}:r,c=n.stravelid,o=n.passwd,l="720000"===a?"":t,i="/modules/travelmap/pages/travelmap?from=index&travelid=".concat(c,"&passwd=").concat(o,"&wecarId=").concat(l||"","&channel=").concat(a||"");wx.navigateTo({url:i}),this.report({26:"F",27:"F001",36:c})},report:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},r=this.data.currentCar,n=r.wecarId,c=r.channel;return t.report(e({4:n,11:c,32:"carDetail"},a))}},tmsAutoReport:!0,tmsReportEvents:[{name:"onTravelServiceClick",type:"bind:tap"}],tmsComponentName:"travel-info-card"});
},{isPage:false,isComponent:true,currentFile:'modules/car/components/travel-info-card/travel-info-card.js'});require("modules/car/components/travel-info-card/travel-info-card.js");