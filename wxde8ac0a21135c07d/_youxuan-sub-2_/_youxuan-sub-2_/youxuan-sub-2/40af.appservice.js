$gwx45_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_54 || [];
function gz$gwx45_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'guidance-wrapper '],[[2,'||'],[[7],[3,'customClass']],[1,'']]])
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'tipContent']]])
Z([3,'guidance-tip'])
Z([3,'tip-arrow'])
Z([3,'https://p0.meituan.net/mpe/ab3d19acad973dad1858965e5e88c795615.png'])
Z([3,'tip-guard'])
Z([[2,'||'],[[7],[3,'tipIcon']],[1,'https://p0.meituan.net/mpe/cfeacace3ee28cdc94337e2ea517460c2089.png']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_54=true;
var x=['./youxuan-sub-2/40af.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_54_1()
var c3W=_n('view')
_rz(z,c3W,'class',0,e,s,gg)
var l5W=_n('slot')
_(c3W,l5W)
var o4W=_v()
_(c3W,o4W)
if(_oz(z,1,e,s,gg)){o4W.wxVkey=1
var a6W=_n('view')
_rz(z,a6W,'class',2,e,s,gg)
var t7W=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(a6W,t7W)
var e8W=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(a6W,e8W)
_(o4W,a6W)
}
o4W.wxXCkey=1
o4W.wxXCkey=3
_(r,c3W)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/40af.wxml'] = [$gwx45_XC_54, './youxuan-sub-2/40af.wxml'];else __wxAppCode__['youxuan-sub-2/40af.wxml'] = $gwx45_XC_54( './youxuan-sub-2/40af.wxml' );
	;__wxRoute = "youxuan-sub-2/40af";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/40af.js";define("youxuan-sub-2/40af.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,i=require("./24f9.js");e().yx_req("./b8a1.js")(t),e(),(0,i.defineComponent)(new function(){this.properties={tipIcon:{type:String,value:""},tipContent:{type:String,value:""},show:{type:Boolean,value:!1},customClass:{type:String,value:""}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/40af.js'});require("youxuan-sub-2/40af.js");