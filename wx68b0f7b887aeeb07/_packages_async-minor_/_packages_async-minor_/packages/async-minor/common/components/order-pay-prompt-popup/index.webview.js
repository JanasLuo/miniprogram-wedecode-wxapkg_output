$gwx57_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx57_XC_10 || [];
function gz$gwx57_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([3,'order-pay-prompt-popup'])
Z([[7],[3,'open']])
Z([1,299])
Z([3,'order-pay-prompt-popup-container'])
Z([3,'order-pay-prompt-popup-title'])
Z([3,'order-pay-prompt-popup-title_text'])
Z([a,[[2,'||'],[[6],[[7],[3,'orderInfo']],[3,'title']],[1,'你有一份订单待支付']]])
Z([3,'timeEndHandle'])
Z([[6],[[7],[3,'orderInfo']],[3,'descTemplate']])
Z([[6],[[7],[3,'orderInfo']],[3,'evaluateList']])
Z([[2,'==='],[[6],[[6],[[7],[3,'orderInfo']],[3,'goods']],[3,'length']],[1,1]])
Z([[6],[[7],[3,'orderInfo']],[3,'goods']])
Z([[7],[3,'orderPath']])
Z([[6],[[7],[3,'orderInfo']],[3,'payPrice']])
Z([[2,'>'],[[6],[[6],[[7],[3,'orderInfo']],[3,'goods']],[3,'length']],[1,1]])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'btnEventHandle'])
})(__WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx57_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx57_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx57_XC_10=true;
var x=['./packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx57_XC_10_1()
var lOD=_mz(z,'a',['closeOnClickOverlay',0,'customClass',1,'show',1,'zIndex',2],[],e,s,gg)
var aPD=_n('view')
_rz(z,aPD,'class',4,e,s,gg)
var bSD=_n('view')
_rz(z,bSD,'class',5,e,s,gg)
var oTD=_n('text')
_rz(z,oTD,'class',6,e,s,gg)
var xUD=_oz(z,7,e,s,gg)
_(oTD,xUD)
_(bSD,oTD)
_(aPD,bSD)
var oVD=_mz(z,'c',['bindbtnevent',8,'tip',1],[],e,s,gg)
_(aPD,oVD)
var fWD=_n('e')
_rz(z,fWD,'evaluateList',10,e,s,gg)
_(aPD,fWD)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,11,e,s,gg)){tQD.wxVkey=1
var cXD=_mz(z,'d',['goods',12,'orderPath',1,'payPrice',2],[],e,s,gg)
_(tQD,cXD)
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,15,e,s,gg)){eRD.wxVkey=1
var hYD=_mz(z,'f',['goods',16,'orderPath',1,'payPrice',2],[],e,s,gg)
_(eRD,hYD)
}
var oZD=_n('b')
_rz(z,oZD,'bindbtnevent',19,e,s,gg)
_(aPD,oZD)
tQD.wxXCkey=1
tQD.wxXCkey=3
eRD.wxXCkey=1
eRD.wxXCkey=3
_(lOD,aPD)
_(r,lOD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx57_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx57_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'] = [$gwx57_XC_10, './packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'];else __wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxml'] = $gwx57_XC_10( './packages/async-minor/common/components/order-pay-prompt-popup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-minor/common/components/order-pay-prompt-popup/index.wxss'] = setCssToHead([".",[1],"order-pay-prompt-popup{border-radius:var(----theme-radius-dialog,16px)}\n.",[1],"order-pay-prompt-popup-container{background-color:#fff;padding:24px;text-align:center}\n.",[1],"order-pay-prompt-popup-title{margin-bottom:8px}\n.",[1],"order-pay-prompt-popup-title_text{font-size:16px;line-height:20px;color:#323233;font-weight:700}\n",],undefined,{path:"./packages/async-minor/common/components/order-pay-prompt-popup/index.wxss"});
}