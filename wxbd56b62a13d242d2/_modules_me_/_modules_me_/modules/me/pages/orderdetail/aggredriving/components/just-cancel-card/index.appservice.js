$gwx8_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_27 || [];
function gz$gwx8_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orderInfo']])
Z([3,'just-cancel-card'])
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_27=true;
var x=['./modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml','./dispatch-failed.wxml','./driver-cancel.wxml','./user-cancel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_27_1()
var cFH=_v()
_(r,cFH)
if(_oz(z,0,e,s,gg)){cFH.wxVkey=1
var hGH=_n('view')
_rz(z,hGH,'class',1,e,s,gg)
var oHH=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,hGH,gg);
_ic(x[2],e_,x[0],e,s,hGH,gg);
_ic(x[3],e_,x[0],e,s,hGH,gg);
oHH.pop()
oHH.pop()
oHH.pop()
_(cFH,hGH)
}
cFH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml'] = [$gwx8_XC_27, './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml'];else __wxAppCode__['modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml'] = $gwx8_XC_27( './modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.wxml' );
	;__wxRoute = "modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js";define("modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=require("../../common/order/const"),r=require("../../common/route/const"),o=require("../../common/route/api"),n=require("../../logic/util"),i=(e=require("../../../../../common/PlatformUtils"))&&e.__esModule?e:{default:e};var a=function(e){return e.reorder="reorder",e}(a||{});Component({properties:{orderInfo:Object,startAddress:Object,endAddress:Object},data:{countDown:10},lifetimes:{attached:function(){this.startTimer()},detached:function(){this.stopTimer()}},methods:{startTimer:function(){var e=this;-1!==[t.OrderState.driverCancelled_920,t.OrderState.serviceCancelled_930].indexOf(this.data.orderInfo.orderState)&&(this.timer=setInterval((function(){var t=e.data.countDown-1;t>0?e.setData({countDown:t}):(e.stopTimer(),e.triggerEvent(a.reorder))}),1e3))},stopTimer:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},onBackTap:function(){this.stopTimer(),(0,o.gotoDrivingHome)()},onReorderTap:function(){this.stopTimer(),this.triggerEvent(a.reorder)},onServiceTap:function(){(0,n.callSpServicePhone)(this.data.orderInfo.spPhone)},onPoliceTap:function(){i.default.openEmbeddedSinanMp(r.PageUrl.callpolice)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onBackTap",type:"bind:tap"},{name:"onReorderTap",type:"bind:tap"}],tmsComponentName:"just-cancel-card"});
},{isPage:false,isComponent:true,currentFile:'modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js'});require("modules/me/pages/orderdetail/aggredriving/components/just-cancel-card/index.js");