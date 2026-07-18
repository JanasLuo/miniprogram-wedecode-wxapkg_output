$gwx11_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_6 || [];
function gz$gwx11_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tab-wrapper'])
Z([3,'onSwitchNav'])
Z([[7],[3,'currentTab']])
Z([[7],[3,'tabs']])
Z([3,'content-wrapper'])
Z([[2,'!='],[[7],[3,'currentTab']],[1,0]])
Z([3,'merchantCouponsCount'])
Z([3,'merchantCoupons'])
Z([[2,'!='],[[7],[3,'currentTab']],[1,1]])
Z([3,'commodityCouponsCount'])
Z([3,'commodityCoupons'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_6=true;
var x=['./sub-inner/my-cash-coupons/my-cash-coupons.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_6_1()
var oPG=_n('view')
var cQG=_n('view')
_rz(z,cQG,'class',0,e,s,gg)
var oRG=_mz(z,'tab',['bindchangecurrent',1,'currentTab',1,'tList',2],[],e,s,gg)
_(cQG,oRG)
_(oPG,cQG)
var lSG=_n('view')
_rz(z,lSG,'class',4,e,s,gg)
var aTG=_n('view')
_rz(z,aTG,'hidden',5,e,s,gg)
var tUG=_mz(z,'merchant-coupons',['bind:merchantCouponsCount',6,'id',1],[],e,s,gg)
_(aTG,tUG)
_(lSG,aTG)
var eVG=_n('view')
_rz(z,eVG,'hidden',8,e,s,gg)
var bWG=_mz(z,'commodity-coupons',['bind:commodityCouponsCount',9,'id',1],[],e,s,gg)
_(eVG,bWG)
_(lSG,eVG)
_(oPG,lSG)
_(r,oPG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/my-cash-coupons/my-cash-coupons.wxml'] = [$gwx11_XC_6, './sub-inner/my-cash-coupons/my-cash-coupons.wxml'];else __wxAppCode__['sub-inner/my-cash-coupons/my-cash-coupons.wxml'] = $gwx11_XC_6( './sub-inner/my-cash-coupons/my-cash-coupons.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-inner/my-cash-coupons/my-cash-coupons.wxss'] = setCssToHead([".",[1],"tab-wrapper{border-bottom:",[0,1]," solid #f2f1f0;position:fixed;top:0;width:100%;z-index:1000000}\n::-webkit-scrollbar{background-color:transparent;width:0}\n.",[1],"content-wrapper{margin-top:",[0,78],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./sub-inner/my-cash-coupons/my-cash-coupons.wxss:1:95)",{path:"./sub-inner/my-cash-coupons/my-cash-coupons.wxss"});
}