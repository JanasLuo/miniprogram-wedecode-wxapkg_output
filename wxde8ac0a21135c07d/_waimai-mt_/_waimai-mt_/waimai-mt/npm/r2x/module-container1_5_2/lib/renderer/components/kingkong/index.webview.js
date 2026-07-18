$gwx65_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_50 || [];
function gz$gwx65_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'kingkong-scroller-wrapper'])
Z([3,'bindScroll'])
Z([[2,'==='],[[7],[3,'direction']],[1,'horizontal']])
Z([[2,'==='],[[7],[3,'direction']],[1,'vertical']])
Z([3,'scroller-container'])
Z([a,[3,'flex-wrap: '],[[2,'?:'],[[2,'==='],[[7],[3,'direction']],[1,'vertical']],[1,'wrap'],[1,'no-wrap']],[3,'; width: '],[[7],[3,'totalWidth']],[3,'px']])
Z([[7],[3,'showKingkongbar']])
Z([3,'scroller-bar-container'])
Z([3,'scroller-bar'])
Z([a,[3,'width: '],[[7],[3,'kingkongbarWidth']],[3,'px; height: '],[[7],[3,'kingkongbarHeight']],z[5][5]])
Z([3,'bar'])
Z([a,[3,'width:'],[[7],[3,'barWidth']],[3,'rpx; margin-left:'],[[2,'?:'],[[2,'<='],[[7],[3,'slideLeft']],[1,1]],[1,0],[[2,'+'],[[7],[3,'slideLeft']],[1,'rpx']]],[3,';background: '],[[7],[3,'kingkongbarColor']],[3,';']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_50=true;
var x=['./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_50_1()
var o63=_n('view')
_rz(z,o63,'class',0,e,s,gg)
var c83=_mz(z,'scroll-view',['bindscroll',1,'scrollX',1,'scrollY',2],[],e,s,gg)
var h93=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var o03=_n('slot')
_(h93,o03)
_(c83,h93)
_(o63,c83)
var f73=_v()
_(o63,f73)
if(_oz(z,6,e,s,gg)){f73.wxVkey=1
var cA4=_n('view')
_rz(z,cA4,'class',7,e,s,gg)
var oB4=_mz(z,'view',['class',8,'style',1],[],e,s,gg)
var lC4=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
_(oB4,lC4)
_(cA4,oB4)
_(f73,cA4)
}
f73.wxXCkey=1
_(r,o63)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'] = [$gwx65_XC_50, './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'];else __wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml'] = $gwx65_XC_50( './waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxss'] = setCssToHead([".",[1],"kingkong-scroller-wrapper{margin-left:-10px;margin-right:-10px}\n.",[1],"kingkong-filter-container{position:relative}\n.",[1],"scroller-container{box-sizing:border-box;-webkit-flex-wrap:no-wrap;flex-wrap:no-wrap;overflow:visible;padding-left:10px;padding-right:10px}\n.",[1],"scroller-bar-container,.",[1],"scroller-container{display:-webkit-box;display:-webkit-flex;display:flex}\n.",[1],"scroller-bar-container{-webkit-box-align:center;-webkit-box-pack:center;-webkit-align-items:center;align-items:center;-webkit-justify-content:center;justify-content:center;margin-top:",[0,8],"}\n.",[1],"scroller-bar{background:#e2e7ee;position:relative}\n.",[1],"bar,.",[1],"scroller-bar{border-radius:",[0,40],"}\n.",[1],"bar{height:",[0,6],";left:0;position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%);z-index:1}\n",],undefined,{path:"./waimai-mt/npm/r2x/module-container1_5_2/lib/renderer/components/kingkong/index.wxss"});
}