$gwx29_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_64 || [];
function gz$gwx29_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[7],[3,'navList']],[[2,'>'],[[6],[[7],[3,'navList']],[3,'length']],[1,0]]],[[7],[3,'isShowNav']]])
Z([a,[3,'product-nav-container '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'tiled']],[1,'tiled'],[1,'']]])
Z([a,[3,'margin-top: '],[[2,'?:'],[[2,'==='],[[7],[3,'mode']],[1,'headless']],[[2,'+'],[[7],[3,'statusHeight']],[[7],[3,'navHeight']]],[1,0]],[3,'px']])
Z([3,'pnc__scroll'])
Z([3,'bindClickNav'])
Z([3,'pnc__scroll-inner'])
Z([[7],[3,'navList']])
Z([[7],[3,'index']])
Z([a,[3,'pnc__nav '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]],[1,'pnc__nav--active'],[1,'']]])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'selectorId']])
Z([a,[[6],[[7],[3,'item']],[3,'label']]])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_64=true;
var x=['./zhenguo/pages/product/com/nav.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_64_1()
var oB0=_v()
_(r,oB0)
if(_oz(z,0,e,s,gg)){oB0.wxVkey=1
var xC0=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oD0=_mz(z,'scroll-view',['scrollX',-1,'class',3],[],e,s,gg)
var fE0=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var cF0=_v()
_(fE0,cF0)
var hG0=function(cI0,oH0,oJ0,gg){
var aL0=_mz(z,'view',['class',8,'data-index',1,'data-selector-id',2],[],cI0,oH0,gg)
var tM0=_oz(z,11,cI0,oH0,gg)
_(aL0,tM0)
_(oJ0,aL0)
return oJ0
}
cF0.wxXCkey=2
_2z(z,6,hG0,e,s,gg,cF0,'item','index','{{index}}')
_(oD0,fE0)
_(xC0,oD0)
_(oB0,xC0)
}
oB0.wxXCkey=1
oB0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['zhenguo/pages/product/com/nav.wxml'] = [$gwx29_XC_64, './zhenguo/pages/product/com/nav.wxml'];else __wxAppCode__['zhenguo/pages/product/com/nav.wxml'] = $gwx29_XC_64( './zhenguo/pages/product/com/nav.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['zhenguo/pages/product/com/nav.wxss'] = setCssToHead([".",[1],"product-nav-container{height:",[0,112],";left:0;position:fixed;right:0;top:0;z-index:998}\n.",[1],"product-nav-container.",[1],"tiled{left:auto;position:static;right:auto;top:auto}\n.",[1],"pnc__scroll{height:100%;white-space:nowrap;width:100%}\n.",[1],"pnc__scroll-inner{align-items:center;color:#666;display:flex;font-size:32px;font-weight:400;line-height:32px;margin-top:15px}\n.",[1],"pnc__nav{color:#7d7e80;flex:1;font-size:",[0,32],";height:100%;line-height:",[0,32],";text-align:center}\n.",[1],"pnc__nav.",[1],"pnc__nav--active{color:#222;font-size:",[0,32],";font-weight:600;line-height:",[0,32],";position:relative}\n.",[1],"pnc__nav.",[1],"pnc__nav--active::after{background:#ffd100;border-radius:",[0,12],";bottom:",[0,-12],";content:\x22 \x22;height:",[0,8],";left:0;margin:auto;position:absolute;right:0;width:",[0,48],"}\n",],undefined,{path:"./zhenguo/pages/product/com/nav.wxss"});
}