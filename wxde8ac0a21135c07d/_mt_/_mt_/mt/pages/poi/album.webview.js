$gwx16_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_53 || [];
function gz$gwx16_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'album-view'])
Z([3,'tags'])
Z([[7],[3,'album']])
Z([[7],[3,'index']])
Z([3,'checkTab'])
Z([a,[3,'tag-item '],[[2,'?:'],[[2,'=='],[[7],[3,'activeIndex']],[[7],[3,'index']]],[1,'active'],[1,'']]])
Z(z[3])
Z([a,[[6],[[7],[3,'item']],[3,'typeName']],[3,'('],[[6],[[6],[[7],[3,'item']],[3,'pics']],[3,'length']],[3,')']])
Z([3,'swiperChange'])
Z([[7],[3,'activeIndex']])
Z([a,[3,'height: '],[[7],[3,'albumHeigh']],[3,'px']])
Z(z[2])
Z(z[3])
Z([3,'poi-album-list'])
Z([a,z[10][1],z[10][2],z[10][3]])
Z([3,'poi-album-list-view'])
Z([3,'pic'])
Z([[6],[[7],[3,'item']],[3,'pics']])
Z(z[3])
Z([3,'previewImg'])
Z([3,'pic-view'])
Z(z[3])
Z(z[9])
Z([3,'listImgErr'])
Z([3,'poi-pic'])
Z([[6],[[7],[3,'pic']],[3,'url']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_53=true;
var x=['./mt/pages/poi/album.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_53_1()
var hKBC=_n('view')
_rz(z,hKBC,'class',0,e,s,gg)
var oLBC=_n('view')
_rz(z,oLBC,'class',1,e,s,gg)
var cMBC=_v()
_(oLBC,cMBC)
var oNBC=function(aPBC,lOBC,tQBC,gg){
var bSBC=_mz(z,'view',['bindtap',4,'class',1,'data-index',2],[],aPBC,lOBC,gg)
var oTBC=_oz(z,7,aPBC,lOBC,gg)
_(bSBC,oTBC)
_(tQBC,bSBC)
return tQBC
}
cMBC.wxXCkey=2
_2z(z,2,oNBC,e,s,gg,cMBC,'item','index','{{index}}')
_(hKBC,oLBC)
var xUBC=_mz(z,'swiper',['bindchange',8,'current',1,'style',2],[],e,s,gg)
var oVBC=_v()
_(xUBC,oVBC)
var fWBC=function(hYBC,cXBC,oZBC,gg){
var o2BC=_n('swiper-item')
var l3BC=_mz(z,'scroll-view',['enableBackToTop',-1,'scrollY',-1,'class',13,'style',1],[],hYBC,cXBC,gg)
var a4BC=_n('view')
_rz(z,a4BC,'class',15,hYBC,cXBC,gg)
var t5BC=_v()
_(a4BC,t5BC)
var e6BC=function(o8BC,b7BC,x9BC,gg){
var fACC=_mz(z,'view',['bindtap',19,'class',1,'data-index',2,'data-tagindex',3],[],o8BC,b7BC,gg)
var cBCC=_mz(z,'image',['lazyLoad',-1,'binderror',23,'class',1,'src',2],[],o8BC,b7BC,gg)
_(fACC,cBCC)
_(x9BC,fACC)
return x9BC
}
t5BC.wxXCkey=4
_2z(z,17,e6BC,hYBC,cXBC,gg,t5BC,'pic','index','{{index}}')
_(l3BC,a4BC)
_(o2BC,l3BC)
_(oZBC,o2BC)
return oZBC
}
oVBC.wxXCkey=4
_2z(z,11,fWBC,e,s,gg,oVBC,'item','index','{{index}}')
_(hKBC,xUBC)
_(r,hKBC)
var hCCC=_n('mt-back')
_(r,hCCC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['mt/pages/poi/album.wxml'] = [$gwx16_XC_53, './mt/pages/poi/album.wxml'];else __wxAppCode__['mt/pages/poi/album.wxml'] = $gwx16_XC_53( './mt/pages/poi/album.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['mt/pages/poi/album.wxss'] = setCssToHead([".",[1],"tags{border-bottom:1px solid #e1e1e1;display:flex}\n.",[1],"tag-item{color:#666;flex:1;font-size:",[0,32],";line-height:",[0,44],";padding:",[0,20]," 0;text-align:center}\n.",[1],"active{border-image:linear-gradient(135deg,#ffd000,#ffbd00) 6 round;border-style:solid;border-width:0 0 ",[0,6],";color:#222;font-weight:500}\n.",[1],"poi-album-list-view{align-content:flex-start;align-items:flex-start;display:flex;flex-wrap:wrap;justify-content:flex-start;padding-bottom:",[0,20],";padding-top:",[0,20],"}\n.",[1],"pic-view{height:",[0,223],";padding-bottom:",[0,20],";padding-left:",[0,20],";width:",[0,223],"}\n.",[1],"poi-pic{background:#f4f4f4;border:1px solid #f6f6f6;height:100%;width:100%}\n",],undefined,{path:"./mt/pages/poi/album.wxss"});
}