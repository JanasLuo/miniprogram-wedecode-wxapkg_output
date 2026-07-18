$gwx61_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_36 || [];
function gz$gwx61_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'dc-goods-tags-left'])
Z([3,'tag-list-nav'])
Z([[9],[[8],'navList',[[6],[[7],[3,'opt']],[3,'tags']]],[[8],'selectedGroup',[[7],[3,'selectedGroup']]]])
Z([3,'_tic'])
Z([3,'_p'])
Z([[8],'handleChange',[[8],'en',[1,'handleNavChange']]])
Z([3,'tag-list-goods'])
Z(z[4])
Z(z[4])
Z([3,'group-container'])
Z([[9],[[8],'scroll',[[8],'en',[1,'handleGroupScroll']]],[[8],'touchstart',[[8],'en',[1,'handleGroupTouch']]]])
Z([[7],[3,'scrollPosition']])
Z([1,true])
Z([[7],[3,'scrollStyle']])
Z([3,'group'])
Z([[7],[3,'tags']])
Z([3,'alias'])
Z([[2,'+'],[1,'GROUP'],[[6],[[7],[3,'group']],[3,'alias']]])
Z([[6],[[7],[3,'loadTag']],[[6],[[7],[3,'group']],[3,'alias']]])
Z([[9],[[9],[[10],[[7],[3,'groupItemOpt']]],[[8],'groupItem',[[7],[3,'group']]]],[[8],'type',[[6],[[7],[3,'opt']],[3,'type']]]])
Z(z[3])
Z(z[4])
Z(z[4])
Z(z[4])
Z([[9],[[9],[[8],'setHeight',[[8],'en',[1,'setItemHeight']]],[[8],'buy',[[8],'en',[1,'handleBuyClick']]]],[[8],'itemClick',[[8],'en',[1,'handleItemClick']]]])
Z([a,[3,'height:'],[[2,'+'],[[6],[[7],[3,'group']],[3,'height']],[1,'px']]])
Z(z[3])
Z(z[4])
Z([[8],'load',[[9],[[8],'en',[1,'addGroup']],[[8],'args',[[4],[[5],[[6],[[7],[3,'group']],[3,'alias']]]]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_36=true;
var x=['./packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_36_1()
var cQU=_n('view')
_rz(z,cQU,'class',0,e,s,gg)
var oRU=_n('view')
_rz(z,oRU,'class',1,e,s,gg)
var lSU=_mz(z,'a',['_opt',2,'bind:_init',1,'bind:handle-change',2,'data-t',3],[],e,s,gg)
_(oRU,lSU)
_(cQU,oRU)
var aTU=_n('view')
_rz(z,aTU,'class',6,e,s,gg)
var tUU=_mz(z,'scroll-view',['bind:scroll',7,'bind:touchstart',1,'class',2,'data-t',3,'scrollTop',4,'scrollY',5,'style',6],[],e,s,gg)
var eVU=_v()
_(tUU,eVU)
var bWU=function(xYU,oXU,oZU,gg){
var c2U=_n('view')
_rz(z,c2U,'id',17,xYU,oXU,gg)
var h3U=_v()
_(c2U,h3U)
if(_oz(z,18,xYU,oXU,gg)){h3U.wxVkey=1
var o4U=_mz(z,'c',['_opt',19,'bind:_init',1,'bind:buy',2,'bind:item-click',3,'bind:set-height',4,'data-t',5],[],xYU,oXU,gg)
_(h3U,o4U)
}
else{h3U.wxVkey=2
var c5U=_n('view')
_rz(z,c5U,'style',25,xYU,oXU,gg)
var o6U=_mz(z,'b',['bind:_init',26,'bind:load',1,'data-t',2],[],xYU,oXU,gg)
_(c5U,o6U)
_(h3U,c5U)
}
h3U.wxXCkey=1
h3U.wxXCkey=3
h3U.wxXCkey=3
_(oZU,c2U)
return oZU
}
eVU.wxXCkey=4
_2z(z,15,bWU,e,s,gg,eVU,'group','index','alias')
_(aTU,tUU)
_(cQU,aTU)
_(r,cQU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'] = [$gwx61_XC_36, './packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'];else __wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml'] = $gwx61_XC_36( './packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxss'] = setCssToHead([".",[1],"dc-goods-tags-left{position:relative;display:-webkit-flex;display:flex;max-height:100vh;background-color:#f2f2f2}\n.",[1],"dc-goods-tags-left .",[1],"tag-list-nav{width:80px}\n.",[1],"dc-goods-tags-left .",[1],"tag-list-goods{-webkit-flex:1;flex:1;overflow:hidden;background-color:#fff}\n",],undefined,{path:"./packages/async-core/@y/dt/src/dc/goods-tags-left/components/screen-slide/index.wxss"});
}