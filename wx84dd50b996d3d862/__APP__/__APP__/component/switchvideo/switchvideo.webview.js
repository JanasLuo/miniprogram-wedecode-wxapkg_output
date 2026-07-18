$gwx_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_76 || [];
function gz$gwx_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'switchmenus'])
Z([a,[3,'top:'],[[7],[3,'navigationBarHeight']],[3,'px']])
Z([3,'toVideos'])
Z([a,[3,'menuitem '],[[2,'?:'],[[2,'=='],[[7],[3,'menucurrent']],[1,0]],[1,'active'],[1,'']]])
Z([[7],[3,'seriesid']])
Z([[7],[3,'seriesname']])
Z([3,'视频 '])
Z([[2,'=='],[[7],[3,'menucurrent']],[1,0]])
Z([3,'active'])
Z([3,'toSmallVideos'])
Z([a,z[3][1],[[2,'?:'],[[2,'=='],[[7],[3,'menucurrent']],[1,1]],[1,'active'],[1,'']]])
Z(z[4])
Z(z[5])
Z([3,'小视频 '])
Z([[2,'=='],[[7],[3,'menucurrent']],[1,1]])
Z(z[8])
Z([3,'toSpecification'])
Z([a,[3,'menuitem menuitem-book '],[[2,'?:'],[[2,'=='],[[7],[3,'menucurrent']],[1,2]],[1,'active'],[1,'']]])
Z(z[4])
Z(z[5])
Z([3,'视频说明书 '])
Z([[2,'=='],[[7],[3,'menucurrent']],[1,2]])
Z(z[8])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_76=true;
var x=['./component/switchvideo/switchvideo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_76_1()
var oX0B=_mz(z,'view',['class',0,'style',1],[],e,s,gg)
var fY0B=_mz(z,'view',['bindtap',2,'class',1,'data-seriesid',2,'data-seriesname',3],[],e,s,gg)
var h10B=_oz(z,6,e,s,gg)
_(fY0B,h10B)
var cZ0B=_v()
_(fY0B,cZ0B)
if(_oz(z,7,e,s,gg)){cZ0B.wxVkey=1
var o20B=_n('view')
_rz(z,o20B,'class',8,e,s,gg)
_(cZ0B,o20B)
}
cZ0B.wxXCkey=1
_(oX0B,fY0B)
var c30B=_mz(z,'view',['bindtap',9,'class',1,'data-seriesid',2,'data-seriesname',3],[],e,s,gg)
var l50B=_oz(z,13,e,s,gg)
_(c30B,l50B)
var o40B=_v()
_(c30B,o40B)
if(_oz(z,14,e,s,gg)){o40B.wxVkey=1
var a60B=_n('view')
_rz(z,a60B,'class',15,e,s,gg)
_(o40B,a60B)
}
o40B.wxXCkey=1
_(oX0B,c30B)
var t70B=_mz(z,'view',['bindtap',16,'class',1,'data-seriesid',2,'data-seriesname',3],[],e,s,gg)
var b90B=_oz(z,20,e,s,gg)
_(t70B,b90B)
var e80B=_v()
_(t70B,e80B)
if(_oz(z,21,e,s,gg)){e80B.wxVkey=1
var o00B=_n('view')
_rz(z,o00B,'class',22,e,s,gg)
_(e80B,o00B)
}
e80B.wxXCkey=1
_(oX0B,t70B)
_(r,oX0B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['component/switchvideo/switchvideo.wxml'] = [$gwx_XC_76, './component/switchvideo/switchvideo.wxml'];else __wxAppCode__['component/switchvideo/switchvideo.wxml'] = $gwx_XC_76( './component/switchvideo/switchvideo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['component/switchvideo/switchvideo.wxss'] = setCssToHead([".",[1],"switchmenus{-webkit-align-items:center;align-items:center;background-color:#000;border-bottom:",[0,1]," solid #171717;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;top:0;width:",[0,750],";z-index:200}\n.",[1],"height90{height:",[0,90],";width:100%}\n.",[1],"menuitem{color:#fff;display:inline-block;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";position:relative;text-align:center;width:",[0,150],"}\n.",[1],"menuitem-book{width:",[0,240],"}\n.",[1],"menuitem.",[1],"active{color:#2873ff;font-size:",[0,40],";font-weight:600}\n.",[1],"menuitem .",[1],"active{background-color:#3c78ff;bottom:0;height:",[0,6],";left:50%;position:absolute;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,40],"}\n",],undefined,{path:"./component/switchvideo/switchvideo.wxss"});
}