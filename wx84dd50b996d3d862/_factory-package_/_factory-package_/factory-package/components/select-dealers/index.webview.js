$gwx12_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_12 || [];
function gz$gwx12_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'试驾网点'])
Z([3,'onReachBottom'])
Z([3,'scroll__view'])
Z([1,true])
Z([3,'scroll__view__block'])
Z([[6],[[7],[3,'dealer']],[3,'list']])
Z([3,'index'])
Z([3,'switchDealer'])
Z([[7],[3,'item']])
Z([3,'pop'])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,0]],[[6],[[7],[3,'dealer']],[3,'pageEnd']]])
Z([3,'暂无试驾网点'])
Z([[2,'>'],[[6],[[6],[[7],[3,'dealer']],[3,'list']],[3,'length']],[1,5]])
Z([[6],[[7],[3,'dealer']],[3,'pageEnd']])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_12=true;
var x=['./factory-package/components/select-dealers/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_12_1()
var bQM=_mz(z,'pop-up',['popupShow',0,'title',1],[],e,s,gg)
var oRM=_mz(z,'scroll-view',['bindscrolltolower',2,'class',1,'scrollY',2],[],e,s,gg)
var xSM=_n('view')
_rz(z,xSM,'class',5,e,s,gg)
var fUM=_v()
_(xSM,fUM)
var cVM=function(oXM,hWM,cYM,gg){
var l1M=_n('view')
var a2M=_mz(z,'outlets-card',['bind:dealer',8,'item',1,'pageName',2],[],oXM,hWM,gg)
_(l1M,a2M)
_(cYM,l1M)
return cYM
}
fUM.wxXCkey=4
_2z(z,6,cVM,e,s,gg,fUM,'item','index','index')
var oTM=_v()
_(xSM,oTM)
if(_oz(z,11,e,s,gg)){oTM.wxVkey=1
var t3M=_n('listNodata')
_rz(z,t3M,'text',12,e,s,gg)
_(oTM,t3M)
}
else if(_oz(z,13,e,s,gg)){oTM.wxVkey=2
var e4M=_n('app-load-more')
_rz(z,e4M,'loadEnd',14,e,s,gg)
_(oTM,e4M)
}
oTM.wxXCkey=1
oTM.wxXCkey=3
oTM.wxXCkey=3
_(oRM,xSM)
_(bQM,oRM)
_(r,bQM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/components/select-dealers/index.wxml'] = [$gwx12_XC_12, './factory-package/components/select-dealers/index.wxml'];else __wxAppCode__['factory-package/components/select-dealers/index.wxml'] = $gwx12_XC_12( './factory-package/components/select-dealers/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['factory-package/components/select-dealers/index.wxss'] = setCssToHead([".",[1],"scroll__view{height:100%}\n.",[1],"scroll__view__block{box-sizing:border-box;-webkit-flex:1;flex:1;padding:0 ",[0,32]," ",[0,150],"}\n",],undefined,{path:"./factory-package/components/select-dealers/index.wxss"});
}