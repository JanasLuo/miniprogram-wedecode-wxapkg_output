$gwx78_XC_132=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_132 || [];
function gz$gwx78_XC_132_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_132_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_132_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_132_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_132_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_132_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_132=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_132=true;
var x=['./ticket/pages/ticketSession/components/number-controller/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_132_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_132";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_132();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/ticketSession/components/number-controller/index.wxml'] = [$gwx78_XC_132, './ticket/pages/ticketSession/components/number-controller/index.wxml'];else __wxAppCode__['ticket/pages/ticketSession/components/number-controller/index.wxml'] = $gwx78_XC_132( './ticket/pages/ticketSession/components/number-controller/index.wxml' );
	;__wxRoute = "ticket/pages/ticketSession/components/number-controller/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/ticketSession/components/number-controller/index.js";define("ticket/pages/ticketSession/components/number-controller/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../../common/WXAPI"))&&t.__esModule?t:{default:t};Component({properties:{minCount:{type:Number,value:0,observer:function(){this.checkoutDisabled()}},maxCount:{type:Number,value:10,observer:function(){this.checkoutDisabled()}},stock:{type:Number,value:null,observer:function(){this.checkoutDisabled()}},count:{type:Number,value:0,observer:function(){this.checkoutDisabled()}},selectedDeal:{type:Boolean,value:!0,observer:function(){}},isCareFont:{type:Boolean,value:!1}},previousCount:0,data:{minusDisabled:!0,addDisabled:!0},observers:{count:function(t){t!==this.previousCount&&(this.triggerEvent("allChange",t),this.previousCount=t)}},methods:{checkoutDisabled:function(){var t=!1,e=!1,a=this.data,i=a.minCount,o=a.maxCount,u=a.stock,n=a.count;n<=i&&(t=!0),(n>=o||n>=u)&&(e=!0),this.setData({minusDisabled:t,addDisabled:e})},reduce:function(){if(!this.data.minusDisabled&&this.data.selectedDeal){var t=this.data||{},e=t.count,a=t.minCount;(e-=1)<a&&(e=a),this.updateCount(e)}},add:function(){if(!this.data.addDisabled&&this.data.selectedDeal){var t=this.data,e=t.count,a=t.maxCount;(e+=1)>=a&&(e=a),this.updateCount(e)}},inputCount:function(t){var e=this.data||{},a=e.maxCount,i=e.minCount,o=t&&t.detail&&t.detail.value||0;o=Number(o)||0,o=Math.min(Math.max(o,i),a),this.updateCount(o)},updateCount:function(t){if(void 0===t&&(t=0),t>this.data.stock&&this.data.stock>=0)return t=this.data.stock||0,void e.default.showToast({icon:"none",title:"库存不足"});this.triggerEvent("change",t)}}});
},{isPage:false,isComponent:true,currentFile:'ticket/pages/ticketSession/components/number-controller/index.js'});require("ticket/pages/ticketSession/components/number-controller/index.js");