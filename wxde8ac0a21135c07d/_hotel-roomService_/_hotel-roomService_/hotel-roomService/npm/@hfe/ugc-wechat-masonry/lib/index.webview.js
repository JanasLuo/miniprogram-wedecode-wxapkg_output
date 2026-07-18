$gwx34_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx34_XC_5 || [];
function gz$gwx34_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'ugc-masonry-wrap '],[[2,'?:'],[[7],[3,'rendering']],[1,'ugc-masonry-wrap-render'],[1,'']]])
Z([3,'ugc-masonry-container'])
Z([3,'ugc-masonry-column'])
Z([3,'ugcMasonryColumnLeft'])
Z([3,'item'])
Z([[6],[[7],[3,'columns']],[1,0]])
Z([3,'onFeedItemClick'])
Z([3,'onFeedItemView'])
Z([[7],[3,'item']])
Z([[6],[[6],[[7],[3,'item']],[3,'data']],[3,'id']])
Z(z[2])
Z([3,'ugcMasonryColumnRight'])
Z(z[4])
Z([[6],[[7],[3,'columns']],[1,1]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[2,'==='],[[7],[3,'status']],[1,'END']])
Z([3,'ugc-masonry-bottom'])
Z([3,'没有更多了~'])
Z([[2,'==='],[[7],[3,'status']],[1,'LOADING']])
Z(z[19])
Z([3,'加载中...'])
Z([[2,'==='],[[7],[3,'status']],[1,'ERROR']])
Z(z[19])
Z([3,'出错了~'])
Z([[2,'==='],[[7],[3,'status']],[1,'SUCCESS']])
Z([3,'onLoadMoreView'])
Z([3,'onTapLoadMore'])
})(__WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx34_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx34_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx34_XC_5=true;
var x=['./hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx34_XC_5_1()
var fYB=_n('view')
_rz(z,fYB,'class',0,e,s,gg)
var h1B=_n('view')
_rz(z,h1B,'class',1,e,s,gg)
var o2B=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var c3B=_v()
_(o2B,c3B)
var o4B=function(a6B,l5B,t7B,gg){
var b9B=_mz(z,'feed-item',['bind:onItemClick',6,'bind:onItemView',1,'itemData',2,'key',3],[],a6B,l5B,gg)
_(t7B,b9B)
return t7B
}
c3B.wxXCkey=4
_2z(z,5,o4B,e,s,gg,c3B,'item','index','')
_(h1B,o2B)
var o0B=_mz(z,'view',['class',10,'id',1],[],e,s,gg)
var xAC=_v()
_(o0B,xAC)
var oBC=function(cDC,fCC,hEC,gg){
var cGC=_mz(z,'feed-item',['bind:onItemClick',14,'bind:onItemView',1,'itemData',2,'key',3],[],cDC,fCC,gg)
_(hEC,cGC)
return hEC
}
xAC.wxXCkey=4
_2z(z,13,oBC,e,s,gg,xAC,'item','index','')
_(h1B,o0B)
_(fYB,h1B)
var cZB=_v()
_(fYB,cZB)
if(_oz(z,18,e,s,gg)){cZB.wxVkey=1
var oHC=_n('view')
_rz(z,oHC,'class',19,e,s,gg)
var lIC=_oz(z,20,e,s,gg)
_(oHC,lIC)
_(cZB,oHC)
}
else if(_oz(z,21,e,s,gg)){cZB.wxVkey=2
var aJC=_n('view')
_rz(z,aJC,'class',22,e,s,gg)
var tKC=_oz(z,23,e,s,gg)
_(aJC,tKC)
_(cZB,aJC)
}
else if(_oz(z,24,e,s,gg)){cZB.wxVkey=3
var eLC=_n('view')
_rz(z,eLC,'class',25,e,s,gg)
var bMC=_oz(z,26,e,s,gg)
_(eLC,bMC)
_(cZB,eLC)
}
else if(_oz(z,27,e,s,gg)){cZB.wxVkey=4
var oNC=_mz(z,'view-more',['bind:onLoadMoreView',28,'bind:onTapLoadMore',1],[],e,s,gg)
_(cZB,oNC)
}
cZB.wxXCkey=1
cZB.wxXCkey=3
_(r,fYB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx34_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx34_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxml'] = [$gwx34_XC_5, './hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxml'];else __wxAppCode__['hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxml'] = $gwx34_XC_5( './hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxss'] = setCssToHead([".",[1],"ugc-masonry-wrap{background-color:#f4f4f4}\n.",[1],"ugc-masonry-wrap-render{min-height:100vh}\n.",[1],"ugc-masonry-container{box-sizing:border-box;display:flex;justify-content:space-between;overflow:hidden}\n.",[1],"ugc-masonry-column{height:100%;width:",[0,342],"}\n.",[1],"ugc-masonry-bottom{color:#666;font-size:",[0,24],";margin:",[0,20]," 0;text-align:center}\n",],undefined,{path:"./hotel-roomService/npm/@hfe/ugc-wechat-masonry/lib/index.wxss"});
}