$gwx46_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_124 || [];
function gz$gwx46_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-detail-status'])
Z([3,'status-and-title'])
Z([3,'status-icon'])
Z([[7],[3,'statusIcon']])
Z([3,'detail-status-text'])
Z([a,[[7],[3,'orderStatusTitle']]])
Z([[7],[3,'orderStatusRemind']])
Z([[2,'?:'],[[2,'==='],[[7],[3,'orderStatus']],[1,12]],[1,'fail-text'],[1,'default-text']])
Z([a,[[7],[3,'orderStatusRemind']]])
Z([[2,'&&'],[[2,'==='],[[7],[3,'orderStatus']],[1,1]],[[7],[3,'expireTime']]])
Z([3,'changeOrderStatus'])
Z([[7],[3,'expireTime']])
Z([1,true])
Z([3,'blank-cell'])
Z([[2,'==='],[[7],[3,'orderStatus']],[1,12]])
Z([3,'onGoRefundDetail'])
Z([3,'right'])
Z([3,'r-text'])
Z([3,'text'])
Z([3,'退款详情'])
Z([3,'icon-arrow'])
Z([3,'https://p0.meituan.net/scarlett/9add76db3b82f82cd223e50559d8a8e4408.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_124=true;
var x=['./pepper/pages/order/pages/orderDetail/components/status/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_124_1()
var hSTE=_n('view')
_rz(z,hSTE,'class',0,e,s,gg)
var cUTE=_n('view')
var lWTE=_n('view')
_rz(z,lWTE,'class',1,e,s,gg)
var aXTE=_mz(z,'image',['class',2,'src',1],[],e,s,gg)
_(lWTE,aXTE)
var tYTE=_n('text')
_rz(z,tYTE,'class',4,e,s,gg)
var eZTE=_oz(z,5,e,s,gg)
_(tYTE,eZTE)
_(lWTE,tYTE)
_(cUTE,lWTE)
var oVTE=_v()
_(cUTE,oVTE)
if(_oz(z,6,e,s,gg)){oVTE.wxVkey=1
var b1TE=_n('view')
_rz(z,b1TE,'class',7,e,s,gg)
var o2TE=_oz(z,8,e,s,gg)
_(b1TE,o2TE)
_(oVTE,b1TE)
}
else if(_oz(z,9,e,s,gg)){oVTE.wxVkey=2
var x3TE=_mz(z,'countDown',['bind:onEnd',10,'expireTime',1,'isDetail',2],[],e,s,gg)
_(oVTE,x3TE)
}
else{oVTE.wxVkey=3
var o4TE=_n('view')
_rz(z,o4TE,'class',13,e,s,gg)
_(oVTE,o4TE)
}
oVTE.wxXCkey=1
oVTE.wxXCkey=3
_(hSTE,cUTE)
var oTTE=_v()
_(hSTE,oTTE)
if(_oz(z,14,e,s,gg)){oTTE.wxVkey=1
var f5TE=_mz(z,'view',['bindtap',15,'class',1],[],e,s,gg)
var c6TE=_n('view')
_rz(z,c6TE,'class',17,e,s,gg)
var h7TE=_n('text')
_rz(z,h7TE,'class',18,e,s,gg)
var o8TE=_oz(z,19,e,s,gg)
_(h7TE,o8TE)
_(c6TE,h7TE)
var c9TE=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(c6TE,c9TE)
_(f5TE,c6TE)
_(oTTE,f5TE)
}
oTTE.wxXCkey=1
oTTE.wxXCkey=3
_(r,hSTE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/order/pages/orderDetail/components/status/index.wxml'] = [$gwx46_XC_124, './pepper/pages/order/pages/orderDetail/components/status/index.wxml'];else __wxAppCode__['pepper/pages/order/pages/orderDetail/components/status/index.wxml'] = $gwx46_XC_124( './pepper/pages/order/pages/orderDetail/components/status/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pepper/pages/order/pages/orderDetail/components/status/index.wxss'] = setCssToHead([[2,"./pepper/common/commonStyle.wxss"],".",[1],"order-detail-status{padding-top:",[0,10],";position:relative}\n.",[1],"order-detail-status,.",[1],"order-detail-status .",[1],"status-and-title{align-items:center;display:flex;justify-content:center}\n.",[1],"order-detail-status .",[1],"right{position:absolute;right:0;top:",[0,12],";width:",[0,130],"}\n.",[1],"order-detail-status .",[1],"right .",[1],"r-text{color:#666;font-size:",[0,24],";font-weight:400}\n.",[1],"order-detail-status .",[1],"right .",[1],"r-text .",[1],"text{margin-right:",[0,10],"}\n.",[1],"detail-status-text{color:#222;font-family:PingFangSC-Medium;font-size:",[0,40],";font-weight:500;line-height:",[0,40],"}\n.",[1],"status-icon{height:",[0,40],";margin-right:",[0,19],";width:",[0,40],"}\n.",[1],"title-countDown{color:#ff4b10;display:flex;font-size:",[0,28],";line-height:",[0,40],"}\n.",[1],"status-time{font-size:",[0,24],";font-weight:700}\n.",[1],"pay-time{align-items:center;display:flex;margin-left:",[0,10],"}\n.",[1],"time-sp{margin:0 ",[0,4],"}\n.",[1],"default-text{color:#666}\n.",[1],"default-text,.",[1],"fail-text{font-family:PingFangSC-Regular;font-size:",[0,28],";font-weight:400;line-height:",[0,28],";margin-top:",[0,22],"}\n.",[1],"fail-text{color:#ff4b10;margin-bottom:",[0,16],"}\n.",[1],"blank-cell{height:",[0,6],"}\n.",[1],"icon-arrow{height:",[0,18],";width:",[0,10],"}\n",],undefined,{path:"./pepper/pages/order/pages/orderDetail/components/status/index.wxss"});
}