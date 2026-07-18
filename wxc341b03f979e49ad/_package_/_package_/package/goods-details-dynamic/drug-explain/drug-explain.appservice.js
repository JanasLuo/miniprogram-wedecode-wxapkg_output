$gwx1_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_14 || [];
function gz$gwx1_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content-wrapper'])
Z([[7],[3,'showTags']])
Z([3,'groupItem'])
Z([[7],[3,'instructionInfo']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[6],[[7],[3,'groupItem']],[3,'title']],[[6],[[7],[3,'groupItem']],[3,'content']]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_14=true;
var x=['./package/goods-details-dynamic/drug-explain/drug-explain.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_14_1()
var e2H=_n('view')
_rz(z,e2H,'class',0,e,s,gg)
var b3H=_v()
_(e2H,b3H)
if(_oz(z,1,e,s,gg)){b3H.wxVkey=1
}
var o4H=_v()
_(e2H,o4H)
var x5H=function(f7H,o6H,c8H,gg){
var o0H=_v()
_(c8H,o0H)
if(_oz(z,5,f7H,o6H,gg)){o0H.wxVkey=1
}
o0H.wxXCkey=1
return c8H
}
o4H.wxXCkey=2
_2z(z,3,x5H,e,s,gg,o4H,'groupItem','index','{{index}}')
b3H.wxXCkey=1
_(r,e2H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/goods-details-dynamic/drug-explain/drug-explain.wxml'] = [$gwx1_XC_14, './package/goods-details-dynamic/drug-explain/drug-explain.wxml'];else __wxAppCode__['package/goods-details-dynamic/drug-explain/drug-explain.wxml'] = $gwx1_XC_14( './package/goods-details-dynamic/drug-explain/drug-explain.wxml' );
	;__wxRoute = "package/goods-details-dynamic/drug-explain/drug-explain";__wxRouteBegin = true;__wxAppCurrentFile__="package/goods-details-dynamic/drug-explain/drug-explain.js";define("package/goods-details-dynamic/drug-explain/drug-explain.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../npm/@sgfe/sg-replace-comp/index.js").component({properties:{instructionInfo:{type:Array,value:[]},drugTypes:{type:Array,value:[],observer:function(e){if(e&&e.length){var s=e.join(" | ");this.setData({showTags:!0,drugTypeString:s})}else this.setData({showTags:!1})}},isPrescription:{type:Boolean,value:!1}},data:{drugTypeString:"",showTags:!1},ready:function(){},methods:{}});
},{isPage:false,isComponent:true,currentFile:'package/goods-details-dynamic/drug-explain/drug-explain.js'});require("package/goods-details-dynamic/drug-explain/drug-explain.js");