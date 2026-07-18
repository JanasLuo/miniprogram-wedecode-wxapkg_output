$gwx72_XC_60=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_60 || [];
function gz$gwx72_XC_60_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showCancelOrder']])
Z([3,'handlerCancelModal'])
Z([3,'cancel-order-container'])
Z([3,'order-text'])
Z([3,'取消订单'])
Z([[2,'&&'],[[7],[3,'cancelModalData']],[[6],[[7],[3,'cancelModalData']],[3,'isShow']]])
Z([3,'closeCancelModal'])
Z([3,'cancelOrder'])
Z(z[1])
Z([[7],[3,'cancelModalData']])
Z([3,'margin: 42rpx 36rpx; text-align: left;'])
Z([a,[[7],[3,'cancelModalcontext']]])
Z([[2,'&&'],[[7],[3,'msgModalData']],[[6],[[7],[3,'msgModalData']],[3,'isShow']]])
Z([3,'handleMsgModal'])
Z(z[13])
Z([[7],[3,'msgModalData']])
Z(z[10])
Z([a,[[7],[3,'msgModalcontext']]])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_60_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_60=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_60=true;
var x=['./bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_60_1()
var cVZB=_v()
_(r,cVZB)
if(_oz(z,0,e,s,gg)){cVZB.wxVkey=1
var cYZB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var oZZB=_n('text')
_rz(z,oZZB,'class',3,e,s,gg)
var l1ZB=_oz(z,4,e,s,gg)
_(oZZB,l1ZB)
_(cYZB,oZZB)
_(cVZB,cYZB)
}
var hWZB=_v()
_(r,hWZB)
if(_oz(z,5,e,s,gg)){hWZB.wxVkey=1
var a2ZB=_mz(z,'half-modal',['bind:hideModalHandler',6,'bind:leftbtnhandler',1,'bind:rightbtnhandler',2,'modalData',3],[],e,s,gg)
var t3ZB=_n('view')
_rz(z,t3ZB,'style',10,e,s,gg)
var e4ZB=_oz(z,11,e,s,gg)
_(t3ZB,e4ZB)
_(a2ZB,t3ZB)
_(hWZB,a2ZB)
}
var oXZB=_v()
_(r,oXZB)
if(_oz(z,12,e,s,gg)){oXZB.wxVkey=1
var b5ZB=_mz(z,'half-modal',['bind:hideModalHandler',13,'bind:rightbtnhandler',1,'modalData',2],[],e,s,gg)
var o6ZB=_n('view')
_rz(z,o6ZB,'style',16,e,s,gg)
var x7ZB=_oz(z,17,e,s,gg)
_(o6ZB,x7ZB)
_(b5ZB,o6ZB)
_(oXZB,b5ZB)
}
cVZB.wxXCkey=1
hWZB.wxXCkey=1
hWZB.wxXCkey=3
oXZB.wxXCkey=1
oXZB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_60";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_60();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'] = [$gwx72_XC_60, './bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml'] = $gwx72_XC_60( './bus-miniprogram/pages/order-detail/components/cancel-order/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['bus-miniprogram/pages/order-detail/components/cancel-order/index.wxss'] = setCssToHead([".",[1],"cancel-order-container{background:#fff;border-radius:",[0,24],";margin:",[0,18]," 0;padding:",[0,32],"}\n.",[1],"cancel-order-container,.",[1],"order-text{font-family:PingFangSC-Regular;text-align:center}\n.",[1],"order-text{color:rgba(0,0,0,.84);font-size:",[0,30],";font-weight:400;line-height:",[0,42],";width:100%}\n",],undefined,{path:"./bus-miniprogram/pages/order-detail/components/cancel-order/index.wxss"});
}