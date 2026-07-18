$gwx29_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_24 || [];
function gz$gwx29_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'category']],[[6],[[7],[3,'category']],[3,'length']]])
Z([3,'top-category-new'])
Z([3,'top-category-tab'])
Z([[7],[3,'category']])
Z([3,'GroupName'])
Z([3,'onTabTap'])
Z([a,[3,'title '],[[2,'&&'],[[2,'==='],[[7],[3,'current']],[[7],[3,'index']]],[1,'active']]])
Z([[7],[3,'index']])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'GroupName']]])
Z([3,'top-category-view'])
Z([[7],[3,'scrollLeft']])
Z([[2,'&&'],[[6],[[7],[3,'category']],[[7],[3,'current']]],[[6],[[6],[[7],[3,'category']],[[7],[3,'current']]],[3,'PicTagItems']]])
Z([3,'tagname'])
Z([3,'onTap'])
Z([3,'item'])
Z(z[7])
Z([3,'img-wrap bg-placeholder'])
Z([3,'image'])
Z([[6],[[7],[3,'item']],[3,'image']])
Z(z[8])
Z([a,[[6],[[7],[3,'item']],[3,'tagname']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_24=true;
var x=['./pages/search/components/top-category-new/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_24_1()
var oBBB=_v()
_(r,oBBB)
if(_oz(z,0,e,s,gg)){oBBB.wxVkey=1
var fCBB=_n('view')
_rz(z,fCBB,'class',1,e,s,gg)
var cDBB=_n('view')
_rz(z,cDBB,'class',2,e,s,gg)
var hEBB=_v()
_(cDBB,hEBB)
var oFBB=function(oHBB,cGBB,lIBB,gg){
var tKBB=_mz(z,'view',['bindtap',5,'class',1,'data-index',2],[],oHBB,cGBB,gg)
var eLBB=_n('text')
_rz(z,eLBB,'class',8,oHBB,cGBB,gg)
var bMBB=_oz(z,9,oHBB,cGBB,gg)
_(eLBB,bMBB)
_(tKBB,eLBB)
_(lIBB,tKBB)
return lIBB
}
hEBB.wxXCkey=2
_2z(z,3,oFBB,e,s,gg,hEBB,'item','index','GroupName')
_(fCBB,cDBB)
var oNBB=_mz(z,'scroll-view',['enableFlex',-1,'scrollX',-1,'class',10,'scrollLeft',1],[],e,s,gg)
var xOBB=_v()
_(oNBB,xOBB)
var oPBB=function(cRBB,fQBB,hSBB,gg){
var cUBB=_mz(z,'view',['bindtap',14,'class',1,'data-index',2],[],cRBB,fQBB,gg)
var oVBB=_n('view')
_rz(z,oVBB,'class',17,cRBB,fQBB,gg)
var lWBB=_mz(z,'image',['class',18,'src',1],[],cRBB,fQBB,gg)
_(oVBB,lWBB)
_(cUBB,oVBB)
var aXBB=_n('view')
_rz(z,aXBB,'class',20,cRBB,fQBB,gg)
var tYBB=_oz(z,21,cRBB,fQBB,gg)
_(aXBB,tYBB)
_(cUBB,aXBB)
_(hSBB,cUBB)
return hSBB
}
xOBB.wxXCkey=2
_2z(z,12,oPBB,e,s,gg,xOBB,'item','index','tagname')
_(fCBB,oNBB)
_(oBBB,fCBB)
}
oBBB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/search/components/top-category-new/index.wxml'] = [$gwx29_XC_24, './pages/search/components/top-category-new/index.wxml'];else __wxAppCode__['pages/search/components/top-category-new/index.wxml'] = $gwx29_XC_24( './pages/search/components/top-category-new/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/search/components/top-category-new/index.wxss'] = setCssToHead([[2,"./pages/search/common/css/base.wxss"],".",[1],"top-category-new{background:#fff;border-radius:12px;margin:10px 0;padding:10px 0 11px}\n.",[1],"top-category-new .",[1],"top-category-tab{white-space:nowrap;-webkit-overflow-scrolling:touch;overflow:hidden;overflow-x:auto}\n.",[1],"top-category-new .",[1],"top-category-tab::-webkit-scrollbar{display:none;height:0;width:0}\n.",[1],"top-category-new .",[1],"title{display:inline-block;margin:0 11px;font-size:14px;font-family:PingFangSC;font-weight:400;color:grey}\n.",[1],"top-category-new .",[1],"title.",[1],"active{color:#1a1a1a;font-weight:600}\n.",[1],"top-category-new .",[1],"top-category-view{margin-top:6px;padding:0 5px;box-sizing:border-box;font-size:0;font-family:none;white-space:nowrap}\n.",[1],"top-category-new .",[1],"top-category-view .",[1],"item{position:relative;display:inline-block;background:#f5f5f5;border-radius:4px;margin:0 7px}\n.",[1],"top-category-new .",[1],"top-category-view .",[1],"item .",[1],"img-wrap{box-sizing:border-box;width:60px;height:60px;margin:1px 1px 0;border-radius:4px;background-color:#fff;overflow:hidden}\n.",[1],"top-category-new .",[1],"top-category-view .",[1],"item .",[1],"image{width:100%;height:100%}\n.",[1],"top-category-new .",[1],"top-category-view .",[1],"item .",[1],"text{display:block;width:56px;padding:0 2px;line-height:20px;color:#1a1a1a;text-align:center;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/search/components/top-category-new/index.wxss:1:360)",{path:"./pages/search/components/top-category-new/index.wxss"});
}