$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'padding66'],[1,'']]])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'onScroll'])
Z([3,'cnt__scroll'])
Z([[7],[3,'intoView']])
Z([1,true])
Z([[7],[3,'list']])
Z([3,'firstletter'])
Z([3,'cnt__classname letter__item'])
Z([[6],[[7],[3,'item']],[3,'firstletter']])
Z([a,[[6],[[7],[3,'item']],[3,'firstletter']]])
Z([3,'brand'])
Z([[6],[[7],[3,'item']],[3,'branditems']])
Z([3,'id'])
Z([3,'tapSelectBrand'])
Z([3,'cnt__classinfo'])
Z([[7],[3,'brand']])
Z([3,'cnt__classinfo__img'])
Z(z[8])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'brand']],[3,'logo']])
Z([3,'cnt__classinfo__text'])
Z([a,[[6],[[7],[3,'brand']],[3,'name']]])
Z([3,'intoViewEnd'])
Z([3,'intoViewStart'])
Z(z[27])
Z([3,'anchor-bar__wrp wx-flex'])
Z([3,'anchor-bar wx-flex__item'])
Z([3,'anchor-list'])
Z([3,'alpha'])
Z([[7],[3,'alphabet']])
Z([3,'index'])
Z([a,[3,'anchor-item '],[[2,'?:'],[[2,'=='],[[7],[3,'current']],[[7],[3,'alpha']]],[[2,'?:'],[[7],[3,'touching']],[1,'selected tapped'],[1,'selected']],[1,'']]])
Z([[7],[3,'alpha']])
Z([3,'anchor-item__inner'])
Z([a,[[7],[3,'alpha']]])
Z([3,'anchor-item__pop'])
Z([a,z[38][1]])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./publicPackage/pages/selectBrand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
var h7J=_mz(z,'app-loading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,h7J)
var o8J=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var c9J=_mz(z,'scroll-view',['bindscroll',5,'class',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var o0J=_v()
_(c9J,o0J)
var lAK=function(tCK,aBK,eDK,gg){
var oFK=_mz(z,'view',['class',11,'id',1],[],tCK,aBK,gg)
var xGK=_oz(z,13,tCK,aBK,gg)
_(oFK,xGK)
_(eDK,oFK)
var oHK=_v()
_(eDK,oHK)
var fIK=function(hKK,cJK,oLK,gg){
var oNK=_mz(z,'view',['bindtap',17,'class',1,'data-item',2],[],hKK,cJK,gg)
var lOK=_mz(z,'image',['class',20,'lazyLoad',1,'mode',2,'src',3],[],hKK,cJK,gg)
_(oNK,lOK)
var aPK=_n('view')
_rz(z,aPK,'class',24,hKK,cJK,gg)
var tQK=_oz(z,25,hKK,cJK,gg)
_(aPK,tQK)
_(oNK,aPK)
_(oLK,oNK)
return oLK
}
oHK.wxXCkey=2
_2z(z,15,fIK,tCK,aBK,gg,oHK,'brand','index','id')
return eDK
}
o0J.wxXCkey=2
_2z(z,9,lAK,e,s,gg,o0J,'item','index','firstletter')
_(o8J,c9J)
_(r,o8J)
var eRK=_mz(z,'view',['catchtouchend',26,'catchtouchmove',1,'catchtouchstart',2,'class',3],[],e,s,gg)
var bSK=_n('view')
_rz(z,bSK,'class',30,e,s,gg)
var oTK=_n('view')
_rz(z,oTK,'class',31,e,s,gg)
var xUK=_v()
_(oTK,xUK)
var oVK=function(cXK,fWK,hYK,gg){
var c1K=_mz(z,'view',['class',35,'data-alpha',1],[],cXK,fWK,gg)
var o2K=_n('view')
_rz(z,o2K,'class',37,cXK,fWK,gg)
var l3K=_oz(z,38,cXK,fWK,gg)
_(o2K,l3K)
_(c1K,o2K)
var a4K=_n('view')
_rz(z,a4K,'class',39,cXK,fWK,gg)
var t5K=_oz(z,40,cXK,fWK,gg)
_(a4K,t5K)
_(c1K,a4K)
_(hYK,c1K)
return hYK
}
xUK.wxXCkey=2
_2z(z,33,oVK,e,s,gg,xUK,'alpha','index','index')
_(bSK,oTK)
_(eRK,bSK)
_(r,eRK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['publicPackage/pages/selectBrand/index.wxml'] = [$gwx1_XC_13, './publicPackage/pages/selectBrand/index.wxml'];else __wxAppCode__['publicPackage/pages/selectBrand/index.wxml'] = $gwx1_XC_13( './publicPackage/pages/selectBrand/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['publicPackage/pages/selectBrand/index.wxss'] = setCssToHead([[2,"./publicPackage/style/alphabet.wxss"],"body{background:#fff}\n.",[1],"cnt{height:100vh;width:100vw}\n.",[1],"padding66{padding-bottom:",[0,65],"}\n.",[1],"cnt__scroll{height:100%;width:100%}\n.",[1],"cnt__classname{background:linear-gradient(90deg,#f1f3f6,#fff);color:#333;font-size:",[0,26],";height:",[0,60],";line-height:",[0,60],";padding:0 ",[0,30],"}\n.",[1],"cnt__classinfo{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,120],";padding:0 ",[0,30],"}\n.",[1],"cnt__classinfo__img{height:",[0,80],";width:",[0,80],"}\n.",[1],"cnt__classinfo__text{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-size:",[0,34],";padding-left:",[0,30],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./publicPackage/pages/selectBrand/index.wxss:1:37)",{path:"./publicPackage/pages/selectBrand/index.wxss"});
}