$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'i-class i-spin i-spin-'],[[7],[3,'size']],[3,' '],[[2,'?:'],[[7],[3,'fix']],[1,'i-spin-fix'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'custom']],[1,'i-spin-show-text'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'fullscreen']],[1,'i-spin-fullscreen'],[1,'']]])
Z([3,'i-spin-main'])
Z([3,'i-spin-dot'])
Z([3,'i-spin-text'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./dist/spin/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var e2H=_n('view')
_rz(z,e2H,'class',0,e,s,gg)
var b3H=_n('div')
_rz(z,b3H,'class',1,e,s,gg)
var o4H=_n('view')
_rz(z,o4H,'class',2,e,s,gg)
_(b3H,o4H)
var x5H=_n('div')
_rz(z,x5H,'class',3,e,s,gg)
var o6H=_n('slot')
_(x5H,o6H)
_(b3H,x5H)
_(e2H,b3H)
_(r,e2H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/spin/index.wxml'] = [$gwx_XC_22, './dist/spin/index.wxml'];else __wxAppCode__['dist/spin/index.wxml'] = $gwx_XC_22( './dist/spin/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dist/spin/index.wxss'] = setCssToHead([".",[1],"i-spin{color:#2d8cf0;text-align:center;vertical-align:middle}\n.",[1],"i-spin-dot{-webkit-animation:ani-spin-bounce 1s ease-in-out 0s infinite;animation:ani-spin-bounce 1s ease-in-out 0s infinite;background-color:#2d8cf0;border-radius:50%;display:block;height:20px;position:relative;width:20px}\n.",[1],"i-spin-large .",[1],"i-spin-dot{height:32px;width:32px}\n.",[1],"i-spin-small .",[1],"i-spin-dot{height:12px;width:12px}\n.",[1],"i-spin-fix{background-color:hsla(0,0%,100%,.9);height:100%;left:0;position:absolute;top:0;width:100%;z-index:8}\n.",[1],"i-spin-fullscreen{z-index:2010}\n.",[1],"i-spin-fullscreen-wrapper{bottom:0;left:0;position:fixed;right:0;top:0}\n.",[1],"i-spin-fix .",[1],"i-spin-main{left:50%;position:absolute;top:50%;-ms-transform:translate(-50%,-50%);-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%)}\n.",[1],"i-spin-fix .",[1],"i-spin-dot{display:inline-block}\n.",[1],"i-spin-show-text .",[1],"i-spin-dot,.",[1],"i-spin-text{display:none}\n.",[1],"i-spin-show-text .",[1],"i-spin-text{display:block;font-size:14px}\n@-webkit-keyframes ani-spin-bounce{0%{-webkit-transform:scale(0);transform:scale(0)}\n100%{opacity:0;-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes ani-spin-bounce{0%{-webkit-transform:scale(0);transform:scale(0)}\n100%{opacity:0;-webkit-transform:scale(1);transform:scale(1)}\n}",],undefined,{path:"./dist/spin/index.wxss"});
}