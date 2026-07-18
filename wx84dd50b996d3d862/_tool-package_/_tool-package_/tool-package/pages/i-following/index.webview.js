$gwx10_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_53 || [];
function gz$gwx10_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'i-container'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'pageList']])
Z([3,'index'])
Z([3,'unfollow'])
Z([[7],[3,'item']])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'pageList']],[3,'length']],[1,0]]])
Z([3,'padding-top: 200rpx;'])
Z([[2,'>'],[[6],[[7],[3,'pageList']],[3,'length']],[1,10]])
Z([3,'没有更多了'])
Z([[7],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_53=true;
var x=['./tool-package/pages/i-following/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_53_1()
var oX9B=_mz(z,'page-loading',['networkAwait',0,'networkFailed',1],[],e,s,gg)
_(r,oX9B)
var lY9B=_mz(z,'view',['class',2,'hidden',1],[],e,s,gg)
var e29B=_v()
_(lY9B,e29B)
var b39B=function(x59B,o49B,o69B,gg){
var c89B=_mz(z,'follow-card',['bind:unfollow',6,'item',1],[],x59B,o49B,gg)
_(o69B,c89B)
return o69B
}
e29B.wxXCkey=4
_2z(z,4,b39B,e,s,gg,e29B,'item','index','index')
var aZ9B=_v()
_(lY9B,aZ9B)
if(_oz(z,8,e,s,gg)){aZ9B.wxVkey=1
var h99B=_n('view')
_rz(z,h99B,'style',9,e,s,gg)
var o09B=_n('app-nodata')
_(h99B,o09B)
_(aZ9B,h99B)
}
var t19B=_v()
_(lY9B,t19B)
if(_oz(z,10,e,s,gg)){t19B.wxVkey=1
var cA0B=_mz(z,'app-load-more',['endText',11,'loadEnd',1],[],e,s,gg)
_(t19B,cA0B)
}
aZ9B.wxXCkey=1
aZ9B.wxXCkey=3
t19B.wxXCkey=1
t19B.wxXCkey=3
_(r,lY9B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/i-following/index.wxml'] = [$gwx10_XC_53, './tool-package/pages/i-following/index.wxml'];else __wxAppCode__['tool-package/pages/i-following/index.wxml'] = $gwx10_XC_53( './tool-package/pages/i-following/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/i-following/index.wxss'] = setCssToHead([[2,"./tool-package/pages/i-following/index.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./tool-package/pages/i-following/index.wxss:1:1)",{path:"./tool-package/pages/i-following/index.wxss"});
}