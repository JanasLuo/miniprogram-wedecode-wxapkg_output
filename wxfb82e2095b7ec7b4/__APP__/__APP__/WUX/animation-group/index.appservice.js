$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'animateStatus']],[1,'unmounted']])
Z([3,'onAnimationEnd'])
Z([3,'onTap'])
Z([3,'onTransitionEnd'])
Z([[2,'?:'],[[7],[3,'disableScroll']],[1,'noop'],[1,'']])
Z([a,[3,'wux-class '],[[7],[3,'wrapCls']],[3,' '],[[7],[3,'animateCss']]])
Z([[7],[3,'extStyle']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./WUX/animation-group/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindanimationend',1,'bindtap',1,'bindtransitionend',2,'catchtouchmove',3,'class',4,'style',5],[],e,s,gg)
var oD=_n('slot')
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['WUX/animation-group/index.wxml'] = [$gwx_XC_0, './WUX/animation-group/index.wxml'];else __wxAppCode__['WUX/animation-group/index.wxml'] = $gwx_XC_0( './WUX/animation-group/index.wxml' );
	;__wxRoute = "WUX/animation-group/index";__wxRouteBegin = true;__wxAppCurrentFile__="WUX/animation-group/index.js";define("WUX/animation-group/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/typeof"),e=a(require("../helpers/baseComponent")),n=a(require("../helpers/styleToCssString"));function a(t){return t&&t.__esModule?t:{default:t}}function i(e){return(i="function"==typeof Symbol&&"symbol"==t(Symbol.iterator)?function(e){return t(e)}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":t(e)})(e)}var s="exited";(0,e.default)({properties:{in:{type:Boolean,value:!1,observer:function(t){this.data.isMounting&&this.updated(t)}},classNames:{type:null,value:{enter:"",enterActive:"",enterDone:"",exit:"",exitActive:"",exitDone:""}},duration:{type:null,value:null},type:{type:String,value:"transition"},appear:{type:Boolean,value:!1},enter:{type:Boolean,value:!0},exit:{type:Boolean,value:!0},mountOnEnter:{type:Boolean,value:!0},unmountOnExit:{type:Boolean,value:!0},wrapCls:{type:String,value:""},wrapStyle:{type:[String,Object],value:"",observer:function(t){this.setData({extStyle:(0,n.default)(t)})}},disableScroll:{type:Boolean,value:!1}},data:{animateCss:"",animateStatus:s,isMounting:!1,extStyle:""},methods:{addEventListener:function(){var t=this.data.animateStatus,e=this.getTimeouts(),n=e.enter,a=e.exit;"entering"===t&&!n&&this.data.enter&&this.performEntered(),"exiting"===t&&!a&&this.data.exit&&this.performExited()},onTransitionEnd:function(){"transition"===this.data.type&&this.addEventListener()},onAnimationEnd:function(){"animation"===this.data.type&&this.addEventListener()},updateStatus:function(t,e){var n=1<arguments.length&&void 0!==e&&e;null!==t&&(this.cancelNextCallback(),this.isAppearing=n,"entering"===t?this.performEnter():this.performExit())},performEnter:function(){var t=this,e=this.getClassNames("enter"),n=e.className,a=e.activeClassName,i=this.getTimeouts().enter,s={animateStatus:"enter",animateCss:n},r={animateStatus:"entering",animateCss:"".concat(n," ").concat(a)};if(!this.isAppearing&&!this.data.enter)return this.performEntered();this.safeSetData(s,(function(){t.triggerEvent("change",{animateStatus:"enter"}),t.triggerEvent("enter",{isAppearing:t.isAppearing}),t.delayHandler(1e3/60,(function(){t.safeSetData(r,(function(){t.triggerEvent("change",{animateStatus:"entering"}),t.triggerEvent("entering",{isAppearing:t.isAppearing}),i&&t.delayHandler(i,t.performEntered)}))}))}))},performEntered:function(){var t=this,e={animateStatus:"entered",animateCss:this.getClassNames("enter").doneClassName};this.safeSetData(e,(function(){t.triggerEvent("change",{animateStatus:"entered"}),t.triggerEvent("entered",{isAppearing:t.isAppearing})}))},performExit:function(){var t=this,e=this.getClassNames("exit"),n=e.className,a=e.activeClassName,i=this.getTimeouts().exit,s={animateStatus:"exit",animateCss:n},r={animateStatus:"exiting",animateCss:"".concat(n," ").concat(a)};if(!this.data.exit)return this.performExited();this.safeSetData(s,(function(){t.triggerEvent("change",{animateStatus:"exit"}),t.triggerEvent("exit"),t.delayHandler(1e3/60,(function(){t.safeSetData(r,(function(){t.triggerEvent("change",{animateStatus:"exiting"}),t.triggerEvent("exiting"),i&&t.delayHandler(i,t.performExited)}))}))}))},performExited:function(){var t=this,e=this.getClassNames("exit").doneClassName,n={animateStatus:s,animateCss:e};this.safeSetData(n,(function(){t.triggerEvent("change",{animateStatus:s}),t.triggerEvent(s),t.data.unmountOnExit&&t.setData({animateStatus:"unmounted"},(function(){t.triggerEvent("change",{animateStatus:"unmounted"})}))}))},getClassNames:function(t){var e=this.data.classNames;return{className:"string"!=typeof e?e[t]:"".concat(e,"-").concat(t),activeClassName:"string"!=typeof e?e["".concat(t,"Active")]:"".concat(e,"-").concat(t,"-active"),doneClassName:"string"!=typeof e?e["".concat(t,"Done")]:"".concat(e,"-").concat(t,"-done")}},getTimeouts:function(){var t=this.data.duration;return null!==t&&"object"===i(t)?{enter:t.enter,exit:t.exit}:"number"==typeof t?{enter:t,exit:t}:{}},updated:function(t){var e=this,n=(this.pendingData||this.data).animateStatus,a=null;t?("unmounted"===n&&(n=s,this.setData({animateStatus:s},(function(){e.triggerEvent("change",{animateStatus:s})}))),"enter"!==n&&"entering"!==n&&"entered"!==n&&(a="entering")):"enter"!==n&&"entering"!==n&&"entered"!==n||(a="exiting"),this.updateStatus(a)},delayHandler:function(t,e){t&&(this.setNextCallback(e),setTimeout(this.nextCallback,t))},onTap:function(){this.triggerEvent("click")},noop:function(){}},attached:function(){var t=this,e=null,n=null;this.data.in?this.data.appear?(e=s,n="entering"):e="entered":e=this.data.unmountOnExit||this.data.mountOnEnter?"unmounted":s,this.safeSetData({animateStatus:e,isMounting:!0},(function(){t.triggerEvent("change",{animateStatus:e}),t.updateStatus(n,!0)}))}});
},{isPage:false,isComponent:true,currentFile:'WUX/animation-group/index.js'});require("WUX/animation-group/index.js");