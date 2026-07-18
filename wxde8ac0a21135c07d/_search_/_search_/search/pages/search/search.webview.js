$gwx80_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_21 || [];
function gz$gwx80_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-container'])
Z([[6],[[7],[3,'searchBarData']],[3,'location']])
Z([[2,'!'],[[7],[3,'isDemotion']]])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'content-container'])
Z(z[8])
Z([3,'sug-list'])
Z(z[9])
Z(z[10])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([3,'redirectTo'])
Z([[7],[3,'source']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'focus']]],[[2,'==='],[[7],[3,'resultPageVersion']],[1,'default']]])
Z([3,'pageGetSearchResult'])
Z([3,'pageSetData'])
Z([[7],[3,'deepSuggestList']])
Z([[7],[3,'fillRestPage']])
Z([3,'search-result'])
Z([[7],[3,'isLoadingResultPage']])
Z([[7],[3,'keyword']])
Z(z[10])
Z([[7],[3,'queryPramas']])
Z([[7],[3,'searchBarData']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'focus']]],[[2,'==='],[[7],[3,'resultPageVersion']],[1,'v6']]])
Z(z[20])
Z(z[21])
Z([3,'search-result-v6'])
Z(z[10])
Z(z[29])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_21=true;
var x=['./search/pages/search/search.wxml','../../tpls/search-result/search-result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_21_1()
var oJV=e_[x[0]].i
_ai(oJV,x[1],e_,x[0],1,1)
var lKV=_n('view')
_rz(z,lKV,'class',0,e,s,gg)
var aLV=_n('view')
_rz(z,aLV,'style',1,e,s,gg)
var tMV=_v()
_(aLV,tMV)
if(_oz(z,2,e,s,gg)){tMV.wxVkey=1
var eNV=_mz(z,'search-bar',['bind:onDelInputTap',3,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'focus',5,'inputValue',6,'options',7],[],e,s,gg)
_(tMV,eNV)
}
tMV.wxXCkey=1
tMV.wxXCkey=3
_(lKV,aLV)
var bOV=_n('view')
_rz(z,bOV,'id',11,e,s,gg)
var oPV=_v()
_(bOV,oPV)
if(_oz(z,12,e,s,gg)){oPV.wxVkey=1
var xQV=_mz(z,'sug-list',['id',13,'inputValue',1,'options',2,'placeholder',3,'routeType',4,'source',5],[],e,s,gg)
_(oPV,xQV)
}
else if(_oz(z,19,e,s,gg)){oPV.wxVkey=2
var oRV=_mz(z,'search-result',['bind:pageGetSearchResult',20,'bind:pageSetData',1,'deepSuggestList',2,'fillRestPage',3,'id',4,'isLoadingResultPage',5,'keyword',6,'options',7,'queryPramas',8,'searchBarData',9],[],e,s,gg)
_(oPV,oRV)
}
else if(_oz(z,30,e,s,gg)){oPV.wxVkey=3
var fSV=_mz(z,'search-result-v6',['bind:pageGetSearchResult',31,'bind:pageSetData',1,'id',2,'options',3,'searchBarData',4],[],e,s,gg)
_(oPV,fSV)
}
oPV.wxXCkey=1
oPV.wxXCkey=3
oPV.wxXCkey=3
oPV.wxXCkey=3
_(lKV,bOV)
_(r,lKV)
var cTV=_n('weapp-comp-privacy')
_(r,cTV)
oJV.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/pages/search/search.wxml'] = [$gwx80_XC_21, './search/pages/search/search.wxml'];else __wxAppCode__['search/pages/search/search.wxml'] = $gwx80_XC_21( './search/pages/search/search.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['search/pages/search/search.wxss'] = setCssToHead(["::-webkit-scrollbar{color:transparent;height:0;width:0}\nwx-view{-webkit-overflow-scrolling:touch}\n.",[1],"search-container{height:100%;overflow:hidden;position:relative;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./search/pages/search/search.wxss:1:56)",{path:"./search/pages/search/search.wxss"});
}