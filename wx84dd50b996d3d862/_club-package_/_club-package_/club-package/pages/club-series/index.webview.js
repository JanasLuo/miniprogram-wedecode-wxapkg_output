$gwx14_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_3 || [];
function gz$gwx14_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'车系论坛'])
Z([3,'transparent'])
Z([3,'#333333'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'club-series'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'club-series-head'])
Z([a,[3,'top: '],[[7],[3,'navigationBarHeight']],[3,'px;']])
Z([a,[[7],[3,'brandname']]])
Z([3,'club-series-main'])
Z([[2,'&&'],[[7],[3,'pageEnd']],[[2,'==='],[[6],[[7],[3,'clubItemList']],[3,'length']],[1,0]]])
Z([3,'暂无数据'])
Z([1,false])
Z([3,'handleChannel'])
Z([[7],[3,'clubItemList']])
Z([1,'series'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_3=true;
var x=['./club-package/pages/club-series/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_3_1()
var oFC=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,oFC)
var cGC=_mz(z,'page-loading',['background',3,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,cGC)
var oHC=_mz(z,'view',['class',7,'hidden',1],[],e,s,gg)
var lIC=_mz(z,'view',['class',9,'style',1],[],e,s,gg)
var aJC=_oz(z,11,e,s,gg)
_(lIC,aJC)
_(oHC,lIC)
var tKC=_n('view')
_rz(z,tKC,'class',12,e,s,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,13,e,s,gg)){eLC.wxVkey=1
var bMC=_n('list-nodata')
_rz(z,bMC,'text',14,e,s,gg)
_(eLC,bMC)
}
else{eLC.wxVkey=2
var oNC=_n('scroll-view')
_rz(z,oNC,'scrollX',15,e,s,gg)
var xOC=_mz(z,'club-item',['bind:channelItem',16,'itemList',1,'status',2],[],e,s,gg)
_(oNC,xOC)
_(eLC,oNC)
}
eLC.wxXCkey=1
eLC.wxXCkey=3
eLC.wxXCkey=3
_(oHC,tKC)
_(r,oHC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-series/index.wxml'] = [$gwx14_XC_3, './club-package/pages/club-series/index.wxml'];else __wxAppCode__['club-package/pages/club-series/index.wxml'] = $gwx14_XC_3( './club-package/pages/club-series/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['club-package/pages/club-series/index.wxss'] = setCssToHead(["body{background:#fff}\n.",[1],"club-series{position:relative;width:100%}\n.",[1],"club-series-head{background:linear-gradient(90deg,#f1f3f6,#fff);box-sizing:border-box;color:#828ca0;font-size:",[0,24],";font-weight:700;height:",[0,60],";left:0;line-height:",[0,60],";padding-left:",[0,32],";position:fixed;width:100%;z-index:2}\n.",[1],"club-series-main{background:#fff;margin-top:",[0,60],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./club-package/pages/club-series/index.wxss:1:1)",{path:"./club-package/pages/club-series/index.wxss"});
}