$gwx45_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_59 || [];
function gz$gwx45_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'autoFix'])
Z([3,'blur'])
Z([3,'change'])
Z([3,'focus'])
Z([3,'minus'])
Z([3,'plus'])
Z([[7],[3,'cursorSpacing']])
Z([[7],[3,'desc']])
Z([[7],[3,'disableMinus']])
Z([[7],[3,'disablePlus']])
Z([[7],[3,'disabled']])
Z([[7],[3,'extendFunc']])
Z([[7],[3,'label']])
Z([[7],[3,'labelStyle']])
Z([[7],[3,'max']])
Z([[7],[3,'min']])
Z([[7],[3,'required']])
Z([[7],[3,'tooltip']])
Z([[7],[3,'value']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_59=true;
var x=['./youxuan-sub-2/4580.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_59_1()
var o8X=_mz(z,'aecd',['bind:autoFix',0,'catch:blur',1,'catch:change',1,'catch:focus',2,'catch:minus',3,'catch:plus',4,'cursorSpacing',5,'desc',6,'disableMinus',7,'disablePlus',8,'disabled',9,'extendFunc',10,'label',11,'labelStyle',12,'max',13,'min',14,'required',15,'tooltip',16,'value',17],[],e,s,gg)
_(r,o8X)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/4580.wxml'] = [$gwx45_XC_59, './youxuan-sub-2/4580.wxml'];else __wxAppCode__['youxuan-sub-2/4580.wxml'] = $gwx45_XC_59( './youxuan-sub-2/4580.wxml' );
	;__wxRoute = "youxuan-sub-2/4580";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/4580.js";define("youxuan-sub-2/4580.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=e().yx_req("./1838.js"),r=require("./24f9.js"),u=i(require("./22a1.js"));e().yx_req("./b8a1.js")(t),(0,r.defineComponent)((0,u.default)({properties:{label:{type:String,value:"退款数量"},labelStyle:String,required:{type:Boolean,value:!1},desc:{type:String,value:""},max:{type:Number,value:Number.MAX_SAFE_INTEGER},min:{type:Number,value:1},value:{type:Number},disabled:{type:Boolean,value:!1},disablePlus:Boolean,disableMinus:Boolean,tooltip:{type:String,value:"您有几件商品需要退款?"},cursorSpacing:{type:Number,value:0}},methods:{change:function(e){this.triggerEvent("change",e.detail)},minus:function(e){this.triggerEvent("minus",e.detail)},plus:function(e){this.triggerEvent("plus",e.detail)},focus:function(e){this.triggerEvent("focus",e.detail)},blur:function(e){this.triggerEvent("blur",e.detail)},autoFix:function(e){this.triggerEvent("autoFix",e.detail)}}}));
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/4580.js'});require("youxuan-sub-2/4580.js");