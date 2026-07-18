$gwx39_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx39_XC_4 || [];
function gz$gwx39_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'c_mp_train_detail_addtrip_click'])
Z([3,'c_train_share_checktrip_click'])
Z([[7],[3,'fromUid']])
Z([[7],[3,'loadSuccess']])
Z([[2,'&&'],[[7],[3,'isLoadCompleted']],[[2,'!'],[[7],[3,'loadSuccess']]]])
Z([[7],[3,'smartTripId']])
Z([3,'0'])
Z(z[3])
Z([3,'showStopStationLayerEventListener'])
Z([[7],[3,'trainCardInfo']])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_1
}
function gz$gwx39_XC_4_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2)return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2
__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'loadSuccess']])
Z([3,'container'])
Z([[2,'=='],[[7],[3,'theme']],[1,1]])
Z([[7],[3,'actionCode']])
Z([[7],[3,'cardStatus']])
Z([[7],[3,'detailUrl']])
Z([[7],[3,'addActionCode']])
Z([[7],[3,'checktripActionCode']])
Z([[7],[3,'fromUid']])
Z([[7],[3,'smartTripId']])
Z([[7],[3,'theme']])
Z([[7],[3,'showFailView']])
})(__WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2);return __WXML_GLOBAL__.ops_cached.$gwx39_XC_4_2
}
__WXML_GLOBAL__.ops_set.$gwx39_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx39_XC_4=true;
var x=['./pages/schedule/pages/cardShare/trainShare/trainShare.wxml','./pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx39_XC_4_1()
var oTL=_mz(z,'detail-card-container',['addActionCode',0,'checktripActionCode',1,'fromUid',1,'loadSuccess',2,'showFailView',3,'smartTripId',4,'theme',5],[],e,s,gg)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,7,e,s,gg)){lUL.wxVkey=1
var aVL=_n('view')
var tWL=_mz(z,'train-compt',['bindshowStopStationLayer',8,'trainCardInfo',1],[],e,s,gg)
_(aVL,tWL)
_(lUL,aVL)
}
lUL.wxXCkey=1
lUL.wxXCkey=3
_(r,oTL)
var eXL=_mz(z,'view',['bindanimationend',10,'class',1],[],e,s,gg)
_(r,eXL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx39_XC_4_2()
var oZL=_v()
_(r,oZL)
if(_oz(z,0,e,s,gg)){oZL.wxVkey=1
var o2L=_n('view')
_rz(z,o2L,'class',1,e,s,gg)
var f3L=_v()
_(o2L,f3L)
if(_oz(z,2,e,s,gg)){f3L.wxVkey=1
var c4L=_mz(z,'detail-header-compt',['actionCode',3,'cardStatus',1,'detailUrl',2],[],e,s,gg)
_(f3L,c4L)
}
var h5L=_n('slot')
_(o2L,h5L)
var o6L=_mz(z,'bottom-options',['addActionCode',6,'checktripActionCode',1,'fromUid',2,'smartTripId',3,'theme',4],[],e,s,gg)
_(o2L,o6L)
f3L.wxXCkey=1
f3L.wxXCkey=3
_(oZL,o2L)
}
var x1L=_v()
_(r,x1L)
if(_oz(z,11,e,s,gg)){x1L.wxVkey=1
var c7L=_n('loading-fail')
_(x1L,c7L)
}
oZL.wxXCkey=1
oZL.wxXCkey=3
x1L.wxXCkey=1
x1L.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx39_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx39_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxml'] = [$gwx39_XC_4, './pages/schedule/pages/cardShare/trainShare/trainShare.wxml'];else __wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxml'] = $gwx39_XC_4( './pages/schedule/pages/cardShare/trainShare/trainShare.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'] = [$gwx39_XC_4, './pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'];else __wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml'] = $gwx39_XC_4( './pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/schedule/pages/cardShare/trainShare/trainShare.wxss'] = setCssToHead(["body{background-color:#fff}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/schedule/pages/cardShare/trainShare/trainShare.wxss:1:1)",{path:"./pages/schedule/pages/cardShare/trainShare/trainShare.wxss"});__wxAppCode__['pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxss'] = setCssToHead([".",[1],"container{padding-bottom:",[0,106],"}\n",],undefined,{path:"./pages/schedule/pages/components/detailCardContainer/detailCardContainer.wxss"});
}