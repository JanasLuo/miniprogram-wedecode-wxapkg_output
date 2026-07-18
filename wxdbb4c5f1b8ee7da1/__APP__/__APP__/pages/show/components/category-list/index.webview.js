$gwx_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_74 || [];
function gz$gwx_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'categoryList']],[[2,'>'],[[6],[[7],[3,'categoryList']],[3,'length']],[1,0]]])
Z([3,'categories-container'])
Z([3,'onScroll'])
Z([3,'page-items-container'])
Z([1,true])
Z(z[4])
Z(z[4])
Z(z[4])
Z([1,false])
Z([[7],[3,'categoryList']])
Z([3,'categoryId'])
Z([3,'circle-item-wrap'])
Z([3,'scroll-view-stats circle-item'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[1,0]],[3,'dataSeed']],[[6],[[6],[[6],[[7],[3,'item']],[1,0]],[3,'dataSeed']],[3,'viewBid']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[1,0]],[3,'dataSeed']],[[6],[[6],[[6],[[7],[3,'item']],[1,0]],[3,'dataSeed']],[3,'val_lab']]])
Z([3,'onCategoryClick'])
Z([[6],[[7],[3,'item']],[1,0]])
Z([3,'new-circle-bubble-wrap'])
Z([3,'new-text-wrap'])
Z(z[12])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[1,1]],[3,'dataSeed']],[[6],[[6],[[6],[[7],[3,'item']],[1,1]],[3,'dataSeed']],[3,'viewBid']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[1,1]],[3,'dataSeed']],[[6],[[6],[[6],[[7],[3,'item']],[1,1]],[3,'dataSeed']],[3,'val_lab']]])
Z(z[15])
Z([[6],[[7],[3,'item']],[1,1]])
Z(z[17])
Z(z[18])
Z([[2,'>'],[[6],[[7],[3,'categoryList']],[3,'length']],[1,5]])
Z([3,'indicator-container'])
Z([3,'dot-wrapper'])
Z([a,[3,'width: '],[[2,'*'],[[6],[[7],[3,'categoryList']],[3,'length']],[1,4]],[3,'rpx']])
Z([3,'dot'])
Z([a,[3,'left: '],[[7],[3,'scrollPercent']],[3,'%;width: '],[[2,'*'],[[2,'/'],[1,5],[[6],[[7],[3,'categoryList']],[3,'length']]],[1,100]],[3,'%']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_74=true;
var x=['./pages/show/components/category-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_74_1()
var e4YC=_v()
_(r,e4YC)
if(_oz(z,0,e,s,gg)){e4YC.wxVkey=1
var b5YC=_n('view')
_rz(z,b5YC,'class',1,e,s,gg)
var x7YC=_mz(z,'scroll-view',['bindscroll',2,'class',1,'enableFlex',2,'enhanced',3,'fastDeceleration',4,'scrollX',5,'showScrollbar',6],[],e,s,gg)
var o8YC=_v()
_(x7YC,o8YC)
var f9YC=function(hAZC,c0YC,oBZC,gg){
var oDZC=_n('view')
_rz(z,oDZC,'class',11,hAZC,c0YC,gg)
var lEZC=_mz(z,'view',['class',12,'data-view_bid',1,'data-view_lab',2],[],hAZC,c0YC,gg)
var aFZC=_mz(z,'circle-bubble',['bind:itemClick',15,'content',1,'customClass',2,'customTextClass',3],[],hAZC,c0YC,gg)
_(lEZC,aFZC)
_(oDZC,lEZC)
var tGZC=_mz(z,'view',['class',19,'data-view_bid',1,'data-view_lab',2],[],hAZC,c0YC,gg)
var eHZC=_mz(z,'circle-bubble',['bind:itemClick',22,'content',1,'customClass',2,'customTextClass',3],[],hAZC,c0YC,gg)
_(tGZC,eHZC)
_(oDZC,tGZC)
_(oBZC,oDZC)
return oBZC
}
o8YC.wxXCkey=4
_2z(z,9,f9YC,e,s,gg,o8YC,'item','index','categoryId')
_(b5YC,x7YC)
var o6YC=_v()
_(b5YC,o6YC)
if(_oz(z,26,e,s,gg)){o6YC.wxVkey=1
var bIZC=_n('view')
_rz(z,bIZC,'class',27,e,s,gg)
var oJZC=_mz(z,'view',['class',28,'style',1],[],e,s,gg)
var xKZC=_mz(z,'view',['class',30,'style',1],[],e,s,gg)
_(oJZC,xKZC)
_(bIZC,oJZC)
_(o6YC,bIZC)
}
o6YC.wxXCkey=1
_(e4YC,b5YC)
}
e4YC.wxXCkey=1
e4YC.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/category-list/index.wxml'] = [$gwx_XC_74, './pages/show/components/category-list/index.wxml'];else __wxAppCode__['pages/show/components/category-list/index.wxml'] = $gwx_XC_74( './pages/show/components/category-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/category-list/index.wxss'] = setCssToHead([".",[1],"categories-container{padding-top:",[0,6],";position:relative}\n.",[1],"page-items-container{display:-webkit-flex;display:flex;height:",[0,266],";min-height:",[0,266],";overflow-x:scroll}\n.",[1],"page-items-container::-webkit-scrollbar{display:none}\n.",[1],"page-items-container .",[1],"circle-item-wrap{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;height:",[0,254],";-webkit-justify-content:space-between;justify-content:space-between;min-width:",[0,150],"}\n.",[1],"page-items-container .",[1],"circle-item-wrap .",[1],"circle-item{height:",[0,120],";min-width:",[0,150],"}\n.",[1],"indicator-container{bottom:",[0,6],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%)}\n.",[1],"indicator-container .",[1],"dot-wrapper{background:#e5e9ea;border-radius:",[0,6],";height:",[0,6],";min-width:",[0,32],";position:relative;width:",[0,30],"!important}\n.",[1],"indicator-container .",[1],"dot{background:#e5e9ea;background-color:#f44;border-radius:",[0,6],";height:",[0,6],";left:0;position:absolute;width:",[0,20],";will-change:left}\n.",[1],"new-circle-bubble-wrap .",[1],"new-text-wrap{color:#0e1016;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,22],";text-align:center}\n",],undefined,{path:"./pages/show/components/category-list/index.wxss"});
}