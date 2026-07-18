$gwx96_XC_78=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_78 || [];
function gz$gwx96_XC_78_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'tab-bar '],[[2,'?:'],[[7],[3,'isAndroid']],[1,'android'],[1,'']]])
Z([3,'index'])
Z([3,'tabBarItem'])
Z([[7],[3,'tabBars']])
Z(z[1])
Z([3,'handleTabTap'])
Z([a,[3,'tab-bar-item '],[[2,'||'],[[6],[[7],[3,'tabBarItem']],[3,'className']],[1,'']]])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'tabBarItem']],[3,'name']])
Z([[6],[[7],[3,'tabBarItem']],[3,'pagePath']])
Z([a,[3,'width: '],[[2,'/'],[1,750],[[6],[[7],[3,'tabBars']],[3,'length']]],[3,'rpx;']])
Z([3,'tab-bar-image-wrap'])
Z([[2,'==='],[[7],[3,'active']],[[7],[3,'index']]])
Z([a,[3,'tab-bar-image '],[[2,'?:'],[[6],[[7],[3,'tabBarItem']],[3,'hideActiveName']],[1,'larger'],[1,'']]])
Z([[6],[[7],[3,'tabBarItem']],[3,'iconActive']])
Z([3,'tab-bar-image'])
Z([[6],[[7],[3,'tabBarItem']],[3,'icon']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'active']],[[7],[3,'index']]],[[2,'!'],[[6],[[7],[3,'tabBarItem']],[3,'hideName']]]])
Z([3,'tab-bar-name'])
Z([a,[[6],[[7],[3,'tabBarItem']],[3,'name']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'active']],[[7],[3,'index']]],[[2,'!'],[[6],[[7],[3,'tabBarItem']],[3,'hideActiveName']]]])
Z([3,'tab-bar-name active'])
Z([a,[[2,'||'],[[6],[[7],[3,'tabBarItem']],[3,'activeName']],[[6],[[7],[3,'tabBarItem']],[3,'name']]]])
Z([[2,'&&'],[[6],[[7],[3,'tabBarItem']],[3,'hasUnReadTips']],[[2,'>'],[[7],[3,'unReadTotalNumber']],[1,0]]])
Z([a,[3,'tab-bar-unReadCount '],[[2,'?:'],[[2,'==='],[[7],[3,'unReadTotalNumber']],[1,'99+']],[1,'long-number '],[1,'']],[3,' '],[[2,'?:'],[[2,'>'],[[7],[3,'unReadTotalNumber']],[1,9]],[1,''],[1,'individual']]])
Z([a,[[7],[3,'unReadTotalNumber']]])
Z([[2,'&&'],[[6],[[7],[3,'tabBarItem']],[3,'isShopCart']],[[2,'>'],[[7],[3,'showCount']],[1,0]]])
Z([a,z[24][1],[[2,'?:'],[[2,'>'],[[7],[3,'showCount']],[1,99]],[1,'long-number'],[[2,'?:'],[[2,'>'],[[7],[3,'showCount']],[1,9]],[1,''],[1,'individual']]]])
Z([a,[[2,'?:'],[[2,'>'],[[7],[3,'showCount']],[1,99]],[1,'99+'],[[7],[3,'showCount']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_78_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_78=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_78=true;
var x=['./mtMall/components/tabBar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_78_1()
var xAOC=_n('view')
_rz(z,xAOC,'class',0,e,s,gg)
var oBOC=_v()
_(xAOC,oBOC)
var fCOC=function(hEOC,cDOC,oFOC,gg){
var oHOC=_mz(z,'view',['bindtap',5,'class',1,'data-index',2,'data-name',3,'data-page-path',4,'style',5],[],hEOC,cDOC,gg)
var bMOC=_n('view')
_rz(z,bMOC,'class',11,hEOC,cDOC,gg)
var oNOC=_v()
_(bMOC,oNOC)
if(_oz(z,12,hEOC,cDOC,gg)){oNOC.wxVkey=1
var xOOC=_mz(z,'image',['class',13,'src',1],[],hEOC,cDOC,gg)
_(oNOC,xOOC)
}
else{oNOC.wxVkey=2
var oPOC=_mz(z,'image',['class',15,'src',1],[],hEOC,cDOC,gg)
_(oNOC,oPOC)
}
oNOC.wxXCkey=1
oNOC.wxXCkey=3
oNOC.wxXCkey=3
_(oHOC,bMOC)
var lIOC=_v()
_(oHOC,lIOC)
if(_oz(z,17,hEOC,cDOC,gg)){lIOC.wxVkey=1
var fQOC=_n('view')
_rz(z,fQOC,'class',18,hEOC,cDOC,gg)
var cROC=_oz(z,19,hEOC,cDOC,gg)
_(fQOC,cROC)
_(lIOC,fQOC)
}
var aJOC=_v()
_(oHOC,aJOC)
if(_oz(z,20,hEOC,cDOC,gg)){aJOC.wxVkey=1
var hSOC=_n('view')
_rz(z,hSOC,'class',21,hEOC,cDOC,gg)
var oTOC=_oz(z,22,hEOC,cDOC,gg)
_(hSOC,oTOC)
_(aJOC,hSOC)
}
var tKOC=_v()
_(oHOC,tKOC)
if(_oz(z,23,hEOC,cDOC,gg)){tKOC.wxVkey=1
var cUOC=_n('view')
_rz(z,cUOC,'class',24,hEOC,cDOC,gg)
var oVOC=_n('text')
var lWOC=_oz(z,25,hEOC,cDOC,gg)
_(oVOC,lWOC)
_(cUOC,oVOC)
_(tKOC,cUOC)
}
var eLOC=_v()
_(oHOC,eLOC)
if(_oz(z,26,hEOC,cDOC,gg)){eLOC.wxVkey=1
var aXOC=_n('view')
_rz(z,aXOC,'class',27,hEOC,cDOC,gg)
var tYOC=_n('text')
var eZOC=_oz(z,28,hEOC,cDOC,gg)
_(tYOC,eZOC)
_(aXOC,tYOC)
_(eLOC,aXOC)
}
lIOC.wxXCkey=1
aJOC.wxXCkey=1
tKOC.wxXCkey=1
eLOC.wxXCkey=1
_(oFOC,oHOC)
return oFOC
}
oBOC.wxXCkey=4
_2z(z,3,fCOC,e,s,gg,oBOC,'tabBarItem','index','index')
_(r,xAOC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_78";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_78();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/tabBar/index.wxml'] = [$gwx96_XC_78, './mtMall/components/tabBar/index.wxml'];else __wxAppCode__['mtMall/components/tabBar/index.wxml'] = $gwx96_XC_78( './mtMall/components/tabBar/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['mtMall/components/tabBar/index.wxss'] = setCssToHead([[2,"./mtMall/common/app.wxss"],".",[1],"tab-bar{background:#fff;border-top:",[0,1]," solid #e5e5e5;bottom:0;box-shadow:0 ",[0,-1]," 0 0 #e5e5e5;box-sizing:border-box;display:flex;height:calc(",[0,108]," + env(safe-area-inset-bottom));justify-content:space-between;left:0;padding:",[0,12]," 0 env(safe-area-inset-bottom);position:fixed;width:100%;z-index:9998}\n.",[1],"tab-bar.",[1],"android{border-top:",[0,1]," solid #fff}\n.",[1],"tab-bar .",[1],"tab-bar-item{align-items:center;display:flex;flex-direction:column;position:relative}\n.",[1],"tab-bar .",[1],"tab-bar-item .",[1],"tab-bar-image-wrap .",[1],"tab-bar-image{display:block;height:",[0,43],";width:",[0,43],"}\n.",[1],"tab-bar .",[1],"tab-bar-item .",[1],"tab-bar-image-wrap .",[1],"tab-bar-image.",[1],"larger{height:",[0,72],";width:",[0,72],"}\n.",[1],"tab-bar .",[1],"tab-bar-item .",[1],"tab-bar-name{color:#121924;font-size:",[0,24],";line-height:",[0,26],";margin-top:",[0,12],";opacity:.9;text-align:center}\n.",[1],"tab-bar .",[1],"tab-bar-item .",[1],"tab-bar-unReadCount{align-items:center;background:#ff4a26;border:",[0,2]," solid #fff;border-radius:",[0,16],";color:#fff;display:flex;font-size:",[0,18],";font-weight:500;height:",[0,28],";justify-content:center;left:calc(50% + ",[0,24],");line-height:",[0,28],";position:absolute;top:",[0,-8],";transform:translateX(-50%);width:",[0,34],"}\n.",[1],"tab-bar .",[1],"tab-bar-item .",[1],"tab-bar-unReadCount.",[1],"individual{border-radius:50%;padding:0;width:",[0,28],"}\n.",[1],"tab-bar .",[1],"tab-bar-item .",[1],"tab-bar-unReadCount.",[1],"long-number{width:",[0,48],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mtMall/components/tabBar/index.wxss:1:1177)",{path:"./mtMall/components/tabBar/index.wxss"});
}