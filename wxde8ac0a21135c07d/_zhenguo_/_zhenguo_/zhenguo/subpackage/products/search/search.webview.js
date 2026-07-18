$gwx29_XC_89=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_89 || [];
function gz$gwx29_XC_89_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_89_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_89_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_89_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'#fff'])
Z([3,'onClickBack'])
Z([3,'2'])
Z([3,'back'])
Z(z[0])
Z([[2,'!'],[[7],[3,'fromRankPage']]])
Z([3,'center'])
Z([3,'padding: 0 24rpx'])
Z([3,'onKeywordBindChange'])
Z([3,'onSearch'])
Z([[7],[3,'cityId']])
Z([[7],[3,'frontCityId']])
Z([[7],[3,'hotWord']])
Z([[7],[3,'keyword']])
Z([3,'search-main-container'])
Z([[12],[[6],[[7],[3,'pageHelper']],[3,'isSugPage']],[[5],[[5],[[5],[[5],[[7],[3,'cityId']]],[[7],[3,'keyword']]],[[7],[3,'forceSelection']]],[[7],[3,'frontCityId']]]])
Z([3,'onChangeHotTab'])
Z([3,'onSearchHistoryClear'])
Z([3,'onFMPReport'])
Z([3,'onSearchCityItemTap'])
Z(z[11])
Z([[7],[3,'cityHistory']])
Z([[7],[3,'forceSelection']])
Z([[7],[3,'fromRankPage']])
Z(z[12])
Z(z[14])
Z([[7],[3,'searchCityHistory']])
Z([[7],[3,'searchHistory']])
Z([[2,'&&'],[[12],[[6],[[7],[3,'pageHelper']],[3,'isSugPage']],[[5],[[5],[[5],[[5],[[7],[3,'cityId']]],[[7],[3,'keyword']]],[[7],[3,'forceSelection']]],[[7],[3,'frontCityId']]]],[[2,'!'],[[7],[3,'fromRankPage']]]])
Z([3,'onCitySuggestChange'])
Z(z[20])
Z(z[10])
Z(z[11])
Z(z[12])
Z(z[14])
Z([[7],[3,'sugModuleSource']])
Z([[7],[3,'typeToSuggestApi']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_89_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_89_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_89=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_89=true;
var x=['./zhenguo/subpackage/products/search/search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_89_1()
var c51B=_mz(z,'custom-header',['autoPosition',0,'bgcolor',1,'bind:leftClick',1,'containerPaddingBottomPx',2,'icon',3,'needPlaceholder',4],[],e,s,gg)
var o61B=_v()
_(c51B,o61B)
if(_oz(z,6,e,s,gg)){o61B.wxVkey=1
var l71B=_mz(z,'view',['slot',7,'style',1],[],e,s,gg)
var a81B=_mz(z,'search-bar',['bind:keyword-change',9,'bind:search',1,'cityId',2,'frontCityId',3,'hotWord',4,'keyword',5],[],e,s,gg)
_(l71B,a81B)
_(o61B,l71B)
}
o61B.wxXCkey=1
o61B.wxXCkey=3
_(r,c51B)
var t91B=_n('view')
_rz(z,t91B,'class',15,e,s,gg)
var bA2B=_n('view')
_rz(z,bA2B,'hidden',16,e,s,gg)
var oB2B=_mz(z,'city-list',['bind:change-hot-tab',17,'bind:history-clear',1,'bind:report-FMP',2,'bind:search-city-tap',3,'cityId',4,'cityHistory',5,'forceSelection',6,'fromRankPage',7,'frontCityId',8,'keyword',9,'searchCityHistory',10,'searchHistory',11],[],e,s,gg)
_(bA2B,oB2B)
_(t91B,bA2B)
var e01B=_v()
_(t91B,e01B)
if(_oz(z,29,e,s,gg)){e01B.wxVkey=1
var xC2B=_mz(z,'sugguest-list',['bind:city-suggest',30,'bind:item-tap',1,'bind:search',2,'cityId',3,'frontCityId',4,'keyword',5,'moduleSource',6,'type',7],[],e,s,gg)
_(e01B,xC2B)
}
e01B.wxXCkey=1
e01B.wxXCkey=3
_(r,t91B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_89";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_89();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/subpackage/products/search/search.wxml'] = [$gwx29_XC_89, './zhenguo/subpackage/products/search/search.wxml'];else __wxAppCode__['zhenguo/subpackage/products/search/search.wxml'] = $gwx29_XC_89( './zhenguo/subpackage/products/search/search.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['zhenguo/subpackage/products/search/search.wxss'] = setCssToHead([[2,"./zhenguo/base.wxss"],".",[1],"search-main-container{flex:1 0 0;min-height:0;position:relative}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./zhenguo/subpackage/products/search/search.wxss:1:3210)",{path:"./zhenguo/subpackage/products/search/search.wxss"});
}