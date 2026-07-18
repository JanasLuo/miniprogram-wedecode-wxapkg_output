$gwx_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_15 || [];
function gz$gwx_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'load'])
Z([3,'onRefresher'])
Z([a,[3,'list-scroll '],[[2,'?:'],[[7],[3,'autoHeight']],[1,'list-scroll--auto'],[1,'']]])
Z([[7],[3,'refresherEnabled']])
Z([[7],[3,'triggered']])
Z([1,false])
Z([a,[3,'height: '],[[2,'?:'],[[7],[3,'autoHeight']],[1,'0'],[[7],[3,'height']]]])
Z([[7],[3,'loading']])
Z([3,'list__loading-text'])
Z([a,[[7],[3,'loadingText']]])
Z([[2,'&&'],[[7],[3,'finished']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'list__finished-text'])
Z([a,[[7],[3,'finishedText']]])
Z([[7],[3,'error']])
Z([3,'onTapErrorText'])
Z([3,'list__error-text'])
Z([a,[[7],[3,'errorText']]])
Z([[7],[3,'empty']])
Z([3,'list-empty'])
Z([[7],[3,'useEmptySlot']])
Z([3,'empty'])
Z([[7],[3,'emptyText']])
Z([[7],[3,'emptyIcon']])
Z([3,'emptyBottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_15=true;
var x=['./components/List/List.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_15_1()
var oNK=_mz(z,'scroll-view',['scrollY',-1,'bind:scrolltolower',0,'bindrefresherrefresh',1,'class',1,'refresherEnabled',2,'refresherTriggered',3,'showScrollbar',4,'style',5],[],e,s,gg)
var bSK=_n('slot')
_(oNK,bSK)
var lOK=_v()
_(oNK,lOK)
if(_oz(z,7,e,s,gg)){lOK.wxVkey=1
var oTK=_n('view')
_rz(z,oTK,'class',8,e,s,gg)
var xUK=_oz(z,9,e,s,gg)
_(oTK,xUK)
_(lOK,oTK)
}
var aPK=_v()
_(oNK,aPK)
if(_oz(z,10,e,s,gg)){aPK.wxVkey=1
var oVK=_n('view')
_rz(z,oVK,'class',11,e,s,gg)
var fWK=_oz(z,12,e,s,gg)
_(oVK,fWK)
_(aPK,oVK)
}
var tQK=_v()
_(oNK,tQK)
if(_oz(z,13,e,s,gg)){tQK.wxVkey=1
var cXK=_mz(z,'view',['bind:tap',14,'class',1],[],e,s,gg)
var hYK=_oz(z,16,e,s,gg)
_(cXK,hYK)
_(tQK,cXK)
}
var eRK=_v()
_(oNK,eRK)
if(_oz(z,17,e,s,gg)){eRK.wxVkey=1
var oZK=_n('view')
_rz(z,oZK,'class',18,e,s,gg)
var c1K=_v()
_(oZK,c1K)
if(_oz(z,19,e,s,gg)){c1K.wxVkey=1
var o2K=_n('slot')
_rz(z,o2K,'name',20,e,s,gg)
_(c1K,o2K)
}
else{c1K.wxVkey=2
var l3K=_mz(z,'empty',['description',21,'image',1],[],e,s,gg)
var a4K=_n('slot')
_rz(z,a4K,'name',23,e,s,gg)
_(l3K,a4K)
_(c1K,l3K)
}
c1K.wxXCkey=1
c1K.wxXCkey=3
_(eRK,oZK)
}
lOK.wxXCkey=1
aPK.wxXCkey=1
tQK.wxXCkey=1
eRK.wxXCkey=1
eRK.wxXCkey=3
_(r,oNK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/List/List.wxml'] = [$gwx_XC_15, './components/List/List.wxml'];else __wxAppCode__['components/List/List.wxml'] = $gwx_XC_15( './components/List/List.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/List/List.wxss'] = setCssToHead([".",[1],"list-scroll{position:relative}\n.",[1],"list-scroll--auto{-webkit-flex:1;flex:1}\n.",[1],"list__error-text,.",[1],"list__finished-text,.",[1],"list__loading-text{color:#969799;font-size:",[0,24],";height:",[0,100],";line-height:",[0,100],";text-align:center}\n.",[1],"list-empty{left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:100%}\n::-webkit-scrollbar{color:transparent;display:none;height:0;width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./components/List/List.wxss:1:341)",{path:"./components/List/List.wxss"});
}