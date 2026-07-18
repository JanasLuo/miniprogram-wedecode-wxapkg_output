$gwx78_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_28 || [];
function gz$gwx78_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'imageList']],[3,'length']])
Z([3,'imageContainer'])
Z([3,'foldImageContainer'])
Z([a,[3,'max-height: '],[[2,'?:'],[[7],[3,'imageContainerHeight']],[[2,'+'],[[7],[3,'imageContainerHeight']],[1,'rpx']],[1,'auto']]])
Z([[7],[3,'showImageList']])
Z([[7],[3,'index']])
Z([3,'imageItemContainer'])
Z([[6],[[7],[3,'item']],[3,'height']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([[6],[[7],[3,'item']],[3,'width']])
Z([[7],[3,'showFoldBtn']])
Z([3,'showAllImage'])
Z([3,'linearGradientContainer'])
Z([3,'showAllImageIconContainer'])
Z([3,'查看全部'])
Z([[2,'?:'],[[7],[3,'isCareFont']],[1,'showAllImageBigIcon'],[1,'showAllImageIcon']])
Z([3,'https://p0.meituan.net/ingee/b27efe2f6c92466777d47e3ef0726752442.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_28=true;
var x=['./ticket/components/native-com/fold-image-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_28_1()
var eRR=_v()
_(r,eRR)
if(_oz(z,0,e,s,gg)){eRR.wxVkey=1
var bSR=_n('view')
_rz(z,bSR,'class',1,e,s,gg)
var xUR=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var oVR=_v()
_(xUR,oVR)
var fWR=function(hYR,cXR,oZR,gg){
var o2R=_n('view')
_rz(z,o2R,'class',6,hYR,cXR,gg)
var l3R=_mz(z,'image-load',['height',7,'imageUrl',1,'width',2],[],hYR,cXR,gg)
_(o2R,l3R)
_(oZR,o2R)
return oZR
}
oVR.wxXCkey=4
_2z(z,4,fWR,e,s,gg,oVR,'item','index','{{index}}')
_(bSR,xUR)
var oTR=_v()
_(bSR,oTR)
if(_oz(z,10,e,s,gg)){oTR.wxVkey=1
var a4R=_n('view')
_rz(z,a4R,'bindtap',11,e,s,gg)
var t5R=_n('view')
_rz(z,t5R,'class',12,e,s,gg)
_(a4R,t5R)
var e6R=_n('view')
_rz(z,e6R,'class',13,e,s,gg)
var b7R=_n('text')
var o8R=_oz(z,14,e,s,gg)
_(b7R,o8R)
_(e6R,b7R)
var x9R=_mz(z,'image',['class',15,'src',1],[],e,s,gg)
_(e6R,x9R)
_(a4R,e6R)
_(oTR,a4R)
}
oTR.wxXCkey=1
oTR.wxXCkey=3
_(eRR,bSR)
}
eRR.wxXCkey=1
eRR.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/fold-image-list/index.wxml'] = [$gwx78_XC_28, './ticket/components/native-com/fold-image-list/index.wxml'];else __wxAppCode__['ticket/components/native-com/fold-image-list/index.wxml'] = $gwx78_XC_28( './ticket/components/native-com/fold-image-list/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['ticket/components/native-com/fold-image-list/index.wxss'] = setCssToHead([".",[1],"imageContainer{display:flex;flex-direction:column;flex-grow:1;flex-shrink:1;position:relative}\n.",[1],"imageItemContainer{margin-bottom:",[0,12],"}\n.",[1],"foldImageContainer{overflow:hidden}\n.",[1],"linearGradientContainer{background:linear-gradient(180deg,hsla(0,0%,100%,0),#fff);bottom:",[0,130],";height:",[0,130],";left:0;margin-bottom:",[0,-130],";position:relative;right:0}\n.",[1],"showAllImageIconContainer{align-items:center;display:flex;flex-shrink:1;justify-content:center}\n.",[1],"showAllImageIcon{height:",[0,24],";width:",[0,24],"}\n.",[1],"showAllImageBigIcon{height:",[0,36],";width:",[0,36],"}\n",],undefined,{path:"./ticket/components/native-com/fold-image-list/index.wxss"});
}