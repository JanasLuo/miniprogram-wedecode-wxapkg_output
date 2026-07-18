$gwx35_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_71 || [];
function gz$gwx35_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'recommend-poi-list'])
Z(z[0])
Z([3,'poi-items-left'])
Z([3,'waterfall-left'])
Z([3,'index'])
Z([3,'poi'])
Z([[7],[3,'leftPoiList']])
Z(z[4])
Z([3,'reportMV'])
Z([[8],'bottom',[[2,'-'],[[7],[3,'bottomHeight']]]])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'isLeft',[1,true]]])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,2]],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'envVersion']],[1,'release']],[1,'product'],[1,'beta']])
Z([a,[3,'openid\x3d'],[[7],[3,'openId']]])
Z([[2,'?:'],[[2,'&&'],[[6],[[7],[3,'poi']],[3,'adsInfo']],[[6],[[6],[[7],[3,'poi']],[3,'adsInfo']],[3,'feedback']]],[[6],[[6],[[7],[3,'poi']],[3,'adsInfo']],[3,'feedback']],[1,'']])
Z([3,'pages/poi/pages/index/index'])
Z([1,'meituan'])
Z([[2,'==='],[[6],[[7],[3,'poi']],[3,'showType']],[1,'hotel']])
Z([3,'clickGoToPoi'])
Z([3,'clickShowPriceDetail'])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]],[[2,'*'],[1,2],[[7],[3,'index']]]])
Z([[7],[3,'poi']])
Z([[2,'==='],[[6],[[7],[3,'poi']],[3,'type']],[1,5]])
Z([3,'clickGoToUgc'])
Z(z[21])
Z([3,'poi-items-right'])
Z([3,'waterfall-right'])
Z(z[4])
Z(z[5])
Z([[7],[3,'rightPoiList']])
Z(z[4])
Z(z[8])
Z(z[9])
Z([[8],'index',[[7],[3,'index']]])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,2]]])
Z(z[12])
Z([a,z[13][1],z[13][2]])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z(z[18])
Z(z[19])
Z([[2,'?:'],[[7],[3,'hasAdsCollection']],[[2,'*'],[1,2],[[7],[3,'index']]],[[2,'+'],[[2,'*'],[1,2],[[7],[3,'index']]],[1,1]]])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[21])
Z([[2,'&&'],[[6],[[7],[3,'poiList']],[3,'length']],[[2,'!'],[[7],[3,'isPoiRecommendHasMore']]]])
Z([3,'list-loaded'])
Z([3,' 没有更多了~ '])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_71=true;
var x=['./hotel/components/waterfall-flow-poi-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_71_1()
var hWZB=_n('view')
var cYZB=_mz(z,'view',['class',0,'id',1],[],e,s,gg)
var oZZB=_mz(z,'view',['class',2,'id',1],[],e,s,gg)
var l1ZB=_n('slot')
_(oZZB,l1ZB)
var a2ZB=_v()
_(oZZB,a2ZB)
var t3ZB=function(b5ZB,e4ZB,o6ZB,gg){
var o8ZB=_mz(z,'view-mv',['bind:reportMV',8,'margins',1,'mvData',2],[],b5ZB,e4ZB,gg)
var c0ZB=_mz(z,'midas',['adidx',11,'env',1,'extra',2,'feedback',3,'jumpLink',4,'serverType',5],[],b5ZB,e4ZB,gg)
var hA1B=_v()
_(c0ZB,hA1B)
if(_oz(z,17,b5ZB,e4ZB,gg)){hA1B.wxVkey=1
var oB1B=_mz(z,'poi',['bind:clickGoToPoi',18,'bind:clickShowPriceDetail',1,'index',2,'poi',3],[],b5ZB,e4ZB,gg)
_(hA1B,oB1B)
}
hA1B.wxXCkey=1
hA1B.wxXCkey=3
_(o8ZB,c0ZB)
var f9ZB=_v()
_(o8ZB,f9ZB)
if(_oz(z,22,b5ZB,e4ZB,gg)){f9ZB.wxVkey=1
var cC1B=_mz(z,'travel-guide',['bind:tapTravelGuideItem',23,'travelGuideInfo',1],[],b5ZB,e4ZB,gg)
_(f9ZB,cC1B)
}
f9ZB.wxXCkey=1
f9ZB.wxXCkey=3
_(o6ZB,o8ZB)
return o6ZB
}
a2ZB.wxXCkey=4
_2z(z,6,t3ZB,e,s,gg,a2ZB,'poi','index','index')
_(cYZB,oZZB)
var oD1B=_mz(z,'view',['class',25,'id',1],[],e,s,gg)
var lE1B=_v()
_(oD1B,lE1B)
var aF1B=function(eH1B,tG1B,bI1B,gg){
var xK1B=_mz(z,'view-mv',['bind:reportMV',31,'margins',1,'mvData',2],[],eH1B,tG1B,gg)
var fM1B=_mz(z,'midas',['adidx',34,'env',1,'extra',2,'feedback',3,'jumpLink',4,'serverType',5],[],eH1B,tG1B,gg)
var cN1B=_v()
_(fM1B,cN1B)
if(_oz(z,40,eH1B,tG1B,gg)){cN1B.wxVkey=1
var hO1B=_mz(z,'poi',['bind:clickGoToPoi',41,'bind:clickShowPriceDetail',1,'index',2,'poi',3],[],eH1B,tG1B,gg)
_(cN1B,hO1B)
}
cN1B.wxXCkey=1
cN1B.wxXCkey=3
_(xK1B,fM1B)
var oL1B=_v()
_(xK1B,oL1B)
if(_oz(z,45,eH1B,tG1B,gg)){oL1B.wxVkey=1
var oP1B=_mz(z,'travel-guide',['bind:tapTravelGuideItem',46,'travelGuideInfo',1],[],eH1B,tG1B,gg)
_(oL1B,oP1B)
}
oL1B.wxXCkey=1
oL1B.wxXCkey=3
_(bI1B,xK1B)
return bI1B
}
lE1B.wxXCkey=4
_2z(z,29,aF1B,e,s,gg,lE1B,'poi','index','index')
_(cYZB,oD1B)
_(hWZB,cYZB)
var oXZB=_v()
_(hWZB,oXZB)
if(_oz(z,48,e,s,gg)){oXZB.wxVkey=1
var cQ1B=_n('view')
_rz(z,cQ1B,'class',49,e,s,gg)
var oR1B=_oz(z,50,e,s,gg)
_(cQ1B,oR1B)
_(oXZB,cQ1B)
}
oXZB.wxXCkey=1
_(r,hWZB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/components/waterfall-flow-poi-list/index.wxml'] = [$gwx35_XC_71, './hotel/components/waterfall-flow-poi-list/index.wxml'];else __wxAppCode__['hotel/components/waterfall-flow-poi-list/index.wxml'] = $gwx35_XC_71( './hotel/components/waterfall-flow-poi-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['hotel/components/waterfall-flow-poi-list/index.wxss'] = setCssToHead([".",[1],"recommend-poi-list{display:flex;height:100%;justify-content:space-between;margin:",[0,24]," ",[0,24]," 0;overflow:hidden}\n.",[1],"recommend-poi-list .",[1],"poi-items-left,.",[1],"recommend-poi-list .",[1],"poi-items-right{height:100%;width:",[0,342],"}\n.",[1],"list-loaded{color:#666;font-size:",[0,24],";margin:",[0,20]," 0;text-align:center}\n",],undefined,{path:"./hotel/components/waterfall-flow-poi-list/index.wxss"});
}