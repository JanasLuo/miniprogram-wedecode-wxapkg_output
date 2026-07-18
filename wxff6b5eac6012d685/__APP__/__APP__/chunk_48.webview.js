$gwx_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_43 || [];
function gz$gwx_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'f6'])
Z([3,'search'])
Z([3,'../../image/search.png'])
Z([3,'请输入选手姓名/队名'])
Z([3,'nav'])
Z([[7],[3,'list']])
Z([3,'id'])
Z([3,'project'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'projectId']],[[6],[[7],[3,'item']],[3,'projectId']]],[1,'project'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'projectId']])
Z([a,[[6],[[7],[3,'item']],[3,'event']]])
Z([3,'grouping'])
Z([[6],[[6],[[7],[3,'list']],[[7],[3,'projectId']]],[3,'projectGrouping']])
Z(z[6])
Z([3,'group'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'groupId']],[[6],[[7],[3,'item']],[3,'groupId']]],[1,'active'],[1,'']])
Z([[6],[[7],[3,'item']],[3,'groupId']])
Z([a,[[6],[[7],[3,'item']],[3,'groupNumber']]])
Z(z[11])
Z([3,'../../image/jia.png'])
Z([3,'添加选手'])
Z([[6],[[6],[[6],[[6],[[7],[3,'list']],[[7],[3,'projectId']]],[3,'projectGrouping']],[[7],[3,'groupId']]],[3,'groupInformation']])
Z(z[6])
Z([3,'team'])
Z([3,'team_information'])
Z([3,'team_group'])
Z([a,[[6],[[7],[3,'item']],[3,'group']]])
Z([3,'\x3e'])
Z([3,'edit'])
Z(z[28])
Z([3,'../../image/edit.png'])
Z([3,'编辑'])
Z([[2,'==='],[[6],[[6],[[7],[3,'list']],[[7],[3,'projectId']]],[3,'type']],[1,0]])
Z([3,'table'])
Z([a,[3,'../../image/sex'],[[6],[[7],[3,'item']],[3,'sex']],[3,'.png']])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([a,[[6],[[7],[3,'item']],[3,'score']]])
Z(z[33])
Z([[6],[[7],[3,'item']],[3,'player']])
Z(z[6])
Z([a,z[34][1],z[34][2],z[34][3]])
Z([a,z[35][1]])
Z([a,z[36][1]])
Z([3,'sign_position'])
Z([3,'sign_position_top'])
Z([3,'小组赛分组：'])
Z([a,z[26][1]])
Z([3,'triangle'])
Z([3,'../../image/triangle.png'])
Z([3,'决胜小组赛分组：'])
Z([a,[[6],[[7],[3,'item']],[3,'groupWin']]])
Z([3,'sign_position_bottom'])
Z([3,'淘汰赛签位：'])
Z([3,'0'])
Z([3,'Lucky Loser签位：'])
Z(z[53])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_43=true;
var x=['./pages/player_other/player_other.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_43_1()
var eJHE=_n('view')
_rz(z,eJHE,'class',0,e,s,gg)
_(r,eJHE)
var bKHE=_n('view')
_rz(z,bKHE,'class',1,e,s,gg)
var oLHE=_n('image')
_rz(z,oLHE,'src',2,e,s,gg)
_(bKHE,oLHE)
var xMHE=_n('input')
_rz(z,xMHE,'placeholder',3,e,s,gg)
_(bKHE,xMHE)
_(r,bKHE)
var oNHE=_n('view')
_rz(z,oNHE,'class',4,e,s,gg)
var fOHE=_v()
_(oNHE,fOHE)
var cPHE=function(oRHE,hQHE,cSHE,gg){
var lUHE=_mz(z,'view',['bindtap',7,'class',1,'data-projectid',2],[],oRHE,hQHE,gg)
var aVHE=_oz(z,10,oRHE,hQHE,gg)
_(lUHE,aVHE)
_(cSHE,lUHE)
return cSHE
}
fOHE.wxXCkey=2
_2z(z,5,cPHE,e,s,gg,fOHE,'item','index','id')
_(r,oNHE)
var tWHE=_n('view')
_rz(z,tWHE,'class',11,e,s,gg)
var eXHE=_v()
_(tWHE,eXHE)
var bYHE=function(x1HE,oZHE,o2HE,gg){
var c4HE=_mz(z,'view',['bindtap',14,'class',1,'data-groupid',2],[],x1HE,oZHE,gg)
var h5HE=_oz(z,17,x1HE,oZHE,gg)
_(c4HE,h5HE)
_(o2HE,c4HE)
return o2HE
}
eXHE.wxXCkey=2
_2z(z,12,bYHE,e,s,gg,eXHE,'item','index','id')
_(r,tWHE)
var o6HE=_n('view')
_rz(z,o6HE,'class',18,e,s,gg)
var c7HE=_n('view')
var o8HE=_n('image')
_rz(z,o8HE,'src',19,e,s,gg)
_(c7HE,o8HE)
var l9HE=_n('text')
var a0HE=_oz(z,20,e,s,gg)
_(l9HE,a0HE)
_(c7HE,l9HE)
_(o6HE,c7HE)
_(r,o6HE)
var tAIE=_v()
_(r,tAIE)
var eBIE=function(oDIE,bCIE,xEIE,gg){
var fGIE=_n('view')
_rz(z,fGIE,'class',23,oDIE,bCIE,gg)
var cHIE=_n('view')
var oJIE=_n('view')
_rz(z,oJIE,'class',24,oDIE,bCIE,gg)
var cKIE=_n('view')
_rz(z,cKIE,'class',25,oDIE,bCIE,gg)
var oLIE=_oz(z,26,oDIE,bCIE,gg)
_(cKIE,oLIE)
_(oJIE,cKIE)
var lMIE=_n('text')
var aNIE=_n('text')
var tOIE=_oz(z,27,oDIE,bCIE,gg)
_(aNIE,tOIE)
_(lMIE,aNIE)
_(oJIE,lMIE)
var ePIE=_mz(z,'view',['bindtap',28,'class',1],[],oDIE,bCIE,gg)
var bQIE=_n('image')
_rz(z,bQIE,'src',30,oDIE,bCIE,gg)
_(ePIE,bQIE)
var oRIE=_n('text')
var xSIE=_oz(z,31,oDIE,bCIE,gg)
_(oRIE,xSIE)
_(ePIE,oRIE)
_(oJIE,ePIE)
_(cHIE,oJIE)
var hIIE=_v()
_(cHIE,hIIE)
if(_oz(z,32,oDIE,bCIE,gg)){hIIE.wxVkey=1
var oTIE=_n('view')
_rz(z,oTIE,'class',33,oDIE,bCIE,gg)
var fUIE=_n('view')
var cVIE=_n('image')
_rz(z,cVIE,'src',34,oDIE,bCIE,gg)
_(fUIE,cVIE)
var hWIE=_n('text')
var oXIE=_oz(z,35,oDIE,bCIE,gg)
_(hWIE,oXIE)
_(fUIE,hWIE)
var cYIE=_n('text')
var oZIE=_oz(z,36,oDIE,bCIE,gg)
_(cYIE,oZIE)
_(fUIE,cYIE)
_(oTIE,fUIE)
_(hIIE,oTIE)
}
else{hIIE.wxVkey=2
var l1IE=_n('view')
_rz(z,l1IE,'class',37,oDIE,bCIE,gg)
var a2IE=_v()
_(l1IE,a2IE)
var t3IE=function(b5IE,e4IE,o6IE,gg){
var o8IE=_n('view')
var f9IE=_n('image')
_rz(z,f9IE,'src',40,b5IE,e4IE,gg)
_(o8IE,f9IE)
var c0IE=_n('text')
var hAJE=_oz(z,41,b5IE,e4IE,gg)
_(c0IE,hAJE)
_(o8IE,c0IE)
var oBJE=_n('text')
var cCJE=_oz(z,42,b5IE,e4IE,gg)
_(oBJE,cCJE)
_(o8IE,oBJE)
_(o6IE,o8IE)
return o6IE
}
a2IE.wxXCkey=2
_2z(z,38,t3IE,oDIE,bCIE,gg,a2IE,'item','index','id')
_(hIIE,l1IE)
}
var oDJE=_n('view')
_rz(z,oDJE,'class',43,oDIE,bCIE,gg)
var lEJE=_n('view')
_rz(z,lEJE,'class',44,oDIE,bCIE,gg)
var aFJE=_n('view')
var tGJE=_n('text')
var eHJE=_oz(z,45,oDIE,bCIE,gg)
_(tGJE,eHJE)
_(aFJE,tGJE)
var bIJE=_n('picker')
var oJJE=_n('view')
var xKJE=_oz(z,46,oDIE,bCIE,gg)
_(oJJE,xKJE)
_(bIJE,oJJE)
var oLJE=_mz(z,'image',['class',47,'src',1],[],oDIE,bCIE,gg)
_(bIJE,oLJE)
_(aFJE,bIJE)
_(lEJE,aFJE)
var fMJE=_n('view')
var cNJE=_n('text')
var hOJE=_oz(z,49,oDIE,bCIE,gg)
_(cNJE,hOJE)
_(fMJE,cNJE)
var oPJE=_n('picker')
var cQJE=_n('view')
var oRJE=_oz(z,50,oDIE,bCIE,gg)
_(cQJE,oRJE)
_(oPJE,cQJE)
_(fMJE,oPJE)
_(lEJE,fMJE)
_(oDJE,lEJE)
var lSJE=_n('view')
_rz(z,lSJE,'class',51,oDIE,bCIE,gg)
var aTJE=_n('view')
var tUJE=_n('text')
var eVJE=_oz(z,52,oDIE,bCIE,gg)
_(tUJE,eVJE)
_(aTJE,tUJE)
var bWJE=_n('input')
_rz(z,bWJE,'placeholder',53,oDIE,bCIE,gg)
_(aTJE,bWJE)
_(lSJE,aTJE)
var oXJE=_n('view')
var xYJE=_n('text')
var oZJE=_oz(z,54,oDIE,bCIE,gg)
_(xYJE,oZJE)
_(oXJE,xYJE)
var f1JE=_n('input')
_rz(z,f1JE,'placeholder',55,oDIE,bCIE,gg)
_(oXJE,f1JE)
_(lSJE,oXJE)
_(oDJE,lSJE)
_(cHIE,oDJE)
hIIE.wxXCkey=1
_(fGIE,cHIE)
_(xEIE,fGIE)
return xEIE
}
tAIE.wxXCkey=2
_2z(z,21,eBIE,e,s,gg,tAIE,'item','index','id')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/player_other/player_other.wxml'] = [$gwx_XC_43, './pages/player_other/player_other.wxml'];else __wxAppCode__['pages/player_other/player_other.wxml'] = $gwx_XC_43( './pages/player_other/player_other.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/player_other/player_other.wxss'] = setCssToHead([".",[1],"f6{background-color:#f6f6f6;height:",[0,26],"}\n.",[1],"search{border:1px solid #ebebeb;border-radius:",[0,8],";margin:",[0,20]," ",[0,25]," 0}\n.",[1],"search wx-image{float:left;height:",[0,29],";margin:",[0,23]," ",[0,20]," 0 ",[0,22],";width:",[0,29],"}\n.",[1],"search wx-input{font-size:",[0,24],";margin:",[0,10]," 0}\n.",[1],"nav{border-bottom:1px solid #ebebeb;display:-webkit-flex;display:flex;font-size:",[0,30],";height:",[0,84],";-webkit-justify-content:space-around;justify-content:space-around;line-height:",[0,84],";margin:0 ",[0,25],"}\n.",[1],"nav .",[1],"project{border-bottom:3px solid #2ab08b;border-radius:",[0,5],";font-weight:700}\n.",[1],"grouping{margin:",[0,30]," ",[0,25]," 0}\n.",[1],"grouping wx-view{background-color:#f6f6f6;border-radius:",[0,8],";color:#2ab08b;float:left;font-size:",[0,30],";height:",[0,60],";line-height:",[0,60],";margin:0 ",[0,15]," ",[0,15]," 0;text-align:center;width:31%}\n.",[1],"grouping .",[1],"active{background-color:#2ab08b;color:#fff}\n.",[1],"grouping wx-view wx-image{height:",[0,30],";margin-right:",[0,14],";width:",[0,30],"}\n.",[1],"team{clear:both;margin:0 ",[0,25],"}\n.",[1],"team_information{border-bottom:1px solid #ece8e8;height:",[0,60],";padding-top:",[0,45],"}\n.",[1],"team_information .",[1],"team_group{background-color:#2ab08b;border-radius:",[0,8],";color:#fff;float:left;font-size:",[0,30],";height:",[0,42],";line-height:",[0,42],";margin-bottom:",[0,15],";text-align:center;width:",[0,74],"}\n.",[1],"team_information wx-text:nth-of-type(1){float:left;font-size:",[0,30],";margin-left:",[0,20],"}\n.",[1],"team_information wx-text:nth-of-type(1) wx-text:nth-of-type(2){color:#b8b8b8;font-family:宋体;font-size:",[0,36],";font-weight:700}\n.",[1],"edit{float:right}\n.",[1],"edit wx-image{float:left;height:",[0,20],";margin-top:",[0,10],";width:",[0,20],"}\n.",[1],"team_information .",[1],"edit wx-text{color:#2ab08b;margin-left:",[0,5],"}\n.",[1],"table{border:1px solid #ece8e8;border-bottom:none;display:-webkit-flex;display:flex;-webkit-flex-wrap:wrap;flex-wrap:wrap;margin-top:",[0,15],"}\n.",[1],"table wx-view{border-bottom:1px solid #ece8e8;font-size:",[0,30],";height:",[0,78],";line-height:",[0,78],";width:100%}\n.",[1],"table wx-view wx-text:nth-of-type(1){color:#666;margin-right:",[0,12],"}\n.",[1],"table wx-view wx-text:nth-of-type(2){color:#999}\n.",[1],"table wx-view wx-image{height:",[0,26],";margin:0 ",[0,20]," 0 ",[0,26],";width:",[0,26],"}\n.",[1],"sign_position{height:",[0,164],";margin-top:",[0,15],"}\n.",[1],"sign_position_top{height:",[0,60],";margin-bottom:",[0,16],"}\n.",[1],"sign_position_top wx-view{float:left;font-size:",[0,30],";width:50%}\n.",[1],"sign_position_top wx-view wx-text{float:left;line-height:",[0,60],"}\n.",[1],"sign_position_top wx-view wx-picker wx-view{border:1px solid #ece8e8;color:#999;height:",[0,55],";line-height:",[0,55],";padding-left:",[0,15],";width:",[0,120],"}\n.",[1],"sign_position_top wx-view:nth-of-type(2) wx-picker wx-view{padding-left:0;width:",[0,105],"}\n.",[1],"triangle{height:",[0,10],";position:relative;right:",[0,35],";top:",[0,4],";width:",[0,10],"}\n.",[1],"sign_position_bottom wx-view{float:left;font-size:",[0,30],";width:",[0,335],"}\n.",[1],"sign_position_bottom wx-view:nth-of-type(2){width:",[0,360],"}\n.",[1],"sign_position_bottom wx-view wx-text{float:left;line-height:",[0,60],"}\n.",[1],"sign_position_bottom wx-view wx-input{border:1px solid #ece8e8;width:",[0,120],"}\n.",[1],"sign_position_bottom wx-view:nth-of-type(2) wx-input{width:",[0,114],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/player_other/player_other.wxss:1:2699)",{path:"./pages/player_other/player_other.wxss"});
}