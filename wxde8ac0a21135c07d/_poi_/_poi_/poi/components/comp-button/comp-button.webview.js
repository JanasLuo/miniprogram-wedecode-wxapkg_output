$gwx106_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx106_XC_0 || [];
function gz$gwx106_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx106_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx106_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx106_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClick'])
Z([a,[3,'comp-button '],[[2,'?:'],[[6],[[7],[3,'$env']],[3,'isMT']],[1,'mt'],[1,'dp']],[3,' '],[[2,'?:'],[[7],[3,'disabled']],[1,'disabled'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'plain']],[1,'plain'],[1,'']],[3,' custom-class']])
Z([[7],[3,'loading']])
Z([a,[[7],[3,'text']]])
})(__WXML_GLOBAL__.ops_cached.$gwx106_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx106_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx106_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx106_XC_0=true;
var x=['./poi/components/comp-button/comp-button.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx106_XC_0_1()
var oB=_mz(z,'button',['bindtap',0,'class',1,'loading',1],[],e,s,gg)
var xC=_oz(z,3,e,s,gg)
_(oB,xC)
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx106_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx106_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['poi/components/comp-button/comp-button.wxml'] = [$gwx106_XC_0, './poi/components/comp-button/comp-button.wxml'];else __wxAppCode__['poi/components/comp-button/comp-button.wxml'] = $gwx106_XC_0( './poi/components/comp-button/comp-button.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['poi/components/comp-button/comp-button.wxss'] = setCssToHead([".",[1],"comp-button{border:0;border-radius:",[0,40],";font-family:PingFangSC-Semibold;font-size:15px;padding:",[0,2]," 0;width:100%}\n.",[1],"comp-button.",[1],"mt{color:rgba(0,0,0,.9)}\n.",[1],"comp-button.",[1],"mt,.",[1],"comp-button.",[1],"mt.",[1],"disabled{background-image:linear-gradient(135deg,#ffe74d,#ffdd19)}\n.",[1],"comp-button.",[1],"mt.",[1],"disabled{background:#fff6b8;color:rgba(0,0,0,.2)}\n.",[1],"comp-button.",[1],"dp{background-color:var(--primary-color);color:hsla(0,0%,100%,.9)}\n.",[1],"comp-button.",[1],"dp.",[1],"disabled{background-color:#ffd1c2;color:#fff}\n.",[1],"comp-button.",[1],"plain{background:#f0f0f0;color:rgba(0,0,0,.84)}\nwx-button::after{border:0;border-radius:initial;transform:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./poi/components/comp-button/comp-button.wxss:1:516)",{path:"./poi/components/comp-button/comp-button.wxss"});
}