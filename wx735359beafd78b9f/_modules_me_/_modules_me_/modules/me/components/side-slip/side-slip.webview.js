$gwx8_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_0 || [];
function gz$gwx8_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'width: '],[[7],[3,'visibleWidth']],[3,'rpx;']])
Z([a,z[0][1],[[2,'+'],[[7],[3,'visibleWidth']],[[2,'*'],[[7],[3,'hiddenWidth']],[1,2]]],[3,'rpx; height: '],[[7],[3,'height']],[3,'rpx; margin-left: -'],[[7],[3,'hiddenWidth']],[3,'rpx']])
Z([3,'onTouchStart'])
Z([3,'onTouchEnd'])
Z([3,'onScroll'])
Z([3,'horizontal'])
Z([[7],[3,'disabled']])
Z([a,z[0][1],[[2,'+'],[[7],[3,'visibleWidth']],[[7],[3,'hiddenWidth']]],z[1][3],z[1][4],z[1][7]])
Z([[7],[3,'xOffset']])
Z([a,[3,'content-wrapper '],[[2,'&&'],[[7],[3,'open']],[1,'open']]])
Z([3,'visible-content-wrapper'])
Z([[7],[3,'open']])
Z([3,'reset'])
Z([3,'visible-content-wrapper-mask'])
Z([3,'visible-content'])
Z([3,'hidden-content'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_0=true;
var x=['./modules/me/components/side-slip/side-slip.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_0_1()
var hCE=_n('view')
_rz(z,hCE,'style',0,e,s,gg)
var oDE=_n('movable-area')
_rz(z,oDE,'style',1,e,s,gg)
var cEE=_mz(z,'movable-view',['animation',-1,'inertia',-1,'outOfBounds',-1,'bind:htouchmove',2,'bind:touchend',1,'bindchange',2,'direction',3,'disabled',4,'style',5,'x',6],[],e,s,gg)
var oFE=_n('view')
_rz(z,oFE,'class',9,e,s,gg)
var lGE=_n('view')
_rz(z,lGE,'class',10,e,s,gg)
var aHE=_v()
_(lGE,aHE)
if(_oz(z,11,e,s,gg)){aHE.wxVkey=1
var tIE=_mz(z,'view',['catch:tap',12,'class',1],[],e,s,gg)
_(aHE,tIE)
}
var eJE=_n('slot')
_rz(z,eJE,'name',14,e,s,gg)
_(lGE,eJE)
aHE.wxXCkey=1
_(oFE,lGE)
var bKE=_n('slot')
_rz(z,bKE,'name',15,e,s,gg)
_(oFE,bKE)
_(cEE,oFE)
_(oDE,cEE)
_(hCE,oDE)
_(r,hCE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/components/side-slip/side-slip.wxml'] = [$gwx8_XC_0, './modules/me/components/side-slip/side-slip.wxml'];else __wxAppCode__['modules/me/components/side-slip/side-slip.wxml'] = $gwx8_XC_0( './modules/me/components/side-slip/side-slip.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/me/components/side-slip/side-slip.wxss'] = setCssToHead([".",[1],"content-wrapper{display:-webkit-flex;display:flex}\n.",[1],"visible-content-wrapper{position:relative}\n.",[1],"visible-content-wrapper-mask{bottom:0;left:0;position:absolute;right:0;top:0;z-index:1}\n",],undefined,{path:"./modules/me/components/side-slip/side-slip.wxss"});
}