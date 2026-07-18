$gwx4_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_19 || [];
function gz$gwx4_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'homeTap'])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearResult'])
Z([3,'getKeyWord'])
Z([3,'getKeyReasult'])
Z([3,'searchId'])
Z([[7],[3,'keyword']])
Z([[7],[3,'isSearching']])
Z([[7],[3,'searchFocus']])
Z([[7],[3,'searchword']])
Z([[7],[3,'sugList']])
Z([3,'container'])
Z([[2,'?:'],[[2,'&&'],[[2,'!'],[[7],[3,'isSearching']]],[[2,'!'],[[7],[3,'searchEnd']]]],[1,'margin-top:0;'],[1,'']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isSearching']]],[[2,'!'],[[7],[3,'searchEnd']]]])
Z(z[6])
Z([[7],[3,'cityInfo']])
Z(z[8])
Z([[2,'&&'],[[7],[3,'isSearching']],[[2,'!'],[[7],[3,'searchEnd']]]])
Z(z[5])
Z(z[6])
Z(z[8])
Z(z[12])
Z([3,'pcmx-impress-urls'])
Z([[7],[3,'pcmxImpressUrls']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'privacySetting'])
Z([3,'appInquiry'])
Z([1,false])
Z([3,'6000'])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_19=true;
var x=['./searchpackage/search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_19_1()
var t92=_mz(z,'app-navigation',['back',0,'bind:home',1,'home',1,'title',2],[],e,s,gg)
_(r,t92)
var e02=_mz(z,'searchheader',['bind:clear',4,'bind:key',1,'bind:search',2,'id',3,'keyWord',4,'searchStatus',5,'searchFocus',6,'searchword',7,'sugList',8],[],e,s,gg)
_(r,e02)
var bA3=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var oB3=_v()
_(bA3,oB3)
if(_oz(z,15,e,s,gg)){oB3.wxVkey=1
var oD3=_mz(z,'s-before',['bind:search',16,'cityInfo',1,'keyWord',2],[],e,s,gg)
_(oB3,oD3)
}
var xC3=_v()
_(bA3,xC3)
if(_oz(z,19,e,s,gg)){xC3.wxVkey=1
var fE3=_mz(z,'s-ing',['bind:key',20,'bind:search',1,'keyWord',2,'subList',3],[],e,s,gg)
_(xC3,fE3)
}
oB3.wxXCkey=1
oB3.wxXCkey=3
xC3.wxXCkey=1
xC3.wxXCkey=3
_(r,bA3)
var cF3=_n('view')
_rz(z,cF3,'class',24,e,s,gg)
var hG3=_v()
_(cF3,hG3)
var oH3=function(oJ3,cI3,lK3,gg){
var tM3=_n('image')
_rz(z,tM3,'src',27,oJ3,cI3,gg)
_(lK3,tM3)
return lK3
}
hG3.wxXCkey=2
_2z(z,25,oH3,e,s,gg,hG3,'item','index','index')
_(r,cF3)
var eN3=_n('app-privacy-setting')
_rz(z,eN3,'id',28,e,s,gg)
_(r,eN3)
var bO3=_mz(z,'app-inquiry',['scrollPage',-1,'id',29,'safeArea',1,'zIndex',2],[],e,s,gg)
_(r,bO3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['searchpackage/search/index.wxml'] = [$gwx4_XC_19, './searchpackage/search/index.wxml'];else __wxAppCode__['searchpackage/search/index.wxml'] = $gwx4_XC_19( './searchpackage/search/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['searchpackage/search/index.wxss'] = setCssToHead([[2,"./searchpackage/search/index.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./searchpackage/search/index.wxss:1:1)",{path:"./searchpackage/search/index.wxss"});
}