$gwx_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_7 || [];
function gz$gwx_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'main-wraper bg-darkblue'])
Z([1,true])
Z([3,'#2b2b47'])
Z([3,'#1e1e36'])
Z([3,'handlerGobackClick'])
Z([3,'handlerGohomeClick'])
Z([3,'#fff'])
Z(z[1])
Z([3,'white'])
Z([1,false])
Z([3,'风云2A 动态云图'])
Z([3,'image'])
Z([3,'background:#2b2b47'])
Z([3,'width:750rpx;height:750rpx;'])
Z([3,'true'])
Z(z[14])
Z(z[13])
Z([3,'onScale'])
Z([3,''])
Z([3,'all'])
Z([3,'5'])
Z([3,'1'])
Z([1,1])
Z(z[13])
Z([[7],[3,'x']])
Z([[7],[3,'y']])
Z([3,'imageLoad'])
Z([3,'margin-top-xs'])
Z(z[14])
Z([3,'widthFix'])
Z([[7],[3,'imgsrc']])
Z([3,'width: 750rpx;'])
Z([3,'bg-darkblue'])
Z([3,'flex justify-between padding-lr-sm flex-direction'])
Z([3,'#7FB2FF'])
Z([3,'#343454'])
Z([3,'changePic'])
Z([3,'15'])
Z([[7],[3,'img_num_max']])
Z(z[21])
Z([3,'width: 610rpx;'])
Z([[7],[3,'img_num']])
Z([3,'image-title'])
Z([3,'flex justify-start align-center'])
Z([3,'icon'])
Z([3,'aspectFit'])
Z([3,'/images/clock.png'])
Z([3,'text-sm-26 margin-left-xs'])
Z([a,[[7],[3,'loadtime']]])
Z([3,'flex justify-end align-center'])
Z([3,'playPic'])
Z([3,'button'])
Z([[7],[3,'is_playing']])
Z(z[45])
Z([3,'/images/button/replay.png'])
Z([3,'imageTap'])
Z([3,'button margin-left-sm'])
Z(z[45])
Z([3,'/images/button/hdimage.png'])
Z(z[56])
Z(z[45])
Z([3,'/images/button/share.png'])
Z(z[51])
Z([3,'share'])
Z([3,'position:absolute;opacity:0'])
Z([3,'information-box margin-lr'])
Z([3,'padding flex justify-between flex-direction align-start'])
Z([3,'text-30 text-white'])
Z([3,'说明'])
Z([3,'text-sm text-white-50 margin-top-sm'])
Z([3,'卫星云图来源国家卫星气象中心，共计加载24张图片，下载总大小约为4M。'])
Z(z[69])
Z([3,'第一次加载播放可能会闪烁，请点击重播即可。若加载失败，可稍后尝试重新打开页面。'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_7=true;
var x=['./pages/cloud/fy2a.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_7_1()
var bGI=_n('view')
_rz(z,bGI,'class',0,e,s,gg)
var oHI=_mz(z,'navBar',['back',1,'background',1,'backgroundColorTop',2,'bindback',3,'bindhome',4,'color',5,'home',6,'iconTheme',7,'searchBar',8,'title',9],[],e,s,gg)
_(bGI,oHI)
var xII=_mz(z,'view',['class',11,'style',1],[],e,s,gg)
var oJI=_mz(z,'movable-area',['scaleArea',-1,'style',13],[],e,s,gg)
var fKI=_mz(z,'scroll-view',['scrollX',14,'scrollY',1,'style',2],[],e,s,gg)
var cLI=_mz(z,'movable-view',['scale',-1,'bindscale',17,'class',1,'direction',2,'scaleMax',3,'scaleMin',4,'scaleValue',5,'style',6,'x',7,'y',8],[],e,s,gg)
var hMI=_mz(z,'image',['bindload',26,'class',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(cLI,hMI)
_(fKI,cLI)
_(oJI,fKI)
_(xII,oJI)
var oNI=_n('view')
_rz(z,oNI,'class',32,e,s,gg)
var cOI=_n('view')
_rz(z,cOI,'class',33,e,s,gg)
var oPI=_mz(z,'slider',['showValue',-1,'activeColor',34,'backgroundColor',1,'bindchange',2,'blockSize',3,'max',4,'min',5,'style',6,'value',7],[],e,s,gg)
_(cOI,oPI)
_(oNI,cOI)
_(xII,oNI)
_(bGI,xII)
var lQI=_n('view')
_rz(z,lQI,'class',42,e,s,gg)
var aRI=_n('view')
_rz(z,aRI,'class',43,e,s,gg)
var tSI=_mz(z,'image',['class',44,'mode',1,'src',2],[],e,s,gg)
_(aRI,tSI)
var eTI=_n('text')
_rz(z,eTI,'class',47,e,s,gg)
var bUI=_oz(z,48,e,s,gg)
_(eTI,bUI)
_(aRI,eTI)
_(lQI,aRI)
var oVI=_n('view')
_rz(z,oVI,'class',49,e,s,gg)
var xWI=_mz(z,'image',['bindtap',50,'class',1,'disabled',2,'mode',3,'src',4],[],e,s,gg)
_(oVI,xWI)
var oXI=_mz(z,'image',['bindtap',55,'class',1,'mode',2,'src',3],[],e,s,gg)
_(oVI,oXI)
var fYI=_mz(z,'image',['class',59,'mode',1,'src',2],[],e,s,gg)
_(oVI,fYI)
var cZI=_mz(z,'button',['class',62,'openType',1,'style',2],[],e,s,gg)
_(oVI,cZI)
_(lQI,oVI)
_(bGI,lQI)
var h1I=_n('view')
_rz(z,h1I,'class',65,e,s,gg)
var o2I=_n('view')
_rz(z,o2I,'class',66,e,s,gg)
var c3I=_n('view')
_rz(z,c3I,'class',67,e,s,gg)
var o4I=_oz(z,68,e,s,gg)
_(c3I,o4I)
_(o2I,c3I)
var l5I=_n('view')
_rz(z,l5I,'class',69,e,s,gg)
var a6I=_oz(z,70,e,s,gg)
_(l5I,a6I)
_(o2I,l5I)
var t7I=_n('view')
_rz(z,t7I,'class',71,e,s,gg)
var e8I=_oz(z,72,e,s,gg)
_(t7I,e8I)
_(o2I,t7I)
_(h1I,o2I)
_(bGI,h1I)
_(r,bGI)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/cloud/fy2a.wxml'] = [$gwx_XC_7, './pages/cloud/fy2a.wxml'];else __wxAppCode__['pages/cloud/fy2a.wxml'] = $gwx_XC_7( './pages/cloud/fy2a.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/cloud/fy2a.wxss'] = setCssToHead([],undefined,{path:"./pages/cloud/fy2a.wxss"});
}