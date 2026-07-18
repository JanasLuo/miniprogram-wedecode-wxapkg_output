$gwx_XC_111=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_111 || [];
function gz$gwx_XC_111_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_111_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_111_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_111_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'orderRefundData']],[3,'length']])
Z([3,'refund-order-detail-wrapper'])
Z([3,'label'])
Z([[2,'&&'],[[6],[[7],[3,'orderRefundData']],[1,0]],[[6],[[6],[[7],[3,'orderRefundData']],[1,0]],[3,'orderPayTime']]])
Z([3,'title'])
Z([a,[3,'订单支付时间：'],[[2,'&&'],[[6],[[7],[3,'orderRefundData']],[1,0]],[[6],[[6],[[7],[3,'orderRefundData']],[1,0]],[3,'orderPayTime']]]])
Z(z[4])
Z([3,'onShowProjectRefundRule'])
Z([3,'show-rule'])
Z([3,'全部退票政策 \x3e'])
Z([[2,'||'],[[2,'&&'],[[6],[[7],[3,'orderRefundData']],[1,0]],[[6],[[6],[[7],[3,'orderRefundData']],[1,0]],[3,'showRefundRuleDetails']]],[[4],[[5]]]])
Z([3,'index'])
Z([[7],[3,'item']])
Z([[7],[3,'isShowProjectDetail']])
Z([3,'handleClose'])
Z([3,'project-detail-mask'])
Z([3,'project-detail'])
Z([3,'project-detail-title'])
Z([3,'handlePre'])
Z([3,'pre'])
Z([3,'https://s0.pipi.cn/wxapp/images/seat/arrow-right-gray.png'])
Z([3,'detail-title-text'])
Z([3,'退票政策'])
Z(z[14])
Z([3,'https://s0.pipi.cn/wxapp/images/close-dark.png'])
Z([3,'project-detail-main'])
Z([3,'margin:32rpx 60rpx'])
Z([[7],[3,'isNewPage']])
Z([3,'true'])
Z([[7],[3,'performanceId']])
Z(z[28])
Z([3,'project-detail-scroll bottom'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_111_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_111_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_111=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_111=true;
var x=['./pages/show/components/refund-rule/refund-order-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_111_1()
var hAKD=_v()
_(r,hAKD)
if(_oz(z,0,e,s,gg)){hAKD.wxVkey=1
var oBKD=_n('view')
_rz(z,oBKD,'class',1,e,s,gg)
var oDKD=_n('view')
_rz(z,oDKD,'class',2,e,s,gg)
var lEKD=_v()
_(oDKD,lEKD)
if(_oz(z,3,e,s,gg)){lEKD.wxVkey=1
var aFKD=_n('text')
_rz(z,aFKD,'class',4,e,s,gg)
var tGKD=_oz(z,5,e,s,gg)
_(aFKD,tGKD)
_(lEKD,aFKD)
}
else{lEKD.wxVkey=2
var eHKD=_n('text')
_rz(z,eHKD,'class',6,e,s,gg)
_(lEKD,eHKD)
}
var bIKD=_mz(z,'text',['catchtap',7,'class',1],[],e,s,gg)
var oJKD=_oz(z,9,e,s,gg)
_(bIKD,oJKD)
_(oDKD,bIKD)
lEKD.wxXCkey=1
_(oBKD,oDKD)
var xKKD=_v()
_(oBKD,xKKD)
var oLKD=function(cNKD,fMKD,hOKD,gg){
var cQKD=_n('view')
var oRKD=_n('refund-table')
_rz(z,oRKD,'dataSource',12,cNKD,fMKD,gg)
_(cQKD,oRKD)
_(hOKD,cQKD)
return hOKD
}
xKKD.wxXCkey=4
_2z(z,10,oLKD,e,s,gg,xKKD,'item','index','index')
var cCKD=_v()
_(oBKD,cCKD)
if(_oz(z,13,e,s,gg)){cCKD.wxVkey=1
var lSKD=_n('view')
var aTKD=_mz(z,'view',['bindtap',14,'class',1],[],e,s,gg)
var tUKD=_n('view')
_rz(z,tUKD,'class',16,e,s,gg)
var eVKD=_n('view')
_rz(z,eVKD,'class',17,e,s,gg)
var bWKD=_n('view')
_rz(z,bWKD,'catchtap',18,e,s,gg)
var oXKD=_mz(z,'image',['class',19,'src',1],[],e,s,gg)
_(bWKD,oXKD)
_(eVKD,bWKD)
var xYKD=_n('span')
_rz(z,xYKD,'class',21,e,s,gg)
var oZKD=_oz(z,22,e,s,gg)
_(xYKD,oZKD)
_(eVKD,xYKD)
var f1KD=_mz(z,'image',['bindtap',23,'src',1],[],e,s,gg)
_(eVKD,f1KD)
_(tUKD,eVKD)
var c2KD=_mz(z,'scroll-view',['scrollY',-1,'class',25],[],e,s,gg)
var h3KD=_n('view')
_rz(z,h3KD,'style',26,e,s,gg)
var o4KD=_mz(z,'refund-project-detail',['isNewPage',27,'isShowAllRefund',1,'performanceId',2,'structureRefund',3],[],e,s,gg)
_(h3KD,o4KD)
_(c2KD,h3KD)
_(tUKD,c2KD)
var c5KD=_n('view')
_rz(z,c5KD,'class',31,e,s,gg)
_(tUKD,c5KD)
_(aTKD,tUKD)
_(lSKD,aTKD)
_(cCKD,lSKD)
}
cCKD.wxXCkey=1
cCKD.wxXCkey=3
_(hAKD,oBKD)
}
hAKD.wxXCkey=1
hAKD.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_111";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_111();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/show/components/refund-rule/refund-order-detail/index.wxml'] = [$gwx_XC_111, './pages/show/components/refund-rule/refund-order-detail/index.wxml'];else __wxAppCode__['pages/show/components/refund-rule/refund-order-detail/index.wxml'] = $gwx_XC_111( './pages/show/components/refund-rule/refund-order-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/show/components/refund-rule/refund-order-detail/index.wxss'] = setCssToHead([".",[1],"refund-order-detail-wrapper .",[1],"label{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:600;-webkit-justify-content:space-between;justify-content:space-between;letter-spacing:0;line-height:",[0,40],";margin:",[0,24]," 0 ",[0,16],";width:100%}\n.",[1],"refund-order-detail-wrapper .",[1],"label,.",[1],"refund-order-detail-wrapper .",[1],"show-rule{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex}\n.",[1],"refund-order-detail-wrapper .",[1],"show-rule{color:#f03d37;font-size:",[0,22],";font-weight:400}\n.",[1],"project-detail-mask{background-color:rgba(1,1,1,.4);bottom:0;left:0;position:fixed;right:0;top:0;z-index:50}\n.",[1],"project-detail{background-color:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;left:0;position:absolute;right:0}\n.",[1],"project-detail-title{border-bottom:",[0,1]," solid rgba(0,0,0,.06);padding:",[0,10]," ",[0,10]," ",[0,30],";text-align:center}\n.",[1],"project-detail-title wx-span{display:inline-block;font-size:",[0,36],";font-weight:700;line-height:",[0,44],";padding-top:",[0,20],"}\n.",[1],"project-detail-title wx-image{float:right;height:",[0,20],";padding:",[0,30]," ",[0,20]," ",[0,20],";width:",[0,20],"}\n.",[1],"project-detail-title .",[1],"detail-title-text{left:",[0,30],";position:relative}\n.",[1],"project-detail-title .",[1],"pre{height:",[0,32],";left:",[0,30],";padding:0;position:absolute;top:",[0,40],";-webkit-transform:scaleX(-1);transform:scaleX(-1);width:",[0,32],"}\n.",[1],"project-detail .",[1],"project-detail-main{box-sizing:border-box;color:#666;height:70vh;overflow:auto;padding-bottom:",[0,82],";position:relative}\n.",[1],"project-detail-scroll{background:url(https://s0.pipi.cn/wxapp/images/show/newDetail/mask@2x.png)repeat-x;background-size:100% 100%;height:",[0,80],";left:0;position:fixed;width:100%;z-index:51}\n.",[1],"project-detail-scroll.",[1],"bottom{bottom:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/show/components/refund-rule/refund-order-detail/index.wxss:1:953)",{path:"./pages/show/components/refund-rule/refund-order-detail/index.wxss"});
}