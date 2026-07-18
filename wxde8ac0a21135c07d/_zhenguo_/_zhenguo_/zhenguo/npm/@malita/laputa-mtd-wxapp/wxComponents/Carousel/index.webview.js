$gwx29_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_22 || [];
function gz$gwx29_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'carousel'])
Z([[7],[3,'autoplay']])
Z([3,'onChange'])
Z([[7],[3,'circular']])
Z([[7],[3,'current']])
Z([3,'#fff'])
Z([3,'rgba(0, 0, 0, 0.07)'])
Z([[7],[3,'indicatorDots']])
Z([[7],[3,'interval']])
Z([3,'width: 100%; height: 100%; display: flex;'])
Z([[7],[3,'vertical']])
Z([[7],[3,'childrenJsx']])
Z([3,'key'])
Z(z[9])
Z([[7],[3,'item']])
Z(z[9])
Z([[9],[[8],'childrenJsx',[[7],[3,'childrenJsx']]],[[8],'onChange',[[7],[3,'onChange']]]])
Z(z[0])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_22=true;
var x=['./zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxml'];d_[x[0]]={}
d_[x[0]]["carousel"]=function(e,s,r,gg){
var z=gz$gwx29_XC_22_1()
var b=x[0]+':carousel'
r.wxVkey=b
gg.f=$gdc(f_["./zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'swiper',['autoplay',1,'bindchange',1,'circular',2,'current',3,'indicatorActiveColor',4,'indicatorColor',5,'indicatorDots',6,'interval',7,'style',8,'vertical',9],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_n('swiper-item')
_rz(z,cI,'style',13,cF,fE,gg)
var oJ=_mz(z,'vtree',['action',14,'style',1],[],cF,fE,gg)
_(cI,oJ)
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,11,oD,e,s,gg,xC,'item','index','key')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_22_1()
var eNH=_v()
_(r,eNH)
var bOH=_oz(z,17,e,s,gg)
var oPH=_gd(x[0],bOH,e_,d_)
if(oPH){
var xQH=_1z(z,16,e,s,gg) || {}
var cur_globalf=gg.f
eNH.wxXCkey=3
oPH(xQH,xQH,eNH,gg)
gg.f=cur_globalf
}
else _w(bOH,x[0],1,620)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_22";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxml'] = [$gwx29_XC_22, './zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxml'];else __wxAppCode__['zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxml'] = $gwx29_XC_22( './zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxss'] = setCssToHead([],undefined,{path:"./zhenguo/npm/@malita/laputa-mtd-wxapp/wxComponents/Carousel/index.wxss"});
}