$gwx61_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx61_XC_27 || [];
function gz$gwx61_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx61_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx61_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx61_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleClose'])
Z([[7],[3,'show']])
Z([3,'bottom'])
Z([1,99])
Z([3,'gift-sku-popup'])
Z([3,'gift-sku-popup__header'])
Z([3,'gift-sku-popup__title'])
Z([3,'返券明细'])
Z(z[0])
Z([3,'gift-sku-popup__close'])
Z([3,'https://s3plus-img.meituan.net/v1/mss_f20b28c4592e489eafafa4a68cf5feea/cdn/wx/images/cdn/price-detail-popup-close.3fa294.png'])
Z([3,'gift-sku-popup__body'])
Z([[7],[3,'couponList']])
Z([3,'couponCode'])
Z([[7],[3,'item']])
Z([3,'list'])
Z([3,'gift-sku-popup__footer'])
Z([3,'handleConfirm'])
Z([3,'gift-sku-popup__confirm-btn'])
Z([3,'知道了'])
})(__WXML_GLOBAL__.ops_cached.$gwx61_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx61_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx61_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx61_XC_27=true;
var x=['./maicai/components/giftCouponPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx61_XC_27_1()
var aLV=_mz(z,'pop-base',['catchtouchmove',-1,'isFullScreen',-1,'bind:maskclick',0,'show',1,'type',1,'zIndex',2],[],e,s,gg)
var tMV=_mz(z,'view',['catchtouchmove',-1,'class',4],[],e,s,gg)
var eNV=_n('view')
_rz(z,eNV,'class',5,e,s,gg)
var bOV=_n('text')
_rz(z,bOV,'class',6,e,s,gg)
var oPV=_oz(z,7,e,s,gg)
_(bOV,oPV)
_(eNV,bOV)
var xQV=_mz(z,'image',['bind:tap',8,'class',1,'src',2],[],e,s,gg)
_(eNV,xQV)
_(tMV,eNV)
var oRV=_mz(z,'scroll-view',['scrollY',-1,'class',11],[],e,s,gg)
var fSV=_v()
_(oRV,fSV)
var cTV=function(oVV,hUV,cWV,gg){
var lYV=_mz(z,'coupon-item',['coupon',14,'pageType',1],[],oVV,hUV,gg)
_(cWV,lYV)
return cWV
}
fSV.wxXCkey=4
_2z(z,12,cTV,e,s,gg,fSV,'item','index','couponCode')
_(tMV,oRV)
var aZV=_n('view')
_rz(z,aZV,'class',16,e,s,gg)
var t1V=_mz(z,'view',['bind:tap',17,'class',1],[],e,s,gg)
var e2V=_oz(z,19,e,s,gg)
_(t1V,e2V)
_(aZV,t1V)
_(tMV,aZV)
_(aLV,tMV)
_(r,aLV)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx61_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx61_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['maicai/components/giftCouponPopup/index.wxml'] = [$gwx61_XC_27, './maicai/components/giftCouponPopup/index.wxml'];else __wxAppCode__['maicai/components/giftCouponPopup/index.wxml'] = $gwx61_XC_27( './maicai/components/giftCouponPopup/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['maicai/components/giftCouponPopup/index.wxss'] = setCssToHead([".",[1],"gift-sku-popup{background:#f5f5f7;border-radius:20px 20px 0 0;display:flex;flex-direction:column;overflow:hidden}\n.",[1],"gift-sku-popup__header{align-items:center;display:flex;flex-shrink:0;height:",[0,110],";justify-content:center;position:relative}\n.",[1],"gift-sku-popup__title{font-weight:700}\n.",[1],"gift-sku-popup__close{height:",[0,24],";padding:",[0,20],";position:absolute;right:",[0,9.8],";top:",[0,23.2],";width:",[0,24],"}\n.",[1],"gift-sku-popup__body{flex:0;height:",[0,780],";overflow:hidden}\n.",[1],"gift-sku-popup__footer{background:#fff;box-sizing:border-box;height:",[0,110],";padding:",[0,15]," ",[0,24],"}\n.",[1],"gift-sku-popup__confirm-btn,.",[1],"gift-sku-popup__footer{align-items:center;display:flex;justify-content:center}\n.",[1],"gift-sku-popup__confirm-btn{background-image:linear-gradient(-45deg,#14c732,#49d12e);border-radius:",[0,100],";color:#fff;font-size:",[0,32],";height:",[0,80],";width:",[0,702],"}\n",],undefined,{path:"./maicai/components/giftCouponPopup/index.wxss"});
}