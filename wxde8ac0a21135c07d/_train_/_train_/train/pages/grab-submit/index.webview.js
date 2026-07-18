$gwx97_XC_64=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_64 || [];
function gz$gwx97_XC_64_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'full-page bg grab-submit-page'])
Z([3,'scroll-box'])
Z([[7],[3,'ticketDates']])
Z([[7],[3,'isStudent']])
Z([[7],[3,'ticketInfo']])
Z([3,'child-ticket-tips'])
Z([[2,'!'],[[7],[3,'selectedChildPassengerCount']]])
Z([3,'儿童票暂收取成人票价，出票后退还差额'])
Z([3,'handleLogin'])
Z([[7],[3,'account12306']])
Z(z[9])
Z([3,'handlePassengerSelect'])
Z([3,'handlePassengerNeedRefresh'])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'childrenAddAdultTip']])
Z([[7],[3,'isNotStudentDiscountSeat']])
Z(z[3])
Z([[7],[3,'selectedPassengers']])
Z(z[4])
Z([3,'t-cell'])
Z([3,'t-cell-label'])
Z([3,'联系手机'])
Z([3,'t-cell-fill'])
Z([3,'handlePhoneInput'])
Z([3,'11'])
Z([3,'接收抢票成功短信'])
Z([3,'color:#999'])
Z([3,'number'])
Z([[7],[3,'phone']])
Z([3,'handleSpeedUpLevelChange'])
Z([[2,'||'],[[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]],[[2,'!=='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]]])
Z([[7],[3,'speedUpLevel']])
Z([[7],[3,'speedUpPackConfig']])
Z([[7],[3,'speedUpPackItems']])
Z([[7],[3,'speedUpPackLevels']])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]],[[2,'!'],[[6],[[7],[3,'speedTraceInfo']],[3,'name']]]])
Z([[7],[3,'speedTraceInfo']])
Z([[2,'||'],[[6],[[7],[3,'speedUpLevel']],[3,'name']],[1,'']])
Z([3,'handlePayWayChange'])
Z([[7],[3,'payChannel']])
Z([[7],[3,'payWay']])
Z([3,'handleVoucherTap'])
Z([[7],[3,'voucherFlag']])
Z([[2,'||'],[[2,'==='],[[6],[[7],[3,'vouchers']],[3,'length']],[1,0]],[[2,'==='],[[6],[[7],[3,'selectedPassengers']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'voucherType']],[3,'typeTitle']])
Z([[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[2,'||'],[[6],[[7],[3,'voucher']],[3,'minMoney']],[1,0]]])
Z([[7],[3,'voucher']])
Z([3,'handleSubmit'])
Z([[7],[3,'hasStudentTicket']])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'selectedPassengers']],[3,'length']]]])
Z([[2,'==='],[[6],[[7],[3,'payWay']],[3,'type']],[1,2]])
Z([[7],[3,'payDetail']])
Z([[7],[3,'payPrice']])
Z([[6],[[7],[3,'studentChildrenTips']],[3,'studentHighPriceTip']])
Z([[2,'||'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'voucher']],[3,'value']],[[2,'>='],[[2,'*'],[[7],[3,'ticketsPrice']],[1,100]],[[6],[[7],[3,'voucher']],[3,'minMoney']]]],[[6],[[7],[3,'voucher']],[3,'value_f']]],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_64_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_64=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_64=true;
var x=['./train/pages/grab-submit/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_64_1()
var h7PB=_n('view')
_rz(z,h7PB,'class',0,e,s,gg)
var o8PB=_n('view')
_rz(z,o8PB,'class',1,e,s,gg)
var c9PB=_mz(z,'submit-header',['dates',2,'isStudent',1,'ticketInfo',2],[],e,s,gg)
_(o8PB,c9PB)
var o0PB=_mz(z,'view',['class',5,'hidden',1],[],e,s,gg)
var lAQB=_n('text')
var aBQB=_oz(z,7,e,s,gg)
_(lAQB,aBQB)
_(o0PB,lAQB)
_(o8PB,o0PB)
var tCQB=_mz(z,'submit-12306',['bind:login',8,'username',1],[],e,s,gg)
_(o8PB,tCQB)
var eDQB=_mz(z,'submit-passenger',['account12306',10,'bind:change',1,'bind:refresh',2,'childrenAddAdultTip',3,'isNotStudentDiscountSeat',4,'isStudent',5,'selectedPassengers',6,'ticketInfo',7],[],e,s,gg)
_(o8PB,eDQB)
var bEQB=_n('view')
_rz(z,bEQB,'class',18,e,s,gg)
var oFQB=_n('view')
_rz(z,oFQB,'class',19,e,s,gg)
var xGQB=_oz(z,20,e,s,gg)
_(oFQB,xGQB)
_(bEQB,oFQB)
var oHQB=_n('view')
_rz(z,oHQB,'class',21,e,s,gg)
var fIQB=_mz(z,'input',['bindinput',22,'maxlength',1,'placeholder',2,'placeholderStyle',3,'type',4,'value',5],[],e,s,gg)
_(oHQB,fIQB)
_(bEQB,oHQB)
_(o8PB,bEQB)
var cJQB=_mz(z,'submit-acceleration',['bind:change',28,'hidden',1,'speedUpLevel',2,'speedUpPackConfig',3,'speedUpPackItems',4,'speedUpPackLevels',5],[],e,s,gg)
_(o8PB,cJQB)
var hKQB=_mz(z,'submit-speed-trace',['hidden',34,'speedTraceInfo',1,'speedUpLevelName',2],[],e,s,gg)
_(o8PB,hKQB)
var oLQB=_mz(z,'submit-pay-way',['bind:change',37,'payChannel',1,'payWay',2],[],e,s,gg)
_(o8PB,oLQB)
var cMQB=_mz(z,'submit-voucher',['bind:ontap',40,'flag',1,'hidden',2,'typeTitle',3,'validate',4,'voucher',5],[],e,s,gg)
_(o8PB,cMQB)
_(h7PB,o8PB)
var oNQB=_mz(z,'submit-btn',['bind:submit',46,'hasStudentTicket',1,'hasTicket',2,'isPayFirst',3,'payDetail',4,'payPrice',5,'studentHighPriceTip',6,'voucherPrice',7],[],e,s,gg)
_(h7PB,oNQB)
_(r,h7PB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_64";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_64();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/grab-submit/index.wxml'] = [$gwx97_XC_64, './train/pages/grab-submit/index.wxml'];else __wxAppCode__['train/pages/grab-submit/index.wxml'] = $gwx97_XC_64( './train/pages/grab-submit/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/grab-submit/index.wxss'] = setCssToHead([[2,"./train/scss/base.wxss"],[2,"./train/scss/fonts/iconfont.wxss"],".",[1],"grab-submit-page{padding-bottom:0;padding-top:0}\n.",[1],"child-ticket-tips{background-color:#ffe5d9;box-sizing:border-box;color:#ff7331;font-family:PingFangSC-Regular;font-size:12px;height:37px;letter-spacing:0;line-height:37px;padding-left:20px;text-align:left;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/grab-submit/index.wxss:1:3551)",{path:"./train/pages/grab-submit/index.wxss"});
}