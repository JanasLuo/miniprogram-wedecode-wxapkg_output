$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'10000'])
Z([3,'actions-wrap'])
Z([3,'actionIdx'])
Z([[7],[3,'actionList']])
Z(z[3])
Z([3,'handleAction'])
Z([3,'action'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'type']])
Z([a,[3,'color:'],[[6],[[7],[3,'item']],[3,'color']]])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'handleHide'])
Z(z[7])
Z([3,'color:#999'])
Z([3,'取消'])
Z([[7],[3,'isIphoneX']])
Z([3,'iphonex-placeholder'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/action-sheet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var oD=_mz(z,'drawer',['visible',0,'zindex',1],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',2,e,s,gg)
var hG=_v()
_(fE,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_mz(z,'view',['bind:tap',6,'class',1,'data-item',2,'data-type',3,'style',4],[],oJ,cI,gg)
var eN=_oz(z,11,oJ,cI,gg)
_(tM,eN)
_(lK,tM)
return lK
}
hG.wxXCkey=2
_2z(z,4,oH,e,s,gg,hG,'item','actionIdx','actionIdx')
var bO=_mz(z,'view',['bind:tap',12,'class',1,'style',2],[],e,s,gg)
var oP=_oz(z,15,e,s,gg)
_(bO,oP)
_(fE,bO)
var cF=_v()
_(fE,cF)
if(_oz(z,16,e,s,gg)){cF.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',17,e,s,gg)
_(cF,xQ)
}
cF.wxXCkey=1
_(oD,fE)
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/action-sheet/index.wxml'] = [$gwx_XC_0, './components/action-sheet/index.wxml'];else __wxAppCode__['components/action-sheet/index.wxml'] = $gwx_XC_0( './components/action-sheet/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/action-sheet/index.wxss'] = setCssToHead([".",[1],"iphonex-placeholder{background-color:#fff;height:",[0,68],";margin-top:-1px;width:",[0,750],"}\n.",[1],"actions-wrap{background-color:#fff;border-top-left-radius:",[0,24],";border-top-right-radius:",[0,24],";padding-top:",[0,16],"}\n.",[1],"actions-wrap .",[1],"action{font-size:",[0,34],";font-weight:700;height:",[0,112],";line-height:",[0,112],";text-align:center}\n",],undefined,{path:"./components/action-sheet/index.wxss"});
}