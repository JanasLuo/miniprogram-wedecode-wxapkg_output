$gwx52_XC_115=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_115 || [];
function gz$gwx52_XC_115_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_115_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_115_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_115_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScollToLower'])
Z([3,'poi-list'])
Z([3,'1000'])
Z([[7],[3,'scrollTop']])
Z([3,'prefix-area'])
Z([[2,'>'],[[6],[[7],[3,'dataSource']],[3,'length']],[1,0]])
Z([3,'poi-list__main'])
Z([[7],[3,'dataSource']])
Z([[7],[3,'index']])
Z([3,'onItemTap'])
Z([3,'md-poi__item'])
Z([[7],[3,'item']])
Z(z[11])
Z([[7],[3,'isShowTaxTotal']])
Z([[2,'||'],[[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'dataSource']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'index']],[1,0]]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'dataSource']],[3,'length']],[1,2]],[[2,'==='],[[7],[3,'index']],[1,1]]]],[[2,'==='],[[7],[3,'index']],[1,2]]])
Z([3,'preset-adpos'])
Z([[7],[3,'loading']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_115_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_115_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_115=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_115=true;
var x=['./oversea-hotel/pages/poi-list/components/poi-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_115_1()
var c1CB=_mz(z,'scroll-view',['enableBackToTop',-1,'scrollY',-1,'bindscrolltolower',0,'class',1,'lowerThreshold',1,'scrollTop',2],[],e,s,gg)
var a4CB=_n('slot')
_rz(z,a4CB,'name',4,e,s,gg)
_(c1CB,a4CB)
var o2CB=_v()
_(c1CB,o2CB)
if(_oz(z,5,e,s,gg)){o2CB.wxVkey=1
var t5CB=_n('view')
_rz(z,t5CB,'class',6,e,s,gg)
var e6CB=_v()
_(t5CB,e6CB)
var b7CB=function(x9CB,o8CB,o0CB,gg){
var hCDB=_mz(z,'poi-item',['bind:TAP',9,'class',1,'data-mdpoi',2,'dataSource',3,'isShowTaxTotal',4],[],x9CB,o8CB,gg)
_(o0CB,hCDB)
var cBDB=_v()
_(o0CB,cBDB)
if(_oz(z,14,x9CB,o8CB,gg)){cBDB.wxVkey=1
var oDDB=_n('view')
var cEDB=_n('slot')
_rz(z,cEDB,'name',15,x9CB,o8CB,gg)
_(oDDB,cEDB)
_(cBDB,oDDB)
}
cBDB.wxXCkey=1
return o0CB
}
e6CB.wxXCkey=4
_2z(z,7,b7CB,e,s,gg,e6CB,'item','index','{{index}}')
_(o2CB,t5CB)
}
var l3CB=_v()
_(c1CB,l3CB)
if(_oz(z,16,e,s,gg)){l3CB.wxVkey=1
var oFDB=_n('loading-tip')
_(l3CB,oFDB)
}
var lGDB=_n('brand-bottom')
_(c1CB,lGDB)
o2CB.wxXCkey=1
o2CB.wxXCkey=3
l3CB.wxXCkey=1
l3CB.wxXCkey=3
_(r,c1CB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_115";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_115();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/poi-list/components/poi-list/index.wxml'] = [$gwx52_XC_115, './oversea-hotel/pages/poi-list/components/poi-list/index.wxml'];else __wxAppCode__['oversea-hotel/pages/poi-list/components/poi-list/index.wxml'] = $gwx52_XC_115( './oversea-hotel/pages/poi-list/components/poi-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['oversea-hotel/pages/poi-list/components/poi-list/index.wxss'] = setCssToHead([".",[1],"poi-list{height:100%}\n.",[1],"poi-list__main{background:#fff;padding-bottom:",[0,10],"}\n",],undefined,{path:"./oversea-hotel/pages/poi-list/components/poi-list/index.wxss"});
}