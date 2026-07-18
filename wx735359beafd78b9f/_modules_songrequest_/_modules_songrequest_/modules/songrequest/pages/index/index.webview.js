$gwx16_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_8 || [];
function gz$gwx16_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,'点歌台'])
Z([3,'onReportPageTouch'])
Z([3,'nav-fixed'])
Z([a,[3,'height:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([3,'fixed-rea'])
Z([3,'nav-wrap'])
Z([3,'nav-rea'])
Z([3,'home-tab'])
Z([3,'tab-router'])
Z([[7],[3,'tabList']])
Z([3,'index'])
Z([3,'tab-tit'])
Z([3,'checkCurrentTab'])
Z([3,'tab-singer'])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([3,'tab-text'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'==='],[[7],[3,'state']],[[6],[[7],[3,'item']],[3,'index']]])
Z([3,'tab-line'])
Z([3,'tab-content'])
Z([[2,'==='],[[7],[3,'state']],[1,'singer']])
Z([3,'ranks-all'])
Z([[7],[3,'singerAreaData']])
Z(z[14])
Z([3,'singerAreaClick'])
Z([a,[3,'ranks-btn '],[[2,'&&'],[[2,'==='],[[7],[3,'singerArea']],[[6],[[7],[3,'item']],[3,'singerArea']]],[1,'ranks-first']]])
Z([[6],[[7],[3,'item']],[3,'singerArea']])
Z([a,z[20][1]])
Z(z[25])
Z([[7],[3,'singerRanksData']])
Z(z[14])
Z([3,'singerRanksClick'])
Z([a,z[29][1],[[2,'&&'],[[2,'==='],[[7],[3,'singerType']],[[6],[[7],[3,'item']],[3,'singerType']]],[1,'ranks-first']]])
Z([[6],[[7],[3,'item']],[3,'singerType']])
Z([a,z[20][1]])
Z([[7],[3,'cities']])
Z([[6],[[7],[3,'singerList']],[3,'length']])
Z([3,'singer-list'])
Z([[7],[3,'singerList']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'network']]],[[2,'!'],[[7],[3,'loading']]]])
Z([3,'network'])
Z([[2,'==='],[[7],[3,'state']],[1,'list']])
Z(z[25])
Z([3,'margin-bottom: 0;'])
Z([3,'subItem'])
Z([[7],[3,'ranksSubTypes']])
Z(z[14])
Z([3,'ranksSubItemClick'])
Z([a,z[29][1],[[2,'&&'],[[2,'==='],[[7],[3,'subType']],[[7],[3,'subItem']]],[1,'ranks-first']]])
Z([[7],[3,'subItem']])
Z([a,[3,' '],[[7],[3,'subItem']]])
Z([3,'hotItem'])
Z([[7],[3,'hotCitySliceData']])
Z(z[14])
Z([[2,'==='],[[7],[3,'rankType']],[1,'CITY']])
Z([3,'hotCitySlice'])
Z([a,[3,'ranks-btn  '],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'hotItem']],[3,'code']],[[7],[3,'code']]],[1,'ranks-first']]])
Z([[6],[[7],[3,'hotItem']],[3,'code']])
Z([a,z[54][1],[[6],[[7],[3,'hotItem']],[3,'name']],z[54][1]])
Z([[6],[[7],[3,'songs']],[3,'length']])
Z([3,'uploadList'])
Z([[7],[3,'songs']])
Z(z[43])
Z(z[44])
Z([[2,'==='],[[7],[3,'state']],[1,'surge']])
Z(z[64])
Z([3,'true'])
Z([[7],[3,'surgeSongList']])
Z([3,'syncSongList'])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_8=true;
var x=['./modules/songrequest/pages/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_8_1()
var o4G=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,o4G)
var c5G=_mz(z,'view',['bind:touchstart',5,'class',1,'style',2],[],e,s,gg)
var o6G=_n('view')
_rz(z,o6G,'class',8,e,s,gg)
_(c5G,o6G)
_(r,c5G)
var l7G=_n('view')
_rz(z,l7G,'class',9,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',10,e,s,gg)
_(l7G,a8G)
_(r,l7G)
var t9G=_n('searchbtn')
_(r,t9G)
var e0G=_n('view')
_rz(z,e0G,'class',11,e,s,gg)
var bAH=_n('view')
_rz(z,bAH,'class',12,e,s,gg)
var oBH=_v()
_(bAH,oBH)
var xCH=function(fEH,oDH,cFH,gg){
var oHH=_n('view')
_rz(z,oHH,'class',15,fEH,oDH,gg)
var cIH=_mz(z,'view',['catchtap',16,'class',1,'data-state',2],[],fEH,oDH,gg)
var lKH=_n('view')
_rz(z,lKH,'class',19,fEH,oDH,gg)
var aLH=_oz(z,20,fEH,oDH,gg)
_(lKH,aLH)
_(cIH,lKH)
var oJH=_v()
_(cIH,oJH)
if(_oz(z,21,fEH,oDH,gg)){oJH.wxVkey=1
var tMH=_n('view')
_rz(z,tMH,'class',22,fEH,oDH,gg)
_(oJH,tMH)
}
oJH.wxXCkey=1
_(oHH,cIH)
_(cFH,oHH)
return cFH
}
oBH.wxXCkey=2
_2z(z,13,xCH,e,s,gg,oBH,'item','index','index')
_(e0G,bAH)
var eNH=_n('view')
_rz(z,eNH,'class',23,e,s,gg)
var bOH=_n('scroll-view')
var oPH=_v()
_(bOH,oPH)
if(_oz(z,24,e,s,gg)){oPH.wxVkey=1
var fSH=_n('view')
var hUH=_n('view')
_rz(z,hUH,'class',25,e,s,gg)
var oVH=_v()
_(hUH,oVH)
var cWH=function(lYH,oXH,aZH,gg){
var e2H=_n('view')
var b3H=_mz(z,'view',['catchtap',28,'class',1,'data-singerArea',2],[],lYH,oXH,gg)
var o4H=_oz(z,31,lYH,oXH,gg)
_(b3H,o4H)
_(e2H,b3H)
_(aZH,e2H)
return aZH
}
oVH.wxXCkey=2
_2z(z,26,cWH,e,s,gg,oVH,'item','index','index')
_(fSH,hUH)
var x5H=_n('view')
_rz(z,x5H,'class',32,e,s,gg)
var o6H=_v()
_(x5H,o6H)
var f7H=function(h9H,c8H,o0H,gg){
var oBI=_n('view')
var lCI=_mz(z,'view',['catchtap',35,'class',1,'data-singerType',2],[],h9H,c8H,gg)
var aDI=_oz(z,38,h9H,c8H,gg)
_(lCI,aDI)
_(oBI,lCI)
_(o0H,oBI)
return o0H
}
o6H.wxXCkey=2
_2z(z,33,f7H,e,s,gg,o6H,'item','index','index')
_(fSH,x5H)
var tEI=_n('areaview')
_rz(z,tEI,'cities',39,e,s,gg)
_(fSH,tEI)
var cTH=_v()
_(fSH,cTH)
if(_oz(z,40,e,s,gg)){cTH.wxVkey=1
var eFI=_n('view')
_rz(z,eFI,'class',41,e,s,gg)
var bGI=_n('singerlist')
_rz(z,bGI,'singerList',42,e,s,gg)
_(eFI,bGI)
_(cTH,eFI)
}
else if(_oz(z,43,e,s,gg)){cTH.wxVkey=2
var oHI=_n('view')
_rz(z,oHI,'class',44,e,s,gg)
var xII=_n('network')
_(oHI,xII)
_(cTH,oHI)
}
cTH.wxXCkey=1
cTH.wxXCkey=3
cTH.wxXCkey=3
_(oPH,fSH)
}
var xQH=_v()
_(bOH,xQH)
if(_oz(z,45,e,s,gg)){xQH.wxVkey=1
var oJI=_n('view')
var cLI=_mz(z,'view',['class',46,'style',1],[],e,s,gg)
var hMI=_v()
_(cLI,hMI)
var oNI=function(oPI,cOI,lQI,gg){
var tSI=_n('view')
var eTI=_mz(z,'view',['catchtap',51,'class',1,'data-name',2],[],oPI,cOI,gg)
var bUI=_oz(z,54,oPI,cOI,gg)
_(eTI,bUI)
_(tSI,eTI)
_(lQI,tSI)
return lQI
}
hMI.wxXCkey=2
_2z(z,49,oNI,e,s,gg,hMI,'subItem','index','index')
var oVI=_v()
_(cLI,oVI)
var xWI=function(fYI,oXI,cZI,gg){
var o2I=_n('view')
var c3I=_v()
_(o2I,c3I)
if(_oz(z,58,fYI,oXI,gg)){c3I.wxVkey=1
var o4I=_mz(z,'view',['catchtap',59,'class',1,'data-code',2],[],fYI,oXI,gg)
var l5I=_oz(z,62,fYI,oXI,gg)
_(o4I,l5I)
_(c3I,o4I)
}
c3I.wxXCkey=1
_(cZI,o2I)
return cZI
}
oVI.wxXCkey=2
_2z(z,56,xWI,e,s,gg,oVI,'hotItem','index','index')
_(oJI,cLI)
var fKI=_v()
_(oJI,fKI)
if(_oz(z,63,e,s,gg)){fKI.wxVkey=1
var a6I=_n('view')
var t7I=_mz(z,'songlist',['bind:uploadList',64,'songs',1],[],e,s,gg)
_(a6I,t7I)
_(fKI,a6I)
}
else if(_oz(z,66,e,s,gg)){fKI.wxVkey=2
var e8I=_n('view')
_rz(z,e8I,'class',67,e,s,gg)
var b9I=_n('network')
_(e8I,b9I)
_(fKI,e8I)
}
fKI.wxXCkey=1
fKI.wxXCkey=3
fKI.wxXCkey=3
_(xQH,oJI)
}
var oRH=_v()
_(bOH,oRH)
if(_oz(z,68,e,s,gg)){oRH.wxVkey=1
var o0I=_n('view')
var xAJ=_mz(z,'songlist',['bind:uploadList',69,'showSurge',1,'songs',2],[],e,s,gg)
_(o0I,xAJ)
_(oRH,o0I)
}
oPH.wxXCkey=1
oPH.wxXCkey=3
xQH.wxXCkey=1
xQH.wxXCkey=3
oRH.wxXCkey=1
oRH.wxXCkey=3
_(eNH,bOH)
_(e0G,eNH)
_(r,e0G)
var oBJ=_n('note')
_rz(z,oBJ,'bind:syncSongList',72,e,s,gg)
_(r,oBJ)
var fCJ=_n('protocol-modal')
_(r,fCJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = [$gwx16_XC_8, './modules/songrequest/pages/index/index.wxml'];else __wxAppCode__['modules/songrequest/pages/index/index.wxml'] = $gwx16_XC_8( './modules/songrequest/pages/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/songrequest/pages/index/index.wxss'] = setCssToHead(["body{background-color:#f9fafb}\n.",[1],"nav-fixed{background:#fff;height:",[0,176],";left:0;overflow:hidden;position:fixed;top:0;width:100%;z-index:90}\n.",[1],"fixed-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"fixed-rea,.",[1],"nav-rea,.",[1],"nav-wrap{height:",[0,390],";left:0;position:absolute;top:0;width:100%}\n.",[1],"nav-rea{background:linear-gradient(180deg,rgba(255,56,53,.102),rgba(253,26,24,0))}\n.",[1],"home-content{height:auto}\n.",[1],"home-box,.",[1],"home-content{position:relative;width:100%;z-index:50}\n.",[1],"home-box{height:",[0,72],"}\n.",[1],"home-wrap{-webkit-align-items:center;align-items:center;background:#fff;border-radius:",[0,52],";box-sizing:border-box;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;margin:0 auto;padding:0 ",[0,38],";width:",[0,670],"}\n.",[1],"home-search{background:#fff;height:",[0,72],";width:",[0,600],"}\n.",[1],"icon-search{margin-right:",[0,22],"}\n.",[1],"icon,.",[1],"icon-search{height:",[0,44],";width:",[0,44],"}\n.",[1],"home-tab{margin-top:",[0,54],"}\n.",[1],"tab-router{-webkit-align-items:center;align-items:center;-webkit-justify-content:space-between;justify-content:space-between;padding:0 ",[0,134],"}\n.",[1],"tab-router,.",[1],"tab-tit{box-sizing:border-box;display:-webkit-flex;display:flex}\n.",[1],"tab-tit{-webkit-justify-content:center;justify-content:center;padding-bottom:",[0,56],"}\n.",[1],"tab-singer{font-size:",[0,36],";height:",[0,50],";line-height:",[0,50],";position:relative;text-align:center;width:100%}\n.",[1],"active,.",[1],"tab-singer{font-weight:700}\n.",[1],"tab-text{position:relative;z-index:3}\n.",[1],"tab-line{background:rgba(238,9,9,.5);border-radius:",[0,15],";bottom:0;height:",[0,16],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:100%;z-index:1}\n.",[1],"hot-tit{color:#000;font-size:",[0,36],";font-weight:700;margin-left:",[0,40],";padding-bottom:",[0,30],"}\n.",[1],"singer-list{margin-top:",[0,72],"}\n.",[1],"ranks-all{color:#303030;display:-webkit-flex;display:flex;font-size:",[0,26],";-webkit-justify-content:start;justify-content:start;margin-bottom:",[0,20],";margin-left:",[0,40],"}\n.",[1],"ranks-btn{background:#fff;border-radius:",[0,56],";box-shadow:0 2px 6px 0 rgba(0,0,0,.06);height:",[0,60],";line-height:",[0,60],";margin-left:",[0,16],";text-align:center;width:",[0,120],"}\n.",[1],"ranks-first{background:#ee0909;color:#fff}\n.",[1],"network{height:",[0,500],";width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./modules/songrequest/pages/index/index.wxss:1:1)",{path:"./modules/songrequest/pages/index/index.wxss"});
}