$gwx_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_48 || [];
function gz$gwx_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2a2a52'])
Z(z[2])
Z([3,'handlerGobackClick'])
Z([3,'#fff'])
Z([1,false])
Z([3,'white'])
Z(z[6])
Z([3,'Lay Sky'])
Z([3,' text-purple text-xl bg-subblue padding-top-xs'])
Z([3,'image-radius bg-darkblue margin-top-sm padding-lr text-purple text-xl flex justify-center align-center flex-direction'])
Z([3,'height:80vh'])
Z([[2,'!'],[[7],[3,'hasUserInfo']]])
Z([[7],[3,'canIUseGetUserProfile']])
Z([3,'getUserProfile'])
Z([3,'bg-subblue text-purple margin-top'])
Z([3,'登录'])
Z([3,'bindGetUserInfo'])
Z(z[16])
Z([3,'getUserInfo'])
Z(z[17])
Z([3,'margin-top text-sm'])
Z([3,'开启天文观测新篇章'])
Z([3,'aspectFit'])
Z([3,'../../images/logo.png'])
Z([3,'width:250rpx;height:300rpx;opacity:0.6;'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_48=true;
var x=['./pages/user/login.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_48_1()
var cISD=_n('view')
_rz(z,cISD,'class',0,e,s,gg)
var oJSD=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'color',4,'home',5,'iconTheme',6,'searchBar',7,'title',8],[],e,s,gg)
_(cISD,oJSD)
var lKSD=_n('view')
_rz(z,lKSD,'class',10,e,s,gg)
var aLSD=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var tMSD=_v()
_(aLSD,tMSD)
if(_oz(z,13,e,s,gg)){tMSD.wxVkey=1
var eNSD=_v()
_(tMSD,eNSD)
if(_oz(z,14,e,s,gg)){eNSD.wxVkey=1
var bOSD=_mz(z,'button',['bindtap',15,'class',1],[],e,s,gg)
var oPSD=_oz(z,17,e,s,gg)
_(bOSD,oPSD)
_(eNSD,bOSD)
}
else{eNSD.wxVkey=2
var xQSD=_mz(z,'button',['bindgetuserinfo',18,'class',1,'openType',2],[],e,s,gg)
var oRSD=_oz(z,21,e,s,gg)
_(xQSD,oRSD)
_(eNSD,xQSD)
}
eNSD.wxXCkey=1
}
var fSSD=_n('view')
_rz(z,fSSD,'class',22,e,s,gg)
var cTSD=_oz(z,23,e,s,gg)
_(fSSD,cTSD)
_(aLSD,fSSD)
var hUSD=_mz(z,'image',['mode',24,'src',1,'style',2],[],e,s,gg)
_(aLSD,hUSD)
tMSD.wxXCkey=1
_(lKSD,aLSD)
_(cISD,lKSD)
_(r,cISD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/user/login.wxml'] = [$gwx_XC_48, './pages/user/login.wxml'];else __wxAppCode__['pages/user/login.wxml'] = $gwx_XC_48( './pages/user/login.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/user/login.wxss'] = setCssToHead([],undefined,{path:"./pages/user/login.wxss"});
}