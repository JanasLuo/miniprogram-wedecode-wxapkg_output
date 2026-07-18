$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'coach-info'])
Z([[6],[[7],[3,'profile']],[3,'playerLevel']])
Z([3,'widthFix'])
Z([a,[3,'/miniprogram/athlete-level-'],z[1],[3,'.png']])
Z([[6],[[7],[3,'profile']],[3,'coachLabels']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z(z[6])
Z([[6],[[7],[3,'profile']],[3,'distance']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./components/CoachItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var fYB=_n('view')
_rz(z,fYB,'class',0,e,s,gg)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,1,e,s,gg)){cZB.wxVkey=1
var o2B=_mz(z,'oss-image',['mode',2,'url',1],[],e,s,gg)
_(cZB,o2B)
}
var c3B=_v()
_(fYB,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_v()
_(t7B,b9B)
if(_oz(z,6,a6B,l5B,gg)){b9B.wxVkey=1
var o0B=_n('oss-image')
_rz(z,o0B,'url',7,a6B,l5B,gg)
_(b9B,o0B)
}
b9B.wxXCkey=1
b9B.wxXCkey=3
return t7B
}
c3B.wxXCkey=4
_2z(z,4,o4B,e,s,gg,c3B,'item','index','index')
var h1B=_v()
_(fYB,h1B)
if(_oz(z,8,e,s,gg)){h1B.wxVkey=1
}
cZB.wxXCkey=1
cZB.wxXCkey=3
h1B.wxXCkey=1
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/CoachItem/index.wxml'] = [$gwx_XC_7, './components/CoachItem/index.wxml'];else __wxAppCode__['components/CoachItem/index.wxml'] = $gwx_XC_7( './components/CoachItem/index.wxml' );
	;__wxRoute = "components/CoachItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/CoachItem/index.js";define("components/CoachItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("@/utils/common.js"),a=require("miniprogram-computed").behavior;Component({behaviors:[a],options:{styleIsolation:"apply-shared"},properties:{profile:Object},data:{defaultImageUrl:"/applet/default-img.png",imageSize:"image/interlace,1/format,jpg/quality,q_50"},computed:{coachCover:function(a){return a.profile.coachImage?(0,e.ossImageUrl)(a.profile.coachImage,a.imageSize):(0,e.ossImageUrl)(a.defaultImageUrl)}},methods:{}});
},{isPage:false,isComponent:true,currentFile:'components/CoachItem/index.js'});require("components/CoachItem/index.js");