$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cinema-list-page'])
Z([a,[3,'city-desc '],[[2,'?:'],[[2,'!'],[[7],[3,'hasCityInfo']]],[1,'unknown'],[1,'']]])
Z([[7],[3,'hasCityInfo']])
Z([3,'mg-r-20'])
Z([3,'当前定位城市'])
Z([a,[[7],[3,'city']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'cityCinemaList']],[[6],[[7],[3,'cityCinemaList']],[1,0]]],[[6],[[6],[[7],[3,'cityCinemaList']],[1,0]],[3,'cinemas']]],[[6],[[6],[[6],[[7],[3,'cityCinemaList']],[1,0]],[3,'cinemas']],[3,'length']]],[[2,'+'],[[6],[[6],[[6],[[7],[3,'cityCinemaList']],[1,0]],[3,'cinemas']],[3,'length']],[1,'家']],[1,'']]])
Z([3,'无法获取到您的定位城市，请手动选择查看'])
Z([3,'cinema-list'])
Z([[7],[3,'cityCinemaList']])
Z([3,'city'])
Z([3,'cinemas-section'])
Z([[2,'||'],[[2,'!'],[[7],[3,'hasCityInfo']]],[[2,'>'],[[7],[3,'index']],[1,0]]])
Z(z[9])
Z([a,[[6],[[7],[3,'item']],[3,'city']],z[5][2],[[6],[[6],[[7],[3,'item']],[3,'cinemas']],[3,'length']],[3,'家']])
Z([3,'cinemas'])
Z([3,'i'])
Z([3,'cinema'])
Z([[6],[[7],[3,'item']],[3,'cinemas']])
Z([3,'cinemaId'])
Z([[9],[[10],[[7],[3,'cinema']]],[[8],'isLast',[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'cinemas']],[3,'length']],[[2,'+'],[[7],[3,'i']],[1,1]]]]])
Z([3,'newcinema'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./pages/membercard/cinema-list.wxml','../../tpl/membercard.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var oJB=e_[x[0]].i
var fKB=e_[x[0]].j
_ai(oJB,x[1],e_,x[0],1,1)
var cLB=_n('view')
_rz(z,cLB,'class',0,e,s,gg)
var hMB=_n('view')
_rz(z,hMB,'class',1,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,2,e,s,gg)){oNB.wxVkey=1
var cOB=_n('view')
var oPB=_n('text')
_rz(z,oPB,'class',3,e,s,gg)
var lQB=_oz(z,4,e,s,gg)
_(oPB,lQB)
_(cOB,oPB)
var aRB=_n('text')
var tSB=_oz(z,5,e,s,gg)
_(aRB,tSB)
_(cOB,aRB)
_(oNB,cOB)
}
else{oNB.wxVkey=2
var eTB=_n('text')
var bUB=_oz(z,6,e,s,gg)
_(eTB,bUB)
_(oNB,eTB)
}
oNB.wxXCkey=1
_(cLB,hMB)
var oVB=_n('view')
_rz(z,oVB,'class',7,e,s,gg)
var xWB=_v()
_(oVB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_n('view')
_rz(z,c3B,'class',10,cZB,fYB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,11,cZB,fYB,gg)){o4B.wxVkey=1
var l5B=_n('view')
_rz(z,l5B,'class',12,cZB,fYB,gg)
var a6B=_oz(z,13,cZB,fYB,gg)
_(l5B,a6B)
_(o4B,l5B)
}
var t7B=_n('view')
_rz(z,t7B,'class',14,cZB,fYB,gg)
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_v()
_(oBC,cDC)
var hEC=_oz(z,20,xAC,o0B,gg)
var oFC=_gd(x[0],hEC,e_,d_)
if(oFC){
var cGC=_1z(z,19,xAC,o0B,gg) || {}
var cur_globalf=gg.f
cDC.wxXCkey=3
oFC(cGC,cGC,cDC,gg)
gg.f=cur_globalf
}
else _w(hEC,x[0],1,807)
return oBC
}
e8B.wxXCkey=2
_2z(z,17,b9B,cZB,fYB,gg,e8B,'cinema','i','cinemaId')
_(c3B,t7B)
o4B.wxXCkey=1
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=2
_2z(z,8,oXB,e,s,gg,xWB,'item','index','city')
_(cLB,oVB)
_(r,cLB)
_ic(x[2],e_,x[0],e,s,r,gg);
oJB.pop()
fKB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/membercard/cinema-list.wxml'] = [$gwx10_XC_1, './pages/membercard/cinema-list.wxml'];else __wxAppCode__['pages/membercard/cinema-list.wxml'] = $gwx10_XC_1( './pages/membercard/cinema-list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/membercard/cinema-list.wxss'] = setCssToHead([[2,"./tpl/membercard.wxss"],".",[1],"cinema-list-page .",[1],"city-desc{color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,80],";line-height:",[0,80],";padding:0 ",[0,30],"}\n.",[1],"cinema-list-page .",[1],"city-desc.",[1],"unknown{background-color:#fff;color:#666}\n.",[1],"cinema-list-page .",[1],"city-desc .",[1],"mg-r-20{margin-right:",[0,20],"}\n.",[1],"cinemas-section .",[1],"city{background:#f5f5f5;color:#666;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,90],";padding:0 ",[0,30],"}\n.",[1],"cinemas-section .",[1],"cinemas{background:#fff;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/membercard/cinema-list.wxss:1:319)",{path:"./pages/membercard/cinema-list.wxss"});
}