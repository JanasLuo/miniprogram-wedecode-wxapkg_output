$gwx61_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_67 || [];
function gz$gwx61_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([[7],[3,'show']])
Z([3,'bottom'])
Z([1,99])
Z([3,'redeem-gifts-popup'])
Z([3,'redeem-gifts-popup__header'])
Z([3,'redeem-gifts-popup__title'])
Z([3,'可兑换赠品明细'])
Z(z[0])
Z([3,'redeem-gifts-popup__close'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/price-detail-popup-close.3fa294.png'])
Z([3,'redeem-gifts-popup__body'])
Z([3,'giftCouponIndex'])
Z([3,'giftCoupon'])
Z([[7],[3,'list']])
Z(z[12])
Z([3,'redeem-gifts-popup__coupon'])
Z([3,'redeem-gifts-popup__coupon-header'])
Z([3,'redeem-gifts-popup__coupon-title'])
Z([[8],'wxParseData',[[6],[[7],[3,'giftCoupon']],[3,'title']]])
Z([3,'wxParse'])
Z([3,'redeem-gifts-popup__coupon-desc'])
Z([a,[[6],[[7],[3,'giftCoupon']],[3,'desc']]])
Z([[2,'?:'],[[6],[[7],[3,'giftCoupon']],[3,'valid']],[1,''],[1,'redeem-gifts-popup__coupon-body--invalid']])
Z([[6],[[7],[3,'giftCoupon']],[3,'items']])
Z([3,'skuId'])
Z([3,'handleSkuSelect'])
Z([[7],[3,'item']])
Z([[7],[3,'giftCouponIndex']])
Z(z[27])
Z([3,'redeem-gifts-popup__footer'])
Z([3,'handleConfirm'])
Z([3,'redeem-gifts-popup__confirm-btn'])
Z([3,'确定'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_67=true;
var x=['./maicai/componentsAsync/redeemGiftsPopup/index.wxml','../../lib/wxParse/wxParse.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_67_1()
var oXUB=e_[x[0]].i
_ai(oXUB,x[1],e_,x[0],1,1)
var lYUB=_mz(z,'pop-base',['catchtouchmove',-1,'isFullScreen',-1,'bind:maskclick',0,'show',1,'type',1,'zIndex',2],[],e,s,gg)
var aZUB=_mz(z,'view',['catchtouchmove',-1,'class',4],[],e,s,gg)
var t1UB=_n('view')
_rz(z,t1UB,'class',5,e,s,gg)
var e2UB=_n('text')
_rz(z,e2UB,'class',6,e,s,gg)
var b3UB=_oz(z,7,e,s,gg)
_(e2UB,b3UB)
_(t1UB,e2UB)
var o4UB=_mz(z,'image',['bind:tap',8,'class',1,'src',2],[],e,s,gg)
_(t1UB,o4UB)
_(aZUB,t1UB)
var x5UB=_mz(z,'scroll-view',['scrollY',-1,'class',11],[],e,s,gg)
var o6UB=_v()
_(x5UB,o6UB)
var f7UB=function(h9UB,c8UB,o0UB,gg){
var oBVB=_n('view')
_rz(z,oBVB,'class',16,h9UB,c8UB,gg)
var lCVB=_n('view')
_rz(z,lCVB,'class',17,h9UB,c8UB,gg)
var aDVB=_n('view')
_rz(z,aDVB,'class',18,h9UB,c8UB,gg)
var tEVB=_v()
_(aDVB,tEVB)
var eFVB=_oz(z,20,h9UB,c8UB,gg)
var bGVB=_gd(x[0],eFVB,e_,d_)
if(bGVB){
var oHVB=_1z(z,19,h9UB,c8UB,gg) || {}
var cur_globalf=gg.f
tEVB.wxXCkey=3
bGVB(oHVB,oHVB,tEVB,gg)
gg.f=cur_globalf
}
else _w(eFVB,x[0],1,831)
_(lCVB,aDVB)
var xIVB=_n('view')
_rz(z,xIVB,'class',21,h9UB,c8UB,gg)
var oJVB=_oz(z,22,h9UB,c8UB,gg)
_(xIVB,oJVB)
_(lCVB,xIVB)
_(oBVB,lCVB)
var fKVB=_n('view')
_rz(z,fKVB,'class',23,h9UB,c8UB,gg)
var cLVB=_v()
_(fKVB,cLVB)
var hMVB=function(cOVB,oNVB,oPVB,gg){
var aRVB=_mz(z,'cart-sku-item',['bind:skuSelect',26,'data',1,'data-index',2,'data-item',3],[],cOVB,oNVB,gg)
_(oPVB,aRVB)
return oPVB
}
cLVB.wxXCkey=4
_2z(z,24,hMVB,h9UB,c8UB,gg,cLVB,'item','index','skuId')
_(oBVB,fKVB)
_(o0UB,oBVB)
return o0UB
}
o6UB.wxXCkey=4
_2z(z,14,f7UB,e,s,gg,o6UB,'giftCoupon','giftCouponIndex','giftCouponIndex')
_(aZUB,x5UB)
var tSVB=_n('view')
_rz(z,tSVB,'class',30,e,s,gg)
var eTVB=_mz(z,'view',['bind:tap',31,'class',1],[],e,s,gg)
var bUVB=_oz(z,33,e,s,gg)
_(eTVB,bUVB)
_(tSVB,eTVB)
_(aZUB,tSVB)
_(lYUB,aZUB)
_(r,lYUB)
oXUB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/componentsAsync/redeemGiftsPopup/index.wxml'] = [$gwx61_XC_67, './maicai/componentsAsync/redeemGiftsPopup/index.wxml'];else __wxAppCode__['maicai/componentsAsync/redeemGiftsPopup/index.wxml'] = $gwx61_XC_67( './maicai/componentsAsync/redeemGiftsPopup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/componentsAsync/redeemGiftsPopup/index.wxss'] = setCssToHead([".",[1],"redeem-gifts-popup{background-color:#f5f5f7;border-radius:",[0,24]," ",[0,24]," 0 0;display:flex;flex-direction:column;overflow:hidden}\n.",[1],"redeem-gifts-popup__header{align-items:center;display:flex;flex-shrink:0;height:",[0,110],";justify-content:center;position:relative}\n.",[1],"redeem-gifts-popup__title{font-weight:700}\n.",[1],"redeem-gifts-popup__close{height:",[0,24],";padding:",[0,12],";position:absolute;right:",[0,18],";top:",[0,32],";width:",[0,24],"}\n.",[1],"redeem-gifts-popup__body{flex:0;height:",[0,780],";overflow:hidden}\n.",[1],"redeem-gifts-popup__coupon{background-color:#fff;border-radius:",[0,18],";margin:0 ",[0,24]," ",[0,20],";overflow:hidden}\n.",[1],"redeem-gifts-popup__coupon-header{background-image:linear-gradient(-90deg,#fafff5,#f2ffe6);padding:",[0,15]," ",[0,20],"}\n.",[1],"redeem-gifts-popup__coupon-desc,.",[1],"redeem-gifts-popup__coupon-title{color:#179938;font-size:",[0,24],"}\n.",[1],"redeem-gifts-popup__coupon-title .",[1],"wxParse-inline{display:inline}\n.",[1],"redeem-gifts-popup__coupon-desc{padding-top:",[0,4],"}\n.",[1],"redeem-gifts-popup__coupon-body--invalid{opacity:.6}\n.",[1],"redeem-gifts-popup__footer{align-items:center;background-color:#fff;display:flex;flex-shrink:0;height:",[0,110],";justify-content:center;padding:0 ",[0,24],";position:relative}\n.",[1],"redeem-gifts-popup__confirm-btn{align-items:center;background-image:linear-gradient(-45deg,#14c732,#49d12e);border-radius:",[0,40],";color:#fff;display:flex;font-size:",[0,32],";height:",[0,80],";justify-content:center;width:100%}\n",],undefined,{path:"./maicai/componentsAsync/redeemGiftsPopup/index.wxss"});
}