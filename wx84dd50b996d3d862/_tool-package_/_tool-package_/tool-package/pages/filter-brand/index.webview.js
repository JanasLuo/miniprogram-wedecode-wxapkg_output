$gwx10_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_24 || [];
function gz$gwx10_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'reloadData'])
Z([[7],[3,'networkAwait']])
Z([[7],[3,'networkFailed']])
Z([3,'parent'])
Z([[2,'||'],[[7],[3,'networkAwait']],[[7],[3,'networkFailed']]])
Z([3,'parent__top'])
Z([[2,'=='],[[6],[[7],[3,'selectedBrand']],[3,'length']],[1,0]])
Z([3,'clearAllItem'])
Z([3,'clearBrandItem'])
Z([[7],[3,'selectedBrand']])
Z([a,[3,'cnt '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'padding66'],[1,'']]])
Z(z[4])
Z([3,'onScroll'])
Z([3,'cnt__scroll'])
Z([[7],[3,'intoView']])
Z([1,true])
Z([3,'pindex'])
Z([[7],[3,'list']])
Z([3,'firstletter'])
Z([3,'cnt__classname letter__item'])
Z([[6],[[7],[3,'item']],[3,'firstletter']])
Z([a,[[6],[[7],[3,'item']],[3,'firstletter']]])
Z([3,'cindex'])
Z([3,'brand'])
Z([[6],[[7],[3,'item']],[3,'branditems']])
Z([3,'id'])
Z([3,'checkBrand'])
Z([3,'cnt__classinfo'])
Z([[7],[3,'cindex']])
Z([[6],[[7],[3,'brand']],[3,'id']])
Z([[7],[3,'pindex']])
Z([[6],[[7],[3,'brand']],[3,'checked']])
Z([3,'radio'])
Z([3,'#3d72ff'])
Z([3,'cnt__classinfo__img'])
Z([3,'aspectFill'])
Z([[6],[[7],[3,'brand']],[3,'logo']])
Z([a,[3,'cnt__classinfo__text cnt__classinfo__text--'],z[31]])
Z([a,[[6],[[7],[3,'brand']],[3,'name']]])
Z([3,'intoViewEnd'])
Z([3,'intoViewStart'])
Z(z[40])
Z([3,'anchor-bar__wrp wx-flex'])
Z([3,'anchor-bar wx-flex__item'])
Z([3,'anchor-list'])
Z([3,'alpha'])
Z([[7],[3,'alphabet']])
Z([3,'index'])
Z([a,[3,'anchor-item '],[[2,'?:'],[[2,'=='],[[7],[3,'current']],[[7],[3,'alpha']]],[[2,'?:'],[[7],[3,'touching']],[1,'selected tapped'],[1,'selected']],[1,'']]])
Z([[7],[3,'alpha']])
Z([3,'anchor-item__inner'])
Z([a,[[7],[3,'alpha']]])
Z([3,'anchor-item__pop'])
Z([a,z[51][1]])
Z([3,'parent__footer'])
Z([3,'clickConfirm'])
Z([3,'submit__but'])
Z([3,'确认选择'])
Z([3,'privacySetting'])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_24=true;
var x=['./tool-package/pages/filter-brand/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_24_1()
var cQ2=_mz(z,'pageLoading',['bind:reload',0,'networkAwait',1,'networkFailed',1],[],e,s,gg)
_(r,cQ2)
var oR2=_mz(z,'view',['class',3,'hidden',1],[],e,s,gg)
var lS2=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var aT2=_mz(z,'page-top',['bind:clearAll',7,'bind:clearItem',1,'selectedFilter',2],[],e,s,gg)
_(lS2,aT2)
_(oR2,lS2)
var tU2=_mz(z,'view',['class',10,'hidden',1],[],e,s,gg)
var eV2=_mz(z,'scroll-view',['bindscroll',12,'class',1,'scrollIntoView',2,'scrollY',3],[],e,s,gg)
var bW2=_v()
_(eV2,bW2)
var oX2=function(oZ2,xY2,f12,gg){
var h32=_mz(z,'view',['class',19,'id',1],[],oZ2,xY2,gg)
var o42=_oz(z,21,oZ2,xY2,gg)
_(h32,o42)
_(f12,h32)
var c52=_v()
_(f12,c52)
var o62=function(a82,l72,t92,gg){
var bA3=_mz(z,'view',['bindtap',26,'class',1,'data-cindex',2,'data-id',3,'data-pindex',4],[],a82,l72,gg)
var oB3=_mz(z,'radio',['checked',31,'class',1,'color',2],[],a82,l72,gg)
_(bA3,oB3)
var xC3=_mz(z,'image',['class',34,'mode',1,'src',2],[],a82,l72,gg)
_(bA3,xC3)
var oD3=_n('view')
_rz(z,oD3,'class',37,a82,l72,gg)
var fE3=_oz(z,38,a82,l72,gg)
_(oD3,fE3)
_(bA3,oD3)
_(t92,bA3)
return t92
}
c52.wxXCkey=2
_2z(z,24,o62,oZ2,xY2,gg,c52,'brand','cindex','id')
return f12
}
bW2.wxXCkey=2
_2z(z,17,oX2,e,s,gg,bW2,'item','pindex','firstletter')
_(tU2,eV2)
_(oR2,tU2)
var cF3=_mz(z,'view',['catchtouchend',39,'catchtouchmove',1,'catchtouchstart',2,'class',3],[],e,s,gg)
var hG3=_n('view')
_rz(z,hG3,'class',43,e,s,gg)
var oH3=_n('view')
_rz(z,oH3,'class',44,e,s,gg)
var cI3=_v()
_(oH3,cI3)
var oJ3=function(aL3,lK3,tM3,gg){
var bO3=_mz(z,'view',['class',48,'data-alpha',1],[],aL3,lK3,gg)
var oP3=_n('view')
_rz(z,oP3,'class',50,aL3,lK3,gg)
var xQ3=_oz(z,51,aL3,lK3,gg)
_(oP3,xQ3)
_(bO3,oP3)
var oR3=_n('view')
_rz(z,oR3,'class',52,aL3,lK3,gg)
var fS3=_oz(z,53,aL3,lK3,gg)
_(oR3,fS3)
_(bO3,oR3)
_(tM3,bO3)
return tM3
}
cI3.wxXCkey=2
_2z(z,46,oJ3,e,s,gg,cI3,'alpha','index','index')
_(hG3,oH3)
_(cF3,hG3)
_(oR2,cF3)
var cT3=_n('view')
_rz(z,cT3,'class',54,e,s,gg)
var hU3=_mz(z,'view',['bindtap',55,'class',1],[],e,s,gg)
var oV3=_oz(z,57,e,s,gg)
_(hU3,oV3)
_(cT3,hU3)
_(oR2,cT3)
_(r,oR2)
var cW3=_n('app-privacy-setting')
_rz(z,cW3,'id',58,e,s,gg)
_(r,cW3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/filter-brand/index.wxml'] = [$gwx10_XC_24, './tool-package/pages/filter-brand/index.wxml'];else __wxAppCode__['tool-package/pages/filter-brand/index.wxml'] = $gwx10_XC_24( './tool-package/pages/filter-brand/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['tool-package/pages/filter-brand/index.wxss'] = setCssToHead([".",[1],"parent{background:#fff;-webkit-flex-flow:column;flex-flow:column;height:100vh;-webkit-justify-content:space-between;justify-content:space-between;overflow:hidden;width:100%}\n.",[1],"parent,.",[1],"wx-flex{display:-webkit-flex;display:flex}\n.",[1],"wx-flex{-webkit-align-items:center;align-items:center}\n.",[1],"wx-flex__item{-webkit-flex:1;flex:1}\n.",[1],"anchor-bar__wrp{bottom:0;color:#7e8da6;position:fixed;right:0;top:0;width:",[0,50],";z-index:500}\n.",[1],"anchor-item{font-size:0;position:relative;text-align:center}\n.",[1],"anchor-item__inner{border-radius:50%;display:inline-block;font-size:",[0,20],";height:",[0,30],";line-height:",[0,30],";margin:",[0,2]," auto;width:",[0,30],"}\n.",[1],"tapped .",[1],"anchor-item__pop{display:block}\n.",[1],"anchor-item__pop{background-color:#c9c9c9;border-radius:50%;color:#fff;display:none;font-size:",[0,64],";height:",[0,100],";line-height:",[0,100],";right:",[0,80],";width:",[0,100],"}\n.",[1],"anchor-item__pop,.",[1],"anchor-item__pop:after{position:absolute;top:50%;-webkit-transform:translateY(-50%);transform:translateY(-50%)}\n.",[1],"anchor-item__pop:after{border:",[0,40]," solid transparent;border-left-color:#c9c9c9;content:\x22\x22;display:block;height:0;left:",[0,80],";width:0}\n.",[1],"anchor-item.",[1],"selected .",[1],"anchor-item__inner{background-color:#3c78ff;color:#fff}\n.",[1],"parent__top{background-color:#f7f8fc;height:",[0,80],"}\n.",[1],"radio{margin-right:",[0,48],"}\n.",[1],"cnt{-webkit-flex:1;flex:1;overflow-y:scroll;width:100vw}\n.",[1],"padding66{padding-bottom:",[0,65],"}\n.",[1],"cnt__scroll{height:100%;width:100%}\n.",[1],"cnt__classname{color:#828ca0;font-family:PingFangSC-Medium,sans-serif;font-size:",[0,24],";height:",[0,64],";line-height:",[0,64],";padding:0 ",[0,32],"}\n.",[1],"cnt__classinfo{-webkit-align-items:center;align-items:center;box-sizing:border-box;display:-webkit-flex;display:flex;height:",[0,120],";padding:0 ",[0,32],"}\n.",[1],"cnt__classinfo__img{height:",[0,80],";width:",[0,80],"}\n.",[1],"cnt__classinfo__text{-webkit-align-items:center;align-items:center;color:#333;display:-webkit-flex;display:flex;-webkit-flex:1;flex:1;font-family:PingFangSC-Regular,sans-serif;font-size:",[0,34],";padding-left:",[0,30],"}\n.",[1],"cnt__classinfo__text--true{color:#3d72ff}\n.",[1],"parent__footer{background-color:#fff;box-sizing:border-box;-webkit-flex-shrink:0;flex-shrink:0;height:",[0,184],";padding:",[0,16]," ",[0,32]," 0}\n.",[1],"submit__but{background-color:#3d72ff;border-radius:",[0,8],";color:#fff;font-family:PingFangSC-Regular,sans-serif;font-size:",[0,32],";height:",[0,92],";line-height:",[0,92],";text-align:center;width:100%}\n",],undefined,{path:"./tool-package/pages/filter-brand/index.wxss"});
}