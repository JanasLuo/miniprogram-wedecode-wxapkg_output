$gwx_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_14 || [];
function gz$gwx_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'posterData']],[[6],[[7],[3,'posterData']],[3,'swiperList']]],[[6],[[6],[[7],[3,'posterData']],[3,'swiperList']],[3,'length']]])
Z([3,'swiper-poster-wrap'])
Z([[9],[[9],[[8],'titleImage',[[6],[[7],[3,'posterData']],[3,'swiperTitleImage']]],[[8],'title',[[6],[[7],[3,'posterData']],[3,'swiperTitle']]]],[[8],'titleIcon',[[6],[[7],[3,'posterData']],[3,'swiperTitleIcon']]]])
Z([3,'module-title'])
Z([3,'swiper-wrap'])
Z([3,'swiper'])
Z([3,'500'])
Z([3,'3000'])
Z([a,[3,'height: '],[[7],[3,'swiperHeight']],[3,'px']])
Z([[6],[[7],[3,'posterData']],[3,'swiperList']])
Z([3,'index'])
Z([3,'getImageHeight'])
Z([3,'toPosterUrl'])
Z([3,'swiper-poster-item'])
Z([[7],[3,'item']])
Z([3,'widthFix'])
Z([[6],[[7],[3,'item']],[3,'swiperPosterImg']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_14=true;
var x=['./components/market/swiperPoster/index.wxml','../_module-title.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_14_1()
var o8S=e_[x[0]].i
_ai(o8S,x[1],e_,x[0],1,1)
var l9S=_v()
_(r,l9S)
if(_oz(z,0,e,s,gg)){l9S.wxVkey=1
var a0S=_n('view')
_rz(z,a0S,'class',1,e,s,gg)
var tAT=_v()
_(a0S,tAT)
var eBT=_oz(z,3,e,s,gg)
var bCT=_gd(x[0],eBT,e_,d_)
if(bCT){
var oDT=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
tAT.wxXCkey=3
bCT(oDT,oDT,tAT,gg)
gg.f=cur_globalf
}
else _w(eBT,x[0],1,165)
var xET=_n('view')
_rz(z,xET,'class',4,e,s,gg)
var oFT=_mz(z,'swiper',['autoplay',-1,'circular',-1,'class',5,'duration',1,'interval',2,'style',3],[],e,s,gg)
var fGT=_v()
_(oFT,fGT)
var cHT=function(oJT,hIT,cKT,gg){
var lMT=_n('swiper-item')
var aNT=_mz(z,'image',['bindload',11,'bindtap',1,'class',2,'data-poster',3,'mode',4,'src',5],[],oJT,hIT,gg)
_(lMT,aNT)
_(cKT,lMT)
return cKT
}
fGT.wxXCkey=2
_2z(z,9,cHT,e,s,gg,fGT,'item','index','index')
_(xET,oFT)
_(a0S,xET)
_(l9S,a0S)
}
l9S.wxXCkey=1
o8S.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/market/swiperPoster/index.wxml'] = [$gwx_XC_14, './components/market/swiperPoster/index.wxml'];else __wxAppCode__['components/market/swiperPoster/index.wxml'] = $gwx_XC_14( './components/market/swiperPoster/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['components/market/swiperPoster/index.wxss'] = setCssToHead([[2,"./components/market/_module-title.wxss"],".",[1],"swiper-poster-item,.",[1],"swiper-wrap{width:100vw}\n",],undefined,{path:"./components/market/swiperPoster/index.wxss"});
}