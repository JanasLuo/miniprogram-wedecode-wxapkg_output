$gwx_XC_58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_58 || [];
function gz$gwx_XC_58_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_58_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'forward-box'])
Z([3,'container'])
Z([a,[3,'canvas_'],[[7],[3,'bizType']]])
Z([3,'400'])
Z([a,[3,'wxml2canvas_'],z[2][2]])
Z([3,'500'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_58_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_58_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_58=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_58=true;
var x=['./component/interactive/common/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_58_1()
var oRMB=_n('view')
_rz(z,oRMB,'class',0,e,s,gg)
var lSMB=_n('view')
_rz(z,lSMB,'class',1,e,s,gg)
_(oRMB,lSMB)
var aTMB=_mz(z,'wxml-to-canvas',['canvasId',2,'height',1,'id',2,'width',3],[],e,s,gg)
_(oRMB,aTMB)
_(r,oRMB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_58();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/interactive/common/index.wxml'] = [$gwx_XC_58, './component/interactive/common/index.wxml'];else __wxAppCode__['component/interactive/common/index.wxml'] = $gwx_XC_58( './component/interactive/common/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['component/interactive/common/index.wxss'] = setCssToHead([".",[1],"forward-box{height:0;left:-200vh;overflow:hidden;position:fixed;top:-200vh}\n.",[1],"background,.",[1],"container{height:400px;width:500px}\n.",[1],"background{top:0}\n.",[1],"background,.",[1],"tips{left:0;position:absolute}\n.",[1],"tips{height:44px;top:16px;width:388px;z-index:1}\n.",[1],"avatar{border-radius:18px;height:36px;left:8px;top:20px;width:36px}\n.",[1],"avatar,.",[1],"nickname{position:absolute;z-index:1}\n.",[1],"nickname{font-weight:700;left:52px;width:80px}\n.",[1],"nickname,.",[1],"text{color:#fff;font-size:24px;height:24px;top:22px}\n.",[1],"text{left:132px;width:240px}\n.",[1],"likecount_box,.",[1],"text{position:absolute;z-index:1}\n.",[1],"likecount_box{background-color:#505a6b;border-radius:20px 0 0 0;bottom:0;color:#fff;display:inline-block;font-size:20px;height:38px;line-height:38px;padding:0 10px 0 16px;right:0}\n.",[1],"jxs-price{font-size:36px;position:absolute;white-space:nowrap}\n",],undefined,{path:"./component/interactive/common/index.wxss"});
}