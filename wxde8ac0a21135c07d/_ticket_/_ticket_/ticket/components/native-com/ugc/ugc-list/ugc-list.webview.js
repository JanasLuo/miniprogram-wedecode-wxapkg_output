$gwx78_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_52 || [];
function gz$gwx78_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[6],[[7],[3,'list']],[3,'length']],[[2,'!=='],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'jumpToMoreByLogin'])
Z([3,'ugc-list'])
Z([3,'ugc-count'])
Z([a,[3,'网友评价（'],[[7],[3,'count']],[3,'）']])
Z([3,'onLaunchtap'])
Z([[7],[3,'canLaunchApp']])
Z([[7],[3,'poiId']])
Z([[7],[3,'shopuuid']])
Z([[7],[3,'list']])
Z([3,'*this'])
Z([3,'app-launch'])
Z([3,'setIsLogin'])
Z([[7],[3,'isLogin']])
Z([[7],[3,'isSupportSelectAllComponents']])
Z([[7],[3,'item']])
Z(z[5])
Z(z[6])
Z(z[7])
Z(z[8])
Z([3,'ugc-more'])
Z(z[11])
Z([3,'查看全部 '])
Z([3,'arrow arrow-right'])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_52=true;
var x=['./ticket/components/native-com/ugc/ugc-list/ugc-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_52_1()
var lE2=_v()
_(r,lE2)
if(_oz(z,0,e,s,gg)){lE2.wxVkey=1
var aF2=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var tG2=_n('view')
_rz(z,tG2,'class',3,e,s,gg)
var eH2=_oz(z,4,e,s,gg)
_(tG2,eH2)
_(aF2,tG2)
var bI2=_mz(z,'launch-mask',['bind:launchtap',5,'canLaunchApp',1,'poiId',2,'shopUuid',3],[],e,s,gg)
var oJ2=_v()
_(bI2,oJ2)
var xK2=function(fM2,oL2,cN2,gg){
var oP2=_n('view')
_rz(z,oP2,'slot',11,fM2,oL2,gg)
var cQ2=_mz(z,'component-ugc-item',['bind:setIsLogin',12,'isLogin',1,'isSupportSelectAllComponents',2,'item',3],[],fM2,oL2,gg)
_(oP2,cQ2)
_(cN2,oP2)
return cN2
}
oJ2.wxXCkey=4
_2z(z,9,xK2,e,s,gg,oJ2,'item','index','*this')
_(aF2,bI2)
var oR2=_mz(z,'launch-mask',['bind:launchtap',16,'canLaunchApp',1,'poiId',2,'shopUuid',3],[],e,s,gg)
var lS2=_mz(z,'view',['class',20,'slot',1],[],e,s,gg)
var aT2=_oz(z,22,e,s,gg)
_(lS2,aT2)
var tU2=_n('view')
_rz(z,tU2,'class',23,e,s,gg)
_(lS2,tU2)
_(oR2,lS2)
_(aF2,oR2)
_(lE2,aF2)
}
lE2.wxXCkey=1
lE2.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/ugc/ugc-list/ugc-list.wxml'] = [$gwx78_XC_52, './ticket/components/native-com/ugc/ugc-list/ugc-list.wxml'];else __wxAppCode__['ticket/components/native-com/ugc/ugc-list/ugc-list.wxml'] = $gwx78_XC_52( './ticket/components/native-com/ugc/ugc-list/ugc-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['ticket/components/native-com/ugc/ugc-list/ugc-list.wxss'] = setCssToHead([".",[1],"ugc-list{background:#fff;margin-bottom:",[0,20],";margin-top:",[0,20],";padding:0 ",[0,30],";width:100%}\n.",[1],"ugc-more{color:#8f9192;font-size:",[0,28],";line-height:",[0,84],";text-align:center;width:100%}\n.",[1],"ugc-count{color:#202325;font-size:",[0,36],";font-weight:500;padding-top:",[0,28],";position:relative;text-align:left;vertical-align:bottom}\n.",[1],"arrow{display:inline-block;height:",[0,12],";margin-left:",[0,1],";position:relative;top:",[0,-4],";width:",[0,12],"}\n.",[1],"arrow-right{transform:rotate(-45deg)}\n.",[1],"arrow::after{border-bottom:",[0,0]," solid transparent;border-right:",[0,0]," solid transparent;border-color:transparent #c6cacf #c6cacf transparent;border-style:solid;border-width:",[0,0]," ",[0,2]," ",[0,2]," ",[0,0],";content:\x22\x22;display:inline-block;height:",[0,12],";left:0;position:absolute!important;top:0;width:",[0,12],"}\n",],undefined,{path:"./ticket/components/native-com/ugc/ugc-list/ugc-list.wxss"});
}