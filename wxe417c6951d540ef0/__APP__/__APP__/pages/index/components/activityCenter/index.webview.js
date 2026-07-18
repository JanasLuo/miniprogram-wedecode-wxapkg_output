$gwx_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_20 || [];
function gz$gwx_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'activity-center'])
Z([3,'activity-center-title'])
Z([a,[[7],[3,'title']]])
Z([3,'handleAfterReceive'])
Z([[7],[3,'currPlanNum']])
Z([[7],[3,'showedList']])
Z([1,true])
Z([[2,'&&'],[[7],[3,'needExpandAll']],[[2,'!'],[[7],[3,'expandAll']]]])
Z([3,'handleClickMore'])
Z([3,'activity-center-more'])
Z([3,' 查看更多 '])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_20=true;
var x=['./pages/index/components/activityCenter/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_20_1()
var oR1=_n('view')
_rz(z,oR1,'class',0,e,s,gg)
var oT1=_n('view')
_rz(z,oT1,'class',1,e,s,gg)
var fU1=_n('text')
var cV1=_oz(z,2,e,s,gg)
_(fU1,cV1)
_(oT1,fU1)
_(oR1,oT1)
var hW1=_mz(z,'activity-list',['bind:afterreceive',3,'currPlanNum',1,'list',2,'showButton',3],[],e,s,gg)
_(oR1,hW1)
var xS1=_v()
_(oR1,xS1)
if(_oz(z,7,e,s,gg)){xS1.wxVkey=1
var oX1=_mz(z,'view',['bind:tap',8,'class',1],[],e,s,gg)
var cY1=_oz(z,10,e,s,gg)
_(oX1,cY1)
_(xS1,oX1)
}
xS1.wxXCkey=1
_(r,oR1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/index/components/activityCenter/index.wxml'] = [$gwx_XC_20, './pages/index/components/activityCenter/index.wxml'];else __wxAppCode__['pages/index/components/activityCenter/index.wxml'] = $gwx_XC_20( './pages/index/components/activityCenter/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/index/components/activityCenter/index.wxss'] = setCssToHead([".",[1],"activity-center{background:#fff;border-radius:",[0,8],";margin-top:",[0,20],";padding:",[0,28],"}\n.",[1],"activity-center-title{color:#000;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;line-height:",[0,46],";margin-bottom:",[0,20],";position:relative}\n.",[1],"activity-center-title wx-image{left:0;position:absolute;top:",[0,2],";width:",[0,38],"}\n.",[1],"activity-center-more{color:#999;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;line-height:",[0,33],";padding:",[0,32]," 0 0;text-align:center}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/index/components/activityCenter/index.wxss:1:261)",{path:"./pages/index/components/activityCenter/index.wxss"});
}