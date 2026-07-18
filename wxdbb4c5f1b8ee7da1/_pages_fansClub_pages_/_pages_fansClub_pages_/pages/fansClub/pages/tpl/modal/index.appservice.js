$gwx29_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx29_XC_9 || [];
function gz$gwx29_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showModal']])
Z([3,'modal-body'])
Z([[7],[3,'showCancel']])
})(__WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx29_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx29_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx29_XC_9=true;
var x=['./pages/fansClub/pages/tpl/modal/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx29_XC_9_1()
var oTD=_v()
_(r,oTD)
if(_oz(z,0,e,s,gg)){oTD.wxVkey=1
var xUD=_n('view')
_rz(z,xUD,'class',1,e,s,gg)
var fWD=_n('slot')
_(xUD,fWD)
var oVD=_v()
_(xUD,oVD)
if(_oz(z,2,e,s,gg)){oVD.wxVkey=1
}
oVD.wxXCkey=1
_(oTD,xUD)
}
oTD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx29_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx29_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/fansClub/pages/tpl/modal/index.wxml'] = [$gwx29_XC_9, './pages/fansClub/pages/tpl/modal/index.wxml'];else __wxAppCode__['pages/fansClub/pages/tpl/modal/index.wxml'] = $gwx29_XC_9( './pages/fansClub/pages/tpl/modal/index.wxml' );
	;__wxRoute = "pages/fansClub/pages/tpl/modal/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/fansClub/pages/tpl/modal/index.js";define("pages/fansClub/pages/tpl/modal/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var o=getApp();Component({onCancel:function(){},onConfirm:function(){},externalClasses:["modal-content-class","confirm-class"],data:{showModal:!1,cancelText:"删除",confirmText:"确定",showCancel:!0},properties:{confirmClose:{type:Boolean,value:!0},modalId:{type:String,value:""}},methods:{onTapCancel:function(){var o=this;this.setData({showModal:!1},(function(){"function"==typeof o.onCancel&&o.onCancel()}))},onTapConfirm:function(){var o=this,n=this.properties.confirmClose,t="function"==typeof this.onConfirm;n?this.setData({showModal:!1},(function(){t&&o.onConfirm()})):t&&this.onConfirm()},showModal:function(o){var n=o.cancelText,t=void 0===n?"":n,i=o.confirmText,a=void 0===i?"":i,e=o.onCancel,s=o.onConfirm,c=o.showCancel,l=void 0===c||c,d=o.modalId,h=void 0===d?"":d;h&&this.modalId!==h||(this.setData({showModal:!0,cancelText:t,confirmText:a,showCancel:l}),this.onCancel=e,this.onConfirm=s)},hideModal:function(o){var n=o.modalId,t=void 0===n?"":n;t&&this.modalId!==t||this.setData({showModal:!1})}},created:function(){o.on("SHOW_MODAL",this.showModal.bind(this)),o.on("HIDE_MODAL",this.hideModal.bind(this))},attached:function(){this.modalId=this.properties.modalId}})}();
},{isPage:false,isComponent:true,currentFile:'pages/fansClub/pages/tpl/modal/index.js'});require("pages/fansClub/pages/tpl/modal/index.js");