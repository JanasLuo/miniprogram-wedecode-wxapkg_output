$gwx_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_10 || [];
function gz$gwx_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,false])
Z([[7],[3,'list']])
Z([3,'index'])
Z([3,'onCommentChange'])
Z([3,'onOpenCommentDrawer'])
Z([[7],[3,'item']])
Z([[7],[3,'index']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'loading']]],[[2,'!'],[[7],[3,'finished']]]])
Z([3,'loadNextPageComment'])
Z([3,'list__more-btn'])
Z([3,' 查看更多评论'])
Z([3,'arrow-down'])
Z([[7],[3,'loading']])
Z([3,'list__loading-text'])
Z([a,[[7],[3,'loadingText']]])
Z([[2,'&&'],[[7],[3,'finished']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'list__finished-text'])
Z([a,[[7],[3,'finishedText']]])
Z([[2,'||'],[[7],[3,'empty']],[[2,'==='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'list__empty'])
Z([3,'暂无评论'])
Z([3,'onPostComment'])
Z([3,'comment-input'])
Z([[7],[3,'commentInputShow']])
Z([3,'onCommentDrawerChange'])
Z([[7],[3,'currentViewComment']])
Z([[7],[3,'commentDrawerShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_10=true;
var x=['./components/CommentList/CommentList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_10_1()
var h9H=_mz(z,'scroll-view',['scrollY',-1,'showScrollbar',0],[],e,s,gg)
var aDI=_v()
_(h9H,aDI)
var tEI=function(bGI,eFI,oHI,gg){
var oJI=_mz(z,'comment',['bind:change',3,'bind:viewAllReply',1,'comment',2,'data-index',3],[],bGI,eFI,gg)
_(oHI,oJI)
return oHI
}
aDI.wxXCkey=4
_2z(z,1,tEI,e,s,gg,aDI,'item','index','index')
var o0H=_v()
_(h9H,o0H)
if(_oz(z,7,e,s,gg)){o0H.wxVkey=1
var fKI=_mz(z,'view',['bind:tap',8,'class',1],[],e,s,gg)
var cLI=_oz(z,10,e,s,gg)
_(fKI,cLI)
var hMI=_n('van-icon')
_rz(z,hMI,'name',11,e,s,gg)
_(fKI,hMI)
_(o0H,fKI)
}
var cAI=_v()
_(h9H,cAI)
if(_oz(z,12,e,s,gg)){cAI.wxVkey=1
var oNI=_n('view')
_rz(z,oNI,'class',13,e,s,gg)
var cOI=_oz(z,14,e,s,gg)
_(oNI,cOI)
_(cAI,oNI)
}
var oBI=_v()
_(h9H,oBI)
if(_oz(z,15,e,s,gg)){oBI.wxVkey=1
var oPI=_n('view')
_rz(z,oPI,'class',16,e,s,gg)
var lQI=_oz(z,17,e,s,gg)
_(oPI,lQI)
_(oBI,oPI)
}
var lCI=_v()
_(h9H,lCI)
if(_oz(z,18,e,s,gg)){lCI.wxVkey=1
var aRI=_n('view')
_rz(z,aRI,'class',19,e,s,gg)
var tSI=_n('empty')
_rz(z,tSI,'description',20,e,s,gg)
_(aRI,tSI)
_(lCI,aRI)
}
o0H.wxXCkey=1
o0H.wxXCkey=3
cAI.wxXCkey=1
oBI.wxXCkey=1
lCI.wxXCkey=1
lCI.wxXCkey=3
_(r,h9H)
var eTI=_mz(z,'comment-reply',['bind:submit',21,'id',1,'show',2],[],e,s,gg)
_(r,eTI)
var bUI=_mz(z,'comment-drawer',['bind:change',24,'comment',1,'show',2],[],e,s,gg)
_(r,bUI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/CommentList/CommentList.wxml'] = [$gwx_XC_10, './components/CommentList/CommentList.wxml'];else __wxAppCode__['components/CommentList/CommentList.wxml'] = $gwx_XC_10( './components/CommentList/CommentList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/CommentList/CommentList.wxss'] = setCssToHead([".",[1],"list__error-text,.",[1],"list__finished-text,.",[1],"list__loading-text{color:#969799;font-size:",[0,24],";height:",[0,100],";line-height:",[0,100],";text-align:center}\n.",[1],"list__more-btn{background:#fff;color:#ff9b26;font-size:",[0,24],";height:",[0,88],";line-height:",[0,88],";text-align:center}\n",],undefined,{path:"./components/CommentList/CommentList.wxss"});
}