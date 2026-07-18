$gwx21_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx21_XC_3 || [];
function gz$gwx21_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z(z[0])
Z(z[0])
Z([3,'topic-list data-v-a813e63a'])
Z([[4],[[5],[[5],[[5],[[4],[[5],[[5],[1,'refresherrefresh']],[[4],[[5],[[4],[[5],[1,'pullRefresh']]]]]]]],[[4],[[5],[[5],[1,'scrolltolower']],[[4],[[5],[[4],[[5],[1,'loadMore']]]]]]]],[[4],[[5],[[5],[1,'scroll']],[[4],[[5],[[4],[[5],[[5],[1,'onListScroll']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([1,true])
Z([3,'100'])
Z([[7],[3,'refreshTriggered']])
Z(z[5])
Z([3,'topic-list-padding _div data-v-a813e63a'])
Z([3,'__l'])
Z(z[0])
Z(z[0])
Z([3,'data-v-a813e63a vue-ref'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([[4],[[5],[[5],[[4],[[5],[[5],[1,'^refreshSuccess']],[[4],[[5],[[4],[[5],[1,'refreshSuccess']]]]]]]],[[4],[[5],[[5],[1,'^refreshFail']],[[4],[[5],[[4],[[5],[1,'refreshFail']]]]]]]]])
Z([3,'topicListRef'])
Z([3,'195d54b4-1'])
Z([[2,'!'],[[7],[3,'didLoadData']]])
Z([3,'status-container _div data-v-a813e63a'])
Z(z[10])
Z(z[0])
Z([3,'data-v-a813e63a'])
Z([[4],[[5],[[4],[[5],[[5],[1,'^handleError']],[[4],[[5],[[4],[[5],[1,'onErrorRetry']]]]]]]]])
Z([[7],[3,'pageStatus']])
Z([3,'195d54b4-2'])
})(__WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx21_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx21_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx21_XC_3=true;
var x=['./pages/discover/stock-topic-plaza/components/main/mp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx21_XC_3_1()
var hU=_mz(z,'scroll-view',['bindrefresherrefresh',0,'bindscroll',1,'bindscrolltolower',1,'class',2,'data-event-opts',3,'refresherEnabled',4,'refresherThreshold',5,'refresherTriggered',6,'scrollY',7],[],e,s,gg)
var oV=_n('view')
_rz(z,oV,'class',9,e,s,gg)
var oX=_mz(z,'topic-list',['bind:__l',10,'bind:refreshFail',1,'bind:refreshSuccess',2,'class',3,'data-custom-hidden',4,'data-event-opts',5,'data-ref',6,'vueId',7],[],e,s,gg)
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,18,e,s,gg)){cW.wxVkey=1
var lY=_n('view')
_rz(z,lY,'class',19,e,s,gg)
var aZ=_mz(z,'st-status',['bind:__l',20,'bind:handleError',1,'class',2,'data-event-opts',3,'type',4,'vueId',5],[],e,s,gg)
_(lY,aZ)
_(cW,lY)
}
cW.wxXCkey=1
cW.wxXCkey=3
_(hU,oV)
_(r,hU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx21_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx21_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.wxml'] = [$gwx21_XC_3, './pages/discover/stock-topic-plaza/components/main/mp/index.wxml'];else __wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.wxml'] = $gwx21_XC_3( './pages/discover/stock-topic-plaza/components/main/mp/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/discover/stock-topic-plaza/components/main/mp/index.wxss'] = setCssToHead([".",[1],"topic-list.",[1],"data-v-a813e63a{background-color:var(--fill-1)!important;height:100%}\n.",[1],"topic-list .",[1],"status-container.",[1],"data-v-a813e63a{height:100vh}\n",],undefined,{path:"./pages/discover/stock-topic-plaza/components/main/mp/index.wxss"});
}