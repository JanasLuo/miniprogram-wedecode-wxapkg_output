$gwx9_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_27 || [];
function gz$gwx9_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'搜索'])
Z([3,'reloadData'])
Z([[7],[3,'pageNetworkAwait']])
Z([[7],[3,'pageNetworkFailed']])
Z([[2,'||'],[[7],[3,'pageNetworkAwait']],[[7],[3,'pageNetworkFailed']]])
Z([3,'header'])
Z([3,'clearTap'])
Z([3,'searchWord'])
Z([[7],[3,'keyword']])
Z([3,'after'])
Z(z[3])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'series__list'])
Z([[6],[[7],[3,'seriesList']],[3,'list']])
Z([3,'index'])
Z([3,'series__item'])
Z([[7],[3,'item']])
Z(z[19])
Z([3,'1'])
Z([[2,'==='],[[6],[[6],[[7],[3,'seriesList']],[3,'list']],[3,'length']],[1,0]])
Z([3,'暂无数据'])
Z([3,'没有更多了~'])
Z([[6],[[7],[3,'seriesList']],[3,'pageEnd']])
Z([3,'appInquiry'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_27=true;
var x=['./car-package/pages/check-price-aggregation/search-result/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_27_1()
var xO5=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,xO5)
var oP5=_mz(z,'pageLoading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,oP5)
var fQ5=_n('view')
_rz(z,fQ5,'class',7,e,s,gg)
var cR5=_mz(z,'search-box',['bind:clear',8,'bind:search',1,'keyword',2,'status',3],[],e,s,gg)
_(fQ5,cR5)
_(r,fQ5)
var hS5=_mz(z,'pageLoading',['bind:reload',12,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,hS5)
var oT5=_n('view')
_rz(z,oT5,'class',15,e,s,gg)
var oV5=_v()
_(oT5,oV5)
var lW5=function(tY5,aX5,eZ5,gg){
var o25=_mz(z,'view',['class',18,'data-item',1],[],tY5,aX5,gg)
var x35=_mz(z,'series-card',['itemdata',20,'template',1],[],tY5,aX5,gg)
_(o25,x35)
_(eZ5,o25)
return eZ5
}
oV5.wxXCkey=4
_2z(z,16,lW5,e,s,gg,oV5,'item','index','index')
var cU5=_v()
_(oT5,cU5)
if(_oz(z,22,e,s,gg)){cU5.wxVkey=1
var o45=_n('page-nodata')
_rz(z,o45,'text',23,e,s,gg)
_(cU5,o45)
}
else{cU5.wxVkey=2
var f55=_mz(z,'app-load-more',['endText',24,'loadEnd',1],[],e,s,gg)
_(cU5,f55)
}
cU5.wxXCkey=1
cU5.wxXCkey=3
cU5.wxXCkey=3
_(r,oT5)
var c65=_n('app-inquiry')
_rz(z,c65,'id',26,e,s,gg)
_(r,c65)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/check-price-aggregation/search-result/index.wxml'] = [$gwx9_XC_27, './car-package/pages/check-price-aggregation/search-result/index.wxml'];else __wxAppCode__['car-package/pages/check-price-aggregation/search-result/index.wxml'] = $gwx9_XC_27( './car-package/pages/check-price-aggregation/search-result/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['car-package/pages/check-price-aggregation/search-result/index.wxss'] = setCssToHead(["body{background:#fff}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./car-package/pages/check-price-aggregation/search-result/index.wxss:1:1)",{path:"./car-package/pages/check-price-aggregation/search-result/index.wxss"});
}