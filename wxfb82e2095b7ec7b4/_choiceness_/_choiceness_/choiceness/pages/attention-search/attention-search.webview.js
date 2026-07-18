$gwx1_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_1 || [];
function gz$gwx1_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match-search-box'])
Z([a,[3,'height:'],[[7],[3,'myBoxHeight']]])
Z([3,'match-search-input-box'])
Z([3,'match-search-input'])
Z([3,'#808080'])
Z([3,'48'])
Z([3,'search'])
Z([3,'bindKeyInput'])
Z([3,'match-search-item-input'])
Z([[7],[3,'focus']])
Z([3,'请输入关键字'])
Z([3,'input-common-placeholder'])
Z([[7],[3,'inputValue']])
Z([[2,'!='],[[7],[3,'inputValue']],[1,'']])
Z([3,'deleteInput'])
Z(z[4])
Z(z[5])
Z([3,'delete_fill'])
Z([3,'scroll'])
Z([3,'lower'])
Z([3,'upper'])
Z([3,'height: 800rpx;'])
Z([[2,'&&'],[[7],[3,'search']],[[2,'=='],[[6],[[7],[3,'cmsArticleSearchVos']],[3,'length']],[1,0]]])
Z([3,'no-match bc_green'])
Z([3,'暂无文章'])
Z([[7],[3,'cmsArticleSearchVos']])
Z([3,'index'])
Z([3,'goMatch'])
Z([3,'scroll-view-item bc_green'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([a,[[6],[[7],[3,'item']],[3,'title']]])
Z([[2,'&&'],[[2,'>'],[[7],[3,'total']],[1,0]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'my-hint'])
Z([1,false])
Z([3,'end'])
Z([[2,'&&'],[[2,'>'],[[7],[3,'total']],[1,0]],[[7],[3,'loading']]])
Z(z[32])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_1=true;
var x=['./choiceness/pages/attention-search/attention-search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_1_1()
var lCB=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',2,e,s,gg)
var tEB=_n('view')
_rz(z,tEB,'class',3,e,s,gg)
var bGB=_mz(z,'i-icon',['color',4,'size',1,'type',2],[],e,s,gg)
_(tEB,bGB)
var oHB=_mz(z,'input',['bindinput',7,'class',1,'focus',2,'placeholder',3,'placeholderClass',4,'value',5],[],e,s,gg)
_(tEB,oHB)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,13,e,s,gg)){eFB.wxVkey=1
var xIB=_mz(z,'i-icon',['catchtap',14,'color',1,'size',2,'type',3],[],e,s,gg)
_(eFB,xIB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
_(aDB,tEB)
_(lCB,aDB)
var oJB=_mz(z,'scroll-view',['scrollY',-1,'bindscroll',18,'bindscrolltolower',1,'bindscrolltoupper',2,'style',3],[],e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,22,e,s,gg)){fKB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',23,e,s,gg)
var cOB=_oz(z,24,e,s,gg)
_(oNB,cOB)
_(fKB,oNB)
}
var oPB=_v()
_(oJB,oPB)
var lQB=function(tSB,aRB,eTB,gg){
var oVB=_mz(z,'view',['catchtap',27,'class',1,'data-id',2],[],tSB,aRB,gg)
var xWB=_oz(z,30,tSB,aRB,gg)
_(oVB,xWB)
_(eTB,oVB)
return eTB
}
oPB.wxXCkey=2
_2z(z,25,lQB,e,s,gg,oPB,'item','index','index')
var cLB=_v()
_(oJB,cLB)
if(_oz(z,31,e,s,gg)){cLB.wxVkey=1
var oXB=_n('view')
_rz(z,oXB,'class',32,e,s,gg)
var fYB=_mz(z,'i-load-more',['loading',33,'tip',1],[],e,s,gg)
_(oXB,fYB)
_(cLB,oXB)
}
var hMB=_v()
_(oJB,hMB)
if(_oz(z,35,e,s,gg)){hMB.wxVkey=1
var cZB=_n('view')
_rz(z,cZB,'class',36,e,s,gg)
var h1B=_n('i-load-more')
_(cZB,h1B)
_(hMB,cZB)
}
fKB.wxXCkey=1
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
hMB.wxXCkey=3
_(lCB,oJB)
_(r,lCB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['choiceness/pages/attention-search/attention-search.wxml'] = [$gwx1_XC_1, './choiceness/pages/attention-search/attention-search.wxml'];else __wxAppCode__['choiceness/pages/attention-search/attention-search.wxml'] = $gwx1_XC_1( './choiceness/pages/attention-search/attention-search.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['choiceness/pages/attention-search/attention-search.wxss'] = setCssToHead([".",[1],"match-search-box{height:100%;width:100%}\n.",[1],"match-search-input-box{background:#f6f6f6;height:",[0,96],";padding:",[0,16]," ",[0,32],"}\n.",[1],"match-search-input{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,40],";display:-webkit-flex;display:flex;-webkit-flex-direction:row;flex-direction:row;height:100%;-webkit-justify-content:center;justify-content:center;padding:0 ",[0,24],";width:100%}\n.",[1],"match-search-item-input{-webkit-flex:1;flex:1;font-size:",[0,26],";padding:0 ",[0,16],"}\n.",[1],"scroll-view-item{border-bottom:",[0,2]," solid #dadada;color:#585858;height:",[0,96],";line-height:",[0,96],"}\n.",[1],"no-match,.",[1],"scroll-view-item{font-size:",[0,26],";padding:0 ",[0,32],"}\n.",[1],"no-match{color:grey;height:",[0,180],";line-height:",[0,180],";text-align:center}\n",],undefined,{path:"./choiceness/pages/attention-search/attention-search.wxss"});
}