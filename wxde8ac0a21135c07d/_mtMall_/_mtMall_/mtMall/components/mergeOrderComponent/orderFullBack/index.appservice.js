$gwx96_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_53 || [];
function gz$gwx96_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'display']])
Z([3,'closeFullBack'])
Z([3,'full-giveBack-tips'])
Z([3,'icon'])
Z([[6],[[6],[[7],[3,'marketAreaData']],[3,'firstOrderFullBackInfo']],[3,'redBagUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_53=true;
var x=['./mtMall/components/mergeOrderComponent/orderFullBack/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_53_1()
var cV1=_v()
_(r,cV1)
if(_oz(z,0,e,s,gg)){cV1.wxVkey=1
var hW1=_mz(z,'view',['catch:tap',1,'class',1],[],e,s,gg)
var oX1=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(hW1,oX1)
_(cV1,hW1)
}
cV1.wxXCkey=1
cV1.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/mergeOrderComponent/orderFullBack/index.wxml'] = [$gwx96_XC_53, './mtMall/components/mergeOrderComponent/orderFullBack/index.wxml'];else __wxAppCode__['mtMall/components/mergeOrderComponent/orderFullBack/index.wxml'] = $gwx96_XC_53( './mtMall/components/mergeOrderComponent/orderFullBack/index.wxml' );
	;__wxRoute = "mtMall/components/mergeOrderComponent/orderFullBack/index";__wxRouteBegin = true;__wxAppCurrentFile__="mtMall/components/mergeOrderComponent/orderFullBack/index.js";define("mtMall/components/mergeOrderComponent/orderFullBack/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{marketAreaData:{type:Object,value:{},observer:"handleMarketArea"},billInfoData:{type:Object,value:{}}},data:{display:!1},methods:{handleMarketArea:function(a){var e,t,l=null!==(e=null==a||null===(t=a.firstOrderFullBackInfo)||void 0===t?void 0:t.displayFlag)&&void 0!==e&&e;this.setData({display:l})},closeFullBack:function(){this.setData({display:!1}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'mtMall/components/mergeOrderComponent/orderFullBack/index.js'});require("mtMall/components/mergeOrderComponent/orderFullBack/index.js");