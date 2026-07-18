$gwx9_XC_80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_80 || [];
function gz$gwx9_XC_80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_80_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_80_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'sugarbean']])
Z([3,'index'])
Z([3,'sugerTapClick'])
Z([a,[3,'sugarbean__item sugarbean__'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'key']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'key']],[1,'koubei']])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_80_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_80_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_80=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_80=true;
var x=['./car-package/pages/series/components/sugarbean/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_80_1()
var bI2=_v()
_(r,bI2)
var oJ2=function(oL2,xK2,fM2,gg){
var hO2=_mz(z,'view',['bindtap',2,'class',1,'data-key',2],[],oL2,xK2,gg)
var oP2=_v()
_(hO2,oP2)
if(_oz(z,5,oL2,xK2,gg)){oP2.wxVkey=1
}
oP2.wxXCkey=1
_(fM2,hO2)
return fM2
}
bI2.wxXCkey=2
_2z(z,0,oJ2,e,s,gg,bI2,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/series/components/sugarbean/index.wxml'] = [$gwx9_XC_80, './car-package/pages/series/components/sugarbean/index.wxml'];else __wxAppCode__['car-package/pages/series/components/sugarbean/index.wxml'] = $gwx9_XC_80( './car-package/pages/series/components/sugarbean/index.wxml' );
	;__wxRoute = "car-package/pages/series/components/sugarbean/index";__wxRouteBegin = true;__wxAppCurrentFile__="car-package/pages/series/components/sugarbean/index.js";define("car-package/pages/series/components/sugarbean/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{sugarbean:{type:Array,observer:function(t){t.forEach((function(t){"暂无"==t.value&&(t.note="")})),this.setData({sugarbean:t})}}},data:{},methods:{sugerTapClick:function(t){var e=t.currentTarget.dataset.key;this.triggerEvent("click",e)}}});
},{isPage:false,isComponent:true,currentFile:'car-package/pages/series/components/sugarbean/index.js'});require("car-package/pages/series/components/sugarbean/index.js");