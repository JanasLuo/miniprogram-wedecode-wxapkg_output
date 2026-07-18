$gwx14_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
function gz$gwx14_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([3,'搜索'])
Z([3,'clearSearch'])
Z([3,'getKeyReasult'])
Z([3,'searchId'])
Z([[7],[3,'searching']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[6],[[7],[3,'searchList']],[3,'length']])
Z([3,'handleChannel'])
Z([[7],[3,'searchList']])
Z([1,'search'])
Z([[2,'!'],[[6],[[7],[3,'searchList']],[3,'length']]])
Z([3,'nodata'])
Z([3,'出门在外，很快就回来…'])
Z([3,'暂无该论坛数据'])
Z([3,'handleCar'])
Z([3,'nodata-btn'])
Z([3,'去热门论坛逛逛吧'])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_2=true;
var x=['./club-package/pages/club-search/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_2_1()
var l5B=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,l5B)
var a6B=_mz(z,'club-search',['bind:clear',3,'bind:search',1,'id',2],[],e,s,gg)
_(r,a6B)
var o4B=_v()
_(r,o4B)
if(_oz(z,6,e,s,gg)){o4B.wxVkey=1
var b9B=_mz(z,'page-loading',['bind:reload',7,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(o4B,b9B)
var t7B=_v()
_(o4B,t7B)
if(_oz(z,10,e,s,gg)){t7B.wxVkey=1
var o0B=_mz(z,'club-item',['bind:channelItem',11,'itemList',1,'status',2],[],e,s,gg)
_(t7B,o0B)
}
var e8B=_v()
_(o4B,e8B)
if(_oz(z,14,e,s,gg)){e8B.wxVkey=1
var xAC=_n('view')
_rz(z,xAC,'class',15,e,s,gg)
var oBC=_mz(z,'list-nodata',['subtext',16,'text',1],[],e,s,gg)
var fCC=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var cDC=_oz(z,20,e,s,gg)
_(fCC,cDC)
_(oBC,fCC)
_(xAC,oBC)
_(e8B,xAC)
}
t7B.wxXCkey=1
t7B.wxXCkey=3
e8B.wxXCkey=1
e8B.wxXCkey=3
}
o4B.wxXCkey=1
o4B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['club-package/pages/club-search/index.wxml'] = [$gwx14_XC_2, './club-package/pages/club-search/index.wxml'];else __wxAppCode__['club-package/pages/club-search/index.wxml'] = $gwx14_XC_2( './club-package/pages/club-search/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['club-package/pages/club-search/index.wxss'] = setCssToHead(["body{background:#fff}\n.",[1],"nodata{margin-top:",[0,200],"}\n.",[1],"nodata-btn{background:rgba(0,136,255,.1);border-radius:",[0,4],";color:#111e36;font-size:",[0,28],";font-weight:700;height:",[0,80],";line-height:",[0,80],";margin-top:",[0,48],";text-align:center;width:",[0,292],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./club-package/pages/club-search/index.wxss:1:1)",{path:"./club-package/pages/club-search/index.wxss"});
}