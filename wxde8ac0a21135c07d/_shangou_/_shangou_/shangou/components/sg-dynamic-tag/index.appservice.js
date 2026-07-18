$gwx56_XC_56=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_56 || [];
function gz$gwx56_XC_56_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_56_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_56_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_56_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_56_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_56_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_56=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_56=true;
var x=['./shangou/components/sg-dynamic-tag/index.wxml','./templates/sg-dynamic-tag-template/index-component.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_56_1()
var tU2=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
tU2.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_56";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_56();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/components/sg-dynamic-tag/index.wxml'] = [$gwx56_XC_56, './shangou/components/sg-dynamic-tag/index.wxml'];else __wxAppCode__['shangou/components/sg-dynamic-tag/index.wxml'] = $gwx56_XC_56( './shangou/components/sg-dynamic-tag/index.wxml' );
	;__wxRoute = "shangou/components/sg-dynamic-tag/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/components/sg-dynamic-tag/index.js";define("shangou/components/sg-dynamic-tag/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/interopRequireDefault").default,e=require("../../../@babel/runtime/helpers/objectSpread2"),t=(a(require("../../app.js")),a(require("./templates/sg-dynamic-tag-template/index.js")));Component({properties:{dynamicTags:{type:Array,default:[],observer:function(a){a&&a.length&&this.setPoiListData(a)}},spuData:{type:Object},spuIndex:{type:Number},source:{type:String,default:"mp"},singleLine:{type:Boolean,default:!0},actvsExpand:{type:Boolean,default:!1,observer:function(a){a&&a.length&&this.setData({"item.data.dynamicData.actvsExpand":a})}},extra:{type:String},containerWidth:{type:String},showArrow:{type:Boolean,default:!1}},data:{item:{data:{dynamicData:{actvsExpand:!1,labelInfoModify:[],arraySecond:[]}}}},methods:e(e({},t.default),{},{setPoiListData:function(a){var e="wx"!==this.properties.source&&this.properties.singleLine,i="wx"!==this.properties.source&&this.properties.actvsExpand,r=t.default.setPoiListData(a,e,i,+this.properties.containerWidth);this.setData({"item.data.dynamicData.labelInfoModify":r.labelInfoModify,"item.data.dynamicData.arraySecond":r.arraySecond,"item.data.dynamicData.showInMoreThanOneLine":r.showInMoreThanOneLine,"item.data.dynamicData.calbysys":r.calbysys,"item.data.dynamicData.wrapStyle":r.wrapStyle,"item.data.dynamicData.actvsExpand":i,"item.data.dynamicData.showArrow":this.properties.showArrow})}})});
},{isPage:false,isComponent:true,currentFile:'shangou/components/sg-dynamic-tag/index.js'});require("shangou/components/sg-dynamic-tag/index.js");