$gwx56_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx56_XC_82 || [];
function gz$gwx56_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx56_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx56_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx56_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sg_member_price'])
Z([[2,'==='],[[7],[3,'memberPriceStyle']],[1,'styleLong']])
Z([3,'styleLong'])
Z([3,'https://p0.meituan.net/travelcube/e3a3478da70283e8464afca3a01f78cc9623.png'])
Z([3,'styleShort'])
Z([3,'https://p0.meituan.net/travelcube/e71d95fdf832d19ca4a3609d56f0cf303000.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx56_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx56_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx56_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx56_XC_82=true;
var x=['./shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx56_XC_82_1()
var c29=_n('view')
_rz(z,c29,'class',0,e,s,gg)
var h39=_v()
_(c29,h39)
if(_oz(z,1,e,s,gg)){h39.wxVkey=1
var o49=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(h39,o49)
}
else{h39.wxVkey=2
var c59=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(h39,c59)
}
h39.wxXCkey=1
h39.wxXCkey=3
h39.wxXCkey=3
_(r,c29)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx56_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx56_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.wxml'] = [$gwx56_XC_82, './shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.wxml'];else __wxAppCode__['shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.wxml'] = $gwx56_XC_82( './shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.wxml' );
	;__wxRoute = "shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index";__wxRouteBegin = true;__wxAppCurrentFile__="shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.js";define("shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{price:{type:String,value:""},memberPriceStyle:{type:String,value:"styleShort"}}});
},{isPage:false,isComponent:true,currentFile:'shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.js'});require("shangou/npm/@sgfe/shangou_wxapp_components/dist/components/FlashMemberPrice/index.js");