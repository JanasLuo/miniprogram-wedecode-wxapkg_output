$gwx_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_47 || [];
function gz$gwx_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'match_box'])
Z([3,'match_title'])
Z([a,[[6],[[6],[[7],[3,'List']],[3,'applyInfo']],[3,'tournamentName']],[3,'-'],[[6],[[6],[[7],[3,'List']],[3,'applyInfo']],[3,'itemName']]])
Z([[2,'==='],[[6],[[6],[[7],[3,'List']],[3,'itemConfig']],[3,'itemType']],[1,'TEAM']])
Z([3,'player_box'])
Z([3,'player_name'])
Z([3,'团队名称'])
Z([3,'name'])
Z([a,[[6],[[6],[[7],[3,'List']],[3,'teamInfo']],[3,'name']]])
Z([[6],[[7],[3,'List']],[3,'teamPlayers']])
Z(z[5])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'leaderFlag']],[1,'Y']])
Z([3,'队长姓名'])
Z([3,'队员姓名'])
Z(z[7])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([3,'手机号'])
Z([a,[[6],[[7],[3,'item']],[3,'mobile']]])
Z([3,'身份证'])
Z([a,[[6],[[7],[3,'item']],[3,'idcard']]])
Z([[2,'!=='],[[6],[[6],[[7],[3,'List']],[3,'itemConfig']],[3,'itemType']],[1,'TEAM']])
Z(z[4])
Z(z[9])
Z(z[5])
Z(z[11])
Z([a,[[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'List']],[3,'teamPlayers']],[3,'length']],[1,1]],[1,'队长'],[1,'']],[3,'姓名']])
Z(z[13])
Z(z[7])
Z([a,z[15][1]])
Z(z[16])
Z([a,z[17][1]])
Z(z[18])
Z([a,z[19][1]])
Z([3,'careful_box'])
Z([3,'careful_title'])
Z([3,'../../image/warn.png'])
Z([3,'注意：'])
Z([3,'careful_text'])
Z([3,'取消报名后将立即释放报名签位！'])
Z([3,'cancel'])
Z([3,'btn'])
Z([3,'取消报名'])
Z([3,'fanhui'])
Z(z[42])
Z([3,'返回'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_47=true;
var x=['./pages/registration_cancellation/registration_cancellation.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_47_1()
var lGOE=_n('view')
_rz(z,lGOE,'class',0,e,s,gg)
var aHOE=_n('view')
_rz(z,aHOE,'class',1,e,s,gg)
var tIOE=_oz(z,2,e,s,gg)
_(aHOE,tIOE)
_(lGOE,aHOE)
_(r,lGOE)
var cEOE=_v()
_(r,cEOE)
if(_oz(z,3,e,s,gg)){cEOE.wxVkey=1
var eJOE=_n('view')
_rz(z,eJOE,'class',4,e,s,gg)
var bKOE=_n('view')
_rz(z,bKOE,'class',5,e,s,gg)
var oLOE=_oz(z,6,e,s,gg)
_(bKOE,oLOE)
var xMOE=_n('text')
_rz(z,xMOE,'class',7,e,s,gg)
var oNOE=_oz(z,8,e,s,gg)
_(xMOE,oNOE)
_(bKOE,xMOE)
_(eJOE,bKOE)
var fOOE=_v()
_(eJOE,fOOE)
var cPOE=function(oROE,hQOE,cSOE,gg){
var lUOE=_n('view')
_rz(z,lUOE,'class',10,oROE,hQOE,gg)
var aVOE=_v()
_(lUOE,aVOE)
if(_oz(z,11,oROE,hQOE,gg)){aVOE.wxVkey=1
var tWOE=_oz(z,12,oROE,hQOE,gg)
_(aVOE,tWOE)
}
else{aVOE.wxVkey=2
var eXOE=_oz(z,13,oROE,hQOE,gg)
_(aVOE,eXOE)
}
var bYOE=_n('text')
_rz(z,bYOE,'class',14,oROE,hQOE,gg)
var oZOE=_oz(z,15,oROE,hQOE,gg)
_(bYOE,oZOE)
_(lUOE,bYOE)
aVOE.wxXCkey=1
_(cSOE,lUOE)
var x1OE=_n('view')
var o2OE=_oz(z,16,oROE,hQOE,gg)
_(x1OE,o2OE)
var f3OE=_n('text')
var c4OE=_oz(z,17,oROE,hQOE,gg)
_(f3OE,c4OE)
_(x1OE,f3OE)
_(cSOE,x1OE)
var h5OE=_n('view')
var o6OE=_oz(z,18,oROE,hQOE,gg)
_(h5OE,o6OE)
var c7OE=_n('text')
var o8OE=_oz(z,19,oROE,hQOE,gg)
_(c7OE,o8OE)
_(h5OE,c7OE)
_(cSOE,h5OE)
return cSOE
}
fOOE.wxXCkey=2
_2z(z,9,cPOE,e,s,gg,fOOE,'item','index','')
_(cEOE,eJOE)
}
var oFOE=_v()
_(r,oFOE)
if(_oz(z,20,e,s,gg)){oFOE.wxVkey=1
var l9OE=_n('view')
_rz(z,l9OE,'class',21,e,s,gg)
var a0OE=_v()
_(l9OE,a0OE)
var tAPE=function(bCPE,eBPE,oDPE,gg){
var oFPE=_n('view')
_rz(z,oFPE,'class',23,bCPE,eBPE,gg)
var fGPE=_v()
_(oFPE,fGPE)
if(_oz(z,24,bCPE,eBPE,gg)){fGPE.wxVkey=1
var cHPE=_oz(z,25,bCPE,eBPE,gg)
_(fGPE,cHPE)
}
else{fGPE.wxVkey=2
var hIPE=_oz(z,26,bCPE,eBPE,gg)
_(fGPE,hIPE)
}
var oJPE=_n('text')
_rz(z,oJPE,'class',27,bCPE,eBPE,gg)
var cKPE=_oz(z,28,bCPE,eBPE,gg)
_(oJPE,cKPE)
_(oFPE,oJPE)
fGPE.wxXCkey=1
_(oDPE,oFPE)
var oLPE=_n('view')
var lMPE=_oz(z,29,bCPE,eBPE,gg)
_(oLPE,lMPE)
var aNPE=_n('text')
var tOPE=_oz(z,30,bCPE,eBPE,gg)
_(aNPE,tOPE)
_(oLPE,aNPE)
_(oDPE,oLPE)
var ePPE=_n('view')
var bQPE=_oz(z,31,bCPE,eBPE,gg)
_(ePPE,bQPE)
var oRPE=_n('text')
var xSPE=_oz(z,32,bCPE,eBPE,gg)
_(oRPE,xSPE)
_(ePPE,oRPE)
_(oDPE,ePPE)
return oDPE
}
a0OE.wxXCkey=2
_2z(z,22,tAPE,e,s,gg,a0OE,'item','index','')
_(oFOE,l9OE)
}
var oTPE=_n('view')
_rz(z,oTPE,'class',33,e,s,gg)
var fUPE=_n('view')
_rz(z,fUPE,'class',34,e,s,gg)
var cVPE=_n('image')
_rz(z,cVPE,'src',35,e,s,gg)
_(fUPE,cVPE)
var hWPE=_n('text')
var oXPE=_oz(z,36,e,s,gg)
_(hWPE,oXPE)
_(fUPE,hWPE)
_(oTPE,fUPE)
var cYPE=_n('view')
_rz(z,cYPE,'class',37,e,s,gg)
var oZPE=_oz(z,38,e,s,gg)
_(cYPE,oZPE)
_(oTPE,cYPE)
_(r,oTPE)
var l1PE=_mz(z,'view',['bindtap',39,'class',1],[],e,s,gg)
var a2PE=_oz(z,41,e,s,gg)
_(l1PE,a2PE)
_(r,l1PE)
var t3PE=_mz(z,'view',['bindtap',42,'class',1],[],e,s,gg)
var e4PE=_oz(z,44,e,s,gg)
_(t3PE,e4PE)
_(r,t3PE)
cEOE.wxXCkey=1
oFOE.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/registration_cancellation/registration_cancellation.wxml'] = [$gwx_XC_47, './pages/registration_cancellation/registration_cancellation.wxml'];else __wxAppCode__['pages/registration_cancellation/registration_cancellation.wxml'] = $gwx_XC_47( './pages/registration_cancellation/registration_cancellation.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/registration_cancellation/registration_cancellation.wxss'] = setCssToHead(["body{background-color:#f6f6f6}\n.",[1],"match_box{background:#fff;border-radius:",[0,10],";margin:",[0,25],"}\n.",[1],"match_title{border-bottom:",[0,2]," solid #ebebeb;padding:",[0,34]," ",[0,32],"}\n.",[1],"match_text{padding:",[0,35]," ",[0,30]," ",[0,58],"}\n.",[1],"match_text wx-view{color:#999;font-size:",[0,30],";height:",[0,52],";line-height:",[0,52],"}\n.",[1],"match_text wx-view wx-text{color:#000}\n.",[1],"player_box{background:#fff;border-radius:",[0,10],";margin:",[0,25],"}\n.",[1],"player_box wx-view{border-bottom:",[0,2]," solid #f1eeee;color:#999;padding:",[0,40]," ",[0,25]," ",[0,35],"}\n.",[1],"player_box wx-view wx-text{color:#000;margin-left:",[0,62],"}\n.",[1],"name{padding-left:",[0,40],"}\n.",[1],"player_img wx-image{height:",[0,158],";margin-left:",[0,32],";width:",[0,180],"}\n.",[1],"player_img{height:",[0,158],"}\n.",[1],"player_img wx-view{float:left;padding:0}\n.",[1],"player_box .",[1],"mai,.",[1],"player_img wx-view{border-bottom:none}\n.",[1],"mai wx-text{float:right;margin-left:0}\n.",[1],"careful_box{background:#fae5e5;border-radius:",[0,10],";margin:",[0,25],"}\n.",[1],"careful_title{padding:",[0,35]," ",[0,29]," ",[0,25],"}\n.",[1],"careful_title wx-image{height:",[0,24],";margin-right:",[0,18],";width:",[0,27],"}\n.",[1],"careful_title wx-text{color:#db3434;font-size:",[0,30],"}\n.",[1],"careful_text{font-size:",[0,30],";padding-bottom:",[0,42],";padding-left:",[0,29],"}\n.",[1],"btn{background:#2ab08b;border-radius:",[0,10],";color:#fff}\n.",[1],"btn,.",[1],"fanhui{height:",[0,90],";line-height:",[0,90],";margin:",[0,34]," ",[0,25],";text-align:center}\n.",[1],"fanhui{border:",[0,2]," solid #2ab08b;border-radius:",[0,10],";color:#2ab08b}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/registration_cancellation/registration_cancellation.wxss:1:929)",{path:"./pages/registration_cancellation/registration_cancellation.wxss"});
}