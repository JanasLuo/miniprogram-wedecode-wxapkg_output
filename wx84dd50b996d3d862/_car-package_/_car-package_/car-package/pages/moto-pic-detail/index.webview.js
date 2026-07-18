$gwx9_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx9_XC_42 || [];
function gz$gwx9_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'#000000'])
Z([3,'onReload'])
Z([3,'#ffffff'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'image-content'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'height: 0;'])
Z([[7],[3,'tabCurrent']])
Z([3,'tabActiveChange'])
Z([1,true])
Z([1,1])
Z(z[10])
Z(z[0])
Z(z[2])
Z([[7],[3,'tabList']])
Z([1,false])
Z([[6],[[7],[3,'picList']],[3,'length']])
Z([3,'swiperChange'])
Z([3,'clickImg'])
Z([3,'getLastList'])
Z([3,'getNextList'])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'tabList']],[[7],[3,'tabCurrent']]],[3,'total']])
Z([[7],[3,'picList']])
Z([[7],[3,'moto']])
Z([[6],[[7],[3,'tabList']],[3,'length']])
Z([3,'motoOperateArea'])
Z([3,'handleContact'])
Z([3,'handleGetPrice'])
Z([[7],[3,'dealerList']])
Z(z[10])
Z([3,'4|2|1936|23513|204905|304133'])
Z([[7],[3,'seriesid']])
Z([3,'motoInquiry'])
Z([[7],[3,'pageType']])
Z(z[30])
Z([3,'motoDealer'])
Z(z[3])
Z(z[4])
Z([1,3])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx9_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx9_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx9_XC_42=true;
var x=['./car-package/pages/moto-pic-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx9_XC_42_1()
var o6NB=_mz(z,'app-loading',['background',0,'bind:reload',1,'color',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,o6NB)
var f7NB=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var h9NB=_n('view')
_rz(z,h9NB,'style',7,e,s,gg)
var o0NB=_mz(z,'app-tab-list',['activeTab',8,'bind:switch',1,'fixed',2,'moto',3,'separators',4,'tabBackgroundColor',5,'tabInactiveTextColor',6,'tabs',7,'underline',8],[],e,s,gg)
_(h9NB,o0NB)
_(f7NB,h9NB)
var c8NB=_v()
_(f7NB,c8NB)
if(_oz(z,17,e,s,gg)){c8NB.wxVkey=1
var cAOB=_mz(z,'pic-swiper',['bind:change',18,'bind:clickimg',1,'bind:last',2,'bind:next',3,'current',4,'currentImgTotal',5,'list',6,'moto',7],[],e,s,gg)
_(c8NB,cAOB)
}
c8NB.wxXCkey=1
c8NB.wxXCkey=3
_(r,f7NB)
var x5NB=_v()
_(r,x5NB)
if(_oz(z,26,e,s,gg)){x5NB.wxVkey=1
var oBOB=_n('view')
_rz(z,oBOB,'id',27,e,s,gg)
var lCOB=_mz(z,'moto-operate-area',['bind:contact',28,'bind:price',1,'dealerList',2,'isBlack',3,'linkid',4,'seriesid',5],[],e,s,gg)
_(oBOB,lCOB)
_(x5NB,oBOB)
var aDOB=_mz(z,'moto-inquiry',['id',34,'pageType',1],[],e,s,gg)
_(x5NB,aDOB)
var tEOB=_mz(z,'moto-dealer',['dealerList',36,'id',1,'networkAwait',2,'networkFailed',3,'zIndex',4],[],e,s,gg)
_(x5NB,tEOB)
}
var eFOB=_n('app-privacy-setting')
_rz(z,eFOB,'id',41,e,s,gg)
_(r,eFOB)
x5NB.wxXCkey=1
x5NB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx9_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx9_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['car-package/pages/moto-pic-detail/index.wxml'] = [$gwx9_XC_42, './car-package/pages/moto-pic-detail/index.wxml'];else __wxAppCode__['car-package/pages/moto-pic-detail/index.wxml'] = $gwx9_XC_42( './car-package/pages/moto-pic-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['car-package/pages/moto-pic-detail/index.wxss'] = setCssToHead(["body{background-color:#000}\n.",[1],"image-content{box-sizing:border-box;color:#fff;height:100vh;padding-bottom:",[0,100],";position:relative;width:100vw}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./car-package/pages/moto-pic-detail/index.wxss:1:1)",{path:"./car-package/pages/moto-pic-detail/index.wxss"});
}