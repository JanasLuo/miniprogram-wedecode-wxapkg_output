$gwx1_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_10 || [];
function gz$gwx1_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'province-list'])
Z([[7],[3,'intoProvinceView']])
Z([3,'province__list'])
Z([[6],[[7],[3,'city']],[3,'list']])
Z([3,'index'])
Z([3,'province__item'])
Z([[2,'+'],[1,'jump__province_'],[[6],[[7],[3,'item']],[3,'firstCharacter']]])
Z([[7],[3,'index']])
Z([3,'province__item__into'])
Z([a,[[6],[[7],[3,'item']],[3,'firstCharacter']]])
Z([3,'provinceItemIndex'])
Z([3,'provinceItem'])
Z([[6],[[7],[3,'item']],[3,'provincesData']])
Z([3,'selectProvince'])
Z([3,'province__item__name'])
Z([[6],[[7],[3,'provinceItem']],[3,'provinceId']])
Z([[6],[[7],[3,'provinceItem']],[3,'provinceName']])
Z([[7],[3,'provinceItemIndex']])
Z([a,[[6],[[7],[3,'provinceItem']],[3,'provinceName']]])
Z([3,'quickjump'])
Z([3,'quickjump__list'])
Z(z[3])
Z(z[4])
Z([3,'intoViewStart'])
Z(z[23])
Z([3,'quickjump__item flex-column-center'])
Z([[6],[[7],[3,'item']],[3,'firstCharacter']])
Z(z[7])
Z([a,z[9][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_10=true;
var x=['./publicPackage/pages/select-province/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_10_1()
var o0H=_mz(z,'scroll-view',['scrollY',-1,'class',0,'scrollIntoView',1],[],e,s,gg)
var cAI=_n('view')
_rz(z,cAI,'class',2,e,s,gg)
var oBI=_v()
_(cAI,oBI)
var lCI=function(tEI,aDI,eFI,gg){
var oHI=_mz(z,'view',['class',5,'id',1,'key',2],[],tEI,aDI,gg)
var xII=_n('view')
_rz(z,xII,'class',8,tEI,aDI,gg)
var oJI=_oz(z,9,tEI,aDI,gg)
_(xII,oJI)
_(oHI,xII)
var fKI=_v()
_(oHI,fKI)
var cLI=function(oNI,hMI,cOI,gg){
var lQI=_mz(z,'view',['bindtap',13,'class',1,'data-provinceid',2,'data-provincename',3,'key',4],[],oNI,hMI,gg)
var aRI=_oz(z,18,oNI,hMI,gg)
_(lQI,aRI)
_(cOI,lQI)
return cOI
}
fKI.wxXCkey=2
_2z(z,12,cLI,tEI,aDI,gg,fKI,'provinceItem','provinceItemIndex','')
_(eFI,oHI)
return eFI
}
oBI.wxXCkey=2
_2z(z,3,lCI,e,s,gg,oBI,'item','index','index')
_(o0H,cAI)
_(r,o0H)
var tSI=_n('view')
_rz(z,tSI,'class',19,e,s,gg)
var eTI=_n('view')
_rz(z,eTI,'class',20,e,s,gg)
var bUI=_v()
_(eTI,bUI)
var oVI=function(oXI,xWI,fYI,gg){
var h1I=_mz(z,'view',['catchtouchmove',23,'catchtouchstart',1,'class',2,'data-into',3,'key',4],[],oXI,xWI,gg)
var o2I=_oz(z,28,oXI,xWI,gg)
_(h1I,o2I)
_(fYI,h1I)
return fYI
}
bUI.wxXCkey=2
_2z(z,21,oVI,e,s,gg,bUI,'item','index','index')
_(tSI,eTI)
_(r,tSI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/select-province/index.wxml'] = [$gwx1_XC_10, './publicPackage/pages/select-province/index.wxml'];else __wxAppCode__['publicPackage/pages/select-province/index.wxml'] = $gwx1_XC_10( './publicPackage/pages/select-province/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['publicPackage/pages/select-province/index.wxss'] = setCssToHead([[2,"./publicPackage/pages/select-province/index.wxss"]],undefined,{path:"./publicPackage/pages/select-province/index.wxss"});
}