$gwx5_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx5_XC_0 || [];
function gz$gwx5_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'comment-box '],[[2,'||'],[[7],[3,'renderShow']],[1,'comment-box--hide']]])
Z([3,'hideClick'])
Z([3,'comment__pallet'])
Z([3,'pallet'])
Z([3,'submitClick'])
Z([a,[3,'comment__content '],[[2,'||'],[[2,'!'],[[7],[3,'contentShow']]],[1,'comment__content--show']]])
Z([a,[3,'bottom: '],[[7],[3,'focusStatusBottom']],[3,'px;']])
Z([3,'blurClick'])
Z([3,'focusClick'])
Z([3,'comment__areabox'])
Z([[7],[3,'contentShow']])
Z([3,'content'])
Z([3,'友善评论是交流的起点'])
Z([3,'comment__areabox__placeholder'])
Z([[7],[3,'contentText']])
Z([3,'comment__submit'])
Z([3,'submit'])
Z([3,'发送'])
})(__WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx5_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx5_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx5_XC_0=true;
var x=['./package/component/comment-input-box/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx5_XC_0_1()
var xC=_n('view')
_rz(z,xC,'class',0,e,s,gg)
var oD=_mz(z,'view',['bindtap',1,'class',1,'data-name',2],[],e,s,gg)
_(xC,oD)
var fE=_n('form')
_rz(z,fE,'bindsubmit',4,e,s,gg)
var cF=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
var hG=_mz(z,'textarea',['bindblur',7,'bindfocus',1,'class',2,'focus',3,'name',4,'placeholder',5,'placeholderClass',6,'value',7],[],e,s,gg)
_(cF,hG)
var oH=_mz(z,'button',['class',15,'formType',1],[],e,s,gg)
var cI=_oz(z,17,e,s,gg)
_(oH,cI)
_(cF,oH)
_(fE,cF)
_(xC,fE)
_(r,xC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx5_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx5_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['package/component/comment-input-box/index.wxml'] = [$gwx5_XC_0, './package/component/comment-input-box/index.wxml'];else __wxAppCode__['package/component/comment-input-box/index.wxml'] = $gwx5_XC_0( './package/component/comment-input-box/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['package/component/comment-input-box/index.wxss'] = setCssToHead([".",[1],"comment-box{height:0;width:100vw}\n.",[1],"comment-box--hide{display:none}\n.",[1],"comment__pallet{background:rgba(0,0,0,.3);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:2000}\n.",[1],"comment__content{-webkit-align-items:flex-end;align-items:flex-end;background-color:#fff;border-radius:",[0,16]," ",[0,16]," 0 0;bottom:0;box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;-webkit-justify-content:center;justify-content:center;left:0;padding:",[0,32],";position:fixed;-webkit-transform:translateY(100%);transform:translateY(100%);transition:all .2s;width:100vw;z-index:2001}\n.",[1],"comment__content::after{background-color:#fff;bottom:-50vh;content:\x22\x22;display:block;height:50vh;left:0;position:absolute;width:100vw}\n.",[1],"comment__content--false{padding-bottom:",[0,32],"}\n.",[1],"comment__content--true{padding-bottom:",[0,60],"}\n.",[1],"comment__content--show{min-height:",[0,272],";-webkit-transform:translateY(0);transform:translateY(0)}\n.",[1],"comment__areabox{background-color:#f8f9fc;box-sizing:border-box;color:#111e36;display:block;font-size:",[0,24],";height:",[0,136],";padding:",[0,24]," ",[0,20],";width:100%}\n.",[1],"comment__areabox__placeholder{color:#afb3b8}\n.",[1],"comment__submit{background-color:#3d72ff;color:#fff;font-size:",[0,24],";height:",[0,56],";line-height:",[0,56],";margin:",[0,24]," 0 0;text-align:center;width:",[0,112],"}\n.",[1],"comment__submit::after{border:0;margin:0;padding:0}\n",],undefined,{path:"./package/component/comment-input-box/index.wxss"});
}