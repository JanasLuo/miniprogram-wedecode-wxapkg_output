$gwx36_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx36_XC_1 || [];
function gz$gwx36_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'config']],[3,'children']])
Z([3,'index'])
Z([[9],[[9],[[9],[[9],[[9],[[8],'c',[[7],[3,'item']]],[[8],'mode',[1,'self']]],[[8],'l',[1,0]]],[[8],'visualListenActive',[[7],[3,'visualListenActive']]]],[[8],'isFix',[[7],[3,'isFix']]]],[[8],'idBox',[[7],[3,'idBox']]]])
Z([3,'rc0'])
})(__WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx36_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx36_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx36_XC_1=true;
var x=['./pages/visual/core/_coreindex.wxml','./_core.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx36_XC_1_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,43)
var cI=_v()
_(r,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_v()
_(tM,bO)
var oP=_oz(z,3,aL,lK,gg)
var xQ=_gd(x[0],oP,e_,d_)
if(xQ){
var oR=_1z(z,2,aL,lK,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[0],1,228)
return tM
}
cI.wxXCkey=2
_2z(z,0,oJ,e,s,gg,cI,'item','index','index')
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx36_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx36_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/visual/core/_coreindex.wxml'] = [$gwx36_XC_1, './pages/visual/core/_coreindex.wxml'];else __wxAppCode__['pages/visual/core/_coreindex.wxml'] = $gwx36_XC_1( './pages/visual/core/_coreindex.wxml' );
	;__wxRoute = "pages/visual/core/_coreindex";__wxRouteBegin = true;__wxAppCurrentFile__="pages/visual/core/_coreindex.js";define("pages/visual/core/_coreindex.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/utils"),i=((t=e)&&t.__esModule,getApp());i.systemInfoSync();i.MovieComponent({properties:{config:Object,visualListenActive:{type:Array,value:[]},isFix:Boolean,idBox:Object},methods:{coreBind:function(t){var e=t.currentTarget,i=t.target,n=t.type,r=(e||i).dataset,a=r.attr,s=a&&(a["catch"+n]||a["bind"+n]),c={name:s,event:t,dataset:r,isCatch:!!a["catch"+n]};s?this.triggerEvent("bind",c):this.triggerEvent("bind",{event:t,dataset:r})},onBind:function(t){var e=t.detail;e&&this.triggerEvent("bind",e)}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/visual/core/_coreindex.js'});require("pages/visual/core/_coreindex.js");