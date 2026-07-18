$gwx34_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_46 || [];
function gz$gwx34_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'jump'])
Z([3,'shelves'])
Z([[6],[[7],[3,'info']],[3,'spuId']])
Z([3,'scaleToFill'])
Z([[6],[[7],[3,'info']],[3,'imgUrl']])
Z([[6],[[7],[3,'info']],[3,'saleVolumeUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_46=true;
var x=['./hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_46_1()
var bYS=_mz(z,'view',['catchtap',0,'class',1,'data-spuid',1],[],e,s,gg)
var x1S=_mz(z,'image',['mode',3,'src',1],[],e,s,gg)
_(bYS,x1S)
var oZS=_v()
_(bYS,oZS)
if(_oz(z,5,e,s,gg)){oZS.wxVkey=1
}
oZS.wxXCkey=1
_(r,bYS)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.wxml'] = [$gwx34_XC_46, './hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.wxml'];else __wxAppCode__['hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.wxml'] = $gwx34_XC_46( './hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.wxml' );
	;__wxRoute = "hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.js";define("hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{info:{type:Object,value:{}},index:{type:Number,value:0}},methods:{jump:function(){var e=this.data.index||0,o=this.data.info||{},t=o.mboxCouponId,i=void 0===t?"":t,n=o.spuId,d=void 0===n?"":n;this.triggerEvent("navigateToSuperGroup",{spuId:d,mboxCouponId:i,index:e})}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.js'});require("hotel-roomService/pages/superGroup/components/otherRecommended/components/shelves/index.js");