$gwx_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_88 || [];
function gz$gwx_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'itemList']])
Z([3,'index'])
Z([3,'itemChannel'])
Z([[2,'?:'],[[2,'!=='],[[7],[3,'status']],[1,'search']],[1,'club-item'],[1,'club-search-item']])
Z([[7],[3,'item']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'logo']],[[6],[[7],[3,'item']],[3,'bbsImage']]])
Z([[2,'!=='],[[7],[3,'status']],[1,'search']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_88=true;
var x=['./pages/club/component/club-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_88_1()
var xYU=_v()
_(r,xYU)
var oZU=function(c2U,f1U,h3U,gg){
var c5U=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],c2U,f1U,gg)
var o6U=_v()
_(c5U,o6U)
if(_oz(z,5,c2U,f1U,gg)){o6U.wxVkey=1
}
var l7U=_v()
_(c5U,l7U)
if(_oz(z,6,c2U,f1U,gg)){l7U.wxVkey=1
}
o6U.wxXCkey=1
l7U.wxXCkey=1
_(h3U,c5U)
return h3U
}
xYU.wxXCkey=2
_2z(z,0,oZU,e,s,gg,xYU,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/club-item/index.wxml'] = [$gwx_XC_88, './pages/club/component/club-item/index.wxml'];else __wxAppCode__['pages/club/component/club-item/index.wxml'] = $gwx_XC_88( './pages/club/component/club-item/index.wxml' );
	;__wxRoute = "pages/club/component/club-item/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/club/component/club-item/index.js";define("pages/club/component/club-item/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{itemList:{type:Array,value:[]},status:{type:String,value:""}},data:{},methods:{itemChannel:function(t){var e=t.currentTarget.dataset.item;this.triggerEvent("channelItem",e)}}});
},{isPage:false,isComponent:true,currentFile:'pages/club/component/club-item/index.js'});require("pages/club/component/club-item/index.js");