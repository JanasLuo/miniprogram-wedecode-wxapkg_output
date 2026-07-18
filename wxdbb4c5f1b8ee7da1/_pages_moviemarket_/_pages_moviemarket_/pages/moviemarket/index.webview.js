$gwx44_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx44_XC_0 || [];
function gz$gwx44_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'marketData']])
Z(z[0])
Z([[7],[3,'movieMarketId']])
Z([[2,'=='],[[7],[3,'status']],[1,'03']])
Z([3,'initData'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'status']],[1,'01']],[1,1],[1,2]])
Z([[2,'||'],[[2,'=='],[[7],[3,'status']],[1,'01']],[[2,'=='],[[7],[3,'status']],[1,'02']]])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx44_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx44_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx44_XC_0=true;
var x=['./pages/moviemarket/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx44_XC_0_1()
var oB=e_[x[0]].j
var xC=_v()
_(r,xC)
if(_oz(z,0,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'market',['marketData',1,'movieMarketId',1],[],e,s,gg)
_(xC,fE)
}
var cF=_n('loading')
_rz(z,cF,'visible',3,e,s,gg)
_(r,cF)
var hG=_mz(z,'exception',['bindrefresh',4,'type',1,'visible',2],[],e,s,gg)
_(r,hG)
var oD=_v()
_(r,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var oH=_mz(z,'yoda-slider',['bind:sliderEvent',8,'id',1,'title',2],[],e,s,gg)
_(oD,oH)
}
_ic(x[1],e_,x[0],e,s,r,gg);
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
oD.wxXCkey=3
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx44_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx44_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/moviemarket/index.wxml'] = [$gwx44_XC_0, './pages/moviemarket/index.wxml'];else __wxAppCode__['pages/moviemarket/index.wxml'] = $gwx44_XC_0( './pages/moviemarket/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/moviemarket/index.wxss'] = setCssToHead([],undefined,{path:"./pages/moviemarket/index.wxss"});
}