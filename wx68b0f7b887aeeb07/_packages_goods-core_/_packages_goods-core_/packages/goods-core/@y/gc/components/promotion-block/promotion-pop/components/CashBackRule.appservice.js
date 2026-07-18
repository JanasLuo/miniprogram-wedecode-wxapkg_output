$gwx63_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx63_XC_47 || [];
function gz$gwx63_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cashback-popup'])
Z([3,'_tic'])
Z([[2,'&&'],[[7],[3,'isCashbackPro']],[[7],[3,'isCashbackProStoredValue']]])
Z(z[1])
Z([[7],[3,'isCashbackPro']])
})(__WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx63_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx63_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx63_XC_47=true;
var x=['./packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx63_XC_47_1()
var lKH=_n('view')
_rz(z,lKH,'class',0,e,s,gg)
var aLH=_v()
_(lKH,aLH)
if(_oz(z,2,e,s,gg)){aLH.wxVkey=1
}
else{aLH.wxVkey=2
var tMH=_v()
_(aLH,tMH)
if(_oz(z,4,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
}
aLH.wxXCkey=1
_(r,lKH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx63_XC_47";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx63_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'] = [$gwx63_XC_47, './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'];else __wxAppCode__['packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml'] = $gwx63_XC_47( './packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.wxml' );
	;__wxRoute = "packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule";__wxRouteBegin = true;__wxAppCurrentFile__="packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js";define("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var r=require("~/r");r("+PuM",Object.assign({},require("~/v.js").modules,{"+PuM":function(a,t,r){r.r(t);var e={name:"CashBackRule",props:{promotionActivity:Object,isCashbackPro:Boolean,cashbackProData:Boolean,cashbackPro:{type:Object,default:()=>({})}},data:()=>({testData:"111"}),computed:{feedbackLimitDays(){if(!this.isCashbackPro)return null;var{promotion:a={}}=this.cashbackPro,{key:t}=a,{feedbackLimitDays:r}=this.promotionActivity[t];return r},isCashbackProStoredValue(){if(!this.isCashbackPro)return null;var{promotion:a={}}=this.cashbackPro,{key:t}=a,{cashbackType:r}=this.promotionActivity[t];return"storedValue"===r},getCashbackProPopupDesc(){if(!this.isCashbackPro)return"";var{promotion:a={}}=this.cashbackPro,{limitType:t,cashbackLimit:r,activityLimit:e}=a,s="";switch(t){case"mix":s="所有在本店支付的订单中前"+e+"笔订单，同时也是你在本店支付的前"+r+"笔订单，";break;case"buyer":s="你在本店支付的前"+r+"笔订单，";break;case"none":default:s="在本店支付";}return s},cashBackProRuleStr(){if(!this.isCashbackPro)return"";var{cashbackProTitle:a,promotion:t={}}=this.cashbackPro,{startTime:r,endTime:e,cashbackStart:s,cashbackEnd:i,cashbackMethod:c}=t,o=s===i?s+"%":s+"%-"+i+"%",h="random"===c?"随机":"",n=r+" 至 "+e+" 期间，"+this.getCashbackProPopupDesc+"可"+h+"获得订单实付金额"+o+"的"+a+"，运费不参与计算";return this.testData=n,n},cashBackRuleStr(){var{promotion:a={}}=this.cashbackPro,{type:t,limit:r,startTime:e,endTime:s,maxCashBack:i}=a,c="";i&&(c=e+"至"+s+"期间，在本店"+(1===r?"首":"前"+r)+"笔订单支付成功，"+("fixed"===t?"可获得":"可随机获得")+"返现；");return this.testData=c,c}},ud:!0},s=r("9ZMt");t.default=s.default.component(e)}}));
},{isPage:false,isComponent:true,currentFile:'packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js'});require("packages/goods-core/@y/gc/components/promotion-block/promotion-pop/components/CashBackRule.js");