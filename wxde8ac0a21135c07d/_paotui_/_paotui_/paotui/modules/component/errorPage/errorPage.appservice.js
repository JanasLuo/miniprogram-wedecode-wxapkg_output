$gwx102_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx102_XC_15 || [];
function gz$gwx102_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx102_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx102_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx102_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'error']],[3,'show']])
Z([3,'error-content'])
Z([3,'error-img'])
Z([3,'aspectFit'])
Z([[6],[[7],[3,'error']],[3,'imgSrc']])
Z([[6],[[7],[3,'error']],[3,'showBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx102_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx102_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx102_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx102_XC_15=true;
var x=['./paotui/modules/component/errorPage/errorPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx102_XC_15_1()
var oDH=_v()
_(r,oDH)
if(_oz(z,0,e,s,gg)){oDH.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',1,e,s,gg)
var hGH=_mz(z,'image',['class',2,'mode',1,'src',2],[],e,s,gg)
_(fEH,hGH)
var cFH=_v()
_(fEH,cFH)
if(_oz(z,5,e,s,gg)){cFH.wxVkey=1
}
cFH.wxXCkey=1
_(oDH,fEH)
}
oDH.wxXCkey=1
oDH.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx102_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx102_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['paotui/modules/component/errorPage/errorPage.wxml'] = [$gwx102_XC_15, './paotui/modules/component/errorPage/errorPage.wxml'];else __wxAppCode__['paotui/modules/component/errorPage/errorPage.wxml'] = $gwx102_XC_15( './paotui/modules/component/errorPage/errorPage.wxml' );
	;__wxRoute = "paotui/modules/component/errorPage/errorPage";__wxRouteBegin = true;__wxAppCurrentFile__="paotui/modules/component/errorPage/errorPage.js";define("paotui/modules/component/errorPage/errorPage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(0,(0,require("../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../customComponent.js")).default)({properties:{error:{type:Object,value:null}},ready:function(){},data:{loading:!1},methods:{clickBtn:function(){this.triggerEvent("clickerrorpagebtn")}}});
},{isPage:false,isComponent:true,currentFile:'paotui/modules/component/errorPage/errorPage.js'});require("paotui/modules/component/errorPage/errorPage.js");