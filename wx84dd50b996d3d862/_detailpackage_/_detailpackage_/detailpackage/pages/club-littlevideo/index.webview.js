$gwx7_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx7_XC_35 || [];
function gz$gwx7_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 0;'])
Z([1,true])
Z([3,'#000000'])
Z([3,'#ffffff'])
Z(z[1])
Z([3,'white'])
Z([3,'小视频'])
Z(z[2])
Z([3,'onReload'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'container-box'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'containerStyle']]],[1,'height: 100vh;']])
Z([3,'swiperChange'])
Z([3,'video-swiper'])
Z([[7],[3,'setSwiperCurrent']])
Z([3,'0'])
Z(z[1])
Z([[7],[3,'videoList']])
Z([3,'index'])
Z([3,'video-swiper-item'])
Z([3,'video-box'])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'videoStyleStr']])
Z([3,'playEndClick'])
Z([3,'pauseVideo'])
Z([[7],[3,'index']])
Z([[7],[3,'isPause']])
Z([[6],[[7],[3,'item']],[3,'videoIdName']])
Z([[7],[3,'currentIndex']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'cover']])
Z([[6],[[6],[[7],[3,'item']],[3,'videoInfo']],[3,'videoUrl']])
Z([3,'videoEvent'])
Z([3,'info-box'])
Z([[7],[3,'item']])
Z([[2,'=='],[[7],[3,'currentIndex']],[[7],[3,'index']]])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx7_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx7_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx7_XC_35=true;
var x=['./detailpackage/pages/club-littlevideo/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx7_XC_35_1()
var x1DB=_n('view')
_rz(z,x1DB,'style',0,e,s,gg)
var o2DB=_mz(z,'app-navigation',['back',1,'background',1,'color',2,'home',3,'iconTheme',4,'title',5],[],e,s,gg)
_(x1DB,o2DB)
_(r,x1DB)
var f3DB=_mz(z,'app-loading',['background',7,'bind:reload',1,'networkAwait',2,'networkFailed',3],[],e,s,gg)
_(r,f3DB)
var c4DB=_mz(z,'view',['class',11,'hidden',1,'style',2],[],e,s,gg)
var h5DB=_mz(z,'swiper',['bindchange',14,'class',1,'current',2,'duration',3,'vertical',4],[],e,s,gg)
var o6DB=_v()
_(h5DB,o6DB)
var c7DB=function(l9DB,o8DB,a0DB,gg){
var eBEB=_n('swiper-item')
_rz(z,eBEB,'class',21,l9DB,o8DB,gg)
var bCEB=_mz(z,'view',['class',22,'style',1],[],l9DB,o8DB,gg)
var oDEB=_mz(z,'video-wrap',['bind:ended',24,'bind:pause',1,'index',2,'isPause',3,'name',4,'playIndex',5,'poster',6,'src',7],[],l9DB,o8DB,gg)
_(bCEB,oDEB)
_(eBEB,bCEB)
var xEEB=_mz(z,'view',['bindtap',32,'class',1],[],l9DB,o8DB,gg)
var oFEB=_mz(z,'travel-mask',['itemdata',34,'seriesShow',1],[],l9DB,o8DB,gg)
_(xEEB,oFEB)
_(eBEB,xEEB)
_(a0DB,eBEB)
return a0DB
}
o6DB.wxXCkey=4
_2z(z,19,c7DB,e,s,gg,o6DB,'item','index','index')
_(c4DB,h5DB)
_(r,c4DB)
var fGEB=_n('app-guide-addrule')
_(r,fGEB)
var cHEB=_n('app-privacy-setting')
_rz(z,cHEB,'id',36,e,s,gg)
_(r,cHEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx7_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx7_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['detailpackage/pages/club-littlevideo/index.wxml'] = [$gwx7_XC_35, './detailpackage/pages/club-littlevideo/index.wxml'];else __wxAppCode__['detailpackage/pages/club-littlevideo/index.wxml'] = $gwx7_XC_35( './detailpackage/pages/club-littlevideo/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['detailpackage/pages/club-littlevideo/index.wxss'] = setCssToHead(["body{background-color:#000}\n.",[1],"container-box{position:relative;width:100%}\n.",[1],"video-swiper,.",[1],"video-swiper-item{-webkit-align-items:center;align-items:center;color:#fff;display:-webkit-flex;display:flex;height:100%;-webkit-justify-content:center;justify-content:center;position:relative;width:100%}\n.",[1],"video-box{width:100%}\n.",[1],"video__coverimg{height:100%;width:100%}\n.",[1],"video__player{height:",[0,112],";left:50%;position:absolute;top:50%;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);width:",[0,112],";z-index:1}\n.",[1],"info-box,.",[1],"video-content{width:100%}\n.",[1],"info-box{-webkit-align-items:flex-end;align-items:flex-end;display:-webkit-flex;display:flex;height:100%;position:absolute;z-index:2}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./detailpackage/pages/club-littlevideo/index.wxss:1:1)",{path:"./detailpackage/pages/club-littlevideo/index.wxss"});
}