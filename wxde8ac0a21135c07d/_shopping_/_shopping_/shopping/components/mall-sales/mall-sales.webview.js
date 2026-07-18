$gwx24_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx24_XC_8 || [];
function gz$gwx24_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModule']])
Z([3,'mall-sales-container'])
Z([3,'goToUrl'])
Z([3,'headline-container'])
Z([[7],[3,'moreJumpUrl']])
Z([3,'head-title'])
Z([3,'超值优惠'])
Z([[7],[3,'showMore']])
Z([3,'more'])
Z([a,[[7],[3,'moreText']]])
Z([[2,'<'],[[6],[[7],[3,'discountList']],[3,'length']],[1,3]])
Z([3,'mall-sales-main'])
Z([3,'idx'])
Z([[7],[3,'discountList']])
Z([[7],[3,'discountId']])
Z([[7],[3,'item']])
Z([3,'mall-sales-list'])
Z(z[12])
Z(z[13])
Z(z[14])
Z([3,'sales-item-container'])
Z(z[15])
Z([[7],[3,'idx']])
Z([a,[3,'sales-title '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'shopName']],[1,'one-line'],[1,'']]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,7]],[[6],[[6],[[7],[3,'item']],[3,'groupDiscountDetail']],[3,'recTitle']],[[6],[[7],[3,'item']],[3,'discountName']]]])
Z([[6],[[7],[3,'item']],[3,'shopName']])
Z([3,'sales-poi-container'])
Z([3,'poi-image'])
Z([3,'text'])
Z([a,[[6],[[7],[3,'item']],[3,'shopName']]])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx24_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx24_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx24_XC_8=true;
var x=['./shopping/components/mall-sales/mall-sales.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx24_XC_8_1()
var o2L=_v()
_(r,o2L)
if(_oz(z,0,e,s,gg)){o2L.wxVkey=1
var f3L=_n('view')
_rz(z,f3L,'class',1,e,s,gg)
var h5L=_mz(z,'view',['bindtap',2,'class',1,'data-url',2],[],e,s,gg)
var c7L=_n('view')
_rz(z,c7L,'class',5,e,s,gg)
var o8L=_oz(z,6,e,s,gg)
_(c7L,o8L)
_(h5L,c7L)
var o6L=_v()
_(h5L,o6L)
if(_oz(z,7,e,s,gg)){o6L.wxVkey=1
var l9L=_n('view')
_rz(z,l9L,'class',8,e,s,gg)
var a0L=_oz(z,9,e,s,gg)
_(l9L,a0L)
_(o6L,l9L)
}
o6L.wxXCkey=1
_(f3L,h5L)
var c4L=_v()
_(f3L,c4L)
if(_oz(z,10,e,s,gg)){c4L.wxVkey=1
var tAM=_n('view')
_rz(z,tAM,'class',11,e,s,gg)
var eBM=_v()
_(tAM,eBM)
var bCM=function(xEM,oDM,oFM,gg){
var cHM=_n('mall-sales-single-item')
_rz(z,cHM,'discount',15,xEM,oDM,gg)
_(oFM,cHM)
return oFM
}
eBM.wxXCkey=4
_2z(z,13,bCM,e,s,gg,eBM,'item','idx','{{ discountId }}')
_(c4L,tAM)
}
else{c4L.wxVkey=2
var hIM=_n('view')
_rz(z,hIM,'class',16,e,s,gg)
var oJM=_v()
_(hIM,oJM)
var cKM=function(lMM,oLM,aNM,gg){
var ePM=_n('view')
_rz(z,ePM,'class',20,lMM,oLM,gg)
var oRM=_mz(z,'mall-sales-item-image',['multiple',-1,'discount',21,'idx',1],[],lMM,oLM,gg)
_(ePM,oRM)
var xSM=_n('view')
_rz(z,xSM,'class',23,lMM,oLM,gg)
var oTM=_oz(z,24,lMM,oLM,gg)
_(xSM,oTM)
_(ePM,xSM)
var bQM=_v()
_(ePM,bQM)
if(_oz(z,25,lMM,oLM,gg)){bQM.wxVkey=1
var fUM=_n('view')
_rz(z,fUM,'class',26,lMM,oLM,gg)
var cVM=_n('image')
_rz(z,cVM,'class',27,lMM,oLM,gg)
_(fUM,cVM)
var hWM=_n('text')
_rz(z,hWM,'class',28,lMM,oLM,gg)
var oXM=_oz(z,29,lMM,oLM,gg)
_(hWM,oXM)
_(fUM,hWM)
_(bQM,fUM)
}
var cYM=_mz(z,'mall-sales-item-discount',['multiple',-1,'discount',30],[],lMM,oLM,gg)
_(ePM,cYM)
bQM.wxXCkey=1
bQM.wxXCkey=3
_(aNM,ePM)
return aNM
}
oJM.wxXCkey=4
_2z(z,18,cKM,e,s,gg,oJM,'item','idx','{{ discountId }}')
_(c4L,hIM)
}
c4L.wxXCkey=1
c4L.wxXCkey=3
c4L.wxXCkey=3
_(o2L,f3L)
}
o2L.wxXCkey=1
o2L.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx24_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx24_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['shopping/components/mall-sales/mall-sales.wxml'] = [$gwx24_XC_8, './shopping/components/mall-sales/mall-sales.wxml'];else __wxAppCode__['shopping/components/mall-sales/mall-sales.wxml'] = $gwx24_XC_8( './shopping/components/mall-sales/mall-sales.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['shopping/components/mall-sales/mall-sales.wxss'] = setCssToHead([".",[1],"mall-sales-container{background:#fff;margin-top:",[0,20],"}\n.",[1],"headline-container{align-items:center;display:flex;height:",[0,96],";justify-content:space-between;padding:0 ",[0,46]," 0 ",[0,24],"}\n.",[1],"headline-container .",[1],"head-title{color:#222;font-family:PingFangSC-Medium;font-size:",[0,34],"}\n.",[1],"headline-container .",[1],"more{color:#666;font-size:",[0,24],";position:relative}\n.",[1],"headline-container .",[1],"more:after{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAwAAAAWBAMAAAAGFmApAAAAKlBMVEUAAAAXFxcRERESEhIRERESEhIUFBQREREREREREREREREREREZGRkRERGViHVFAAAADXRSTlMAFdQc29gZ3sUezrEfGOtgtQAAAEJJREFUCNdj2CHAAAJrFcHU8UtgLmcthDsdwmX2hXBNYNwwCPdqAjI39QaUggpClUA4CO3MtYpQoyEWQa1FOALqJACR/hXhrD6t+gAAAABJRU5ErkJggg\x3d\x3d);background-position:50%;background-repeat:no-repeat;background-size:cover;content:\x22\x22;height:",[0,22],";position:absolute;right:",[0,-20],";top:",[0,-4],";width:",[0,12],"}\n.",[1],"mall-sales-list{display:flex;justify-content:space-between;padding:0 ",[0,24]," ",[0,32],"}\n.",[1],"mall-sales-list .",[1],"sales-item-container{width:",[0,228],"}\n.",[1],"sales-item-container .",[1],"sales-title{-webkit-line-clamp:2;-webkit-box-orient:vertical;color:#222;display:-webkit-box;font-family:PingFangSC-Medium;font-size:",[0,24],";height:",[0,68],";margin:",[0,12]," 0 ",[0,8],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n.",[1],"sales-item-container .",[1],"sales-title.",[1],"one-line{-webkit-line-clamp:1;height:",[0,30],"}\n.",[1],"sales-item-container .",[1],"sales-poi-container{align-items:center;color:#666;display:flex;font-size:",[0,24],";margin-bottom:",[0,4],"}\n.",[1],"sales-poi-container .",[1],"poi-image{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABYAAAAWCAYAAADEtGw7AAAAAXNSR0IArs4c6QAAAERlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAA6ABAAMAAAABAAEAAKACAAQAAAABAAAAFqADAAQAAAABAAAAFgAAAAAcITNaAAABnElEQVQ4Ee2Tu0oDURCGZ87uBqtoHRD7LHtJLUQxheAjeHkE38BCxE6sfAFBBJ9AsFA0rUV2V9Y2BEGsxARMYbIZZzZuyDHaxLUQnGI5//wz37kwi8ARBHfbBLQPQEXR0wd2EHDH950jbDabMy/tTodh1vRArbM3N1ssqna36+YIlR0sYSpIEl/bLw/BTAVElTxYGoOZihP5g5nJYCxru+UisMxgauXC0iDUUoR4ouU0gbea1MT3njCV7ziHiHCm9bDgQT/2PWfxS4/rU49rJvrEE2ZmhGG8MoB+FUBZBtKF67r1RhRtVFz3NAzD2gCgJrX8dpee511mXhRF1YRwFWDQU2DWPc++ypgQx3GBiIwswWurEYYHjSCkIIr2WJtjnik58aRGasc8Q1ii0xOzKL/1+ud87ToBGjzby+yVpEACER+A4GYoYIlh8+l6+HnkgmsESoigWrDMNdu270cn4ZoFNrZ4SsZ6hssP0GaqJu0SH2T9c1p+kF+Jf/DoWf/uUzyP7vDzRcpKn4IH+kmh2uUf5HVarvQKQ1jCeAdgL6R3ztsU0QAAAABJRU5ErkJggg\x3d\x3d);background-position:50%;background-repeat:no-repeat;background-size:cover;height:",[0,24],";margin-right:",[0,6],";width:",[0,22],"}\n.",[1],"sales-poi-container .",[1],"text{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;max-width:",[0,200],";overflow:hidden;text-overflow:ellipsis;word-break:break-all}\n",],undefined,{path:"./shopping/components/mall-sales/mall-sales.wxss"});
}