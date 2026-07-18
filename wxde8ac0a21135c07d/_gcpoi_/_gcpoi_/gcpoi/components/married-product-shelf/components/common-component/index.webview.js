$gwx49_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx49_XC_20 || [];
function gz$gwx49_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'scrollShelf'])
Z([3,'scrollToLower'])
Z([a,[3,'general-product-shelf '],[[2,'?:'],[[7],[3,'isListPage']],[1,'listpage'],[1,'']]])
Z([[7],[3,'topNum']])
Z([3,'true'])
Z([3,'50rpx'])
Z([3,'index'])
Z([[7],[3,'currentProductList']])
Z(z[6])
Z([3,'general-product-shelf-item'])
Z([[7],[3,'isListPage']])
Z([[7],[3,'navData']])
Z([a,[3,'shelf-filter-nav-wrapper '],[[2,'?:'],[[7],[3,'navBarFixed']],[1,'navBarFixed'],[1,'']]])
Z([[2,'==='],[[7],[3,'shelfNavLevel']],[1,1]])
Z([3,'shelf-filter-one-level'])
Z([3,'selectFirstCatalog'])
Z([[7],[3,'channel']])
Z(z[10])
Z([1,2])
Z([[7],[3,'shelfNavTags']])
Z([3,'shelf-filter-two-level'])
Z(z[15])
Z(z[16])
Z([1,1])
Z(z[19])
Z([[2,'>'],[[6],[[6],[[7],[3,'currentCatalog']],[3,'childNavTags']],[3,'length']],[1,2]])
Z([3,'selectSecondCatalog'])
Z(z[16])
Z(z[18])
Z([[6],[[7],[3,'currentCatalog']],[3,'childNavTags']])
Z([3,'goToProductDetail'])
Z(z[16])
Z([[7],[3,'picAspectRatio']])
Z([[6],[[7],[3,'item']],[3,'productLineCount']])
Z([[6],[[7],[3,'item']],[3,'products']])
Z([[2,'!'],[[7],[3,'isListPage']]])
Z([3,'goToMoreProducts'])
Z(z[16])
Z([[7],[3,'currentNavTagId']])
Z([[6],[[7],[3,'item']],[3,'moreRedirectText']])
Z([[7],[3,'poiid']])
Z([[7],[3,'item']])
})(__WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx49_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx49_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx49_XC_20=true;
var x=['./gcpoi/components/married-product-shelf/components/common-component/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx49_XC_20_1()
var bUP=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'class',1,'scrollTop',2,'scrollY',3,'upperThreshold',4],[],e,s,gg)
var oVP=_v()
_(bUP,oVP)
var xWP=function(fYP,oXP,cZP,gg){
var o2P=_n('view')
_rz(z,o2P,'class',9,fYP,oXP,gg)
var o4P=_mz(z,'header',['isListPage',10,'navData',1],[],fYP,oXP,gg)
_(o2P,o4P)
var l5P=_n('view')
_rz(z,l5P,'class',12,fYP,oXP,gg)
var a6P=_v()
_(l5P,a6P)
if(_oz(z,13,fYP,oXP,gg)){a6P.wxVkey=1
var t7P=_n('view')
_rz(z,t7P,'class',14,fYP,oXP,gg)
var e8P=_mz(z,'nav',['bind:selectCatalog',15,'channel',1,'isListPage',2,'level',3,'shelfNavTags',4],[],fYP,oXP,gg)
_(t7P,e8P)
_(a6P,t7P)
}
else{a6P.wxVkey=2
var b9P=_n('view')
_rz(z,b9P,'class',20,fYP,oXP,gg)
var xAQ=_mz(z,'nav',['bind:selectCatalog',21,'channel',1,'level',2,'shelfNavTags',3],[],fYP,oXP,gg)
_(b9P,xAQ)
var o0P=_v()
_(b9P,o0P)
if(_oz(z,25,fYP,oXP,gg)){o0P.wxVkey=1
var oBQ=_mz(z,'nav',['bind:selectCatalog',26,'channel',1,'level',2,'shelfNavTags',3],[],fYP,oXP,gg)
_(o0P,oBQ)
}
o0P.wxXCkey=1
o0P.wxXCkey=3
_(a6P,b9P)
}
a6P.wxXCkey=1
a6P.wxXCkey=3
a6P.wxXCkey=3
_(o2P,l5P)
var fCQ=_mz(z,'product',['bind:goToProductDetail',30,'channel',1,'picAspectRatio',2,'productLineCount',3,'products',4],[],fYP,oXP,gg)
_(o2P,fCQ)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,35,fYP,oXP,gg)){c3P.wxVkey=1
var cDQ=_mz(z,'footer',['bind:goToMoreProducts',36,'channel',1,'currentNavTagId',2,'moreRedirectText',3,'poiid',4,'product',5],[],fYP,oXP,gg)
_(c3P,cDQ)
}
c3P.wxXCkey=1
c3P.wxXCkey=3
_(cZP,o2P)
return cZP
}
oVP.wxXCkey=4
_2z(z,7,xWP,e,s,gg,oVP,'item','index','index')
_(r,bUP)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx49_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx49_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['gcpoi/components/married-product-shelf/components/common-component/index.wxml'] = [$gwx49_XC_20, './gcpoi/components/married-product-shelf/components/common-component/index.wxml'];else __wxAppCode__['gcpoi/components/married-product-shelf/components/common-component/index.wxml'] = $gwx49_XC_20( './gcpoi/components/married-product-shelf/components/common-component/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['gcpoi/components/married-product-shelf/components/common-component/index.wxss'] = setCssToHead([".",[1],"general-product-shelf{background:#fff;padding-bottom:",[0,20],"}\n.",[1],"general-product-shelf.",[1],"listpage{height:100vh}\n.",[1],"shelf-filter-nav-wrapper.",[1],"navBarFixed{background:#fff;left:0;padding-bottom:",[0,20],";position:fixed;right:0;top:0;z-index:999}\n.",[1],"general-product-shelf .",[1],"shelf-filter-one-level .",[1],"shelf-filter-nav-second{padding:0 0 0 ",[0,20],"}\n",],undefined,{path:"./gcpoi/components/married-product-shelf/components/common-component/index.wxss"});
}