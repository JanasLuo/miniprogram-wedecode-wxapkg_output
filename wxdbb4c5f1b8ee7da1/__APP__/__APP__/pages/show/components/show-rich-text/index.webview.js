$gwx_XC_119=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_119 || [];
function gz$gwx_XC_119_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_119_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'new_detail_show_detail'])
Z([a,[3,'title '],[[2,'?:'],[[7],[3,'isCategory']],[1,'category'],[1,'']]])
Z([3,'title-text'])
Z([a,[[7],[3,'title']]])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isRichTextSupported']]],[[7],[3,'isShow']]])
Z([3,'content'])
Z([[7],[3,'showDetail']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'style']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
Z([3,'bindImgLoaded'])
Z(z[7])
Z([1,true])
Z([3,'scaleToFill'])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([a,[3,'width: '],[[2,'||'],[[6],[[7],[3,'item']],[3,'w']],[1,720]],[3,'rpx; height: '],[[2,'||'],[[6],[[7],[3,'item']],[3,'h']],[1,500]],[3,'rpx']])
Z([[7],[3,'isRichTextSupported']])
Z(z[5])
Z([3,'content-rich-text'])
Z([[7],[3,'richNode']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_119_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_119_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_119=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_119=true;
var x=['./pages/show/components/show-rich-text/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_119_1()
var h9SD=_n('view')
_rz(z,h9SD,'class',0,e,s,gg)
var oBTD=_n('view')
_rz(z,oBTD,'class',1,e,s,gg)
var lCTD=_n('text')
_rz(z,lCTD,'class',2,e,s,gg)
var aDTD=_oz(z,3,e,s,gg)
_(lCTD,aDTD)
_(oBTD,lCTD)
_(h9SD,oBTD)
var o0SD=_v()
_(h9SD,o0SD)
if(_oz(z,4,e,s,gg)){o0SD.wxVkey=1
var tETD=_n('view')
_rz(z,tETD,'class',5,e,s,gg)
var eFTD=_v()
_(tETD,eFTD)
var bGTD=function(xITD,oHTD,oJTD,gg){
var cLTD=_n('view')
_rz(z,cLTD,'style',8,xITD,oHTD,gg)
var hMTD=_v()
_(cLTD,hMTD)
if(_oz(z,9,xITD,oHTD,gg)){hMTD.wxVkey=1
var cOTD=_n('text')
var oPTD=_oz(z,10,xITD,oHTD,gg)
_(cOTD,oPTD)
_(hMTD,cOTD)
}
var oNTD=_v()
_(cLTD,oNTD)
if(_oz(z,11,xITD,oHTD,gg)){oNTD.wxVkey=1
var lQTD=_mz(z,'image',['bindload',12,'data-index',1,'lazyLoad',2,'mode',3,'src',4,'style',5],[],xITD,oHTD,gg)
_(oNTD,lQTD)
}
hMTD.wxXCkey=1
oNTD.wxXCkey=1
_(oJTD,cLTD)
return oJTD
}
eFTD.wxXCkey=2
_2z(z,6,bGTD,e,s,gg,eFTD,'item','index','{{ index }}')
_(o0SD,tETD)
}
var cATD=_v()
_(h9SD,cATD)
if(_oz(z,18,e,s,gg)){cATD.wxVkey=1
var aRTD=_n('view')
_rz(z,aRTD,'class',19,e,s,gg)
var tSTD=_n('view')
_rz(z,tSTD,'class',20,e,s,gg)
var eTTD=_n('rich-text')
_rz(z,eTTD,'nodes',21,e,s,gg)
_(tSTD,eTTD)
_(aRTD,tSTD)
_(cATD,aRTD)
}
o0SD.wxXCkey=1
cATD.wxXCkey=1
_(r,h9SD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_119";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_119();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/show-rich-text/index.wxml'] = [$gwx_XC_119, './pages/show/components/show-rich-text/index.wxml'];else __wxAppCode__['pages/show/components/show-rich-text/index.wxml'] = $gwx_XC_119( './pages/show/components/show-rich-text/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/show-rich-text/index.wxss'] = setCssToHead([".",[1],"new_detail_show_detail{background:#fff;border-bottom:none;border-top:none;box-sizing:border-box;color:#333;line-height:1.8}\n.",[1],"new_detail_show_detail .",[1],"title{-webkit-align-items:center;align-items:center;border:0;box-sizing:border-box;clear:both;color:#333;display:-webkit-flex;display:flex;font-size:",[0,30],";font-weight:700;-webkit-justify-content:space-between;justify-content:space-between;padding:",[0,26]," ",[0,30]," 0}\n.",[1],"new_detail_show_detail .",[1],"title.",[1],"category{padding-top:",[0,20],"}\n.",[1],"new_detail_show_detail .",[1],"title.",[1],"category .",[1],"title-text{color:#222;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600}\n.",[1],"new_detail_show_detail .",[1],"title-text{color:#333;font-size:",[0,34],";font-weight:700}\n.",[1],"new_detail_show_detail .",[1],"content{color:#666;display:block;font-size:",[0,28],";padding:",[0,20]," ",[0,30],"}\n.",[1],"new_detail_show_detail .",[1],"content wx-image{display:block;margin:0 auto;max-width:100%}\n.",[1],"new_detail_show_detail .",[1],"content-rich-text{line-height:1.8;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/components/show-rich-text/index.wxss:1:802)",{path:"./pages/show/components/show-rich-text/index.wxss"});
}