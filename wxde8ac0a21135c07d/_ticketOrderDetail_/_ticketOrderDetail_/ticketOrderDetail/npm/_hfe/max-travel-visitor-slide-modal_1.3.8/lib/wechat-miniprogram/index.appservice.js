$gwx79_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_54 || [];
function gz$gwx79_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'catchMove'])
Z([3,'slide-modal-out-wrap'])
Z([[2,'!'],[[7],[3,'show']]])
Z([a,[3,'z-index:'],[[7],[3,'zIndex']]])
Z([[7],[3,'mask']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_54=true;
var x=['./ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_54_1()
var o4O=_mz(z,'view',['catchtouchmove',0,'class',1,'hidden',1,'style',2],[],e,s,gg)
var x5O=_v()
_(o4O,x5O)
if(_oz(z,4,e,s,gg)){x5O.wxVkey=1
}
var o6O=_n('slot')
_(o4O,o6O)
x5O.wxXCkey=1
_(r,o4O)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.wxml'] = [$gwx79_XC_54, './ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.wxml'] = $gwx79_XC_54( './ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.js";define("ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("ticketOrderDetail",{privacyMode:!0});Component({data:{show:!1,position:"up",maskClass:"",wrapClass:"",animationData:{},playInAnimate:!1,playOutAnimate:!1},properties:{playAnimation:{type:Boolean,value:!0},direction:{type:String,value:"up"},visible:{type:Boolean,value:!1},duration:{type:Number,value:200},timingFunction:{type:String,value:"ease"},mask:{type:Boolean,value:!0},maskClosable:{type:Boolean,value:!0},modalProps:{type:Object,value:{}},zIndex:{type:Number}},observers:{visible:function(t){t?this.popup(t):!1===t&&this.hideMask()}},methods:{popup:function(e){var a,o,i=this,s=i.properties.direction,n=!1!==i.properties.playAnimation,p=i.properties.duration;e&&(a=t.createAnimation({duration:p,timingFunction:"ease"}),this.animation=a,o=n?"slide-modal-view-"+s:"slide-modal-view-fixed","up"===s?a.bottom(0).step():"left"===s&&a.left(0).step(),i.setData({show:e,duration:p,maskClass:"slide-modal-mask-ani",wrapClass:o,animationData:a.export(),playOutAnimate:!1},(function(){i.setData({playInAnimate:!!n,playOutAnimate:!1})})))},hideMask:function(){var e=this,a=e.properties.direction,o=!1!==e.properties.playAnimation,i=t.createAnimation({duration:100,timingFunction:"ease"});this.animation=i,"up"===a?i.bottom("-100vh").step():"left"===a&&i.left("100vh").step(),this.data.playInAnimate?this.setData({playInAnimate:!1,playOutAnimate:!!o,animationData:i.export()},(function(){setTimeout((function(){e.setData({show:!1,playInAnimate:!1,playOutAnimate:!1}),e.properties.modalProps.onClose&&"function"==typeof e.properties.modalProps.onClose&&e.properties.modalProps.onClose()}),100)})):(e.setData({show:!1,playInAnimate:!1,playOutAnimate:!1}),e.properties.modalProps.onClose&&"function"==typeof e.properties.modalProps.onClose&&e.properties.modalProps.onClose())},tapMask:function(){this.properties.maskClosable&&this.properties.modalProps.onPressClose&&"function"==typeof this.properties.modalProps.onPressClose&&this.properties.modalProps.onPressClose()},catchMove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.js'});require("ticketOrderDetail/npm/_hfe/max-travel-visitor-slide-modal_1.3.8/lib/wechat-miniprogram/index.js");