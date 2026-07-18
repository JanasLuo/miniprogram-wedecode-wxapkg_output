$gwx34_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_63 || [];
function gz$gwx34_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'content-hotel-title-container'])
Z([3,'content-hotel-title-box'])
Z([[6],[[7],[3,'poiInfo']],[3,'roomNo']])
Z(z[2])
Z([3,'right-arrow'])
Z([3,'https://p0.meituan.net/travelcube/f2fe3983f3cd86611f1e2bcf454c417d383.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_63=true;
var x=['./hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_63_1()
var c4Z=_n('view')
_rz(z,c4Z,'class',0,e,s,gg)
var h5Z=_n('view')
_rz(z,h5Z,'class',1,e,s,gg)
var o6Z=_v()
_(h5Z,o6Z)
if(_oz(z,2,e,s,gg)){o6Z.wxVkey=1
var c7Z=_v()
_(o6Z,c7Z)
if(_oz(z,3,e,s,gg)){c7Z.wxVkey=1
}
c7Z.wxXCkey=1
}
else{o6Z.wxVkey=2
}
o6Z.wxXCkey=1
_(c4Z,h5Z)
var o8Z=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(c4Z,o8Z)
_(r,c4Z)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.wxml'] = [$gwx34_XC_63, './hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.wxml'];else __wxAppCode__['hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.wxml'] = $gwx34_XC_63( './hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.wxml' );
	;__wxRoute = "hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.js";define("hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{poiInfo:{type:Object,value:{poiName:"麗枫酒店(朝阳望京店）",roomNo:void 0,welcomeInfo:""}}},data:{poiWelcomeWords:"欢迎入住，本店竭诚为您服务"},methods:{clickGoToMyOrder:function(){this.triggerEvent("clickGoToMyOrder")}}});
},{isPage:false,isComponent:true,currentFile:'hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.js'});require("hotel-roomService/pkg/customer/roomCard/components/content-hotel-title/index.js");