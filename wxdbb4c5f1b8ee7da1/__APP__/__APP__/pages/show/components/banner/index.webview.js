$gwx_XC_70=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_70 || [];
function gz$gwx_XC_70_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]]])
Z([a,[3,'banner '],[[2,'?:'],[[2,'==='],[[7],[3,'bannerType']],[1,'orderDetail']],[1,' order-detail-banner '],[1,'']],[3,' custom-banner']])
Z([[6],[[7],[3,'swiperOptions']],[3,'autoplay']])
Z([3,'onBannerChange'])
Z([[6],[[7],[3,'swiperOptions']],[3,'circular']])
Z([[6],[[7],[3,'swiperOptions']],[3,'current']])
Z([[6],[[7],[3,'swiperOptions']],[3,'duration']])
Z([[6],[[7],[3,'swiperOptions']],[3,'activeColor']])
Z([[6],[[7],[3,'swiperOptions']],[3,'indicatorColor']])
Z([[6],[[7],[3,'swiperOptions']],[3,'indicatorDots']])
Z([[6],[[7],[3,'swiperOptions']],[3,'interval']])
Z([[7],[3,'bannerList']])
Z([3,'mainImg'])
Z([3,'clickDotAndJump'])
Z([[7],[3,'index']])
Z([3,'img-wrapper'])
Z([3,'bannerimg'])
Z([[6],[[7],[3,'item']],[3,'mainImg']])
Z([3,'img-border-modal'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_70_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_70_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_70=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_70=true;
var x=['./pages/show/components/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_70_1()
var x3VC=_v()
_(r,x3VC)
if(_oz(z,0,e,s,gg)){x3VC.wxVkey=1
var o4VC=_n('view')
_rz(z,o4VC,'class',1,e,s,gg)
var f5VC=_mz(z,'swiper',['autoplay',2,'bindchange',1,'circular',2,'current',3,'duration',4,'indicatorActiveColor',5,'indicatorColor',6,'indicatorDots',7,'interval',8],[],e,s,gg)
var c6VC=_v()
_(f5VC,c6VC)
var h7VC=function(c9VC,o8VC,o0VC,gg){
var aBWC=_mz(z,'swiper-item',['catchtap',13,'data-index',1],[],c9VC,o8VC,gg)
var tCWC=_n('view')
_rz(z,tCWC,'class',15,c9VC,o8VC,gg)
var eDWC=_mz(z,'image',['class',16,'src',1],[],c9VC,o8VC,gg)
_(tCWC,eDWC)
var bEWC=_n('view')
_rz(z,bEWC,'class',18,c9VC,o8VC,gg)
_(tCWC,bEWC)
_(aBWC,tCWC)
_(o0VC,aBWC)
return o0VC
}
c6VC.wxXCkey=2
_2z(z,11,h7VC,e,s,gg,c6VC,'item','index','mainImg')
_(o4VC,f5VC)
_(x3VC,o4VC)
}
x3VC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_70";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_70();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/banner/index.wxml'] = [$gwx_XC_70, './pages/show/components/banner/index.wxml'];else __wxAppCode__['pages/show/components/banner/index.wxml'] = $gwx_XC_70( './pages/show/components/banner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/banner/index.wxss'] = setCssToHead([".",[1],"banner{height:",[0,120],"}\n.",[1],"banner.",[1],"order-detail-banner,.",[1],"banner.",[1],"order-detail-banner .",[1],"bannerimg{height:",[0,166],"}\n.",[1],"banner wx-swiper{height:100%}\n.",[1],"banner .",[1],"bannerimg{height:",[0,120],";width:100%}\n.",[1],"banner .",[1],"bannerimg,.",[1],"banner .",[1],"swiper-container-horizontal{border-radius:",[0,12],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/components/banner/index.wxss:1:112)",{path:"./pages/show/components/banner/index.wxss"});
}