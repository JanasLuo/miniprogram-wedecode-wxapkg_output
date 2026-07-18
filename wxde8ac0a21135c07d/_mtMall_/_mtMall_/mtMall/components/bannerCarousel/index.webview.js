$gwx96_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx96_XC_1 || [];
function gz$gwx96_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx96_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx96_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx96_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'component-banner-carousel'])
Z([[2,'&&'],[[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,1]],[[2,'>'],[[7],[3,'carouselTime']],[1,0]]])
Z([3,'handleSwiperChange'])
Z([3,'tiles-swiper-container'])
Z([[2,'*'],[[7],[3,'carouselTime']],[1,1000]])
Z([[7],[3,'banners']])
Z([3,'onClickSwiper'])
Z([3,'tiles-swiper-item'])
Z([[6],[[7],[3,'item']],[3,'des']])
Z([[7],[3,'index']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'link']],[[6],[[7],[3,'item']],[3,'linkUrl']]])
Z([[6],[[7],[3,'item']],[3,'linkType']])
Z([3,'16rpx'])
Z([3,'img-wrap'])
Z([[9],[[8],'w',[1,341]],[[8],'h',[1,457]]])
Z([1,180])
Z([3,'rgba(0, 0, 0, 0.02)'])
Z([[6],[[7],[3,'item']],[3,'picUrl']])
Z([[2,'&&'],[[7],[3,'banners']],[[2,'>'],[[6],[[7],[3,'banners']],[3,'length']],[1,1]]])
Z([3,'indicator-dots-warp'])
Z([3,'index'])
Z(z[5])
Z([a,[3,'indicator-dots '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'current']]],[1,'active'],[1,'']]])
})(__WXML_GLOBAL__.ops_cached.$gwx96_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx96_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx96_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx96_XC_1=true;
var x=['./mtMall/components/bannerCarousel/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx96_XC_1_1()
var ePF=_n('view')
_rz(z,ePF,'class',0,e,s,gg)
var oRF=_mz(z,'swiper',['circular',-1,'autoplay',1,'bindchange',1,'class',2,'interval',3],[],e,s,gg)
var xSF=_v()
_(oRF,xSF)
var oTF=function(cVF,fUF,hWF,gg){
var cYF=_mz(z,'swiper-item',['bindtap',6,'class',1,'data-des',2,'data-index',3,'data-link',4,'data-linktype',5],[],cVF,fUF,gg)
var oZF=_mz(z,'thh-image',['borderRadius',12,'class',1,'clipping',2,'placeholderImageWidth',3,'placeholderColor',4,'src',5],[],cVF,fUF,gg)
_(cYF,oZF)
_(hWF,cYF)
return hWF
}
xSF.wxXCkey=4
_2z(z,5,oTF,e,s,gg,xSF,'item','index','')
_(ePF,oRF)
var bQF=_v()
_(ePF,bQF)
if(_oz(z,18,e,s,gg)){bQF.wxVkey=1
var l1F=_n('view')
_rz(z,l1F,'class',19,e,s,gg)
var a2F=_v()
_(l1F,a2F)
var t3F=function(b5F,e4F,o6F,gg){
var o8F=_n('view')
_rz(z,o8F,'class',22,b5F,e4F,gg)
_(o6F,o8F)
return o6F
}
a2F.wxXCkey=2
_2z(z,21,t3F,e,s,gg,a2F,'item','index','')
_(bQF,l1F)
}
bQF.wxXCkey=1
_(r,ePF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx96_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx96_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mtMall/components/bannerCarousel/index.wxml'] = [$gwx96_XC_1, './mtMall/components/bannerCarousel/index.wxml'];else __wxAppCode__['mtMall/components/bannerCarousel/index.wxml'] = $gwx96_XC_1( './mtMall/components/bannerCarousel/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['mtMall/components/bannerCarousel/index.wxss'] = setCssToHead([[2,"./mtMall/common/app.wxss"],".",[1],"component-banner-carousel{height:",[0,457],";position:relative}\n.",[1],"tiles-swiper-container,.",[1],"tiles-swiper-item{border-radius:",[0,16],";height:100%;width:100%}\n.",[1],"img-wrap{height:100%;width:100%}\n.",[1],"indicator-dots-warp{bottom:",[0,10],";display:flex;height:",[0,10],";justify-content:center;position:absolute;width:100%;z-index:1}\n.",[1],"indicator-dots-warp .",[1],"indicator-dots{background:#000;border-radius:100%;height:",[0,10],";margin:0 ",[0,4],";opacity:.1;width:",[0,10],"}\n.",[1],"indicator-dots-warp .",[1],"indicator-dots.",[1],"active{background:#ffd000;opacity:1}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./mtMall/components/bannerCarousel/index.wxss:1:1177)",{path:"./mtMall/components/bannerCarousel/index.wxss"});
}