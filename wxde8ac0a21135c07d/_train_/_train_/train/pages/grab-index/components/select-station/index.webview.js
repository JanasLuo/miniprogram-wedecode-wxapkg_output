$gwx97_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_41 || [];
function gz$gwx97_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'select-station-container'])
Z([3,'title-container row-space-between'])
Z([3,'出发站'])
Z([3,'到达站'])
Z([3,'station-container row-space-between'])
Z([3,'selectFromStation'])
Z([a,[3,'station from-station '],[[2,'?:'],[[7],[3,'isSwaping']],[1,'from-station-transform'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'stations']],[3,'from']],[3,'name']],[1,'选择城市']]])
Z([3,'exchangeStation'])
Z([a,[3,'exchange-station '],[[2,'?:'],[[7],[3,'isSwaping']],[1,'exchange-station-rotate'],[1,'']]])
Z([3,'selectToStation'])
Z([a,[3,'station to-station '],[[2,'?:'],[[7],[3,'isSwaping']],[1,'to-station-transform'],[1,'']]])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'stations']],[3,'to']],[3,'name']],[1,'选择城市']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_41=true;
var x=['./train/pages/grab-index/components/select-station/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_41_1()
var x96=_n('view')
_rz(z,x96,'class',0,e,s,gg)
var o06=_n('view')
_rz(z,o06,'class',1,e,s,gg)
var fA7=_n('text')
var cB7=_oz(z,2,e,s,gg)
_(fA7,cB7)
_(o06,fA7)
var hC7=_n('text')
var oD7=_oz(z,3,e,s,gg)
_(hC7,oD7)
_(o06,hC7)
_(x96,o06)
var cE7=_n('view')
_rz(z,cE7,'class',4,e,s,gg)
var oF7=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var lG7=_oz(z,7,e,s,gg)
_(oF7,lG7)
_(cE7,oF7)
var aH7=_mz(z,'view',['bindtap',8,'class',1],[],e,s,gg)
_(cE7,aH7)
var tI7=_mz(z,'view',['bindtap',10,'class',1],[],e,s,gg)
var eJ7=_oz(z,12,e,s,gg)
_(tI7,eJ7)
_(cE7,tI7)
_(x96,cE7)
_(r,x96)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-index/components/select-station/index.wxml'] = [$gwx97_XC_41, './train/pages/grab-index/components/select-station/index.wxml'];else __wxAppCode__['train/pages/grab-index/components/select-station/index.wxml'] = $gwx97_XC_41( './train/pages/grab-index/components/select-station/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-index/components/select-station/index.wxss'] = setCssToHead([".",[1],"row-space-between{display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"select-station-container{padding-bottom:",[0,26],";position:relative}\n.",[1],"select-station-container::after{border-bottom:1px solid #e6e6e6;bottom:0;content:\x22\x22;left:0;position:absolute;transform:scale(.5);transform-origin:left bottom;width:200%}\n.",[1],"select-station-container .",[1],"title-container{color:#ccc;font-size:",[0,24],"}\n.",[1],"select-station-container .",[1],"station-container{color:#333;font-size:",[0,44],";margin-top:",[0,10],"}\n.",[1],"select-station-container .",[1],"station-container .",[1],"station{flex:1;line-height:",[0,64],";opacity:1;transition:all .25s ease-in-out}\n.",[1],"select-station-container .",[1],"station-container .",[1],"from-station{text-align:left}\n.",[1],"select-station-container .",[1],"station-container .",[1],"to-station{text-align:right}\n.",[1],"select-station-container .",[1],"station-container .",[1],"exchange-station{background-image:url(https://p1.meituan.net/codeman/30cb4f48772a035b244388b821ae54095551.png);background-size:contain;display:inline-block;height:",[0,64],";width:",[0,64],"}\n.",[1],"select-station-container .",[1],"station-container .",[1],"exchange-station-rotate{transform:rotate(180deg);transition:all .3s ease-in-out}\n.",[1],"select-station-container .",[1],"station-container .",[1],"from-station-transform{opacity:0;transform:translate(100%)}\n.",[1],"select-station-container .",[1],"station-container .",[1],"to-station-transform{opacity:0;transform:translate(-100%)}\n",],undefined,{path:"./train/pages/grab-index/components/select-station/index.wxss"});
}