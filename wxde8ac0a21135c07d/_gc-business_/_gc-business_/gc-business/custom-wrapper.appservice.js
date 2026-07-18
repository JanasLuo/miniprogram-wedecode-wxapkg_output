$gwx81_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx81_XC_1 || [];
function gz$gwx81_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx81_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx81_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx81_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'i']],[3,'cn']])
Z([3,'sid'])
Z([[9],[[8],'i',[[7],[3,'item']]],[[8],'l',[[7],[3,'l']]]])
Z([3,'tmpl_0_container'])
})(__WXML_GLOBAL__.ops_cached.$gwx81_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx81_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx81_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx81_XC_1=true;
var x=['./gc-business/custom-wrapper.wxml','base~mrnhomepage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx81_XC_1_1()
var cI=e_[x[0]].i
_ai(cI,x[1],e_,x[0],1,1)
var oJ=_v()
_(r,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
var xQ=_oz(z,3,tM,aL,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,2,tM,aL,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],1,90)
return eN
}
oJ.wxXCkey=2
_2z(z,0,lK,e,s,gg,oJ,'item','index','sid')
cI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx81_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx81_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gc-business/custom-wrapper.wxml'] = [$gwx81_XC_1, './gc-business/custom-wrapper.wxml'];else __wxAppCode__['gc-business/custom-wrapper.wxml'] = $gwx81_XC_1( './gc-business/custom-wrapper.wxml' );
	;__wxRoute = "gc-business/custom-wrapper";__wxRouteBegin = true;__wxAppCurrentFile__="gc-business/custom-wrapper.js";define("gc-business/custom-wrapper.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("gnc");Component({properties:{i:{type:Object,value:{nn:"custom-wrapper"}},l:{type:String,value:""}},options:{addGlobalClass:!0,virtualHost:!0},lifetimes:{attached:function(){var n=this;if(e.mc_one_base_runtime){var t,i;this._eventHandler=null===(t=e.mc_one_base_runtime)||void 0===t?void 0:t.eventHandler;var a,o,l=null===(i=this.data.i)||void 0===i?void 0:i.sid;"string"==typeof l&&(null===(a=e.mc_one_base_runtime)||void 0===a||null===(o=a.customWrapperCache)||void 0===o||o.set(l,this))}else getApp().loadSubPackage("mc-one-base").then((function(){var t,i;require("../mc-one-base/one-mini-sdk/one-mini-sdk.js"),n._eventHandler=null===(t=e.mc_one_base_runtime)||void 0===t?void 0:t.eventHandler;var a,o,l=null===(i=n.data.i)||void 0===i?void 0:i.sid;"string"==typeof l&&(null===(a=e.mc_one_base_runtime)||void 0===a||null===(o=a.customWrapperCache)||void 0===o||o.set(l,n))}))},detached:function(){var n,t,i=null===(n=this.data.i)||void 0===n?void 0:n.sid;"string"==typeof i&&(null===(t=e.mc_one_base_runtime)||void 0===t||t.customWrapperCache.delete(i))}},methods:{eh:function(){for(var e,n,t=arguments.length,i=new Array(t),a=0;a<t;a++)i[a]=arguments[a];null===(n=this._eventHandler)||void 0===n||(e=n).call.apply(e,[this].concat(i))}}});
},{isPage:false,isComponent:true,currentFile:'gc-business/custom-wrapper.js'});require("gc-business/custom-wrapper.js");