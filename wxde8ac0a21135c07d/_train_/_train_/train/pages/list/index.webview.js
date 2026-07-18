$gwx97_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_73 || [];
function gz$gwx97_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page'])
Z([3,'dateNextHandler'])
Z([3,'datePreviewHandler'])
Z([3,'selectDateHanler'])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customDay']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'customTip']])
Z([[6],[[6],[[7],[3,'currentDate']],[3,'startDate']],[3,'day']])
Z([[6],[[7],[3,'currentDate']],[3,'isDisablePre']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'isFirstShowEmpty']],[[2,'!'],[[7],[3,'isLoaded']]]],[[2,'==='],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]]])
Z([3,'backToIndexHandler'])
Z([[7],[3,'currentSearch']])
Z([[7],[3,'noDataTime']])
Z([[2,'>'],[[6],[[7],[3,'traincodes']],[3,'length']],[1,0]])
Z([3,'clickTrainCodeHandler'])
Z([[7],[3,'isLoaded']])
Z([[7],[3,'qiangpiaoStatus']])
Z([[7],[3,'screen']])
Z([[7],[3,'tipsInfo']])
Z([[7],[3,'traincodes']])
Z([[7],[3,'yupiaoThreshold']])
Z(z[12])
Z([3,'screenHandler'])
Z([3,'selectGCDHandler'])
Z([3,'selectStartHandler'])
Z([3,'selectTimeHandler'])
Z(z[16])
Z([3,'confirmFilterHandler'])
Z([3,'resetFilterHandler'])
Z(z[21])
Z([3,'selectFilterHandler'])
Z(z[16])
Z(z[14])
Z([3,'zan-dialog'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_73=true;
var x=['./train/pages/list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_73_1()
var oTWB=_n('view')
_rz(z,oTWB,'class',0,e,s,gg)
var aXWB=_mz(z,'switch-date',['bind:dateNextHandler',1,'bind:datePreviewHandler',1,'bind:selectDateHanler',2,'customDay',3,'customTip',4,'day',5,'isDisablePre',6],[],e,s,gg)
_(oTWB,aXWB)
var cUWB=_v()
_(oTWB,cUWB)
if(_oz(z,8,e,s,gg)){cUWB.wxVkey=1
var tYWB=_mz(z,'no-data',['bind:backToIndexHandler',9,'currentSearch',1,'noDataTime',2],[],e,s,gg)
_(cUWB,tYWB)
}
var oVWB=_v()
_(oTWB,oVWB)
if(_oz(z,12,e,s,gg)){oVWB.wxVkey=1
var eZWB=_mz(z,'list',['bind:clickTrainCodeHandler',13,'isLoaded',1,'qiangpiaoStatus',2,'screen',3,'tipsInfo',4,'traincodes',5,'yupiaoThreshold',6],[],e,s,gg)
_(oVWB,eZWB)
}
var lWWB=_v()
_(oTWB,lWWB)
if(_oz(z,20,e,s,gg)){lWWB.wxVkey=1
var b1WB=_mz(z,'screen-type',['bind:screenHandler',21,'bind:selectGCDHandler',1,'bind:selectStartHandler',2,'bind:selectTimeHandler',3,'screen',4],[],e,s,gg)
_(lWWB,b1WB)
}
var o2WB=_mz(z,'screen-select',['bind:confirmFilterHandler',26,'bind:resetFilterHandler',1,'bind:screenHandler',2,'bind:selectFilterHandler',3,'screen',4],[],e,s,gg)
_(oTWB,o2WB)
var x3WB=_n('loading')
_rz(z,x3WB,'isLoaded',31,e,s,gg)
_(oTWB,x3WB)
var o4WB=_n('zan-dialog')
_rz(z,o4WB,'id',32,e,s,gg)
_(oTWB,o4WB)
cUWB.wxXCkey=1
cUWB.wxXCkey=3
oVWB.wxXCkey=1
oVWB.wxXCkey=3
lWWB.wxXCkey=1
lWWB.wxXCkey=3
_(r,oTWB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/list/index.wxml'] = [$gwx97_XC_73, './train/pages/list/index.wxml'];else __wxAppCode__['train/pages/list/index.wxml'] = $gwx97_XC_73( './train/pages/list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/list/index.wxss'] = setCssToHead([".",[1],"page{min-height:100%}\n",],undefined,{path:"./train/pages/list/index.wxss"});
}