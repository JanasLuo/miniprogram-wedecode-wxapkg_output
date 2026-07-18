$gwx_XC_85=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_85 || [];
function gz$gwx_XC_85_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_85_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'coach_list__item '],[[7],[3,'theme']]])
Z([3,'list__item-picture'])
Z([3,'image'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'item']],[3,'coachImg']])
Z([3,'/miniprogram/activity/buyTenGiveOne/hot-tag.webp'])
Z([[6],[[7],[3,'item']],[3,'displayText']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_85_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_85_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_85=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_85=true;
var x=['./pages/activity/buyTenGiveOne/components/coachItem/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_85_1()
var o6T=_n('view')
_rz(z,o6T,'class',0,e,s,gg)
var o8T=_n('view')
_rz(z,o8T,'class',1,e,s,gg)
var f9T=_mz(z,'oss-image',['class',2,'mode',1,'url',2],[],e,s,gg)
_(o8T,f9T)
var c0T=_n('oss-image')
_rz(z,c0T,'url',5,e,s,gg)
_(o8T,c0T)
_(o6T,o8T)
var x7T=_v()
_(o6T,x7T)
if(_oz(z,6,e,s,gg)){x7T.wxVkey=1
}
x7T.wxXCkey=1
_(r,o6T)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_85";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_85();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/components/coachItem/index.wxml'] = [$gwx_XC_85, './pages/activity/buyTenGiveOne/components/coachItem/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/components/coachItem/index.wxml'] = $gwx_XC_85( './pages/activity/buyTenGiveOne/components/coachItem/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/components/coachItem/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/components/coachItem/index.js";define("pages/activity/buyTenGiveOne/components/coachItem/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("@/config/env").OSS_URL;Component({properties:{item:{type:Object,value:{}},isWelfare:{type:Boolean,value:!1},theme:{type:String,value:""}},data:{ossUrl:e},methods:{}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/components/coachItem/index.js'});require("pages/activity/buyTenGiveOne/components/coachItem/index.js");