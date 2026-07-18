$gwx12_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx12_XC_40 || [];
function gz$gwx12_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z(z[0])
Z([[7],[3,'seriesName']])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[7],[3,'isNoData']])
Z([3,'padding-top: 300rpx;'])
Z([3,'container'])
Z([3,'detail__box'])
Z([[8],'wxParseData',[[6],[[7],[3,'article']],[3,'nodes']]])
Z([3,'wxParse'])
Z([3,'fixed'])
Z([3,'yysjTap'])
Z([3,'fixed__but'])
Z([3,'预约试驾'])
Z([3,'configTap'])
Z(z[15])
Z([3,'车型配置'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx12_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx12_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx12_XC_40=true;
var x=['./factory-package/pages/garagedetail/index.wxml','../../wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx12_XC_40_1()
var tSAB=e_[x[0]].i
_ai(tSAB,x[1],e_,x[0],1,1)
var eTAB=_mz(z,'app-navigation',['back',0,'home',1,'title',1],[],e,s,gg)
_(r,eTAB)
var bUAB=_mz(z,'page-loading',['bind:reload',3,'networkAwait',1,'networkFailed',2],[],e,s,gg)
_(r,bUAB)
var oVAB=_n('view')
_rz(z,oVAB,'hidden',6,e,s,gg)
var xWAB=_v()
_(oVAB,xWAB)
if(_oz(z,7,e,s,gg)){xWAB.wxVkey=1
var oXAB=_n('view')
_rz(z,oXAB,'style',8,e,s,gg)
var fYAB=_n('app-nodata')
_(oXAB,fYAB)
_(xWAB,oXAB)
}
else{xWAB.wxVkey=2
var cZAB=_n('view')
_rz(z,cZAB,'class',9,e,s,gg)
var h1AB=_n('view')
_rz(z,h1AB,'class',10,e,s,gg)
var o2AB=_v()
_(h1AB,o2AB)
var c3AB=_oz(z,12,e,s,gg)
var o4AB=_gd(x[0],c3AB,e_,d_)
if(o4AB){
var l5AB=_1z(z,11,e,s,gg) || {}
var cur_globalf=gg.f
o2AB.wxXCkey=3
o4AB(l5AB,l5AB,o2AB,gg)
gg.f=cur_globalf
}
else _w(c3AB,x[0],5,207)
_(cZAB,h1AB)
var a6AB=_n('view')
_rz(z,a6AB,'class',13,e,s,gg)
var t7AB=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var e8AB=_oz(z,16,e,s,gg)
_(t7AB,e8AB)
_(a6AB,t7AB)
var b9AB=_mz(z,'view',['bindtap',17,'class',1],[],e,s,gg)
var o0AB=_oz(z,19,e,s,gg)
_(b9AB,o0AB)
_(a6AB,b9AB)
_(cZAB,a6AB)
_(xWAB,cZAB)
}
xWAB.wxXCkey=1
xWAB.wxXCkey=3
_(r,oVAB)
var xABB=_n('app-privacy-setting')
_rz(z,xABB,'id',20,e,s,gg)
_(r,xABB)
tSAB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx12_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx12_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['factory-package/pages/garagedetail/index.wxml'] = [$gwx12_XC_40, './factory-package/pages/garagedetail/index.wxml'];else __wxAppCode__['factory-package/pages/garagedetail/index.wxml'] = $gwx12_XC_40( './factory-package/pages/garagedetail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['factory-package/pages/garagedetail/index.wxss'] = setCssToHead([[2,"./factory-package/styles/common.wxss"],[2,"./factory-package/wxParse/wxParse.wxss"],".",[1],"container{position:relative;width:100%}\n.",[1],"detail__box{word-wrap:break-word;box-sizing:border-box;-webkit-flex:1;flex:1;height:100%;outline:none;overflow-y:auto;padding:12px 15px;white-space:pre-wrap}\n.",[1],"detail__box wx-image{width:100%!important}\n.",[1],"fixed{bottom:",[0,50],";box-sizing:border-box;-webkit-justify-content:space-between;justify-content:space-between;left:0;padding:0 ",[0,32],";position:fixed;width:100%}\n.",[1],"fixed,.",[1],"fixed__but{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"fixed__but{background-color:rgba(0,0,0,.6);border-radius:",[0,44],";color:#fff;font-size:",[0,32],";font-weight:500;height:",[0,88],";-webkit-justify-content:center;justify-content:center;width:",[0,296],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./factory-package/pages/garagedetail/index.wxss:1:99)",{path:"./factory-package/pages/garagedetail/index.wxss"});
}