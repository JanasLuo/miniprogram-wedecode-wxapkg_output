$gwx25_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx25_XC_2 || [];
function gz$gwx25_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'total']],[1,0]])
Z([3,'list-view-title bg'])
Z([3,'最新'])
Z([3,'comment-block'])
Z([[7],[3,'comments']])
Z([3,'index'])
Z([1,true])
Z(z[6])
Z([[7],[3,'item']])
Z([a,[3,'comment-'],[[6],[[7],[3,'item']],[3,'id']]])
Z([[7],[3,'isComing']])
Z([[7],[3,'isLogin']])
Z(z[6])
Z([[2,'=='],[[7],[3,'index']],[[2,'-'],[[6],[[7],[3,'comments']],[3,'length']],[1,1]]])
Z([[8],'index',[[7],[3,'index']]])
Z([[7],[3,'hasMore']])
Z([3,'load-more'])
Z([3,'加载更多...'])
Z([[7],[3,'chooseCommentCid']])
Z([3,'commentBottomModal'])
Z(z[10])
Z(z[11])
Z([[7],[3,'isNeedScroll']])
Z([[2,'||'],[[7],[3,'chooseTopicId']],[1,'']])
Z([[7],[3,'showSlideVerify']])
Z([3,'sliderVerifyEvent'])
Z([3,'slider'])
Z([3,'滑块验证'])
})(__WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx25_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx25_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx25_XC_2=true;
var x=['./pages/commentsub/sub-comment.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx25_XC_2_1()
var oNB=e_[x[0]].j
var oPB=_n('view')
var lQB=_v()
_(oPB,lQB)
if(_oz(z,0,e,s,gg)){lQB.wxVkey=1
var tSB=_n('view')
_rz(z,tSB,'class',1,e,s,gg)
var eTB=_oz(z,2,e,s,gg)
_(tSB,eTB)
_(lQB,tSB)
}
var bUB=_n('view')
_rz(z,bUB,'class',3,e,s,gg)
var oVB=_v()
_(bUB,oVB)
var xWB=function(fYB,oXB,cZB,gg){
var o2B=_mz(z,'comment',['banMarkRed',6,'banShowTopic',1,'comment',2,'id',3,'isComing',4,'isLogin',5,'isOverflowEllipsis',6,'noborder',7,'valLab',8],[],fYB,oXB,gg)
_(cZB,o2B)
return cZB
}
oVB.wxXCkey=4
_2z(z,4,xWB,e,s,gg,oVB,'item','index','index')
_(oPB,bUB)
var aRB=_v()
_(oPB,aRB)
if(_oz(z,15,e,s,gg)){aRB.wxVkey=1
var c3B=_n('view')
_rz(z,c3B,'class',16,e,s,gg)
var o4B=_oz(z,17,e,s,gg)
_(c3B,o4B)
_(aRB,c3B)
}
var l5B=_mz(z,'comment-bottom-modal',['cid',18,'id',1,'isComing',2,'isLogin',3,'isNeedScroll',4,'tag',5],[],e,s,gg)
_(oPB,l5B)
lQB.wxXCkey=1
aRB.wxXCkey=1
_(r,oPB)
var cOB=_v()
_(r,cOB)
if(_oz(z,24,e,s,gg)){cOB.wxVkey=1
var a6B=_mz(z,'yoda-slider',['bind:sliderEvent',25,'id',1,'title',2],[],e,s,gg)
_(cOB,a6B)
}
_ic(x[1],e_,x[0],e,s,r,gg);
cOB.wxXCkey=1
cOB.wxXCkey=3
oNB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx25_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx25_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/commentsub/sub-comment.wxml'] = [$gwx25_XC_2, './pages/commentsub/sub-comment.wxml'];else __wxAppCode__['pages/commentsub/sub-comment.wxml'] = $gwx25_XC_2( './pages/commentsub/sub-comment.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/commentsub/sub-comment.wxss'] = setCssToHead([".",[1],"list-view-title{background:#fff;padding:",[0,30]," ",[0,30]," 0}\n.",[1],"comment .",[1],"footer .",[1],"right{padding-top:",[0,2],"!important}\n.",[1],"comment-block{background:#fff;padding:0 ",[0,30],"}\n",],undefined,{path:"./pages/commentsub/sub-comment.wxss"});
}