$gwx21_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_2 || [];
function gz$gwx21_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onReportPageTouch'])
Z([3,'head'])
Z([3,'openSinanMpBtn'])
Z([3,'btn go-sinan'])
Z([3,'hover'])
Z([3,'点击前往'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_2=true;
var x=['./modules/violation/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_2_1()
var oJ=_mz(z,'view',['bind:touchstart',0,'class',1],[],e,s,gg)
var lK=_mz(z,'view',['bindtap',2,'class',1,'hoverClass',2],[],e,s,gg)
var aL=_oz(z,5,e,s,gg)
_(lK,aL)
_(oJ,lK)
_(r,oJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/violation/pages/index/index.wxml'] = [$gwx21_XC_2, './modules/violation/pages/index/index.wxml'];else __wxAppCode__['modules/violation/pages/index/index.wxml'] = $gwx21_XC_2( './modules/violation/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/violation/pages/index/index.wxss'] = setCssToHead(["body{background-color:#fff;box-sizing:border-box;height:100vh;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,40],";width:100vw}\n.",[1],"head,body{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"head{-webkit-align-items:center;align-items:center}\n.",[1],"btn{background-color:#5a97f9;border-radius:",[0,44],";color:#fff;font-size:",[0,32],";line-height:",[0,88],";margin-top:",[0,60],";text-align:center;width:100%}\n.",[1],"hover{opacity:.7}\n.",[1],"go-sinan{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,400],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/violation/pages/index/index.wxss:1:165)",{path:"./modules/violation/pages/index/index.wxss"});
}