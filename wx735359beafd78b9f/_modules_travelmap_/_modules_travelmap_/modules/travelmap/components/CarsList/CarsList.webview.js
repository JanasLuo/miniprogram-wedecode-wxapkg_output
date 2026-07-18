$gwx19_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx19_XC_1 || [];
function gz$gwx19_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([3,'title'])
Z([a,[[7],[3,'title']]])
Z([3,'onSwiperChange'])
Z([3,'swiper-wrap'])
Z([[7],[3,'currentSwiper']])
Z([1,500])
Z([1,false])
Z([3,'carItem'])
Z([[7],[3,'mergedCars']])
Z([3,'index'])
Z([3,'item'])
Z([[7],[3,'carItem']])
Z(z[10])
Z([3,'clickCar'])
Z([3,'car-item'])
Z([[6],[[7],[3,'item']],[3,'wecarId']])
Z([[6],[[7],[3,'item']],[3,'v2CarLogoImg']])
Z([3,'car-logo'])
Z([3,'aspectFit'])
Z(z[17])
Z([3,'car-logo default'])
Z(z[19])
Z([3,'https://3gimg.qq.com/pcmap/tx_mycar/icon/default_car_logo.png?v\x3d1'])
Z([3,'car-plate'])
Z([a,[[2,'||'],[[6],[[7],[3,'item']],[3,'plate']],[1,'暂无车牌号']]])
Z([3,'info'])
Z([a,[[2,'?:'],[[6],[[7],[3,'item']],[3,'wecarId']],[1,'共享车辆实时位置'],[1,'共享手机实时位置']]])
Z([[2,'>'],[[6],[[7],[3,'mergedCars']],[3,'length']],[1,1]])
Z([3,'swiper-indicator-wrap'])
Z(z[9])
Z(z[16])
Z([a,[3,'swiper-indicator-item '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentSwiper']]],[1,'active'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx19_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx19_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx19_XC_1=true;
var x=['./modules/travelmap/components/CarsList/CarsList.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx19_XC_1_1()
var c3B=_n('view')
_rz(z,c3B,'class',0,e,s,gg)
var l5B=_n('view')
_rz(z,l5B,'class',1,e,s,gg)
var a6B=_oz(z,2,e,s,gg)
_(l5B,a6B)
_(c3B,l5B)
var t7B=_mz(z,'swiper',['bindchange',3,'class',1,'current',2,'duration',3,'indicatorDots',4],[],e,s,gg)
var e8B=_v()
_(t7B,e8B)
var b9B=function(xAC,o0B,oBC,gg){
var cDC=_n('swiper-item')
_rz(z,cDC,'class',11,xAC,o0B,gg)
var hEC=_v()
_(cDC,hEC)
var oFC=function(oHC,cGC,lIC,gg){
var tKC=_mz(z,'view',['bindtap',14,'class',1,'data-wecar-id',2],[],oHC,cGC,gg)
var eLC=_v()
_(tKC,eLC)
if(_oz(z,17,oHC,cGC,gg)){eLC.wxVkey=1
var bMC=_mz(z,'image',['class',18,'mode',1,'src',2],[],oHC,cGC,gg)
_(eLC,bMC)
}
else{eLC.wxVkey=2
var oNC=_mz(z,'image',['class',21,'mode',1,'src',2],[],oHC,cGC,gg)
_(eLC,oNC)
}
var xOC=_n('view')
_rz(z,xOC,'class',24,oHC,cGC,gg)
var oPC=_oz(z,25,oHC,cGC,gg)
_(xOC,oPC)
_(tKC,xOC)
var fQC=_n('view')
_rz(z,fQC,'class',26,oHC,cGC,gg)
var cRC=_oz(z,27,oHC,cGC,gg)
_(fQC,cRC)
_(tKC,fQC)
eLC.wxXCkey=1
_(lIC,tKC)
return lIC
}
hEC.wxXCkey=2
_2z(z,12,oFC,xAC,o0B,gg,hEC,'item','index','index')
_(oBC,cDC)
return oBC
}
e8B.wxXCkey=2
_2z(z,9,b9B,e,s,gg,e8B,'carItem','index','index')
_(c3B,t7B)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,28,e,s,gg)){o4B.wxVkey=1
var hSC=_n('view')
_rz(z,hSC,'class',29,e,s,gg)
var oTC=_v()
_(hSC,oTC)
var cUC=function(lWC,oVC,aXC,gg){
var eZC=_n('view')
_rz(z,eZC,'class',32,lWC,oVC,gg)
_(aXC,eZC)
return aXC
}
oTC.wxXCkey=2
_2z(z,30,cUC,e,s,gg,oTC,'item','index','{{item.wecarId}}')
_(o4B,hSC)
}
o4B.wxXCkey=1
_(r,c3B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx19_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx19_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/travelmap/components/CarsList/CarsList.wxml'] = [$gwx19_XC_1, './modules/travelmap/components/CarsList/CarsList.wxml'];else __wxAppCode__['modules/travelmap/components/CarsList/CarsList.wxml'] = $gwx19_XC_1( './modules/travelmap/components/CarsList/CarsList.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/travelmap/components/CarsList/CarsList.wxss'] = setCssToHead([".",[1],"wrap{background:#fff;border-radius:",[0,20]," ",[0,20]," 0 0;bottom:0;left:0;position:fixed;right:0;z-index:999}\n.",[1],"wrap .",[1],"title{color:#333;font-size:",[0,36],";margin:",[0,76]," 0;text-align:center}\n.",[1],"wrap .",[1],"swiper-wrap{-webkit-flex:0 0 calc(100vw - ",[0,200],");flex:0 0 calc(100vw - ",[0,200],");height:",[0,260],";margin:0 ",[0,100]," ",[0,186],";position:relative;z-index:991}\n.",[1],"swiper-wrap .",[1],"item,.",[1],"swiper-wrap .",[1],"item .",[1],"car-item{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"swiper-wrap .",[1],"item .",[1],"car-item{box-sizing:border-box;-webkit-flex:0 0 50%;flex:0 0 50%;-webkit-flex-wrap:wrap;flex-wrap:wrap;position:relative;z-index:992}\n.",[1],"swiper-wrap .",[1],"car-logo{-webkit-flex-grow:0;flex-grow:0;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,160],";margin-bottom:",[0,4],";width:",[0,216],"}\n.",[1],"swiper-wrap .",[1],"car-plate{color:#333;font-size:",[0,32],";margin-bottom:",[0,6],"}\n.",[1],"swiper-wrap .",[1],"car-plate,.",[1],"swiper-wrap .",[1],"info{-webkit-flex:0 0 100%;flex:0 0 100%;text-align:center}\n.",[1],"swiper-wrap .",[1],"info{color:#888;font-size:",[0,24],"}\n.",[1],"swiper-indicator-wrap{bottom:",[0,104],";display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center;left:0;position:fixed;right:0}\n.",[1],"swiper-indicator-item{background:#676767;border-radius:",[0,6],";height:",[0,6],";margin:0 ",[0,6],";opacity:.2;width:",[0,14],"}\n.",[1],"swiper-indicator-item.",[1],"active{opacity:1}\n",],undefined,{path:"./modules/travelmap/components/CarsList/CarsList.wxss"});
}