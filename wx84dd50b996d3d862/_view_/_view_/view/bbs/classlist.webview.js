$gwx3_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_1 || [];
function gz$gwx3_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'title']])
Z([3,'list-wrap'])
Z([3,'idx'])
Z([3,'item'])
Z([[7],[3,'list']])
Z([[6],[[7],[3,'item']],[3,'topicId']])
Z([[7],[3,'idx']])
Z([3,'itemTap'])
Z([3,'widget'])
Z([a,[3,'/view/bbs/list?type\x3d'],[[7],[3,'type']],[3,'\x26bbs\x3d'],[[6],[[7],[3,'item']],[3,'bbs']],[3,'\x26bbsid\x3d'],[[6],[[7],[3,'item']],[3,'bbsid']],[3,'\x26bbsname\x3d'],[[6],[[7],[3,'item']],[3,'bbsname']]])
Z([3,'itembox'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'bbsname']]])
Z([[8],'loadBottomShow',[[7],[3,'loadBottomShow']]])
Z([3,'listLoading'])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_1=true;
var x=['./view/bbs/classlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_1_1()
var o2B=_mz(z,'app-navigation',['back',-1,'home',-1,'title',0],[],e,s,gg)
_(r,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',1,e,s,gg)
var o4B=_v()
_(c3B,o4B)
var l5B=function(t7B,a6B,e8B,gg){
var o0B=_mz(z,'view',['bindtap',7,'class',1,'data-url',2],[],t7B,a6B,gg)
var xAC=_n('view')
_rz(z,xAC,'class',10,t7B,a6B,gg)
var oBC=_n('view')
_rz(z,oBC,'class',11,t7B,a6B,gg)
var fCC=_oz(z,12,t7B,a6B,gg)
_(oBC,fCC)
_(xAC,oBC)
_(o0B,xAC)
_(e8B,o0B)
return e8B
}
o4B.wxXCkey=2
_2z(z,4,l5B,e,s,gg,o4B,'item','idx','{{item.topicId}}')
var cDC=_v()
_(c3B,cDC)
var hEC=_oz(z,14,e,s,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],2,383)
_(r,c3B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['view/bbs/classlist.wxml'] = [$gwx3_XC_1, './view/bbs/classlist.wxml'];else __wxAppCode__['view/bbs/classlist.wxml'] = $gwx3_XC_1( './view/bbs/classlist.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['view/bbs/classlist.wxss'] = setCssToHead([".",[1],"title{color:#333;font-size:",[0,32],"}\n.",[1],"user-info{color:#999;font-size:",[0,24],"}\nbody{background:#f8f8f8}\n.",[1],"bbs-add{bottom:",[0,0],";position:fixed;right:",[0,0],"}\n.",[1],"bbs-add wx-image{height:",[0,140],";width:",[0,140],"}\n.",[1],"itembox{border-bottom:",[0,1]," solid #eee;color:#333;font-size:",[0,32],";padding:",[0,30]," ",[0,0]," ",[0,30]," ",[0,20],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./view/bbs/classlist.wxss:1:153)",{path:"./view/bbs/classlist.wxss"});
}