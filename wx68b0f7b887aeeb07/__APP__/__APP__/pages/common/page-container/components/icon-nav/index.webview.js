$gwx_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_120 || [];
function gz$gwx_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[6],[[7],[3,'navIcon']],[3,'length']],[1,0]])
Z([[7],[3,'navIcon']])
Z([3,'icon'])
Z([a,[3,'wsc-page-nav-icon wsc-page-nav-icon--'],[[6],[[7],[3,'item']],[3,'position']]])
Z([[6],[[7],[3,'item']],[3,'style']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'action']],[1,'contact']])
Z([3,'onContactBack'])
Z([3,'wsc-page-nav-icon__btn'])
Z([3,'contact'])
Z([3,'wsc-page-nav-icon__img'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'action']],[1,'jump-miniprogram']])
Z([[6],[[6],[[7],[3,'item']],[3,'extraData']],[3,'appid']])
Z([3,'none'])
Z([3,'miniProgram'])
Z(z[9])
Z(z[10])
Z([1,true])
Z([3,'__handleWscPageNavIconClick'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'action']])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_120=true;
var x=['./pages/common/page-container/components/icon-nav/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_120_1()
var a0RB=_v()
_(r,a0RB)
if(_oz(z,0,e,s,gg)){a0RB.wxVkey=1
var tASB=_n('view')
var eBSB=_v()
_(tASB,eBSB)
var bCSB=function(xESB,oDSB,oFSB,gg){
var cHSB=_mz(z,'view',['class',3,'style',1],[],xESB,oDSB,gg)
var hISB=_v()
_(cHSB,hISB)
if(_oz(z,5,xESB,oDSB,gg)){hISB.wxVkey=1
var oJSB=_mz(z,'button',['bindcontact',6,'class',1,'openType',2],[],xESB,oDSB,gg)
var cKSB=_mz(z,'image',['class',9,'src',1],[],xESB,oDSB,gg)
_(oJSB,cKSB)
_(hISB,oJSB)
}
else if(_oz(z,11,xESB,oDSB,gg)){hISB.wxVkey=2
var oLSB=_mz(z,'navigator',['appId',12,'hoverClass',1,'target',2],[],xESB,oDSB,gg)
var lMSB=_mz(z,'image',['class',15,'src',1],[],xESB,oDSB,gg)
_(oLSB,lMSB)
_(hISB,oLSB)
}
else{hISB.wxVkey=3
var aNSB=_mz(z,'image',['bindtap',18,'class',1,'data-action',2,'src',3],[],xESB,oDSB,gg)
_(hISB,aNSB)
}
hISB.wxXCkey=1
_(oFSB,cHSB)
return oFSB
}
eBSB.wxXCkey=2
_2z(z,1,bCSB,e,s,gg,eBSB,'item','index','icon')
_(a0RB,tASB)
}
a0RB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/common/page-container/components/icon-nav/index.wxml'] = [$gwx_XC_120, './pages/common/page-container/components/icon-nav/index.wxml'];else __wxAppCode__['pages/common/page-container/components/icon-nav/index.wxml'] = $gwx_XC_120( './pages/common/page-container/components/icon-nav/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/common/page-container/components/icon-nav/index.wxss'] = setCssToHead([".",[1],"wsc-page-nav-icon{position:fixed;z-index:1}\n.",[1],"wsc-page-nav-icon--right{right:15px;top:50%}\n.",[1],"wsc-page-nav-icon--right-bottom{right:15px;bottom:30px}\n.",[1],"wsc-page-nav-icon__btn{background:none;width:auto;height:auto;-webkit-appearance:none;appearance:none;padding:0;line-height:0}\n.",[1],"wsc-page-nav-icon__btn:after{border:0}\n.",[1],"wsc-page-nav-icon__img{width:50px;height:50px}\n",],undefined,{path:"./pages/common/page-container/components/icon-nav/index.wxss"});
}