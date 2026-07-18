$gwx10_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_1 || [];
function gz$gwx10_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([3,'order-top'])
Z([3,'order-countdown'])
Z([[7],[3,'timeout']])
Z([3,'支付超时，请重新下单'])
Z([3,'支付剩余时间 '])
Z([3,'order-clock'])
Z([a,[3,' '],[[7],[3,'clock']]])
Z([3,'order-fee'])
Z([3,'order-fee-unit'])
Z([3,'¥'])
Z([3,'order-final-fee'])
Z([a,[[7],[3,'finalFee']]])
Z([[6],[[7],[3,'orderData']],[3,'showTotalFee']])
Z([3,'order-total-fee'])
Z([a,[[7],[3,'totalFee']]])
Z([3,'showOrderInfoModal'])
Z([3,'order-title'])
Z([a,z[7][1],[[6],[[7],[3,'orderData']],[3,'subject']],z[7][1]])
Z([[2,'?:'],[[7],[3,'orderTitleArrow']],[1,'order-title-arrow'],[1,'']])
Z([[7],[3,'showOrderInfoSuspend']])
Z([3,'订单详情'])
Z([[7],[3,'orderInfo']])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_1=true;
var x=['./finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_1_1()
var eN=_n('view')
_rz(z,eN,'class',0,e,s,gg)
var oP=_n('view')
_rz(z,oP,'class',1,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',2,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,3,e,s,gg)){fS.wxVkey=1
var cT=_oz(z,4,e,s,gg)
_(fS,cT)
}
else{fS.wxVkey=2
var hU=_n('text')
var oV=_oz(z,5,e,s,gg)
_(hU,oV)
_(fS,hU)
var cW=_n('text')
_rz(z,cW,'class',6,e,s,gg)
var oX=_oz(z,7,e,s,gg)
_(cW,oX)
_(fS,cW)
}
fS.wxXCkey=1
_(oP,oR)
var lY=_n('view')
_rz(z,lY,'class',8,e,s,gg)
var aZ=_n('text')
_rz(z,aZ,'class',9,e,s,gg)
var t1=_oz(z,10,e,s,gg)
_(aZ,t1)
_(lY,aZ)
var e2=_n('text')
_rz(z,e2,'class',11,e,s,gg)
var b3=_oz(z,12,e,s,gg)
_(e2,b3)
_(lY,e2)
_(oP,lY)
var xQ=_v()
_(oP,xQ)
if(_oz(z,13,e,s,gg)){xQ.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',14,e,s,gg)
var x5=_oz(z,15,e,s,gg)
_(o4,x5)
_(xQ,o4)
}
var o6=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var f7=_oz(z,18,e,s,gg)
_(o6,f7)
var c8=_n('view')
_rz(z,c8,'class',19,e,s,gg)
_(o6,c8)
_(oP,o6)
xQ.wxXCkey=1
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,20,e,s,gg)){bO.wxVkey=1
var h9=_n('suspend-menu')
_rz(z,h9,'title',21,e,s,gg)
var o0=_n('view')
var cAB=_n('pay-order-info')
_rz(z,cAB,'orderInfo',22,e,s,gg)
_(o0,cAB)
_(h9,o0)
_(bO,h9)
}
bO.wxXCkey=1
bO.wxXCkey=3
_(r,eN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = [$gwx10_XC_1, './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'];else __wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxml'] = $gwx10_XC_1( './finance-pay/pages/cashier/components/cashier-order-fee/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['finance-pay/pages/cashier/components/cashier-order-fee/index.wxss'] = setCssToHead([".",[1],"order{font-size:",[0,24],";height:",[0,196],";padding:",[0,55]," 0 ",[0,60],"}\n.",[1],"order-top{color:rgba(0,0,0,.5);text-align:center}\n.",[1],"order-clock{padding-left:",[0,6],"}\n.",[1],"order-fee{color:rgba(0,0,0,.9);height:",[0,74],";line-height:",[0,74],"}\n.",[1],"order-fee-unit{font-size:",[0,48],";font-weight:700;padding-right:",[0,6],"}\n.",[1],"order-final-fee{font-family:MTfin,DINAlternate-Bold,PingFang SC,Helvetica Neue,Helvetica,Arial,sans-serif;font-size:",[0,74],"}\n.",[1],"order-total-fee{padding:",[0,4]," 0 ",[0,8],";text-decoration:line-through}\n.",[1],"order-title{display:inline;position:relative}\n.",[1],"order-title-arrow{background-image:url(\x22data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8BAMAAADI0sRBAAAAElBMVEUAAAAAAAAAAAAAAAAAAAAAAADgKxmiAAAABnRSTlMATQI3RimhedAYAAAAVUlEQVQ4y2OgH2AKcVXAI80qKGiER5pFUFBYAZ80Xu2sgni1Mxni1648qn1UO220B+DX7kCONMJwMpyG8Nio5lHN5GlGFLlkFNiI4p6cygJR1dANAAAwoh2vYIgTcgAAAABJRU5ErkJggg\x3d\x3d\x22);background-size:",[0,20]," ",[0,20],";height:",[0,20],";position:absolute;right:",[0,-20],";top:15%;width:",[0,20],"}\n",],undefined,{path:"./finance-pay/pages/cashier/components/cashier-order-fee/index.wxss"});
}