$gwx_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_3 || [];
function gz$gwx_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cus-modal-body'])
Z([[7],[3,'titleText']])
Z([[7],[3,'isShowCloseBtn']])
Z([3,'body'])
Z([[2,'&&'],[[7],[3,'buttons']],[[2,'>'],[[6],[[7],[3,'buttons']],[3,'length']],[1,0]]])
Z([3,'footer'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_3=true;
var x=['./components/dialog/_index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_3_1()
var eXE=_n('view')
_rz(z,eXE,'class',0,e,s,gg)
var bYE=_v()
_(eXE,bYE)
if(_oz(z,1,e,s,gg)){bYE.wxVkey=1
}
var oZE=_v()
_(eXE,oZE)
if(_oz(z,2,e,s,gg)){oZE.wxVkey=1
}
var o2E=_n('slot')
_rz(z,o2E,'name',3,e,s,gg)
_(eXE,o2E)
var x1E=_v()
_(eXE,x1E)
if(_oz(z,4,e,s,gg)){x1E.wxVkey=1
}
var f3E=_n('slot')
_rz(z,f3E,'name',5,e,s,gg)
_(eXE,f3E)
bYE.wxXCkey=1
oZE.wxXCkey=1
x1E.wxXCkey=1
_(r,eXE)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/dialog/_index.wxml'] = [$gwx_XC_3, './components/dialog/_index.wxml'];else __wxAppCode__['components/dialog/_index.wxml'] = $gwx_XC_3( './components/dialog/_index.wxml' );
	;__wxRoute = "components/dialog/_index";__wxRouteBegin = true;__wxAppCurrentFile__="components/dialog/_index.js";define("components/dialog/_index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var o=arguments[e];for(var s in o)Object.prototype.hasOwnProperty.call(o,s)&&(t[s]=o[s])}return t};getApp().MovieComponent({externalClasses:["custom-modal-layer","custom-class","custom-btn-group","custom-btn-main","custom-btn-secondary","custom-modal-close","custom-close-btn","custom-btn-third"],options:{multipleSlots:!0},properties:{isShow:{type:Boolean,value:!1},isShowCloseBtn:{type:Boolean,value:!0},titleText:{type:String,value:""},buttons:{type:Array,value:[]},hideCallback:{type:null,value:null},closeClick:{type:String,value:""}},methods:{_buttonClicked:function(t){var e=t.currentTarget.dataset.index;if(e||0===e){var o=this.data.buttons[e],s=o.clickFunc;o.bid,s&&"function"==typeof s&&s()}},_handleClose:function(){this.hide({fromClick:!0})},hide:function(t){var e=this,o=this.data.hideCallback,s=this.data.closeClick;this.setData({isShow:!1},(function(){o&&"function"==typeof o&&o(t),e.triggerEvent("dialogshow",!1,{bubbles:!0}),s&&e.stats(s)}))},show:function(e){var o=this;this.setData(t({isShow:!0},e),(function(){o.triggerEvent("dialogshow",!0,{bubbles:!0})}))}}})}();
},{isPage:false,isComponent:true,currentFile:'components/dialog/_index.js'});require("components/dialog/_index.js");