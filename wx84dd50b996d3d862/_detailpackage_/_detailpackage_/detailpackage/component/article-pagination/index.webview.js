$gwx7_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_4 || [];
function gz$gwx7_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pagination-box flex-center'])
Z([3,'templateBindPrevPage'])
Z([3,'pagination__option flex-center'])
Z([[2,'||'],[[2,'>'],[[7],[3,'current']],[1,0]],[1,'pagination__option__disable']])
Z([3,'上一页'])
Z([3,'templateBindPagesShow'])
Z([3,'pagination__option pagination__option--page flex-center'])
Z([3,'pagination__option__current'])
Z([a,[[2,'+'],[[7],[3,'current']],[1,1]]])
Z([a,[3,'/'],[[6],[[7],[3,'options']],[3,'length']]])
Z([3,'templateBindNextPage'])
Z(z[2])
Z([[2,'||'],[[2,'<'],[[7],[3,'current']],[[2,'-'],[[6],[[7],[3,'options']],[3,'length']],[1,1]]],[1,'pagination__option__disable']])
Z([3,'下一页'])
Z([[7],[3,'show']])
Z(z[5])
Z([3,'pagination__mask'])
Z([3,'pagination__popup'])
Z([3,'pagination__scroll'])
Z([1,true])
Z([3,'pagination__list'])
Z([[7],[3,'options']])
Z([3,'index'])
Z([3,'templateBindChangePage'])
Z([a,[3,'pagination__select '],[[2,'||'],[[2,'!='],[[7],[3,'current']],[[7],[3,'index']]],[1,'pagination__select--light']]])
Z([[7],[3,'index']])
Z([a,[[7],[3,'item']]])
Z(z[5])
Z([3,'pagination__cancel flex-center'])
Z([3,'取消'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_4=true;
var x=['./detailpackage/component/article-pagination/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_4_1()
var lWC=_n('view')
_rz(z,lWC,'class',0,e,s,gg)
var aXC=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var tYC=_n('text')
_rz(z,tYC,'class',3,e,s,gg)
var eZC=_oz(z,4,e,s,gg)
_(tYC,eZC)
_(aXC,tYC)
_(lWC,aXC)
var b1C=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var o2C=_n('text')
_rz(z,o2C,'class',7,e,s,gg)
var x3C=_oz(z,8,e,s,gg)
_(o2C,x3C)
_(b1C,o2C)
var o4C=_n('text')
var f5C=_oz(z,9,e,s,gg)
_(o4C,f5C)
_(b1C,o4C)
_(lWC,b1C)
var c6C=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var h7C=_n('text')
_rz(z,h7C,'class',12,e,s,gg)
var o8C=_oz(z,13,e,s,gg)
_(h7C,o8C)
_(c6C,h7C)
_(lWC,c6C)
_(r,lWC)
var oVC=_v()
_(r,oVC)
if(_oz(z,14,e,s,gg)){oVC.wxVkey=1
var c9C=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
_(oVC,c9C)
var o0C=_n('view')
_rz(z,o0C,'class',17,e,s,gg)
var lAD=_mz(z,'scroll-view',['class',18,'scrollY',1],[],e,s,gg)
var aBD=_n('view')
_rz(z,aBD,'class',20,e,s,gg)
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_mz(z,'view',['bindtap',23,'class',1,'data-index',2],[],oFD,bED,gg)
var cJD=_oz(z,26,oFD,bED,gg)
_(fID,cJD)
_(xGD,fID)
return xGD
}
tCD.wxXCkey=2
_2z(z,21,eDD,e,s,gg,tCD,'item','index','index')
_(lAD,aBD)
_(o0C,lAD)
var hKD=_mz(z,'view',['bindtap',27,'class',1],[],e,s,gg)
var oLD=_oz(z,29,e,s,gg)
_(hKD,oLD)
_(o0C,hKD)
_(oVC,o0C)
}
oVC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/article-pagination/index.wxml'] = [$gwx7_XC_4, './detailpackage/component/article-pagination/index.wxml'];else __wxAppCode__['detailpackage/component/article-pagination/index.wxml'] = $gwx7_XC_4( './detailpackage/component/article-pagination/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['detailpackage/component/article-pagination/index.wxss'] = setCssToHead([".",[1],"flex-center{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"pagination-box{border:",[0,1]," solid #eee;color:#333;font-size:",[0,24],";height:",[0,72],";margin:",[0,30]," auto;width:",[0,690],"}\n.",[1],"pagination__option{-webkit-flex:1;flex:1;height:",[0,72],";width:33.33%}\n.",[1],"pagination__option__disable{color:#999}\n.",[1],"pagination__option__current{color:#2873ff}\n.",[1],"pagination__option__arrow{height:",[0,24],";margin-left:",[0,10],";width:",[0,24],"}\n.",[1],"pagination__option--page{border-left:",[0,1]," solid #eee;border-right:",[0,1]," solid #eee}\n.",[1],"pagination__mask{background:rgba(0,0,0,.3);height:100vh;left:0;position:fixed;top:0;width:100vw;z-index:100}\n.",[1],"pagination__popup{background-color:#f8f8f8;border-radius:",[0,10]," ",[0,10]," 0 0;bottom:0;color:#333;font-size:",[0,32],";left:0;position:fixed;width:100vw;z-index:101}\n.",[1],"pagination__scroll{background-color:#fff;height:",[0,600],";width:100%}\n.",[1],"pagination__list{padding-top:",[0,10],"}\n.",[1],"pagination__select{box-sizing:border-box;overflow:hidden;padding:",[0,32],";text-overflow:ellipsis;white-space:nowrap}\n.",[1],"pagination__select--light{color:#2873ff}\n.",[1],"pagination__cancel{background-color:#fff;height:",[0,96],";margin-top:",[0,20],";padding-bottom:",[0,10],";width:100%}\n",],undefined,{path:"./detailpackage/component/article-pagination/index.wxss"});
}