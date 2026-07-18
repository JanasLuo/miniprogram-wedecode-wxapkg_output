$gwx11_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx11_XC_11 || [];
function gz$gwx11_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-container'])
Z([3,'scrollBottom'])
Z([3,'view-wrap'])
Z([3,'true'])
Z([3,'container-wrap'])
Z([[2,'&&'],[[7],[3,'nearby_poi_list']],[[6],[[7],[3,'nearby_poi_list']],[3,'length']]])
Z([3,'section'])
Z([3,'collection-header first'])
Z([3,'当前可配送商家'])
Z([3,'onDeleteNearByItem'])
Z([3,'onClickNearbyPoiItem'])
Z([[7],[3,'customInfoNearby']])
Z([[2,'||'],[[7],[3,'nearby_poi_list']],[[4],[[5]]]])
Z([1,true])
Z([[7],[3,'textWidth']])
Z([[2,'&&'],[[7],[3,'faraway_poi_list']],[[6],[[7],[3,'faraway_poi_list']],[3,'length']]])
Z(z[6])
Z([3,'collection-header second'])
Z([3,'当前不可配送商家'])
Z([3,'poi-list-content'])
Z([3,'onDeleteAwayItem'])
Z([3,'onClickAwayPoiItem'])
Z([[7],[3,'customInfoAway']])
Z([[2,'||'],[[7],[3,'faraway_poi_list']],[[4],[[5]]]])
Z(z[13])
Z(z[14])
Z([[2,'&&'],[[7],[3,'hasMore']],[[2,'||'],[[6],[[7],[3,'faraway_poi_list']],[3,'length']],[[6],[[7],[3,'nearby_poi_list']],[3,'length']]]])
Z([3,'load-more'])
Z([3,'ui-loader ui-circle'])
Z([3,'努力加载中...'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'hasMore']]],[[2,'>='],[[2,'+'],[[6],[[7],[3,'faraway_poi_list']],[3,'length']],[[6],[[7],[3,'nearby_poi_list']],[3,'length']]],[1,11]]])
Z([3,'no-more'])
Z([3,'已经到底了！'])
})(__WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx11_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx11_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx11_XC_11=true;
var x=['./sub-inner/poi-collection/poi-collection.wxml','../../pages/base-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx11_XC_11_1()
var oXI=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var fYI=_n('view')
_rz(z,fYI,'class',0,e,s,gg)
var cZI=_mz(z,'scroll-view',['bindscrolltolower',1,'class',1,'scrollY',2],[],e,s,gg)
var h1I=_n('view')
_rz(z,h1I,'class',4,e,s,gg)
var o2I=_v()
_(h1I,o2I)
if(_oz(z,5,e,s,gg)){o2I.wxVkey=1
var a6I=_n('view')
_rz(z,a6I,'class',6,e,s,gg)
var t7I=_n('view')
_rz(z,t7I,'class',7,e,s,gg)
var e8I=_oz(z,8,e,s,gg)
_(t7I,e8I)
_(a6I,t7I)
var b9I=_n('view')
var o0I=_mz(z,'poi-list',['bind:deleteItem',9,'bind:onClickPoiItem',1,'customInfo',2,'poiList',3,'slideLeft',4,'textWidth',5],[],e,s,gg)
_(b9I,o0I)
_(a6I,b9I)
_(o2I,a6I)
}
var c3I=_v()
_(h1I,c3I)
if(_oz(z,15,e,s,gg)){c3I.wxVkey=1
var xAJ=_n('view')
_rz(z,xAJ,'class',16,e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',17,e,s,gg)
var fCJ=_oz(z,18,e,s,gg)
_(oBJ,fCJ)
_(xAJ,oBJ)
var cDJ=_n('view')
_rz(z,cDJ,'class',19,e,s,gg)
var hEJ=_mz(z,'poi-list',['bind:deleteItem',20,'bind:onClickPoiItem',1,'customInfo',2,'poiList',3,'slideLeft',4,'textWidth',5],[],e,s,gg)
_(cDJ,hEJ)
_(xAJ,cDJ)
_(c3I,xAJ)
}
var o4I=_v()
_(h1I,o4I)
if(_oz(z,26,e,s,gg)){o4I.wxVkey=1
var oFJ=_n('view')
_rz(z,oFJ,'class',27,e,s,gg)
var cGJ=_n('view')
_rz(z,cGJ,'class',28,e,s,gg)
_(oFJ,cGJ)
var oHJ=_n('view')
var lIJ=_oz(z,29,e,s,gg)
_(oHJ,lIJ)
_(oFJ,oHJ)
_(o4I,oFJ)
}
var l5I=_v()
_(h1I,l5I)
if(_oz(z,30,e,s,gg)){l5I.wxVkey=1
var aJJ=_n('view')
_rz(z,aJJ,'class',31,e,s,gg)
var tKJ=_oz(z,32,e,s,gg)
_(aJJ,tKJ)
_(l5I,aJJ)
}
o2I.wxXCkey=1
o2I.wxXCkey=3
c3I.wxXCkey=1
c3I.wxXCkey=3
o4I.wxXCkey=1
l5I.wxXCkey=1
_(cZI,h1I)
_(fYI,cZI)
_(r,fYI)
oXI.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx11_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx11_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-inner/poi-collection/poi-collection.wxml'] = [$gwx11_XC_11, './sub-inner/poi-collection/poi-collection.wxml'];else __wxAppCode__['sub-inner/poi-collection/poi-collection.wxml'] = $gwx11_XC_11( './sub-inner/poi-collection/poi-collection.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['sub-inner/poi-collection/poi-collection.wxss'] = setCssToHead([[2,"./new_components/poi-list/poi-list.wxss"],".",[1],"section{padding-bottom:",[0,30],"}\n.",[1],"load-more{align-items:center;background:#fff;color:#999;display:flex;font-size:",[0,24],";height:",[0,45],";justify-content:center;line-height:",[0,45],";text-align:center;width:100%}\n.",[1],"view-wrap{height:100vh}\n.",[1],"load-more\x3e.",[1],"load-more_icon{top:",[0,-2],";vertical-align:middle}\n.",[1],"load-more\x3e.",[1],"load-more_text{display:inline-block;margin-left:",[0,10],"}\n.",[1],"inline-block{display:inline-block}\n.",[1],"ui-loader{animation:spin 1s linear infinite;background:linear-gradient(90deg,#ffa000 50%,transparent 0)}\n.",[1],"ui-circle{border-radius:50%;box-shadow:inset ",[0,.8]," ",[0,-8]," ",[0,12]," ",[0,1]," #ffa000;display:inline-block;height:",[0,26],";position:relative;width:",[0,26],"}\n.",[1],"no-more{align-items:center;background:#f4f4f4;color:#999;display:flex;font-size:",[0,24],";justify-content:center;padding:",[0,20]," ",[0,20]," ",[0,50],"}\n.",[1],"collection-header{background-color:#f4f4f4;color:#222426;font-size:",[0,28],";font-weight:500;padding-bottom:",[0,32],";padding-left:",[0,24],";padding-top:",[0,32],"}\n",],undefined,{path:"./sub-inner/poi-collection/poi-collection.wxss"});
}