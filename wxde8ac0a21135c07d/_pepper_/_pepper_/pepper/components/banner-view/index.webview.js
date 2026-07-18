$gwx46_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_4 || [];
function gz$gwx46_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'bannerItems']],[[2,'>'],[[6],[[7],[3,'bannerItems']],[3,'length']],[1,0]]])
Z([3,'banner-container'])
Z([a,[3,'margin-top: '],[[7],[3,'marginTop']],[3,'rpx; margin-bottom:'],[[7],[3,'marginBottom']],[3,'rpx; height:'],[[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,1]],[1,'auto'],[[2,'+'],[[7],[3,'height']],[1,'rpx']]]])
Z([[2,'==='],[[7],[3,'pageType']],[1,1]])
Z([3,'goActivityPage'])
Z([3,'header-bg-img'])
Z([[6],[[7],[3,'bannerItems']],[1,0]])
Z([[2,'?:'],[[2,'==='],[[7],[3,'pageType']],[1,1]],[1,'widthFix'],[1,'aspectFill']])
Z([[6],[[6],[[7],[3,'bannerItems']],[1,0]],[3,'imgUrl']])
Z([a,[3,'margin-left:'],[[7],[3,'marginLeft']],z[2][5],z[2][6]])
Z([[7],[3,'autoPlay']])
Z([3,'onSwiperChange'])
Z([3,'banner-swiper'])
Z([1,3000])
Z([3,'item'])
Z([[7],[3,'bannerItems']])
Z([3,'activityUrl'])
Z([3,'swiper-item'])
Z(z[4])
Z(z[5])
Z([[7],[3,'item']])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'imgUrl']])
Z([a,z[9][1],z[9][2],z[2][5],z[2][6]])
Z([[2,'>'],[[6],[[7],[3,'bannerItems']],[3,'length']],[1,1]])
Z([3,'swiper-dots'])
Z(z[15])
Z([3,'index'])
Z([3,'swiper-dot-wrapper'])
Z([a,[3,'swiper-dot '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'current']]],[1,' active'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_4=true;
var x=['./pepper/components/banner-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_4_1()
var c3B=_v()
_(r,c3B)
if(_oz(z,0,e,s,gg)){c3B.wxVkey=1
var o4B=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var l5B=_v()
_(o4B,l5B)
if(_oz(z,3,e,s,gg)){l5B.wxVkey=1
var a6B=_mz(z,'image',['bindtap',4,'class',1,'data-item',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(l5B,a6B)
}
else{l5B.wxVkey=2
var e8B=_mz(z,'swiper',['circular',-1,'autoplay',10,'bindchange',1,'class',2,'interval',3],[],e,s,gg)
var b9B=_v()
_(e8B,b9B)
var o0B=function(oBC,xAC,fCC,gg){
var hEC=_n('swiper-item')
_rz(z,hEC,'class',17,oBC,xAC,gg)
var oFC=_mz(z,'image',['bindtap',18,'class',1,'data-item',2,'mode',3,'src',4,'style',5],[],oBC,xAC,gg)
_(hEC,oFC)
_(fCC,hEC)
return fCC
}
b9B.wxXCkey=4
_2z(z,15,o0B,e,s,gg,b9B,'item','index','activityUrl')
_(l5B,e8B)
var t7B=_v()
_(l5B,t7B)
if(_oz(z,24,e,s,gg)){t7B.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',25,e,s,gg)
var oHC=_v()
_(cGC,oHC)
var lIC=function(tKC,aJC,eLC,gg){
var oNC=_n('view')
_rz(z,oNC,'class',28,tKC,aJC,gg)
var xOC=_n('view')
_rz(z,xOC,'class',29,tKC,aJC,gg)
_(oNC,xOC)
_(eLC,oNC)
return eLC
}
oHC.wxXCkey=2
_2z(z,26,lIC,e,s,gg,oHC,'item','index','index')
_(t7B,cGC)
}
t7B.wxXCkey=1
}
l5B.wxXCkey=1
l5B.wxXCkey=3
l5B.wxXCkey=3
_(c3B,o4B)
}
c3B.wxXCkey=1
c3B.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/components/banner-view/index.wxml'] = [$gwx46_XC_4, './pepper/components/banner-view/index.wxml'];else __wxAppCode__['pepper/components/banner-view/index.wxml'] = $gwx46_XC_4( './pepper/components/banner-view/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/components/banner-view/index.wxss'] = setCssToHead([".",[1],"banner-container{height:",[0,180],";margin-top:",[0,20],";position:relative;top:0;width:100%}\n.",[1],"banner-swiper{height:",[0,180],"}\n.",[1],"header-bg-img{border-radius:",[0,20],";height:",[0,180],";left:0;margin-left:",[0,25],";width:",[0,700],"}\n.",[1],"swiper-dots{align-items:center;bottom:",[0,10],";display:flex;justify-content:center;margin-left:",[0,360],";padding:",[0,0],";position:absolute;z-index:10}\n.",[1],"swiper-dots .",[1],"swiper-dot{background-color:#fff;border-radius:50%;height:",[0,8],";transition:width .3s ease-in-out;width:",[0,8],"}\n.",[1],"swiper-dots .",[1],"swiper-dot.",[1],"active{background-color:#ffc700;border:",[0,2]," solid #222;border-radius:",[0,6],";height:",[0,8],";width:",[0,12],"}\n.",[1],"swiper-dots .",[1],"swiper-dot-wrapper:not(:last-child){padding-right:",[0,6],"}\n",],undefined,{path:"./pepper/components/banner-view/index.wxss"});
}