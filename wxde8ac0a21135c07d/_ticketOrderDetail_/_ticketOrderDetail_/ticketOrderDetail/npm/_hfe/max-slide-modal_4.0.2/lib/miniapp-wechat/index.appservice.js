$gwx79_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx79_XC_48 || [];
function gz$gwx79_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx79_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx79_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx79_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'catchMove'])
Z([a,[3,'slide-modal-out-wrap '],[[7],[3,'wrapperClass']]])
Z([a,[3,'z-index:'],[[7],[3,'zIndex']],[3,'; '],[[12],[[6],[[7],[3,'utils']],[3,'calPos']],[[5],[[5],[[5],[[7],[3,'offsetX']]],[[7],[3,'offsetY']]],[[7],[3,'direction']]]]])
Z([[7],[3,'mask']])
})(__WXML_GLOBAL__.ops_cached.$gwx79_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx79_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx79_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx79_XC_48=true;
var x=['./ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx79_XC_48_1()
var oJO=_v()
_(r,oJO)
if(_oz(z,0,e,s,gg)){oJO.wxVkey=1
var lKO=_mz(z,'view',['catchtouchmove',1,'class',1,'style',2],[],e,s,gg)
var aLO=_v()
_(lKO,aLO)
if(_oz(z,4,e,s,gg)){aLO.wxVkey=1
}
var tMO=_n('slot')
_(lKO,tMO)
aLO.wxXCkey=1
_(oJO,lKO)
}
oJO.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx79_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx79_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.wxml'] = [$gwx79_XC_48, './ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.wxml'];else __wxAppCode__['ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.wxml'] = $gwx79_XC_48( './ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.wxml' );
	;__wxRoute = "ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index";__wxRouteBegin = true;__wxAppCurrentFile__="ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.js";define("ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{show:!1,position:"up",maskClass:"",wrapClass:""},properties:{direction:{type:String,value:"up"},visible:{type:Boolean,optionalTypes:[null],value:null},duration:{type:Number,value:200},timingFunction:{type:String,value:"ease"},customClass:{type:String,value:""},mask:{type:Boolean,value:!0},maskClosable:{type:Boolean,value:!0},modalProps:{type:Object,value:{}},wrapperClass:{type:String,value:""},zIndex:{type:Number},offsetY:{type:String,optionalTypes:[Number]},offsetX:{type:String,optionalTypes:[Number]}},observers:{visible:function(o){o?this.properties.modalProps.onBeforeOpen&&"function"==typeof this.properties.modalProps.onBeforeOpen&&this.properties.modalProps.onBeforeOpen(o):this.properties.modalProps.onBeforeClose&&"function"==typeof this.properties.modalProps.onBeforeClose&&this.properties.modalProps.onBeforeClose(!1),o?this.popup(o):!1===o&&this.hideMask()}},methods:{popup:function(o){var e,s=this,t=s.properties.direction;o&&(e="slide-modal-view-"+t+"-ani",s.setData({position:t,show:o,maskClass:"slide-modal-mask-ani"},(function(){setTimeout((function(){s.setData({wrapClass:e},(function(){s.properties.modalProps.onOpen&&"function"==typeof s.properties.modalProps.onOpen&&s.properties.modalProps.onOpen()}))}),50)})))},hideMask:function(){var o=this;this.setData({wrapClass:"",maskClass:""},(function(){setTimeout((function(){o.setData({show:!1},(function(){o.properties.modalProps.onClose&&"function"==typeof o.properties.modalProps.onClose&&o.properties.modalProps.onClose()}))}),400)}))},tapMask:function(){this.properties.maskClosable&&this.properties.modalProps.onPressClose&&"function"==typeof this.properties.modalProps.onPressClose&&this.properties.modalProps.onPressClose()},catchMove:function(){}}});
},{isPage:false,isComponent:true,currentFile:'ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.js'});require("ticketOrderDetail/npm/_hfe/max-slide-modal_4.0.2/lib/miniapp-wechat/index.js");