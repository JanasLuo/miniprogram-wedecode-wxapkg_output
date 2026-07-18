$gwx_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_2 || [];
function gz$gwx_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'refresh-wrap'])
Z([[2,'?:'],[[7],[3,'backgroundColor']],[[2,'+'],[[2,'+'],[1,'background-color:'],[[7],[3,'backgroundColor']]],[1,';']],[1,'']])
Z([3,'refresh'])
Z([[2,'?:'],[[7],[3,'color']],[[2,'+'],[[2,'+'],[1,'border-color:'],[[7],[3,'color']]],[1,';']],[1,'']])
Z([[6],[[7],[3,'m1']],[3,'touchEnd']])
Z([[6],[[7],[3,'m1']],[3,'touchMove']])
Z([[6],[[7],[3,'m1']],[3,'touchStart']])
Z([[6],[[7],[3,'m1']],[3,'onRefreshed']])
Z([[6],[[7],[3,'m1']],[3,'onRefreshing']])
Z([3,'wrap'])
Z([[7],[3,'distMax']])
Z([[7],[3,'reachTop']])
Z([[7],[3,'refreshed']])
Z([[7],[3,'refreshing']])
Z([3,'intersection-dot'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_2=true;
var x=['./components/pullDownRefresh/pullDownRefresh.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_2_1()
var lAD=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aBD=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
_(lAD,aBD)
_(r,lAD)
var tCD=_mz(z,'view',['bind:touchend',4,'bind:touchmove',1,'bind:touchstart',2,'change:refreshed',3,'change:refreshing',4,'class',5,'data-dist-max',6,'data-reach-top',7,'refreshed',8,'refreshing',9],[],e,s,gg)
var eDD=_n('view')
_rz(z,eDD,'class',14,e,s,gg)
_(tCD,eDD)
var bED=_n('slot')
_(tCD,bED)
_(r,tCD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/pullDownRefresh/pullDownRefresh.wxml'] = [$gwx_XC_2, './components/pullDownRefresh/pullDownRefresh.wxml'];else __wxAppCode__['components/pullDownRefresh/pullDownRefresh.wxml'] = $gwx_XC_2( './components/pullDownRefresh/pullDownRefresh.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/pullDownRefresh/pullDownRefresh.wxss'] = setCssToHead(["@-webkit-keyframes rolling{0%{-webkit-transform:rotate(135deg);transform:rotate(135deg)}\n100%{-webkit-transform:rotate(495deg);transform:rotate(495deg)}\n}@keyframes rolling{0%{-webkit-transform:rotate(135deg);transform:rotate(135deg)}\n100%{-webkit-transform:rotate(495deg);transform:rotate(495deg)}\n}@-webkit-keyframes fadeout{0%{opacity:1;-webkit-transform:rotate(135deg) scale(1);transform:rotate(135deg) scale(1)}\n100%{opacity:0;-webkit-transform:rotate(135deg) scale(0);transform:rotate(135deg) scale(0)}\n}@keyframes fadeout{0%{opacity:1;-webkit-transform:rotate(135deg) scale(1);transform:rotate(135deg) scale(1)}\n100%{opacity:0;-webkit-transform:rotate(135deg) scale(0);transform:rotate(135deg) scale(0)}\n}.",[1],"refresh-wrap{-webkit-align-items:center;align-items:center;background-color:#fff;border-radius:50%;box-shadow:0 0 6px 1px #ccc;display:-webkit-flex;display:flex;height:42px;-webkit-justify-content:center;justify-content:center;left:50%;margin-left:-21px;opacity:0;position:fixed;top:-50px;width:42px;z-index:999}\n.",[1],"refresh-wrap.",[1],"transition{transition:top .3s ease-in-out,opacity .3s ease-in-out,-webkit-transform .3s ease-in-out;transition:top .3s ease-in-out,opacity .3s ease-in-out,transform .3s ease-in-out;transition:top .3s ease-in-out,opacity .3s ease-in-out,transform .3s ease-in-out,-webkit-transform .3s ease-in-out}\n.",[1],"refresh-wrap.",[1],"animation{-webkit-animation:rolling .6s linear infinite;animation:rolling .6s linear infinite;transition:top .3s ease-in-out,opacity .3s ease-in-out}\n.",[1],"refresh-wrap.",[1],"fadeout{-webkit-animation:fadeout .3s ease-in-out;animation:fadeout .3s ease-in-out}\n.",[1],"refresh-wrap .",[1],"refresh{border:3px solid #000;border-radius:50%;border-top-color:transparent!important;box-sizing:border-box;height:24px;width:24px}\n.",[1],"refresh-wrap.",[1],"fadeout .",[1],"refresh{opacity:0}\n.",[1],"wrap{height:100%;position:relative;width:100%}\n.",[1],"wrap .",[1],"intersection-dot{height:10px;left:0;position:absolute;top:0;visibility:hidden;width:10px}\n",],undefined,{path:"./components/pullDownRefresh/pullDownRefresh.wxss"});
}