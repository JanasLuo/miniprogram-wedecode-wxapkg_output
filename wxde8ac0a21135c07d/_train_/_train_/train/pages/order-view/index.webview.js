$gwx97_XC_83=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_83 || [];
function gz$gwx97_XC_83_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'page '],[[2,'?:'],[[6],[[7],[3,'tips']],[3,'hasCancel']],[1,'has-cancel'],[1,'']]])
Z([[7],[3,'isOrderExpired']])
Z([[7],[3,'errorTips']])
Z([3,'page-content'])
Z([3,'tipsClickHandler'])
Z([[7],[3,'countdown']])
Z([[7],[3,'detail']])
Z([[7],[3,'tips']])
Z([3,'changeTicketHandler'])
Z([3,'refundTicketHandler'])
Z([3,'showTimeTable'])
Z(z[6])
Z([3,'detailTipsHandler'])
Z(z[6])
Z([[7],[3,'orderDetailTips']])
Z([[6],[[7],[3,'tips']],[3,'hasCancel']])
Z([3,'cancelOrderHandler'])
Z([3,'cancel-btn'])
Z([3,'取消订单'])
Z([[6],[[7],[3,'tips']],[3,'hasDelete']])
Z([3,'hideOrderHandler'])
Z([3,'delete-btn'])
Z([3,'删除订单'])
Z([[6],[[7],[3,'tips']],[3,'hasPay']])
Z([3,'showPayDetailHandler'])
Z([3,'submitOrderHandler'])
Z([[7],[3,'orderCoupon']])
Z([[6],[[7],[3,'payDetail']],[3,'orderPrice']])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payDetailText']])
Z([3,'timeTableHandler'])
Z([[7],[3,'timeTable']])
Z([3,'confirmRefundHandler'])
Z([3,'refundTipsHandler'])
Z([[7],[3,'refundTicket']])
Z([3,'closeRefundPassHandler'])
Z([3,'saveRefundPassHandler'])
Z([3,'selectRefundPassengerHandler'])
Z(z[34])
Z([3,'cancelRefundTypeHandler'])
Z([3,'confirmRefundTypeHandler'])
Z([[7],[3,'paperReturnInfo']])
Z([[2,'||'],[[7],[3,'showRebook']],[[7],[3,'showBuyReturn']]])
Z([3,'tab'])
Z([[7],[3,'showRebook']])
Z([3,'rebook'])
Z([3,'tab-item'])
Z([3,'tab-text'])
Z([3,'重新预定'])
Z([[7],[3,'showBuyReturn']])
Z([3,'buyReturn'])
Z(z[46])
Z(z[47])
Z([3,'预定返程'])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_83_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_83=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_83=true;
var x=['./train/pages/order-view/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_83_1()
var oJ8B=_n('view')
_rz(z,oJ8B,'class',0,e,s,gg)
var xK8B=_v()
_(oJ8B,xK8B)
if(_oz(z,1,e,s,gg)){xK8B.wxVkey=1
var oL8B=_n('error-page')
_rz(z,oL8B,'errorTips',2,e,s,gg)
_(xK8B,oL8B)
}
else{xK8B.wxVkey=2
var cN8B=_n('view')
_rz(z,cN8B,'class',3,e,s,gg)
var oR8B=_mz(z,'tips',['bind:tipsClickHandler',4,'countdown',1,'detail',2,'tips',3],[],e,s,gg)
_(cN8B,oR8B)
var lS8B=_mz(z,'tickets',['bind:changeTicketHandler',8,'bind:refundTicketHandler',1,'bind:showTimeTable',2,'detail',3],[],e,s,gg)
_(cN8B,lS8B)
var aT8B=_mz(z,'order-detail-tips',['bind:detailTipsHandler',12,'detail',1,'orderDetailTips',2],[],e,s,gg)
_(cN8B,aT8B)
var hO8B=_v()
_(cN8B,hO8B)
if(_oz(z,15,e,s,gg)){hO8B.wxVkey=1
var tU8B=_mz(z,'view',['bindtap',16,'class',1],[],e,s,gg)
var eV8B=_oz(z,18,e,s,gg)
_(tU8B,eV8B)
_(hO8B,tU8B)
}
var oP8B=_v()
_(cN8B,oP8B)
if(_oz(z,19,e,s,gg)){oP8B.wxVkey=1
var bW8B=_mz(z,'view',['bindtap',20,'class',1],[],e,s,gg)
var oX8B=_oz(z,22,e,s,gg)
_(bW8B,oX8B)
_(oP8B,bW8B)
}
var cQ8B=_v()
_(cN8B,cQ8B)
if(_oz(z,23,e,s,gg)){cQ8B.wxVkey=1
var xY8B=_mz(z,'pay-detail',['bindshowPayDetail',24,'bindsubmitOrder',1,'orderCoupon',2,'orderPrice',3,'payDetail',4,'payDetailText',5],[],e,s,gg)
_(cQ8B,xY8B)
}
var oZ8B=_mz(z,'time-table',['bind:closeTimeTable',30,'timeTable',1],[],e,s,gg)
_(cN8B,oZ8B)
var f18B=_mz(z,'refund-tips',['bind:confirmRefundHandler',32,'bind:refundTipsHandler',1,'refundTicket',2],[],e,s,gg)
_(cN8B,f18B)
var c28B=_mz(z,'refund-passenger',['bind:closeRefundPassHandler',35,'bind:saveRefundPassHandler',1,'bind:selectRefundPassengerHandler',2,'refundTicket',3],[],e,s,gg)
_(cN8B,c28B)
var h38B=_mz(z,'refund-type',['bind:cancelRefundTypeHandler',39,'bind:confirmRefundTypeHandler',1,'paperReturnInfo',2],[],e,s,gg)
_(cN8B,h38B)
hO8B.wxXCkey=1
oP8B.wxXCkey=1
cQ8B.wxXCkey=1
cQ8B.wxXCkey=3
_(xK8B,cN8B)
var fM8B=_v()
_(xK8B,fM8B)
if(_oz(z,42,e,s,gg)){fM8B.wxVkey=1
var o48B=_n('view')
_rz(z,o48B,'class',43,e,s,gg)
var c58B=_v()
_(o48B,c58B)
if(_oz(z,44,e,s,gg)){c58B.wxVkey=1
var l78B=_mz(z,'view',['bindtap',45,'class',1],[],e,s,gg)
var a88B=_n('view')
_rz(z,a88B,'class',47,e,s,gg)
var t98B=_oz(z,48,e,s,gg)
_(a88B,t98B)
_(l78B,a88B)
_(c58B,l78B)
}
var o68B=_v()
_(o48B,o68B)
if(_oz(z,49,e,s,gg)){o68B.wxVkey=1
var e08B=_mz(z,'view',['bindtap',50,'class',1],[],e,s,gg)
var bA9B=_n('view')
_rz(z,bA9B,'class',52,e,s,gg)
var oB9B=_oz(z,53,e,s,gg)
_(bA9B,oB9B)
_(e08B,bA9B)
_(o68B,e08B)
}
c58B.wxXCkey=1
o68B.wxXCkey=1
_(fM8B,o48B)
}
fM8B.wxXCkey=1
}
xK8B.wxXCkey=1
xK8B.wxXCkey=3
xK8B.wxXCkey=3
_(r,oJ8B)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_83";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_83();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/order-view/index.wxml'] = [$gwx97_XC_83, './train/pages/order-view/index.wxml'];else __wxAppCode__['train/pages/order-view/index.wxml'] = $gwx97_XC_83( './train/pages/order-view/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/order-view/index.wxss'] = setCssToHead([".",[1],"page{background-color:#f4f4f4;display:flex;flex-direction:column;height:100vh}\n.",[1],"page .",[1],"cancel-btn,.",[1],"page .",[1],"delete-btn{border:1px solid #ccc;border-radius:",[0,6],";color:#666;font-size:",[0,32],";height:",[0,70],";line-height:",[0,70],";margin:",[0,60]," auto;text-align:center;width:",[0,360],"}\n.",[1],"page .",[1],"tab{align-items:center;background-color:#fff;border-top:1px solid #e5e5e5;display:flex;font-size:",[0,30],";height:",[0,103],";padding:0 0 calc(constant(safe-area-inset-bottom) / 2);width:100%;z-index:99}\n.",[1],"page .",[1],"tab .",[1],"tab-item{color:#005ade;flex:1;font-weight:700;text-align:center}\n.",[1],"page .",[1],"tab .",[1],"tab-item wx-image{height:",[0,40],";margin:",[0,14]," 0;width:",[0,40],"}\n.",[1],"page-content{flex:1;min-height:0;overflow-y:scroll}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/order-view/index.wxss:1:562)",{path:"./train/pages/order-view/index.wxss"});
}