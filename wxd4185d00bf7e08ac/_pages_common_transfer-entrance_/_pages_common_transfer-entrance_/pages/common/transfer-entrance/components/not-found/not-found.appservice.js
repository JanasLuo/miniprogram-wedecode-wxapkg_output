$gwx11_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_0 || [];
function gz$gwx11_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content'])
Z([3,'image'])
Z([3,'title'])
Z([3,'subtitle'])
Z([3,'button'])
Z([3,'onClickBtn'])
Z([3,'btn-default'])
Z([3,'arrow-right'])
Z([3,'#FFFFFF'])
Z([3,'caret-right'])
Z([3,'30'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_0=true;
var x=['./pages/common/transfer-entrance/components/not-found/not-found.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_0_1()
var oB=_n('view')
_rz(z,oB,'class',0,e,s,gg)
var xC=_n('slot')
_rz(z,xC,'name',1,e,s,gg)
_(oB,xC)
var oD=_n('slot')
_rz(z,oD,'name',2,e,s,gg)
_(oB,oD)
var fE=_n('slot')
_rz(z,fE,'name',3,e,s,gg)
_(oB,fE)
var cF=_n('slot')
_rz(z,cF,'name',4,e,s,gg)
_(oB,cF)
var hG=_mz(z,'view',['bind:tap',5,'class',1],[],e,s,gg)
var oH=_mz(z,'svg',['class',7,'color',1,'icon',2,'size',3],[],e,s,gg)
_(hG,oH)
_(oB,hG)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/transfer-entrance/components/not-found/not-found.wxml'] = [$gwx11_XC_0, './pages/common/transfer-entrance/components/not-found/not-found.wxml'];else __wxAppCode__['pages/common/transfer-entrance/components/not-found/not-found.wxml'] = $gwx11_XC_0( './pages/common/transfer-entrance/components/not-found/not-found.wxml' );
	;__wxRoute = "pages/common/transfer-entrance/components/not-found/not-found";__wxRouteBegin = true;__wxAppCurrentFile__="pages/common/transfer-entrance/components/not-found/not-found.js";define("pages/common/transfer-entrance/components/not-found/not-found.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../config/hosts.js");Component({options:{multipleSlots:!0},properties:{image:{type:String,value:"".concat(t.imageCDNPath,"pic-regretful.png")},title:{type:String,value:""},subtitle:{type:String,value:""},buttonText:{type:String,value:"返回首页"},zIndex:{type:Number,optionalTypes:[String],value:100}},methods:{onClickBtn:function(){this.triggerEvent("clickBtn")}}});
},{isPage:false,isComponent:true,currentFile:'pages/common/transfer-entrance/components/not-found/not-found.js'});require("pages/common/transfer-entrance/components/not-found/not-found.js");