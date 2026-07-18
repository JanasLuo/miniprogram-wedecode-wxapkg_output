$gwx2_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_40 || [];
function gz$gwx2_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'orderDetail']],[3,'order']])
Z([3,'ticket-info data-v-6eb41790'])
Z([3,'ticket-info-line data-v-6eb41790'])
Z([3,'key data-v-6eb41790'])
Z([3,'订单编号'])
Z([3,'value data-v-6eb41790'])
Z([1,true])
Z(z[6])
Z([a,[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'orderId']]])
Z(z[2])
Z(z[3])
Z([3,'下单时间'])
Z(z[5])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'orderTime']],[1,'-']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'orderAmount']],[[2,'=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'orderAmount']],[1,0]]])
Z(z[2])
Z(z[3])
Z([3,'订单总额'])
Z(z[5])
Z([a,[[2,'+'],[1,'¥'],[[6],[[7],[3,'$root']],[3,'g0']]]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[[2,'||'],[[6],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[3,'channelPreferAmount']],[[2,'=='],[[6],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[3,'channelPreferAmount']],[1,0]]]])
Z(z[2])
Z(z[3])
Z([3,'支付优惠'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'extraParams']],[3,'channelPreferAmount']],[1,0]])
Z([3,'value red data-v-6eb41790'])
Z([a,[[2,'+'],[1,'-¥'],[[6],[[7],[3,'$root']],[3,'g1']]]])
Z(z[5])
Z([a,[[2,'+'],[1,'¥'],[[6],[[7],[3,'$root']],[3,'g2']]]])
Z([[2,'&&'],[[6],[[7],[3,'orderDetail']],[3,'order']],[[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'preferenceAmount']],[[2,'=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'preferenceAmount']],[1,0]]]])
Z(z[2])
Z(z[3])
Z([3,'优惠券'])
Z([[2,'>'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'preferenceAmount']],[1,0]])
Z(z[25])
Z([a,[[2,'+'],[1,'-¥'],[[6],[[7],[3,'$root']],[3,'g3']]]])
Z(z[5])
Z([a,[[2,'+'],[1,'¥'],[[6],[[7],[3,'$root']],[3,'g4']]]])
Z([[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payAmount']],[[2,'=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payAmount']],[1,0]]])
Z(z[2])
Z([3,'key big data-v-6eb41790'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[2,'?:'],[[6],[[7],[3,'$root']],[3,'g5']],[1,'应付金额'],[1,'实付金额']]],[1,'']]])
Z([3,'value red big data-v-6eb41790'])
Z([a,[[2,'+'],[1,'¥'],[[6],[[7],[3,'$root']],[3,'g6']]]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'realChannelName']],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'ORDER_CLOSED']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_CANCEL']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_WAIT']]])
Z(z[2])
Z(z[3])
Z([3,'支付渠道'])
Z(z[5])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'realChannelName']],[1,'-']]])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payTime']],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'ORDER_CLOSED']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_CANCEL']]],[[2,'!=='],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payStatus']],[1,'PAY_WAIT']]])
Z(z[2])
Z(z[3])
Z([3,'支付时间'])
Z(z[5])
Z([a,[[2,'||'],[[6],[[6],[[7],[3,'orderDetail']],[3,'order']],[3,'payTime']],[1,'-']]])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_40=true;
var x=['./packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_40_1()
var f9SB=_v()
_(r,f9SB)
if(_oz(z,0,e,s,gg)){f9SB.wxVkey=1
var c0SB=_n('view')
_rz(z,c0SB,'class',1,e,s,gg)
var tGTB=_n('view')
_rz(z,tGTB,'class',2,e,s,gg)
var eHTB=_n('view')
_rz(z,eHTB,'class',3,e,s,gg)
var bITB=_oz(z,4,e,s,gg)
_(eHTB,bITB)
_(tGTB,eHTB)
var oJTB=_mz(z,'text',['class',5,'selectable',1,'userSelect',2],[],e,s,gg)
var xKTB=_oz(z,8,e,s,gg)
_(oJTB,xKTB)
_(tGTB,oJTB)
_(c0SB,tGTB)
var oLTB=_n('view')
_rz(z,oLTB,'class',9,e,s,gg)
var fMTB=_n('view')
_rz(z,fMTB,'class',10,e,s,gg)
var cNTB=_oz(z,11,e,s,gg)
_(fMTB,cNTB)
_(oLTB,fMTB)
var hOTB=_n('view')
_rz(z,hOTB,'class',12,e,s,gg)
var oPTB=_oz(z,13,e,s,gg)
_(hOTB,oPTB)
_(oLTB,hOTB)
_(c0SB,oLTB)
var hATB=_v()
_(c0SB,hATB)
if(_oz(z,14,e,s,gg)){hATB.wxVkey=1
var cQTB=_n('view')
_rz(z,cQTB,'class',15,e,s,gg)
var oRTB=_n('view')
_rz(z,oRTB,'class',16,e,s,gg)
var lSTB=_oz(z,17,e,s,gg)
_(oRTB,lSTB)
_(cQTB,oRTB)
var aTTB=_n('view')
_rz(z,aTTB,'class',18,e,s,gg)
var tUTB=_oz(z,19,e,s,gg)
_(aTTB,tUTB)
_(cQTB,aTTB)
_(hATB,cQTB)
}
var oBTB=_v()
_(c0SB,oBTB)
if(_oz(z,20,e,s,gg)){oBTB.wxVkey=1
var eVTB=_n('view')
_rz(z,eVTB,'class',21,e,s,gg)
var oXTB=_n('view')
_rz(z,oXTB,'class',22,e,s,gg)
var xYTB=_oz(z,23,e,s,gg)
_(oXTB,xYTB)
_(eVTB,oXTB)
var bWTB=_v()
_(eVTB,bWTB)
if(_oz(z,24,e,s,gg)){bWTB.wxVkey=1
var oZTB=_n('view')
_rz(z,oZTB,'class',25,e,s,gg)
var f1TB=_oz(z,26,e,s,gg)
_(oZTB,f1TB)
_(bWTB,oZTB)
}
else{bWTB.wxVkey=2
var c2TB=_n('view')
_rz(z,c2TB,'class',27,e,s,gg)
var h3TB=_oz(z,28,e,s,gg)
_(c2TB,h3TB)
_(bWTB,c2TB)
}
bWTB.wxXCkey=1
_(oBTB,eVTB)
}
var cCTB=_v()
_(c0SB,cCTB)
if(_oz(z,29,e,s,gg)){cCTB.wxVkey=1
var o4TB=_n('view')
_rz(z,o4TB,'class',30,e,s,gg)
var o6TB=_n('view')
_rz(z,o6TB,'class',31,e,s,gg)
var l7TB=_oz(z,32,e,s,gg)
_(o6TB,l7TB)
_(o4TB,o6TB)
var c5TB=_v()
_(o4TB,c5TB)
if(_oz(z,33,e,s,gg)){c5TB.wxVkey=1
var a8TB=_n('view')
_rz(z,a8TB,'class',34,e,s,gg)
var t9TB=_oz(z,35,e,s,gg)
_(a8TB,t9TB)
_(c5TB,a8TB)
}
else{c5TB.wxVkey=2
var e0TB=_n('view')
_rz(z,e0TB,'class',36,e,s,gg)
var bAUB=_oz(z,37,e,s,gg)
_(e0TB,bAUB)
_(c5TB,e0TB)
}
c5TB.wxXCkey=1
_(cCTB,o4TB)
}
var oDTB=_v()
_(c0SB,oDTB)
if(_oz(z,38,e,s,gg)){oDTB.wxVkey=1
var oBUB=_n('view')
_rz(z,oBUB,'class',39,e,s,gg)
var xCUB=_n('view')
_rz(z,xCUB,'class',40,e,s,gg)
var oDUB=_oz(z,41,e,s,gg)
_(xCUB,oDUB)
_(oBUB,xCUB)
var fEUB=_n('view')
_rz(z,fEUB,'class',42,e,s,gg)
var cFUB=_oz(z,43,e,s,gg)
_(fEUB,cFUB)
_(oBUB,fEUB)
_(oDTB,oBUB)
}
var lETB=_v()
_(c0SB,lETB)
if(_oz(z,44,e,s,gg)){lETB.wxVkey=1
var hGUB=_n('view')
_rz(z,hGUB,'class',45,e,s,gg)
var oHUB=_n('view')
_rz(z,oHUB,'class',46,e,s,gg)
var cIUB=_oz(z,47,e,s,gg)
_(oHUB,cIUB)
_(hGUB,oHUB)
var oJUB=_n('view')
_rz(z,oJUB,'class',48,e,s,gg)
var lKUB=_oz(z,49,e,s,gg)
_(oJUB,lKUB)
_(hGUB,oJUB)
_(lETB,hGUB)
}
var aFTB=_v()
_(c0SB,aFTB)
if(_oz(z,50,e,s,gg)){aFTB.wxVkey=1
var aLUB=_n('view')
_rz(z,aLUB,'class',51,e,s,gg)
var tMUB=_n('view')
_rz(z,tMUB,'class',52,e,s,gg)
var eNUB=_oz(z,53,e,s,gg)
_(tMUB,eNUB)
_(aLUB,tMUB)
var bOUB=_n('view')
_rz(z,bOUB,'class',54,e,s,gg)
var oPUB=_oz(z,55,e,s,gg)
_(bOUB,oPUB)
_(aLUB,bOUB)
_(aFTB,aLUB)
}
hATB.wxXCkey=1
oBTB.wxXCkey=1
cCTB.wxXCkey=1
oDTB.wxXCkey=1
lETB.wxXCkey=1
aFTB.wxXCkey=1
_(f9SB,c0SB)
}
f9SB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'] = [$gwx2_XC_40, './packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'];else __wxAppCode__['packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml'] = $gwx2_XC_40( './packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxss'] = setCssToHead([".",[1],"block-center.",[1],"data-v-6eb41790{display:block;margin-left:auto;margin-right:auto}\n.",[1],"shadow.",[1],"data-v-6eb41790{-webkit-boxbox-shadow:-4px 4px 5px -4px rgba(0,0,0,.05);-moz-boxbox-shadow:-4px 4px 5px -4px rgba(0,0,0,.05);box-shadow:-4px 4px 5px -4px rgba(0,0,0,.05)}\n.",[1],"data-v-6eb41790 .",[1],"_block .",[1],"_img{background-size:contain}\n.",[1],"ticket-info.",[1],"data-v-6eb41790{margin-top:",[0,8],"}\n.",[1],"ticket-info .",[1],"ticket-info-line.",[1],"data-v-6eb41790{display:-webkit-flex;display:flex;-webkit-justify-content:space-between;justify-content:space-between;margin-top:",[0,16],"}\n.",[1],"ticket-info .",[1],"ticket-info-line .",[1],"key.",[1],"data-v-6eb41790{color:#999;font-size:",[0,26],"}\n.",[1],"ticket-info .",[1],"ticket-info-line .",[1],"value.",[1],"data-v-6eb41790{color:#333;font-size:",[0,26],"}\n.",[1],"ticket-info .",[1],"ticket-info-line .",[1],"big.",[1],"data-v-6eb41790{font-size:",[0,32],";font-weight:700}\n.",[1],"ticket-info .",[1],"ticket-info-line .",[1],"red.",[1],"data-v-6eb41790{color:var(--main-color)}\n",],undefined,{path:"./packageSVS/SVSOrderDetail/components/SVSOrderInfo.wxss"});
}