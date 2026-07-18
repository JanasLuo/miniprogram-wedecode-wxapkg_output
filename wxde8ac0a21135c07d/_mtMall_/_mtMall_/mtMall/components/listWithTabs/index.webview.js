$gwx96_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_38 || [];
function gz$gwx96_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'list-with-tabs'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'categoryStatus']],[[6],[[7],[3,'CATEGORY_STATUS']],[3,'NO_DATA']]],[[2,'>'],[[6],[[7],[3,'productList']],[3,'length']],[1,0]]])
Z([3,'header'])
Z([3,'精选推荐'])
Z([3,'tabs-part'])
Z([[6],[[7],[3,'categoryList']],[3,'length']])
Z([3,'handleTabChange'])
Z([3,'handleTabsRendered'])
Z([[6],[[7],[3,'currentTab']],[3,'index']])
Z([1,12])
Z([1,25])
Z([[7],[3,'cid']])
Z([3,'listWithTabs'])
Z([1,false])
Z([[7],[3,'tabsSticky']])
Z([a,[[7],[3,'tabsStickyHeight']],[3,'px']])
Z([[7],[3,'categoryList']])
Z([[7],[3,'theme']])
Z([a,[3,'list-part '],[[2,'?:'],[[6],[[7],[3,'productList']],[3,'length']],[[2,'?:'],[[7],[3,'isMeTab']],[1,'no-bg'],[1,'has-list']],[1,'']]])
Z([[7],[3,'listHeightStyle']])
Z([[7],[3,'useOldWaterfalls']])
Z([3,'handleSetTag'])
Z([3,'handleListRendered'])
Z(z[11])
Z(z[8])
Z([[6],[[7],[3,'currentTab']],[3,'name']])
Z([3,'waterfall-wxs'])
Z([[7],[3,'lxParams']])
Z([[7],[3,'pageSource']])
Z([[7],[3,'productList']])
Z([[7],[3,'moreCommodity']])
Z([1,true])
Z(z[21])
Z(z[22])
Z(z[11])
Z(z[8])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z([3,'handleRefresh'])
Z([3,'加载失败，请重试'])
Z([[7],[3,'productLoadingStatus']])
Z([1,99])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_38=true;
var x=['./mtMall/components/listWithTabs/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_38_1()
var b5LB=_n('view')
_rz(z,b5LB,'class',0,e,s,gg)
var o6LB=_v()
_(b5LB,o6LB)
if(_oz(z,1,e,s,gg)){o6LB.wxVkey=1
var x7LB=_n('view')
_rz(z,x7LB,'class',2,e,s,gg)
var o8LB=_oz(z,3,e,s,gg)
_(x7LB,o8LB)
_(o6LB,x7LB)
}
else{o6LB.wxVkey=2
var f9LB=_n('view')
_rz(z,f9LB,'class',4,e,s,gg)
var c0LB=_v()
_(f9LB,c0LB)
if(_oz(z,5,e,s,gg)){c0LB.wxVkey=1
var hAMB=_mz(z,'tabs',['bind:change',6,'bind:tabsRendered',1,'defaultActiveIndex',2,'paddingBottom',3,'paddingTop',4,'pageCid',5,'pageType',6,'showTabLeftIcon',7,'sticky',8,'stickyHeight',9,'tabs',10,'theme',11],[],e,s,gg)
_(c0LB,hAMB)
}
c0LB.wxXCkey=1
c0LB.wxXCkey=3
_(o6LB,f9LB)
}
var oBMB=_mz(z,'view',['class',18,'style',1],[],e,s,gg)
var cCMB=_v()
_(oBMB,cCMB)
if(_oz(z,20,e,s,gg)){cCMB.wxVkey=1
var oDMB=_mz(z,'waterfalls-flow',['newStyleHand',-1,'bind:componentSetTag',21,'bind:finishRender',1,'cid',2,'currentTabIndex',3,'currentTabName',4,'id',5,'lxParams',6,'pageSource',7,'sourceData',8,'updateData',9,'useNewStructure',10],[],e,s,gg)
_(cCMB,oDMB)
}
else{cCMB.wxVkey=2
var lEMB=_mz(z,'waterfalls-flow-wxs',['bind:componentSetTag',32,'bind:finishRender',1,'cid',2,'currentTabIndex',3,'currentTabName',4,'id',5,'lxParams',6,'pageSource',7,'sourceData',8,'updateData',9,'useNewStructure',10],[],e,s,gg)
_(cCMB,lEMB)
}
var aFMB=_mz(z,'list-loading-young',['bind:refresh',43,'errorText',1,'status',2,'zIndex',3],[],e,s,gg)
_(oBMB,aFMB)
cCMB.wxXCkey=1
cCMB.wxXCkey=3
_(b5LB,oBMB)
o6LB.wxXCkey=1
o6LB.wxXCkey=3
_(r,b5LB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/listWithTabs/index.wxml'] = [$gwx96_XC_38, './mtMall/components/listWithTabs/index.wxml'];else __wxAppCode__['mtMall/components/listWithTabs/index.wxml'] = $gwx96_XC_38( './mtMall/components/listWithTabs/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['mtMall/components/listWithTabs/index.wxss'] = setCssToHead([[2,"./mtMall/common/app.wxss"],".",[1],"list-with-tabs .",[1],"header{align-items:center;color:#222426;display:flex;font-size:",[0,32],";font-weight:500;height:",[0,36],";justify-content:center;letter-spacing:0;padding:",[0,24]," 0}\n.",[1],"list-with-tabs .",[1],"header::before{background:url(\x22https://p0.meituan.net/scarlett/2cf1cd81e3c7d7d00c10c92414f861a53532.png\x22) 50% no-repeat;background-size:100%;content:\x22\x22;height:",[0,36],";margin-right:",[0,12],";width:",[0,36],"}\n.",[1],"list-with-tabs .",[1],"list-part{background:#f5f5f6;padding:0 ",[0,24],"}\n.",[1],"list-with-tabs .",[1],"list-part.",[1],"has-list{background-image:linear-gradient(180deg,#fff 0,#f5f5f6 ",[0,100],",#f5f5f6);padding:",[0,16]," ",[0,24]," 0}\n.",[1],"list-with-tabs .",[1],"list-part.",[1],"no-bg{padding:",[0,16]," ",[0,24]," 0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mtMall/components/listWithTabs/index.wxss:1:1177)",{path:"./mtMall/components/listWithTabs/index.wxss"});
}