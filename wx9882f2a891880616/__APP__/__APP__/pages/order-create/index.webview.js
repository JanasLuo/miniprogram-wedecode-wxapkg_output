$gwx_XC_69=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_69 || [];
function gz$gwx_XC_69_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-create-order'])
Z([3,'#F7F7F7'])
Z([3,'购买宝贝'])
Z([[7],[3,'hasInit']])
Z([3,'order-wrapper'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isCouponOrder']]],[[6],[[7],[3,'pageVO']],[3,'address']]])
Z([3,'handleAddressChange'])
Z([[6],[[7],[3,'pageVO']],[3,'address']])
Z([3,'handleBuyAmountChange'])
Z([[7],[3,'pageVO']])
Z([3,'doConfirmFromBottom'])
Z([[6],[[7],[3,'pageVO']],[3,'confirmBuy']])
Z([[7],[3,'isCouponOrder']])
Z([3,'doConfirmFromCouponDialog'])
Z([3,'handleCouponAccountChange'])
Z([[7],[3,'showCouponAccountConfirm']])
Z([[7],[3,'couponData']])
Z([3,'handleCloseWechatPayDialog'])
Z([[7],[3,'itemId']])
Z([[7],[3,'peerUserId']])
Z([[7],[3,'openWechatPayTitle']])
Z([[2,'!'],[[2,'!'],[[7],[3,'openWechatPayTitle']]]])
Z([3,'handleCloseOverMaxBuyPriceDialog'])
Z([3,'handleClickCopyTaoCode'])
Z([[7],[3,'overMaxBuyPriceDesc']])
Z([3,'复制宝贝口令'])
Z([[7],[3,'overMaxBuyPriceTitle']])
Z([[2,'!'],[[2,'!'],[[7],[3,'overMaxBuyPriceTitle']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_69_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_69_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_69=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_69=true;
var x=['./pages/order-create/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_69_1()
var aFFB=_n('view')
_rz(z,aFFB,'class',0,e,s,gg)
var eHFB=_mz(z,'navbar',['backgroundColor',1,'title',1],[],e,s,gg)
_(aFFB,eHFB)
var tGFB=_v()
_(aFFB,tGFB)
if(_oz(z,3,e,s,gg)){tGFB.wxVkey=1
var bIFB=_n('view')
_rz(z,bIFB,'class',4,e,s,gg)
var oJFB=_v()
_(bIFB,oJFB)
if(_oz(z,5,e,s,gg)){oJFB.wxVkey=1
var oLFB=_mz(z,'order-create-address',['bind:addressUpdate',6,'voData',1],[],e,s,gg)
_(oJFB,oLFB)
}
var fMFB=_mz(z,'order-create-item',['bind:buyAmountChange',8,'voData',1],[],e,s,gg)
_(bIFB,fMFB)
var cNFB=_mz(z,'order-create-bottom-bar',['bind:confirmBuy',10,'voData',1],[],e,s,gg)
_(bIFB,cNFB)
var xKFB=_v()
_(bIFB,xKFB)
if(_oz(z,12,e,s,gg)){xKFB.wxVkey=1
var hOFB=_mz(z,'order-create-coupon-account',['bind:confirmBuy',13,'bind:couponAccountChange',1,'showConfirmDrawer',2,'voData',3],[],e,s,gg)
_(xKFB,hOFB)
}
oJFB.wxXCkey=1
oJFB.wxXCkey=3
xKFB.wxXCkey=1
xKFB.wxXCkey=3
_(tGFB,bIFB)
}
var oPFB=_mz(z,'open-wechat-pay-dialog',['bind:hideDrawer',17,'itemId',1,'sellerId',2,'title',3,'visible',4],[],e,s,gg)
_(aFFB,oPFB)
var cQFB=_mz(z,'common-bottom-drawer',['bind:clickLeft',22,'bind:clickRight',1,'desc',2,'text4Right',3,'title',4,'visible',5],[],e,s,gg)
_(aFFB,cQFB)
tGFB.wxXCkey=1
tGFB.wxXCkey=3
_(r,aFFB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_69";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_69();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order-create/index.wxml'] = [$gwx_XC_69, './pages/order-create/index.wxml'];else __wxAppCode__['pages/order-create/index.wxml'] = $gwx_XC_69( './pages/order-create/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/order-create/index.wxss'] = setCssToHead([".",[1],"page-create-order{background:#f7f7f7;height:100vh}\n.",[1],"page-create-order .",[1],"order-wrapper{padding:",[0,16]," ",[0,24],"}\n",],undefined,{path:"./pages/order-create/index.wxss"});
}