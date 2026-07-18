$gwx_XC_169=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_169 || [];
function gz$gwx_XC_169_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_169_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_169_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_169_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-item'])
Z([3,'user-avatar'])
Z([3,'aspectFill'])
Z([[6],[[6],[[7],[3,'order']],[3,'coachInfo']],[3,'avatarUrl']])
Z([[2,'==='],[[6],[[6],[[7],[3,'order']],[3,'orderStatus']],[3,'status']],[1,'OBLIGATION']])
Z([3,'onCountDownFinish'])
Z([3,'control-count-down'])
Z([3,'还剩 mm:ss 订单自动取消'])
Z([[12],[[6],[[7],[3,'utils']],[3,'getMillisecondsRemaining']],[[5],[[6],[[7],[3,'order']],[3,'paymentDeadTime']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_169_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_169_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_169=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_169=true;
var x=['./pages/student/order/components/OrderItem/OrderItem.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_169_1()
var tMUB=_n('view')
_rz(z,tMUB,'class',0,e,s,gg)
var bOUB=_mz(z,'oss-image',['class',1,'mode',1,'url',2],[],e,s,gg)
_(tMUB,bOUB)
var eNUB=_v()
_(tMUB,eNUB)
if(_oz(z,4,e,s,gg)){eNUB.wxVkey=1
var oPUB=_mz(z,'van-count-down',['bind:finish',5,'class',1,'format',2,'time',3],[],e,s,gg)
_(eNUB,oPUB)
}
eNUB.wxXCkey=1
eNUB.wxXCkey=3
_(r,tMUB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_169";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_169();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/student/order/components/OrderItem/OrderItem.wxml'] = [$gwx_XC_169, './pages/student/order/components/OrderItem/OrderItem.wxml'];else __wxAppCode__['pages/student/order/components/OrderItem/OrderItem.wxml'] = $gwx_XC_169( './pages/student/order/components/OrderItem/OrderItem.wxml' );
	;__wxRoute = "pages/student/order/components/OrderItem/OrderItem";__wxRouteBegin = true;__wxAppCurrentFile__="pages/student/order/components/OrderItem/OrderItem.js";define("pages/student/order/components/OrderItem/OrderItem.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("miniprogram-computed").behavior;Component({behaviors:[t],properties:{order:Object},options:{styleIsolation:"shared"},computed:{orderStatus:function(t){var r=t.order,e=r.orderStatus,o=r.orderItemList[0].afterSaleStatus;return"REFUNDING"===o.status||"SUCCESS"===o.status?o:e}},data:{},methods:{onCountDownFinish:function(){this.setData({"order.orderStatus.status":"CANCELED","order.orderStatus.statusName":"交易关闭"}),console.log(this.data.order)}}});
},{isPage:false,isComponent:true,currentFile:'pages/student/order/components/OrderItem/OrderItem.js'});require("pages/student/order/components/OrderItem/OrderItem.js");