$gwx_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_124 || [];
function gz$gwx_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'showServiceDue']],[[6],[[7],[3,'shop']],[3,'isServiceDue']]])
Z([[6],[[6],[[7],[3,'shop']],[3,'service']],[3,'status_text']])
Z([[7],[3,'showStoreSwitch']])
Z([[6],[[6],[[7],[3,'shop']],[3,'chainStoreInfo']],[3,'isMultiOnlineShop']])
Z([[6],[[7],[3,'shop']],[3,'chainStoreInfo']])
Z([[7],[3,'switchPageOptions']])
Z([[7],[3,'tableBooking']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'navigationbarConfigData']],[3,'navigationbar_config_type']],[1,'global']],[[2,'==='],[[6],[[7],[3,'navigationbarConfigData']],[3,'navigationbar_type']],[1,'immersion']]])
Z([1,true])
Z([[6],[[7],[3,'shop']],[3,'isMultiStore']])
Z([[7],[3,'buyerAddress']])
Z([[6],[[6],[[7],[3,'shop']],[3,'store']],[3,'image']])
Z([[6],[[6],[[7],[3,'shop']],[3,'store']],[3,'name']])
Z([[6],[[7],[3,'shop']],[3,'multiStoreSwitch']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'showShopStatus']],[[7],[3,'isShopClosed']]],[[2,'!'],[[7],[3,'isRetailShelf']]]])
Z([[7],[3,'shopClosedDesc']])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_124=true;
var x=['./pages/common/page-container/components/shop/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_124_1()
var fMTB=_v()
_(r,fMTB)
if(_oz(z,0,e,s,gg)){fMTB.wxVkey=1
var oPTB=_n('a')
_rz(z,oPTB,'statusText',1,e,s,gg)
_(fMTB,oPTB)
}
var cNTB=_v()
_(r,cNTB)
if(_oz(z,2,e,s,gg)){cNTB.wxVkey=1
var cQTB=_v()
_(cNTB,cQTB)
if(_oz(z,3,e,s,gg)){cQTB.wxVkey=1
var oRTB=_mz(z,'d',['info',4,'pageOptions',1,'tableBooking',2,'useImmersion',3],[],e,s,gg)
_(cQTB,oRTB)
}
else{cQTB.wxVkey=2
var lSTB=_v()
_(cQTB,lSTB)
if(_oz(z,9,e,s,gg)){lSTB.wxVkey=1
var aTTB=_mz(z,'c',['buyerAddress',10,'storeImage',1,'storeName',2,'storeSwitch',3],[],e,s,gg)
_(lSTB,aTTB)
}
lSTB.wxXCkey=1
lSTB.wxXCkey=3
}
cQTB.wxXCkey=1
cQTB.wxXCkey=3
cQTB.wxXCkey=3
}
var hOTB=_v()
_(r,hOTB)
if(_oz(z,14,e,s,gg)){hOTB.wxVkey=1
var tUTB=_mz(z,'b',['businessTime',15,'isMultiStore',1],[],e,s,gg)
_(hOTB,tUTB)
}
fMTB.wxXCkey=1
fMTB.wxXCkey=3
cNTB.wxXCkey=1
cNTB.wxXCkey=3
hOTB.wxXCkey=1
hOTB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/page-container/components/shop/index.wxml'] = [$gwx_XC_124, './pages/common/page-container/components/shop/index.wxml'];else __wxAppCode__['pages/common/page-container/components/shop/index.wxml'] = $gwx_XC_124( './pages/common/page-container/components/shop/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/common/page-container/components/shop/index.wxss'] = setCssToHead([],undefined,{path:"./pages/common/page-container/components/shop/index.wxss"});
}