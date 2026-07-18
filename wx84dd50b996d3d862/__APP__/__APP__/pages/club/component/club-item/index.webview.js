$gwx_XC_88=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_88 || [];
function gz$gwx_XC_88_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'itemList']])
Z([3,'index'])
Z([3,'itemChannel'])
Z([[2,'?:'],[[2,'!=='],[[7],[3,'status']],[1,'search']],[1,'club-item'],[1,'club-search-item']])
Z([[7],[3,'item']])
Z([3,'club-item-img'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'logo']],[[6],[[7],[3,'item']],[3,'bbsImage']]])
Z([1,true])
Z([3,''])
Z(z[6])
Z([3,'club-item-info'])
Z([a,[3,'club-item-info-title '],[[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'series']],[1,'club-item-info-title2'],[1,'']],[3,' '],[[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'search']],[1,'club-item-info-title2 club-item-info-title3'],[1,'']]])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'bbsname']],[[6],[[7],[3,'item']],[3,'bbsName']]]])
Z([[2,'!=='],[[7],[3,'status']],[1,'search']])
Z([3,'club-item-info-num'])
Z([a,[[6],[[7],[3,'item']],[3,'topicscount']],[3,'帖子']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_88_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_88_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_88=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_88=true;
var x=['./pages/club/component/club-item/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_88_1()
var bCKC=_v()
_(r,bCKC)
var oDKC=function(oFKC,xEKC,fGKC,gg){
var hIKC=_mz(z,'view',['bindtap',2,'class',1,'data-item',2],[],oFKC,xEKC,gg)
var oJKC=_n('view')
_rz(z,oJKC,'class',5,oFKC,xEKC,gg)
var cKKC=_v()
_(oJKC,cKKC)
if(_oz(z,6,oFKC,xEKC,gg)){cKKC.wxVkey=1
var oLKC=_mz(z,'image',['lazyLoad',7,'mode',1,'src',2],[],oFKC,xEKC,gg)
_(cKKC,oLKC)
}
cKKC.wxXCkey=1
_(hIKC,oJKC)
var lMKC=_n('view')
_rz(z,lMKC,'class',10,oFKC,xEKC,gg)
var tOKC=_n('view')
_rz(z,tOKC,'class',11,oFKC,xEKC,gg)
var ePKC=_oz(z,12,oFKC,xEKC,gg)
_(tOKC,ePKC)
_(lMKC,tOKC)
var aNKC=_v()
_(lMKC,aNKC)
if(_oz(z,13,oFKC,xEKC,gg)){aNKC.wxVkey=1
var bQKC=_n('view')
_rz(z,bQKC,'class',14,oFKC,xEKC,gg)
var oRKC=_oz(z,15,oFKC,xEKC,gg)
_(bQKC,oRKC)
_(aNKC,bQKC)
}
aNKC.wxXCkey=1
_(hIKC,lMKC)
_(fGKC,hIKC)
return fGKC
}
bCKC.wxXCkey=2
_2z(z,0,oDKC,e,s,gg,bCKC,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_88";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_88();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/club/component/club-item/index.wxml'] = [$gwx_XC_88, './pages/club/component/club-item/index.wxml'];else __wxAppCode__['pages/club/component/club-item/index.wxml'] = $gwx_XC_88( './pages/club/component/club-item/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/club/component/club-item/index.wxss'] = setCssToHead([".",[1],"club-item,.",[1],"club-search-item{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;margin:",[0,20]," 0;padding:0 ",[0,32],";width:100%}\n.",[1],"club-item:first-child,.",[1],"club-search-item:first-child{margin-top:",[0,12],"}\n.",[1],"club-search-item{padding:0 ",[0,32],"}\n.",[1],"club-item-img{height:",[0,100],";width:",[0,100],"}\n.",[1],"club-item-img wx-image{border-radius:",[0,12],";height:100%;width:100%}\n.",[1],"club-item-info{margin-left:",[0,24],"}\n.",[1],"club-item-info-title,.",[1],"club-item-info-title2{color:#111e36;font-size:",[0,32],";font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,360],"}\n.",[1],"club-item-info-title2{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;width:",[0,560],"}\n.",[1],"club-item-info-title3{font-weight:400}\n.",[1],"club-item-info-num{color:#828ca0;font-size:",[0,24],";margin-top:",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/club/component/club-item/index.wxss:1:335)",{path:"./pages/club/component/club-item/index.wxss"});
}