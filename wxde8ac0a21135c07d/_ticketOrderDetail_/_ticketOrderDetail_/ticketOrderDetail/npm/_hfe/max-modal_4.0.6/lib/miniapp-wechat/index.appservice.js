$gwx79_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_46 || [];
function gz$gwx79_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'visibility']])
Z([[7],[3,'animation']])
Z([3,'onClick'])
Z([3,'catchClick'])
Z([3,'rax-modal-mask'])
Z([[7],[3,'maskStyleState']])
Z(z[3])
Z([3,'rax-modal-main'])
Z([[7],[3,'contentStyleState']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_46=true;
var x=['./ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_46_1()
var o6N=_v()
_(r,o6N)
if(_oz(z,0,e,s,gg)){o6N.wxVkey=1
var l7N=_mz(z,'view',['animation',1,'bindtap',1,'catchtouchmove',2,'class',3,'style',4],[],e,s,gg)
var a8N=_mz(z,'view',['catchtap',6,'class',1,'style',2],[],e,s,gg)
var t9N=_n('slot')
_(a8N,t9N)
_(l7N,a8N)
_(o6N,l7N)
}
o6N.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.wxml'] = [$gwx79_XC_46, './ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.wxml'] = $gwx79_XC_46( './ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.js";define("ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticketOrderDetail",{privacyMode:!0}),e=/\B([A-Z])/g,i=function(e,i){var n,a;e.timer&&clearTimeout(e.timer),i?((a=t.createAnimation({duration:300,timingFunction:"ease"})).opacity(1).step(),e.setData({visibility:i},(function(){e.timer=setTimeout((function(){e.setData({animation:a.export()}),e.timer=null}),50),e.triggerEvent("onShow"),e.triggerEvent("Show")}))):((n=t.createAnimation({duration:300,timingFunction:"ease"})).opacity(0).step(),e.setData({animation:n.export()},(function(){e.timer=setTimeout((function(){e.setData({visibility:i},(function(){e.triggerEvent("onHide"),e.triggerEvent("Hide")})),e.timer=null}),300)})))},n=function(t,e,i){var n=a(e),o=a(i);t.setData({maskStyleState:n,contentStyleState:o})};function a(t){var i="";return Object.keys(t).forEach((function(n){i+=n.replace(e,"-$1").toLowerCase()+": "+t[n]+";"})),i}Component({data:{visibility:!1,maskStyleState:"",contentStyleState:"",animation:{}},properties:{visible:{type:Boolean,value:!1},maskStyle:{type:Object,value:{}},contentStyle:{type:Object,value:{}},maskCanBeClick:{type:Boolean,value:!0},delay:{type:Number,value:0},duration:{type:Number,value:300}},options:{styleIsolation:"apply-shared"},attached:function(){var t=this,e=this.properties,a=e.delay,o=e.visible,r=e.maskStyle,s=e.contentStyle;o&&(a?setTimeout((function(){i(t,o)}),a):i(this,o),n(this,r,s))},observers:{visible:function(t){var e=this;this.data.visibility!==t&&(this.properties.delay?setTimeout((function(){i(e,t)}),this.properties.delay):i(this,t))},"maskStyle, contentStyle":function(t,e){n(this,t,e)}},methods:{onClick:function(){this.properties.maskCanBeClick&&(this.triggerEvent("onHide"),this.triggerEvent("Hide")),this.triggerEvent("onMaskClick"),this.triggerEvent("MaskClick")},catchClick:function(){}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.js'});require("ticketOrderDetail/npm/_hfe/max-modal_4.0.6/lib/miniapp-wechat/index.js");