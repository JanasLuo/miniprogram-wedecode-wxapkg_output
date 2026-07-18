$gwx65_XC_133=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx65_XC_133 || [];
function gz$gwx65_XC_133_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx65_XC_133_1)return __WXML_GLOBAL__.ops_cached.$gwx65_XC_133_1
__WXML_GLOBAL__.ops_cached.$gwx65_XC_133_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showAirDropLayer']])
Z([3,'bgClick'])
Z([3,'move'])
Z([a,[3,'airdrop-mask '],[[7],[3,'couponContainerClass']],[3,'-mask '],[[2,'?:'],[[7],[3,'showHideAnimate']],[1,'airdrop-animate-hide'],[1,'']]])
Z([a,[3,'airdrop-container '],[[2,'||'],[[7],[3,'couponContainerClass']],[1,'airdrop-animate-show']]])
Z([a,[3,'padding-top: '],[[7],[3,'paddingTop']],[3,'px; padding-bottom: '],[[7],[3,'paddingBottom']],[3,'rpx; height: calc(100vh - '],[[7],[3,'paddingTop']],[3,'px - '],[[7],[3,'paddingBottom']],[3,'rpx);']])
Z([[7],[3,'showTianjiangCoupon']])
Z([[7],[3,'airdropCouponData']])
Z([3,'onClickAirdropLogin'])
Z([3,'showCloseAnimation'])
Z([[7],[3,'containerHeight']])
Z([[7],[3,'env']])
Z([3,'coupon'])
Z([[7],[3,'lch']])
Z([[7],[3,'userId']])
Z([[7],[3,'uuid']])
Z([[7],[3,'showTianjiangLayer']])
Z([[7],[3,'airdropLayerData']])
Z(z[9])
Z(z[10])
Z([3,'layer'])
Z([[7],[3,'airdropPopupData']])
})(__WXML_GLOBAL__.ops_cached.$gwx65_XC_133_1);return __WXML_GLOBAL__.ops_cached.$gwx65_XC_133_1
}
__WXML_GLOBAL__.ops_set.$gwx65_XC_133=z;
__WXML_GLOBAL__.ops_init.$gwx65_XC_133=true;
var x=['./waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx65_XC_133_1()
var lACB=_v()
_(r,lACB)
if(_oz(z,0,e,s,gg)){lACB.wxVkey=1
var aBCB=_mz(z,'view',['bind:tap',1,'catch:touchmove',1,'class',2],[],e,s,gg)
var tCCB=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var eDCB=_v()
_(tCCB,eDCB)
if(_oz(z,6,e,s,gg)){eDCB.wxVkey=1
var oFCB=_mz(z,'airdrop-coupon',['airdropCouponData',7,'bind:airdropLogin',1,'bind:closeLayer',2,'containerHeight',3,'env',4,'id',5,'lch',6,'userId',7,'uuid',8],[],e,s,gg)
_(eDCB,oFCB)
}
var bECB=_v()
_(tCCB,bECB)
if(_oz(z,16,e,s,gg)){bECB.wxVkey=1
var xGCB=_mz(z,'airdrop-layer',['airdropLayerData',17,'bind:closeLayer',1,'containerHeight',2,'id',3],[],e,s,gg)
_(bECB,xGCB)
}
eDCB.wxXCkey=1
eDCB.wxXCkey=3
bECB.wxXCkey=1
bECB.wxXCkey=3
_(aBCB,tCCB)
_(lACB,aBCB)
}
var oHCB=_n('airdrop-popup')
_rz(z,oHCB,'airdropPopupData',21,e,s,gg)
var fICB=_n('airdrop-popup')
_(oHCB,fICB)
_(r,oHCB)
lACB.wxXCkey=1
lACB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx65_XC_133";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx65_XC_133();	if (__vd_version_info__.delayedGwx) __wxAppCode__['waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxml'] = [$gwx65_XC_133, './waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxml'];else __wxAppCode__['waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxml'] = $gwx65_XC_133( './waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxss'] = setCssToHead([".",[1],"airdrop-container{position:relative;width:100vw}\n.",[1],"airdrop-mask{-webkit-animation:fadeIn .5s;animation:fadeIn .5s;background:rgba(0,0,0,.8);bottom:0;left:0;position:fixed;right:0;top:0;z-index:1000}\n@-webkit-keyframes fadeIn{0%{opacity:0}\nto{opacity:1}\n}@keyframes fadeIn{0%{opacity:0}\nto{opacity:1}\n}.",[1],"airdrop-animate-show{-webkit-animation:showScaleLayer .5s;animation:showScaleLayer .5s}\n.",[1],"airdrop-animate-hide{-webkit-animation:hideScaleLayer .5s forwards;animation:hideScaleLayer .5s forwards}\n@-webkit-keyframes showScaleLayer{0%{-webkit-transform:scale(0);transform:scale(0)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@keyframes showScaleLayer{0%{-webkit-transform:scale(0);transform:scale(0)}\nto{-webkit-transform:scale(1);transform:scale(1)}\n}@-webkit-keyframes hideScaleLayer{0%{-webkit-transform:scale(1);transform:scale(1)}\nto{-webkit-transform:scale(0);transform:scale(0)}\n}@keyframes hideScaleLayer{0%{-webkit-transform:scale(1);transform:scale(1)}\nto{-webkit-transform:scale(0);transform:scale(0)}\n}",],undefined,{path:"./waimai-mt/pages/index/components/airdrop-container/airdrop-container.wxss"});
}