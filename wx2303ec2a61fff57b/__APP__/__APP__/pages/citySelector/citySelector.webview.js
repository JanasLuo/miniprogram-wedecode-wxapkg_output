$gwx_XC_120=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_120 || [];
function gz$gwx_XC_120_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'page-head'])
Z([3,'search-container'])
Z([3,'onSearchInput'])
Z([3,'search-input'])
Z([3,'搜索城市名、拼音或首字母查询'])
Z([3,'placeholder'])
Z([3,'search-result-container'])
Z([[7],[3,'searchResultHide']])
Z([[7],[3,'searchResult']])
Z([3,'index'])
Z([3,'toggleCity'])
Z([3,'city'])
Z([[7],[3,'item']])
Z([[6],[[7],[3,'item']],[3,'adCode']])
Z([[6],[[7],[3,'item']],[3,'adName']])
Z(z[15])
Z([[2,'==='],[[6],[[7],[3,'searchResult']],[3,'length']],[1,0]])
Z([3,'search-result-empty'])
Z([3,'无结果'])
Z([3,'city-list-container'])
Z([[7],[3,'cityListHide']])
Z([3,'selected-city'])
Z([a,[3,'已选定位：'],[[6],[[7],[3,'selectedCity']],[3,'city']]])
Z([3,'current-city'])
Z([3,'label'])
Z([3,'当前定位'])
Z([3,'value'])
Z(z[11])
Z([a,[3,'city '],[[2,'?:'],[[2,'&&'],[[6],[[7],[3,'currentCity']],[3,'adcode']],[[2,'==='],[[6],[[7],[3,'selectedCity']],[3,'adcode']],[[6],[[7],[3,'currentCity']],[3,'adcode']]]],[1,'selected'],[1,'']]])
Z([[6],[[7],[3,'currentCity']],[3,'adcode']])
Z([[6],[[7],[3,'currentCity']],[3,'city']])
Z([a,[3,' '],[[6],[[7],[3,'currentCity']],[3,'city']],[3,' ']])
Z(z[11])
Z([a,z[29][1],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedCity']],[3,'adcode']],[1,'']],[1,'selected'],[1,'']]])
Z([3,''])
Z([3,'全国'])
Z([3,' 全国 '])
Z([3,'city-list'])
Z([3,'#ff9b26'])
Z([1,false])
Z([3,'group'])
Z([[7],[3,'cityGroup']])
Z(z[10])
Z([[7],[3,'index']])
Z(z[12])
Z([[7],[3,'group']])
Z(z[10])
Z(z[11])
Z([[7],[3,'city']])
Z([[6],[[7],[3,'city']],[3,'adCode']])
Z([[6],[[7],[3,'city']],[3,'adName']])
Z(z[51])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_120_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_120_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_120=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_120=true;
var x=['./pages/citySelector/citySelector.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_120_1()
var lQNC=_n('view')
_rz(z,lQNC,'class',0,e,s,gg)
var aRNC=_n('view')
_rz(z,aRNC,'class',1,e,s,gg)
var tSNC=_n('view')
_rz(z,tSNC,'class',2,e,s,gg)
var eTNC=_mz(z,'input',['bindinput',3,'class',1,'placeholder',2],[],e,s,gg)
_(tSNC,eTNC)
_(aRNC,tSNC)
var bUNC=_n('view')
_rz(z,bUNC,'class',6,e,s,gg)
_(aRNC,bUNC)
_(lQNC,aRNC)
var oVNC=_mz(z,'view',['class',7,'hidden',1],[],e,s,gg)
var oXNC=_v()
_(oVNC,oXNC)
var fYNC=function(h1NC,cZNC,o2NC,gg){
var o4NC=_mz(z,'van-cell',['bind:tap',11,'class',1,'data-city',2,'data-code',3,'data-name',4,'title',5],[],h1NC,cZNC,gg)
_(o2NC,o4NC)
return o2NC
}
oXNC.wxXCkey=4
_2z(z,9,fYNC,e,s,gg,oXNC,'item','index','index')
var xWNC=_v()
_(oVNC,xWNC)
if(_oz(z,17,e,s,gg)){xWNC.wxVkey=1
var l5NC=_n('view')
_rz(z,l5NC,'class',18,e,s,gg)
var a6NC=_oz(z,19,e,s,gg)
_(l5NC,a6NC)
_(xWNC,l5NC)
}
xWNC.wxXCkey=1
_(lQNC,oVNC)
var t7NC=_mz(z,'view',['class',20,'hidden',1],[],e,s,gg)
var e8NC=_n('view')
_rz(z,e8NC,'class',22,e,s,gg)
var b9NC=_oz(z,23,e,s,gg)
_(e8NC,b9NC)
_(t7NC,e8NC)
var o0NC=_n('view')
_rz(z,o0NC,'class',24,e,s,gg)
var xAOC=_n('view')
_rz(z,xAOC,'class',25,e,s,gg)
var oBOC=_oz(z,26,e,s,gg)
_(xAOC,oBOC)
_(o0NC,xAOC)
var fCOC=_n('view')
_rz(z,fCOC,'class',27,e,s,gg)
var cDOC=_mz(z,'view',['bind:tap',28,'class',1,'data-code',2,'data-name',3],[],e,s,gg)
var hEOC=_oz(z,32,e,s,gg)
_(cDOC,hEOC)
_(fCOC,cDOC)
var oFOC=_mz(z,'view',['bind:tap',33,'class',1,'data-code',2,'data-name',3],[],e,s,gg)
var cGOC=_oz(z,37,e,s,gg)
_(oFOC,cGOC)
_(fCOC,oFOC)
_(o0NC,fCOC)
_(t7NC,o0NC)
var oHOC=_n('view')
_rz(z,oHOC,'class',38,e,s,gg)
var lIOC=_mz(z,'van-index-bar',['highlightColor',39,'sticky',1],[],e,s,gg)
var aJOC=_v()
_(lIOC,aJOC)
var tKOC=function(bMOC,eLOC,oNOC,gg){
var oPOC=_n('view')
oPOC.attr['useIconSlot']=true
var fQOC=_n('van-index-anchor')
_rz(z,fQOC,'index',44,bMOC,eLOC,gg)
_(oPOC,fQOC)
var cROC=_v()
_(oPOC,cROC)
var hSOC=function(cUOC,oTOC,oVOC,gg){
var aXOC=_mz(z,'van-cell',['bind:tap',48,'data-city',1,'data-code',2,'data-name',3,'title',4],[],cUOC,oTOC,gg)
_(oVOC,aXOC)
return oVOC
}
cROC.wxXCkey=4
_2z(z,46,hSOC,bMOC,eLOC,gg,cROC,'city','index','index')
_(oNOC,oPOC)
return oNOC
}
aJOC.wxXCkey=4
_2z(z,42,tKOC,e,s,gg,aJOC,'group','index','index')
_(oHOC,lIOC)
_(t7NC,oHOC)
_(lQNC,t7NC)
_(r,lQNC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_120";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_120();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/citySelector/citySelector.wxml'] = [$gwx_XC_120, './pages/citySelector/citySelector.wxml'];else __wxAppCode__['pages/citySelector/citySelector.wxml'] = $gwx_XC_120( './pages/citySelector/citySelector.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/citySelector/citySelector.wxss'] = setCssToHead([".",[1],"page-head .",[1],"search-container{background:#fff;border:",[0,1]," solid #eee;left:0;padding:",[0,20]," 0;position:fixed;top:0;width:100%;z-index:10}\n.",[1],"page-head .",[1],"search-container .",[1],"search-input{background:#f2f2f2;border-radius:",[0,40],";box-sizing:border-box;height:",[0,72],";margin:0 auto;padding:0 ",[0,100]," 0 ",[0,36],";width:",[0,690],"}\n.",[1],"page-head .",[1],"placeholder{height:",[0,110],"}\n.",[1],"selected-city{background:#fff;border-bottom:",[0,2]," solid #eee;color:#606368;font-size:",[0,26],";padding:",[0,32]," 0 ",[0,32]," ",[0,32],"}\n.",[1],"current-city{background:#fff;padding:",[0,32]," ",[0,30],"}\n.",[1],"current-city .",[1],"label{color:#606368;font-size:",[0,26],"}\n.",[1],"current-city .",[1],"value{margin-top:",[0,16],"}\n.",[1],"current-city .",[1],"city{background:#f8f7f7;border-radius:",[0,8],";color:#616568;display:inline-block;font-size:",[0,24],";padding:",[0,12]," ",[0,24],"}\n.",[1],"current-city .",[1],"city + .",[1],"city{margin-left:",[0,20],"}\n.",[1],"current-city .",[1],"selected{background:rgba(255,155,38,.08);color:#ff9b26}\n.",[1],"search-result-container{background-color:#fff;min-height:calc(100vh - ",[0,108],");width:100%}\n.",[1],"search-result-container .",[1],"search-result-empty{color:#606368;padding:",[0,40]," 0;text-align:center}\n",],undefined,{path:"./pages/citySelector/citySelector.wxss"});
}