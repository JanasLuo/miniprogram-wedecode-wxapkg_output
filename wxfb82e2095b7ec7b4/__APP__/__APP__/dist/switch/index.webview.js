$gwx_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_24 || [];
function gz$gwx_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'toggle'])
Z([a,[3,'i-class i-switch '],[[12],[[6],[[7],[3,'parse']],[3,'setSize']],[[5],[[7],[3,'size']]]],[3,' '],[[12],[[6],[[7],[3,'parse']],[3,'setCurrent']],[[5],[[5],[[7],[3,'value']]],[[7],[3,'disabled']]]]])
Z([3,'name'])
Z([3,'i-switch-hide-input'])
Z([3,'text'])
Z([[7],[3,'value']])
Z([[2,'==='],[[7],[3,'value']],[1,true]])
Z([3,'i-switch-inner'])
Z([3,'open'])
Z(z[7])
Z([3,'close'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_24=true;
var x=['./dist/switch/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_24_1()
var aRI=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var eTI=_mz(z,'input',[':name',2,'class',1,'type',2],[],e,s,gg)
_(aRI,eTI)
var tSI=_v()
_(aRI,tSI)
if(_oz(z,6,e,s,gg)){tSI.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',7,e,s,gg)
var oVI=_n('slot')
_rz(z,oVI,'name',8,e,s,gg)
_(bUI,oVI)
_(tSI,bUI)
}
else{tSI.wxVkey=2
var xWI=_n('view')
_rz(z,xWI,'class',9,e,s,gg)
var oXI=_n('slot')
_rz(z,oXI,'name',10,e,s,gg)
_(xWI,oXI)
_(tSI,xWI)
}
tSI.wxXCkey=1
_(r,aRI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['dist/switch/index.wxml'] = [$gwx_XC_24, './dist/switch/index.wxml'];else __wxAppCode__['dist/switch/index.wxml'] = $gwx_XC_24( './dist/switch/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['dist/switch/index.wxss'] = setCssToHead([".",[1],"i-switch{-webkit-tap-highlight-color:transparent;background-color:#ccc;border-radius:24px;cursor:pointer;display:inline-block;height:24px;line-height:24px;position:relative;transition:all .2s ease-in-out;vertical-align:middle;width:48px}\n.",[1],"i-switch-hide-input{display:none;opacity:0}\n.",[1],"i-switch-inner{color:#fff;font-size:12px;left:25px;position:absolute;vertical-align:middle}\n.",[1],"i-switch-inner .",[1],"i-icon{height:12px;text-align:center;vertical-align:middle;width:12px}\n.",[1],"i-switch:after{background-color:#fff;border-radius:22px;content:\x22\x22;cursor:pointer;height:22px;left:1px;position:absolute;top:1px;transition:left .2s ease-in-out,width .2s ease-in-out;width:22px}\n.",[1],"i-switch-checked:after{left:8px}\n.",[1],"i-switch-large{width:60px}\n.",[1],"i-switch-large.",[1],"i-switch-checked:after{left:37px}\n.",[1],"i-switch-checked{background-color:#e6a082;border-color:#e6a082}\n.",[1],"i-switch-checked .",[1],"i-switch-inner{left:8px}\n.",[1],"i-switch-checked:after{left:25px}\n.",[1],"i-switch-disabled{background:#f3f3f3;border-color:#f3f3f3}\n.",[1],"i-switch-disabled:after{background:#ccc;cursor:not-allowed}\n.",[1],"i-switch-disabled .",[1],"i-switch-inner{color:#ccc}\n",],undefined,{path:"./dist/switch/index.wxss"});
}