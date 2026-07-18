$gwx106_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx106_XC_5 || [];
function gz$gwx106_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx106_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx106_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx106_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page-container '],[[2,'?:'],[[6],[[7],[3,'$env']],[3,'isMT']],[1,'mt'],[1,'dp']]])
Z([3,'loading'])
Z([3,'dialog'])
Z([3,'toast'])
Z([[7],[3,'customNavBar']])
Z([[7],[3,'navBarBackgroundColor']])
Z([[7],[3,'navBarBackgroundImage']])
Z([3,'onClickBack'])
Z([3,'onBeforeBack'])
Z([3,'onClickRRBtn'])
Z([[7],[3,'enableBeforeBack']])
Z([[7],[3,'navBarTitle']])
Z([[7],[3,'navBarTitleStyle']])
Z([[7],[3,'rrBtnText']])
Z([[7],[3,'rrBtnTextStyle']])
Z([3,'right'])
Z([3,'bar-right'])
Z([3,'page-content external-class'])
Z([a,[3,'height: '],[[7],[3,'adjustHeight']],[3,'rpx']])
Z([[2,'&&'],[[6],[[7],[3,'$env']],[3,'isInWxApp']],[[2,'>'],[[7],[3,'tabBarIndex']],[[2,'-'],[1,1]]]])
Z([[7],[3,'tabBarIndex']])
Z([[7],[3,'tabBarList']])
})(__WXML_GLOBAL__.ops_cached.$gwx106_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx106_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx106_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx106_XC_5=true;
var x=['./poi/components/pdc-page/pdc-page.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx106_XC_5_1()
var xWB=_n('view')
_rz(z,xWB,'class',0,e,s,gg)
var cZB=_n('loading')
_rz(z,cZB,'id',1,e,s,gg)
_(xWB,cZB)
var h1B=_n('dialog')
_rz(z,h1B,'id',2,e,s,gg)
_(xWB,h1B)
var o2B=_n('toast')
_rz(z,o2B,'id',3,e,s,gg)
_(xWB,o2B)
var oXB=_v()
_(xWB,oXB)
if(_oz(z,4,e,s,gg)){oXB.wxVkey=1
var c3B=_mz(z,'nav-bar',['backgroundColor',5,'backgroundImage',1,'bind:back',2,'bind:beforeBack',3,'bind:rrbtn',4,'enableBeforeBack',5,'navBarTitle',6,'navBarTitleStyle',7,'rrBtnText',8,'rrBtnTextStyle',9],[],e,s,gg)
var o4B=_n('view')
_rz(z,o4B,'slot',15,e,s,gg)
var l5B=_n('slot')
_rz(z,l5B,'name',16,e,s,gg)
_(o4B,l5B)
_(c3B,o4B)
_(oXB,c3B)
}
var a6B=_n('view')
_rz(z,a6B,'class',17,e,s,gg)
var t7B=_n('slot')
_(a6B,t7B)
_(xWB,a6B)
var e8B=_n('view')
_rz(z,e8B,'style',18,e,s,gg)
_(xWB,e8B)
var fYB=_v()
_(xWB,fYB)
if(_oz(z,19,e,s,gg)){fYB.wxVkey=1
var b9B=_mz(z,'tabbar',['index',20,'list',1],[],e,s,gg)
_(fYB,b9B)
}
oXB.wxXCkey=1
oXB.wxXCkey=3
fYB.wxXCkey=1
fYB.wxXCkey=3
_(r,xWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx106_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx106_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['poi/components/pdc-page/pdc-page.wxml'] = [$gwx106_XC_5, './poi/components/pdc-page/pdc-page.wxml'];else __wxAppCode__['poi/components/pdc-page/pdc-page.wxml'] = $gwx106_XC_5( './poi/components/pdc-page/pdc-page.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['poi/components/pdc-page/pdc-page.wxss'] = setCssToHead(["body{--page-margin:",[0,30],";--placeholder-color:#bbb}\n.",[1],"page-container.",[1],"mt{--primary-color:#ffc700;--primary-text-color:#fe8c00;--border-color:#bbb;--button-text-color:#222;--mt-light-color:rgba(255,150,0,.04)}\n.",[1],"page-container.",[1],"dp{--primary-color:#f63;--primary-text-color:#f63;--border-color:#f63;--button-text-color:#fff}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./poi/components/pdc-page/pdc-page.wxss:1:1)",{path:"./poi/components/pdc-page/pdc-page.wxss"});
}