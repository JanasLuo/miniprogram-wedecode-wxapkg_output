$gwx10_XC_57=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_57 || [];
function gz$gwx10_XC_57_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'bindScrollToLower'])
Z([3,'page-swiper'])
Z([1,true])
Z([3,'transparent'])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'carList'])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'inquiry__item'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z(z[13])
Z(z[12])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,3]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([3,'暂无内容'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_57_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_57=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_57=true;
var x=['./tool-package/pages/i-inquiry/inquiry-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_57_1()
var oHBC=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'scrollY',1],[],e,s,gg)
var fIBC=_mz(z,'page-loading',['background',3,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(oHBC,fIBC)
var cJBC=_n('view')
_rz(z,cJBC,'hidden',7,e,s,gg)
var oLBC=_n('view')
_rz(z,oLBC,'class',8,e,s,gg)
var oNBC=_v()
_(oLBC,oNBC)
var lOBC=function(tQBC,aPBC,eRBC,gg){
var oTBC=_mz(z,'view',['data-',-1,'class',11,'data-item',1,'index',2],[],tQBC,aPBC,gg)
var xUBC=_mz(z,'inquiry-item',['index',14,'item',1],[],tQBC,aPBC,gg)
_(oTBC,xUBC)
_(eRBC,oTBC)
return eRBC
}
oNBC.wxXCkey=4
_2z(z,9,lOBC,e,s,gg,oNBC,'item','index','index')
var cMBC=_v()
_(oLBC,cMBC)
if(_oz(z,16,e,s,gg)){cMBC.wxVkey=1
var oVBC=_mz(z,'app-load-more',['endText',17,'loadEnd',1],[],e,s,gg)
_(cMBC,oVBC)
}
cMBC.wxXCkey=1
cMBC.wxXCkey=3
_(cJBC,oLBC)
var hKBC=_v()
_(cJBC,hKBC)
if(_oz(z,19,e,s,gg)){hKBC.wxVkey=1
var fWBC=_n('list-nodata')
_rz(z,fWBC,'text',20,e,s,gg)
_(hKBC,fWBC)
}
hKBC.wxXCkey=1
hKBC.wxXCkey=3
_(oHBC,cJBC)
_(r,oHBC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_57";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_57();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-inquiry/inquiry-list/index.wxml'] = [$gwx10_XC_57, './tool-package/pages/i-inquiry/inquiry-list/index.wxml'];else __wxAppCode__['tool-package/pages/i-inquiry/inquiry-list/index.wxml'] = $gwx10_XC_57( './tool-package/pages/i-inquiry/inquiry-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/i-inquiry/inquiry-list/index.wxss'] = setCssToHead([".",[1],"page-swiper{height:100%;width:100%}\n.",[1],"carList{padding:0 ",[0,32],"}\n",],undefined,{path:"./tool-package/pages/i-inquiry/inquiry-list/index.wxss"});
}