$gwx72_XC_67=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx72_XC_67 || [];
function gz$gwx72_XC_67_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1)return __WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1
__WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'status-icon'])
Z([[7],[3,'statusIconUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1);return __WXML_GLOBAL__.ops_cached.$gwx72_XC_67_1
}
__WXML_GLOBAL__.ops_set.$gwx72_XC_67=z;
__WXML_GLOBAL__.ops_init.$gwx72_XC_67=true;
var x=['./bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx72_XC_67_1()
var xS1=_mz(z,'image',['class',0,'src',1],[],e,s,gg)
_(r,xS1)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx72_XC_67";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx72_XC_67();	if (__vd_version_info__.delayedGwx) __wxAppCode__['bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'] = [$gwx72_XC_67, './bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'];else __wxAppCode__['bus-miniprogram/pages/order-detail/components/status-tips/index.wxml'] = $gwx72_XC_67( './bus-miniprogram/pages/order-detail/components/status-tips/index.wxml' );
	;__wxRoute = "bus-miniprogram/pages/order-detail/components/status-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="bus-miniprogram/pages/order-detail/components/status-tips/index.js";define("bus-miniprogram/pages/order-detail/components/status-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=(0,require("../../../../../@babel/runtime/helpers/interopRequireDefault").default)(require("../../order-status"));Component({properties:{orderInfo:{type:Object,observer:function(){this.initOrderStatus()}},countdownStr:{type:String,observer:function(){this.initOrderStatus()}}},options:{},data:{statusIconUrl:"",orderDesc:""},methods:{initOrderStatus:function(){var t=this.getStatusTips(this.data.orderInfo.orderStatus),e=this.initOrderDesc();this.setData({statusIconUrl:t,orderDesc:e})},getStatusTips:function(e){var a=[t.default.TICKETING,t.default.TICKET_REFUNDING].indexOf(e)>-1,d=[t.default.MONEY_REFUNDING,t.default.MONEY_FORCE_REFUNDING,t.default.CHANGING].indexOf(e)>-1,n=[t.default.FAILED,t.default.TICKET_FAIL,t.default.TICKET_REFUND_FAIL,t.default.TICKET_PARTIAL_REFUND_FAIL].indexOf(e)>-1,r=[t.default.TO_PAY].indexOf(e)>-1,s="https://p0.meituan.net/travelcube/1e0a66af0e208ecfe145e6a337fd836d438.png";return d?s="https://p0.meituan.net/travelcube/ac14e79c913d7b1a6e261a84d9e9171a1908.png@44w_44h_80q":a?s="https://p0.meituan.net/travelcube/51eaac4bbddba766811fe364d4893ba291768.gif":n?s="https://p0.meituan.net/travelcube/501184ff570c41cea4c8fd524ef18c4c1946.png@44w_44h_80q":r&&(s="https://p0.meituan.net/travelcube/d5af06380d923fc3cd7b62e24ab7616f1340.png"),s},initOrderDesc:function(){var e=this.data.orderInfo&&this.data.orderInfo.orderStatus,a="",d=this.data.orderInfo&&this.data.orderInfo.orderStatusDesc;switch(e){case t.default.TO_PAY:var n=this.data.countdownStr&&this.data.countdownStr.split(":")[0]||"",r=this.data.countdownStr&&this.data.countdownStr.split(":")[1]||"",s='<span style="display: inline-block; width: 15px; height: 15px; padding: 2px; box-sizing: border-box; border-radius: 3px; font-size: 10px; line-height: 11px; background-color:#FFF9E6;">';a='余票变动频繁，请在<span style="display: inline-block; padding: 0 3px; font-family: PingFangSC-Medium; color:#A16C00;">'.concat(s+n+'</span><span style="display: inline-block; width: 8px;">:</span>'+s+r+"</span>","</span>内完成支付");break;case t.default.CHANGING:case t.default.CHANGE_SUCCESS:case t.default.TICKETING:case t.default.TICKET_FAIL:case t.default.TICKET_REFUNDING:case t.default.TICKET_REFUND_FAIL:case t.default.TICKET_REFUND_SUCCESS:case t.default.TICKET_PARTIAL_REFUND_SUCCESS:case t.default.TICKET_PARTIAL_REFUND_FAIL:case t.default.MONEY_REFUNDING:case t.default.MONEY_REFUND_SUCCESS:a="";break;default:a=d}return a}}});
},{isPage:false,isComponent:true,currentFile:'bus-miniprogram/pages/order-detail/components/status-tips/index.js'});require("bus-miniprogram/pages/order-detail/components/status-tips/index.js");