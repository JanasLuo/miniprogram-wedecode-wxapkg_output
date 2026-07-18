$gwx72_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_71 || [];
function gz$gwx72_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeRunTimeTips'])
Z([3,'order-detail-page'])
Z([[2,'?:'],[[7],[3,'isMMP']],[1,''],[1,'background-color: #F6F6F6;']])
Z([3,'backToPage'])
Z([[7],[3,'headerData']])
Z([[7],[3,'orderInfo']])
Z([[2,'?:'],[[7],[3,'canScroll']],[1,'bus-order-detail-container'],[1,'bus-order-detail-container scroll-hidden']])
Z([a,[3,'margin-top: '],[[7],[3,'navigationHeight']],[3,'px']])
Z([[7],[3,'countdownStr']])
Z(z[5])
Z(z[5])
Z([3,'showEdidemicPolicyModal'])
Z([3,'fetchOrder'])
Z(z[5])
Z(z[5])
Z([3,'changeRunTimeTips'])
Z(z[12])
Z([[6],[[7],[3,'orderInfo']],[3,'isChangeOrder']])
Z([[7],[3,'isShowRunTimeTips']])
Z(z[5])
Z([3,'getPageFrom'])
Z(z[5])
Z([[6],[[7],[3,'bannerList']],[3,'length']])
Z([[7],[3,'bannerList']])
Z([[6],[[7],[3,'orderInfo']],[3,'helpSuccess']])
Z([[6],[[7],[3,'orderInfo']],[3,'intelligentCustomerList']])
Z([[6],[[7],[3,'orderInfo']],[3,'helpUrl']])
Z(z[12])
Z(z[5])
Z([3,'padding-bottom: 140rpx'])
Z(z[5])
Z(z[12])
Z(z[5])
Z([[7],[3,'isShowCouponDialog']])
Z([3,'closeDialog'])
Z(z[33])
Z([3,'share-envelope'])
Z([3,'https://p1.meituan.net/travelcube/8a94d4e0ede92c4c294f62571bf32f0c392938.png'])
Z([3,'share-btn'])
Z([3,'win-pop'])
Z([3,'share'])
Z([3,'分享晒好运'])
Z([[2,'&&'],[[7],[3,'isNoData']],[[2,'!'],[[7],[3,'orderInfo']]]])
Z([3,'no-data'])
Z([[7],[3,'isShowTicketMachineModal']])
Z([3,'closeTicketMachineModal'])
Z(z[44])
Z([[7],[3,'ticketMachineVoucherList']])
Z([[2,'&&'],[[7],[3,'epidemicPolicyModalData']],[[6],[[7],[3,'epidemicPolicyModalData']],[3,'isShow']]])
Z([3,'closePolicyModal'])
Z([[7],[3,'epidemicPolicyInfo']])
Z([[7],[3,'epidemicPolicyModalData']])
Z([[2,'+'],[1,'notice-item-'],[[7],[3,'epidemicPolicyTabIndex']]])
Z([[7],[3,'epidemicPolicyTabIndex']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_71=true;
var x=['./bus-miniprogram/pages/order-detail/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_71_1()
var hKIC=_mz(z,'view',['bindtouchstart',0,'class',1,'style',1],[],e,s,gg)
var eRIC=_mz(z,'custom-navigation',['bind:navigateBack',3,'headerData',1],[],e,s,gg)
_(hKIC,eRIC)
var oLIC=_v()
_(hKIC,oLIC)
if(_oz(z,5,e,s,gg)){oLIC.wxVkey=1
var bSIC=_mz(z,'view',['class',6,'style',1],[],e,s,gg)
var oVIC=_mz(z,'status-tips',['countdownStr',8,'orderInfo',1],[],e,s,gg)
_(bSIC,oVIC)
var fWIC=_n('announcement')
_rz(z,fWIC,'orderInfo',10,e,s,gg)
_(bSIC,fWIC)
var cXIC=_mz(z,'trip-helper',['bind:handleEpidemicPolicyModal',11,'bind:refreshorder',1,'orderInfo',2],[],e,s,gg)
_(bSIC,cXIC)
var hYIC=_n('collect-ticket')
_rz(z,hYIC,'orderInfo',14,e,s,gg)
_(bSIC,hYIC)
var oZIC=_mz(z,'train-info',['bind:changeRunTimeTips',15,'bind:refreshorder',1,'isChangeOrder',2,'isShowRunTimeTips',3,'orderInfo',4],[],e,s,gg)
_(bSIC,oZIC)
var c1IC=_mz(z,'rebook-ticket',['bind:getPageFrom',20,'orderInfo',1],[],e,s,gg)
_(bSIC,c1IC)
var oTIC=_v()
_(bSIC,oTIC)
if(_oz(z,22,e,s,gg)){oTIC.wxVkey=1
var o2IC=_n('banner')
_rz(z,o2IC,'bannerList',23,e,s,gg)
_(oTIC,o2IC)
}
var xUIC=_v()
_(bSIC,xUIC)
if(_oz(z,24,e,s,gg)){xUIC.wxVkey=1
var l3IC=_mz(z,'custom-service',['faqList',25,'helpUrl',1],[],e,s,gg)
_(xUIC,l3IC)
}
var a4IC=_mz(z,'cancel-order',['bind:refreshorder',27,'orderInfo',1],[],e,s,gg)
_(bSIC,a4IC)
var t5IC=_n('view')
_rz(z,t5IC,'style',29,e,s,gg)
var e6IC=_n('meituan-logo')
_(t5IC,e6IC)
_(bSIC,t5IC)
oTIC.wxXCkey=1
oTIC.wxXCkey=3
xUIC.wxXCkey=1
xUIC.wxXCkey=3
_(oLIC,bSIC)
}
var cMIC=_v()
_(hKIC,cMIC)
if(_oz(z,30,e,s,gg)){cMIC.wxVkey=1
var b7IC=_mz(z,'bottom-btn',['bind:refreshorder',31,'orderInfo',1],[],e,s,gg)
_(cMIC,b7IC)
}
var oNIC=_v()
_(hKIC,oNIC)
if(_oz(z,33,e,s,gg)){oNIC.wxVkey=1
var o8IC=_mz(z,'voucher-dialog',['bind:closeDialog',34,'isShow',1],[],e,s,gg)
var x9IC=_mz(z,'image',['class',36,'src',1],[],e,s,gg)
_(o8IC,x9IC)
var o0IC=_mz(z,'button',['class',38,'id',1,'openType',2],[],e,s,gg)
var fAJC=_oz(z,41,e,s,gg)
_(o0IC,fAJC)
_(o8IC,o0IC)
_(oNIC,o8IC)
}
var lOIC=_v()
_(hKIC,lOIC)
if(_oz(z,42,e,s,gg)){lOIC.wxVkey=1
var cBJC=_n('no-data')
_rz(z,cBJC,'id',43,e,s,gg)
_(lOIC,cBJC)
}
var aPIC=_v()
_(hKIC,aPIC)
if(_oz(z,44,e,s,gg)){aPIC.wxVkey=1
var hCJC=_mz(z,'ticket-machine-voucher',['bind:closeTicketMachineModal',45,'isShow',1,'list',2],[],e,s,gg)
_(aPIC,hCJC)
}
var tQIC=_v()
_(hKIC,tQIC)
if(_oz(z,48,e,s,gg)){tQIC.wxVkey=1
var oDJC=_mz(z,'epidemic-policy-notice',['bind:closePolicyModal',49,'epidemicPolicyInfo',1,'epidemicPolicyModalData',2,'scrollView',3,'tabIndex',4],[],e,s,gg)
_(tQIC,oDJC)
}
oLIC.wxXCkey=1
oLIC.wxXCkey=3
cMIC.wxXCkey=1
cMIC.wxXCkey=3
oNIC.wxXCkey=1
oNIC.wxXCkey=3
lOIC.wxXCkey=1
lOIC.wxXCkey=3
aPIC.wxXCkey=1
aPIC.wxXCkey=3
tQIC.wxXCkey=1
tQIC.wxXCkey=3
_(r,hKIC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/index.wxml'] = [$gwx72_XC_71, './bus-miniprogram/pages/order-detail/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/index.wxml'] = $gwx72_XC_71( './bus-miniprogram/pages/order-detail/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['bus-miniprogram/pages/order-detail/index.wxss'] = setCssToHead([[2,"./bus-miniprogram/style/base.wxss"],"body{background-color:initial;background-image:linear-gradient(#fff6cb,#f8f7f7 30%,#f6f6f6);background-repeat:no-repeat;background-size:100% auto}\n.",[1],"bus-order-detail-container{min-height:100%;padding:",[0,0]," ",[0,18],";position:relative}\n.",[1],"scroll-hidden{bottom:0;left:0;position:fixed;right:0;top:0;z-index:1}\n.",[1],"free-model{position:relative}\n.",[1],"free-close{background-color:#fff;border-radius:",[0,26],";box-sizing:border-box;height:",[0,48],";position:absolute;right:",[0,24],";top:",[0,24],";width:",[0,48],";z-index:1}\n.",[1],"free-logo{border-radius:",[0,30],";height:",[0,408],";margin-top:",[0,12],";width:",[0,726],"}\n.",[1],"free-title{color:rgba(0,0,0,.84);font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;line-height:",[0,45],";margin-bottom:",[0,24],";margin-top:",[0,42],";text-align:center}\n.",[1],"free-desc{color:rgba(0,0,0,.6);font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;line-height:",[0,37],";margin-bottom:",[0,50],";text-align:center}\n.",[1],"free-btn{background-image:linear-gradient(-45deg,#ffeb85,#fece00);background:#ffd100;border-radius:",[0,45],";bottom:",[0,80],";color:rgba(0,0,0,.84);font-family:PingFangSC-Semibold;font-size:",[0,30],";height:",[0,90],";left:0;letter-spacing:0;line-height:",[0,90],";margin:auto;position:absolute;right:0;text-align:center;width:",[0,678],"}\n.",[1],"share{position:relative}\n.",[1],"share-envelope{height:",[0,600],";width:",[0,560],"}\n.",[1],"share-btn{background-color:initial;background-image:url(\x22https://p0.meituan.net/travelcube/9dac256fa2b7df32f3f4f1380acd3de014326.png\x22);background-repeat:no-repeat;background-size:100% auto;bottom:",[0,106],";color:#be5729;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;height:",[0,96],";left:0;letter-spacing:0;line-height:",[0,90],";margin:auto;position:absolute;right:0;text-align:center;width:",[0,400],";z-index:99}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./bus-miniprogram/pages/order-detail/index.wxss:1:157)",{path:"./bus-miniprogram/pages/order-detail/index.wxss"});
}