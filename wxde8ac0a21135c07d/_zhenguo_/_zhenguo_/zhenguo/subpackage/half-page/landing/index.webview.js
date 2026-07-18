$gwx29_XC_81=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_81 || [];
function gz$gwx29_XC_81_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_81_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_81_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_81_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'landingPage']]])
Z([[8],'isPage',[1,true]])
Z([3,'loading'])
Z([[2,'==='],[[7],[3,'landingPage']],[[6],[[7],[3,'LANDING_PAGE_MAP']],[3,'PRODUCT']]])
Z([[7],[3,'pageCase']])
Z([[7],[3,'expectedPageOptions']])
Z([[2,'==='],[[7],[3,'landingPage']],[[6],[[7],[3,'LANDING_PAGE_MAP']],[3,'HOST']]])
Z(z[4])
Z(z[5])
Z([[2,'==='],[[7],[3,'landingPage']],[[6],[[7],[3,'LANDING_PAGE_MAP']],[3,'DEFAULT_AND_LOGINED']]])
Z([1,true])
Z(z[4])
Z(z[5])
Z(z[4])
Z(z[5])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_81_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_81_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_81=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_81=true;
var x=['./zhenguo/subpackage/half-page/landing/index.wxml','/zhenguo/components/loading'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_81_1()
var oRSB=e_[x[0]].i
_ai(oRSB,x[1],e_,x[0],1,1)
var xSSB=_v()
_(r,xSSB)
if(_oz(z,0,e,s,gg)){xSSB.wxVkey=1
var oTSB=_v()
_(xSSB,oTSB)
var fUSB=_oz(z,2,e,s,gg)
var cVSB=_gd(x[0],fUSB,e_,d_)
if(cVSB){
var hWSB=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
oTSB.wxXCkey=3
cVSB(hWSB,hWSB,oTSB,gg)
gg.f=cur_globalf
}
else _w(fUSB,x[0],1,90)
}
else if(_oz(z,3,e,s,gg)){xSSB.wxVkey=2
var oXSB=_mz(z,'product-landing',['pageCase',4,'params',1],[],e,s,gg)
_(xSSB,oXSB)
}
else if(_oz(z,6,e,s,gg)){xSSB.wxVkey=3
var cYSB=_mz(z,'host-landing',['pageCase',7,'params',1],[],e,s,gg)
_(xSSB,cYSB)
}
else if(_oz(z,9,e,s,gg)){xSSB.wxVkey=4
var oZSB=_mz(z,'default-landing',['needLogin',10,'pageCase',1,'params',2],[],e,s,gg)
_(xSSB,oZSB)
}
else{xSSB.wxVkey=5
var l1SB=_mz(z,'default-landing',['pageCase',13,'params',1],[],e,s,gg)
_(xSSB,l1SB)
}
xSSB.wxXCkey=1
xSSB.wxXCkey=3
xSSB.wxXCkey=3
xSSB.wxXCkey=3
xSSB.wxXCkey=3
oRSB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_81";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_81();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/subpackage/half-page/landing/index.wxml'] = [$gwx29_XC_81, './zhenguo/subpackage/half-page/landing/index.wxml'];else __wxAppCode__['zhenguo/subpackage/half-page/landing/index.wxml'] = $gwx29_XC_81( './zhenguo/subpackage/half-page/landing/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['zhenguo/subpackage/half-page/landing/index.wxss'] = setCssToHead([[2,"./zhenguo/components/loading.wxss"],],undefined,{path:"./zhenguo/subpackage/half-page/landing/index.wxss"});
}