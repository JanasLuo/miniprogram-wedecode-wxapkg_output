$gwx7_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_5 || [];
function gz$gwx7_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'imageList']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,0]]])
Z([3,'car-banner'])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'px;']])
Z([[7],[3,'autoplay']])
Z([3,'swiperChange'])
Z([3,'car-banner-swiper'])
Z([[7],[3,'imageList']])
Z([3,'*this'])
Z([3,'swiper-box'])
Z([3,'toPreview'])
Z([a,[3,'swiper-item scale-'],[[6],[[7],[3,'item']],[3,'showType']]])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([1,true])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'item']],[3,'showType']],[1,0]],[1,'widthFix'],[1,'heightFix']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z(z[2][2])
Z([3,'swiper-num'])
Z([a,[[7],[3,'current']],[3,'/'],[[6],[[7],[3,'list']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'swiperHeight']],[[2,'>'],[[6],[[7],[3,'imageList']],[3,'length']],[1,1]]])
Z([3,'dots'])
Z(z[6])
Z(z[7])
Z([a,[3,'dot '],[[2,'?:'],[[2,'=='],[[2,'+'],[[7],[3,'index']],[1,1]],[[7],[3,'current']]],[1,' active'],[1,'']]])
Z([[2,'+'],[[7],[3,'index']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_5=true;
var x=['./detailpackage/component/banner/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_5_1()
var oND=_v()
_(r,oND)
if(_oz(z,0,e,s,gg)){oND.wxVkey=1
var lOD=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var eRD=_mz(z,'swiper',['autoplay',3,'bindchange',1,'class',2],[],e,s,gg)
var bSD=_v()
_(eRD,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_n('swiper-item')
var oZD=_n('view')
_rz(z,oZD,'class',8,oVD,xUD,gg)
var c1D=_mz(z,'image',['bindtap',9,'class',1,'data-index',2,'data-item',3,'lazyLoad',4,'mode',5,'src',6],[],oVD,xUD,gg)
_(oZD,c1D)
_(hYD,oZD)
_(fWD,hYD)
return fWD
}
bSD.wxXCkey=2
_2z(z,6,oTD,e,s,gg,bSD,'item','index','*this')
_(lOD,eRD)
var aPD=_v()
_(lOD,aPD)
if(_oz(z,16,e,s,gg)){aPD.wxVkey=1
var o2D=_n('view')
_rz(z,o2D,'class',17,e,s,gg)
var l3D=_oz(z,18,e,s,gg)
_(o2D,l3D)
_(aPD,o2D)
}
var tQD=_v()
_(lOD,tQD)
if(_oz(z,19,e,s,gg)){tQD.wxVkey=1
var a4D=_n('view')
_rz(z,a4D,'class',20,e,s,gg)
var t5D=_v()
_(a4D,t5D)
var e6D=function(o8D,b7D,x9D,gg){
var fAE=_mz(z,'view',['class',23,'data-i',1],[],o8D,b7D,gg)
_(x9D,fAE)
return x9D
}
t5D.wxXCkey=2
_2z(z,21,e6D,e,s,gg,t5D,'item','index','*this')
_(tQD,a4D)
}
aPD.wxXCkey=1
tQD.wxXCkey=1
_(oND,lOD)
}
oND.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/component/banner/index.wxml'] = [$gwx7_XC_5, './detailpackage/component/banner/index.wxml'];else __wxAppCode__['detailpackage/component/banner/index.wxml'] = $gwx7_XC_5( './detailpackage/component/banner/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['detailpackage/component/banner/index.wxss'] = setCssToHead([".",[1],"car-banner{background-color:#fff;margin-bottom:",[0,40],";position:relative}\n.",[1],"car-banner-swiper{height:100%}\n.",[1],"swiper-box,.",[1],"swiper-item{height:100%;width:100%}\n.",[1],"swiper-box,.",[1],"swiper-num{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-justify-content:center;justify-content:center}\n.",[1],"swiper-num{background:rgba(0,0,0,.25);border-radius:",[0,4],";color:#fff;font-size:",[0,24],";height:",[0,48],";line-height:",[0,48],";padding:0 ",[0,16],";position:absolute;right:",[0,16],";top:",[0,16],"}\n.",[1],"dots{bottom:",[0,-60],";display:-webkit-flex;display:flex;height:",[0,35],";-webkit-justify-content:center;justify-content:center;left:0;position:absolute;right:0}\n.",[1],"dots .",[1],"dot{background:#e6e9f0;height:",[0,6],";margin:0 ",[0,3],";width:",[0,6],"}\n.",[1],"dots .",[1],"dot.",[1],"active{background:#111e36;height:",[0,6],";width:",[0,16],"}\n",],undefined,{path:"./detailpackage/component/banner/index.wxss"});
}