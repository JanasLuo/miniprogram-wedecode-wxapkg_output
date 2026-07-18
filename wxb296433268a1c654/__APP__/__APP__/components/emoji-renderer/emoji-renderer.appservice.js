$gwx_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_6 || [];
function gz$gwx_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lineItem'])
Z([[7],[3,'a']])
Z([3,'e'])
Z([[6],[[7],[3,'lineItem']],[3,'d']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_6=true;
var x=['./components/emoji-renderer/emoji-renderer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_6_1()
var lIC=_v()
_(r,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_v()
_(bMC,xOC)
if(_oz(z,3,eLC,tKC,gg)){xOC.wxVkey=1
var oPC=_n('slot')
_(xOC,oPC)
}
xOC.wxXCkey=1
return bMC
}
lIC.wxXCkey=2
_2z(z,1,aJC,e,s,gg,lIC,'lineItem','index','e')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/emoji-renderer/emoji-renderer.wxml'] = [$gwx_XC_6, './components/emoji-renderer/emoji-renderer.wxml'];else __wxAppCode__['components/emoji-renderer/emoji-renderer.wxml'] = $gwx_XC_6( './components/emoji-renderer/emoji-renderer.wxml' );
	;__wxRoute = "components/emoji-renderer/emoji-renderer";__wxRouteBegin = true;__wxAppCurrentFile__="components/emoji-renderer/emoji-renderer.js";define("components/emoji-renderer/emoji-renderer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),t=require("../../B26897A0C2DFB9CFD40EFFA786590F17.js"),n=require("../../489B2277C2DFB9CF2EFD4A7072690F17.js"),i=require("../../264D6CB6C2DFB9CF402B04B1973B0F17.js");require("../../99FE7201C2DFB9CFFF981A060E6A0F17.js"),require("../../7B27A596C2DFB9CF1D41CD91088A0F17.js"),require("../../15E78140C2DFB9CF7381E94786D90F17.js"),require("../../6F5D0DF5C2DFB9CF093B65F2C0AC0F17.js"),require("../../4645BC91C2DFB9CF2023D496B68B0F17.js"),require("../../A98E02C4C2DFB9CFCFE86AC3BF1A0F17.js"),require("../../B13AFDA7C2DFB9CFD75C95A031F90F17.js");var s=t.defineComponent({__name:"emoji-renderer",props:{text:{}},setup:function(s){i.useRedMojiStore();var o=t.ref([]),u=s;return t.watch((function(){return u.text}),function(){var t=r(e().mark((function r(t){return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.t0=t,!e.t0){e.next=5;break}return e.next=4,n.formatContent(t);case 4:o.value=e.sent;case 5:case"end":return e.stop()}}),r)})));return function(e){return t.apply(this,arguments)}}(),{immediate:!0}),function(e,r){return{a:t.f(t.unref(o),(function(e,r,n){return t.e({a:Array.isArray(e)},Array.isArray(e)?{b:t.f(e,(function(e,r,n){return t.e({a:"img"===e.type},"img"===e.type?{b:e.src,c:t.s(e.style),d:e.alt}:{e:t.t(e.val)},{f:r})}))}:{c:t.t(e)},{d:r===t.unref(o).length-1},(t.unref(o).length,{}),{e:r})}))}}}}),o=t._export_sfc(s,[["__scopeId","data-v-38b23391"]]);wx.createComponent(o);
},{isPage:false,isComponent:true,currentFile:'components/emoji-renderer/emoji-renderer.js'});require("components/emoji-renderer/emoji-renderer.js");