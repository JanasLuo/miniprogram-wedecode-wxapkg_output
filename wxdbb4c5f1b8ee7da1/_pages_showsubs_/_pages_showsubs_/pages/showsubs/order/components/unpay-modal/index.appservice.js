$gwx14_XC_108=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_108 || [];
function gz$gwx14_XC_108_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_108_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_108_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_108_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'orderDetail']])
Z([[2,'==='],[[7],[3,'modalType']],[1,'last-chance-unpay']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_108_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_108_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_108=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_108=true;
var x=['./pages/showsubs/order/components/unpay-modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_108_1()
var xWAB=_v()
_(r,xWAB)
if(_oz(z,0,e,s,gg)){xWAB.wxVkey=1
var oXAB=_v()
_(xWAB,oXAB)
if(_oz(z,1,e,s,gg)){oXAB.wxVkey=1
}
oXAB.wxXCkey=1
}
xWAB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_108";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_108();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/unpay-modal/index.wxml'] = [$gwx14_XC_108, './pages/showsubs/order/components/unpay-modal/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/unpay-modal/index.wxml'] = $gwx14_XC_108( './pages/showsubs/order/components/unpay-modal/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/unpay-modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/unpay-modal/index.js";define("pages/showsubs/order/components/unpay-modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MovieComponent({properties:{orderId:{value:0,type:Number},modalType:{value:"unpay",type:String},orderDetailPageType:{value:0,type:Number}},data:{orderDetail:null},attached:function(){this.getOrderDetail()},methods:{getOrderDetail:function(){var t=this;return function(e){return function(){var t=e.apply(this,arguments);return new Promise((function(e,r){return function a(o,n){try{var d=t[o](n),i=d.value}catch(e){return void r(e)}if(!d.done)return Promise.resolve(i).then((function(e){a("next",e)}),(function(e){a("throw",e)}));e(i)}("next")}))}}(regeneratorRuntime.mark((function r(){var a,o,n,d;return regeneratorRuntime.wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(t.data.orderId){r.next=2;break}return r.abrupt("return");case 2:return r.next=4,e.request().get("/myshow/ajax/tx/order/detail/v2/"+t.data.orderId).host("showApi").end().then((function(e){return e.body})).catch((function(e){return{code:500,msg:"获取订单失败"}}));case 4:if(a=r.sent,o=a.code,n=a.data,d=a.msg,200===o){r.next=13;break}if(200===o){r.next=12;break}return d&&wx.showToast({title:d,icon:"none"}),r.abrupt("return");case 12:return r.abrupt("return");case 13:n.common.showInfo.postUrl=e.img(n.common.showInfo.postUrl,144,192),t.setData({orderDetail:n});case 15:case"end":return r.stop()}}),r,t)})))()},gotoOrderDetail:function(){this.data.orderId&&(this.closeModal(),2===this.data.orderDetailPageType?e.goto("/pages/showsubs/order/v2/detail?id="+this.data.orderId):e.goto("/pages/showsubs/order/detail?id="+this.data.orderId+"&orderDetailPageType="+(this.data.orderDetailPageType?this.data.orderDetailPageType:"")))},cancelOrderAndOrder:function(){this.data.orderId&&(this.triggerEvent("cancelOrderAndOrder",{orderId:this.data.orderId}),this.triggerEvent("closeModal"))},closeModal:function(){this.setData({orderDetail:null}),this.triggerEvent("closeModal")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/unpay-modal/index.js'});require("pages/showsubs/order/components/unpay-modal/index.js");