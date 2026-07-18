$gwx_XC_59=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_59 || [];
function gz$gwx_XC_59_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_59_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_59_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_59_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerList']],[[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,0]]])
Z([3,'banner custom-banner'])
Z([3,'img-border-modal custom-modal'])
Z([[6],[[7],[3,'swiperOptions']],[3,'autoplay']])
Z([3,'onBannerChagne'])
Z([[6],[[7],[3,'swiperOptions']],[3,'circular']])
Z([[6],[[7],[3,'swiperOptions']],[3,'current']])
Z([[6],[[7],[3,'swiperOptions']],[3,'duration']])
Z([[6],[[7],[3,'swiperOptions']],[3,'interval']])
Z([[7],[3,'bannerList']])
Z([3,'mainImg'])
Z([3,'clickDotAndJump'])
Z([[7],[3,'index']])
Z([3,'img-wrapper custom-img-wrapper'])
Z([[7],[3,'widthFix']])
Z([3,'bannerimg'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'mainImg']])
Z(z[15])
Z(z[17])
Z([[2,'>'],[[6],[[7],[3,'bannerList']],[3,'length']],[1,1]])
Z([3,'dots custom-dots'])
Z(z[9])
Z(z[10])
Z([a,[3,'dot'],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'swiperCurrent']]],[1,' active'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_59_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_59_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_59=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_59=true;
var x=['./pages/show/components/ad-banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_59_1()
var tCPC=_v()
_(r,tCPC)
if(_oz(z,0,e,s,gg)){tCPC.wxVkey=1
var eDPC=_n('view')
_rz(z,eDPC,'class',1,e,s,gg)
var oFPC=_n('view')
_rz(z,oFPC,'class',2,e,s,gg)
_(eDPC,oFPC)
var xGPC=_mz(z,'swiper',['autoplay',3,'bindchange',1,'circular',2,'current',3,'duration',4,'interval',5],[],e,s,gg)
var oHPC=_v()
_(xGPC,oHPC)
var fIPC=function(hKPC,cJPC,oLPC,gg){
var oNPC=_mz(z,'swiper-item',['catchtap',11,'data-index',1],[],hKPC,cJPC,gg)
var lOPC=_n('view')
_rz(z,lOPC,'class',13,hKPC,cJPC,gg)
var aPPC=_v()
_(lOPC,aPPC)
if(_oz(z,14,hKPC,cJPC,gg)){aPPC.wxVkey=1
var tQPC=_mz(z,'image',['class',15,'mode',1,'src',2],[],hKPC,cJPC,gg)
_(aPPC,tQPC)
}
else{aPPC.wxVkey=2
var eRPC=_mz(z,'image',['class',18,'src',1],[],hKPC,cJPC,gg)
_(aPPC,eRPC)
}
aPPC.wxXCkey=1
_(oNPC,lOPC)
_(oLPC,oNPC)
return oLPC
}
oHPC.wxXCkey=2
_2z(z,9,fIPC,e,s,gg,oHPC,'item','index','mainImg')
_(eDPC,xGPC)
var bEPC=_v()
_(eDPC,bEPC)
if(_oz(z,20,e,s,gg)){bEPC.wxVkey=1
var bSPC=_n('view')
_rz(z,bSPC,'class',21,e,s,gg)
var oTPC=_v()
_(bSPC,oTPC)
var xUPC=function(fWPC,oVPC,cXPC,gg){
var oZPC=_n('view')
_rz(z,oZPC,'class',24,fWPC,oVPC,gg)
_(cXPC,oZPC)
return cXPC
}
oTPC.wxXCkey=2
_2z(z,22,xUPC,e,s,gg,oTPC,'item','index','mainImg')
_(bEPC,bSPC)
}
bEPC.wxXCkey=1
_(tCPC,eDPC)
}
tCPC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_59";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_59();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/ad-banner/index.wxml'] = [$gwx_XC_59, './pages/show/components/ad-banner/index.wxml'];else __wxAppCode__['pages/show/components/ad-banner/index.wxml'] = $gwx_XC_59( './pages/show/components/ad-banner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/ad-banner/index.wxss'] = setCssToHead([".",[1],"banner{border-radius:",[0,16],"}\n.",[1],"banner,.",[1],"banner wx-swiper{height:",[0,120],";overflow:hidden;position:relative}\n.",[1],"banner wx-swiper{border-radius:",[0,20],";z-index:1}\n.",[1],"banner wx-swiper wx-swiper-item{height:",[0,120],"}\n.",[1],"banner wx-swiper wx-swiper-item .",[1],"img-wrapper{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,120],";overflow:hidden}\n.",[1],"banner wx-swiper wx-swiper-item .",[1],"img-wrapper .",[1],"bannerimg{height:100%;width:100%}\n.",[1],"banner .",[1],"dots{bottom:",[0,8],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:absolute;right:0;z-index:99}\n.",[1],"banner .",[1],"dots .",[1],"dot{background:#fff;border-radius:",[0,4],";height:",[0,6],";margin:0 ",[0,6],";opacity:.5;transition:all .6s;width:",[0,6],"}\n.",[1],"banner .",[1],"dots .",[1],"dot.",[1],"active{opacity:1;width:",[0,16],"}\n.",[1],"img-border-modal{border:",[0,1]," solid rgba(0,0,0,.1);border-radius:",[0,20],";bottom:0;left:0;pointer-events:none;position:absolute;right:0;top:0;touch-action:none;z-index:10}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/components/ad-banner/index.wxss:1:344)",{path:"./pages/show/components/ad-banner/index.wxss"});
}