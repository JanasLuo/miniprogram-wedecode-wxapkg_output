$gwx1_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_23 || [];
function gz$gwx1_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'helperWxs']],[3,'onTouchMove']])
Z([[6],[[7],[3,'helperWxs']],[3,'onLockScrollChange']])
Z([[12],[[6],[[7],[3,'wxs']],[3,'buildContainerClass']],[[5],[[5],[[5],[[5],[[5],[[5],[[7],[3,'windowShow']]],[[7],[3,'showOrHideAnimate']]],[[7],[3,'round']]],[[7],[3,'bottomSafeArea']]],[[7],[3,'topSafeArea']]],[[7],[3,'hideModeOpacity']]]])
Z([[7],[3,'lockScroll']])
Z([a,[[12],[[6],[[7],[3,'wxs']],[3,'buildAnimationStyle']],[[5],[[5],[[5],[[7],[3,'duration']]],[[7],[3,'zIndex']]],[[7],[3,'windowShow']]]],[3,';'],[[7],[3,'customStyle']],[3,';']])
Z([[7],[3,'showCloseIcon']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_23=true;
var x=['./modules/aiquting/copy-tms-ui/popup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_23_1()
var f3E=_mz(z,'view',['bind:touchmove',0,'change:lockScroll',1,'class',1,'lockScroll',2,'style',3],[],e,s,gg)
var h5E=_n('slot')
_(f3E,h5E)
var c4E=_v()
_(f3E,c4E)
if(_oz(z,5,e,s,gg)){c4E.wxVkey=1
}
c4E.wxXCkey=1
_(r,f3E)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/copy-tms-ui/popup/index.wxml'] = [$gwx1_XC_23, './modules/aiquting/copy-tms-ui/popup/index.wxml'];else __wxAppCode__['modules/aiquting/copy-tms-ui/popup/index.wxml'] = $gwx1_XC_23( './modules/aiquting/copy-tms-ui/popup/index.wxml' );
	;__wxRoute = "modules/aiquting/copy-tms-ui/popup/index";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/copy-tms-ui/popup/index.js";define("modules/aiquting/copy-tms-ui/popup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e,t=(e=require("../../../../@babel/runtime/regenerator"))&&e.__esModule?e:{default:e},o=require("../../../../@babel/runtime/helpers/asyncToGenerator");Component({options:{multipleSlots:!0,addGlobalClass:!0},externalClasses:["container-class"],properties:{show:{type:Boolean,value:!1},round:{type:Boolean,value:!0},position:{type:String,value:"bottom"},customStyle:{type:String,value:""},closeIconStyle:{type:String,value:""},closeIcon:{type:String,value:""},duration:{type:Number,value:500},zIndex:{type:Number,value:void 0},hideCover:{type:Boolean,value:!1},showCloseIcon:{type:Boolean,value:!0},tapMaskClose:{type:Boolean,value:!0},control:{type:Boolean,value:!1},bottomSafeArea:{type:Boolean,value:!1},maskStyle:{type:String,value:""},lockScroll:{type:Boolean,value:!0},hideModeOpacity:{type:Boolean,value:!1},topSafeArea:{type:Boolean,value:!1}},data:{showOrHideAnimate:!1,windowShow:!1,computedPosition:"bottom"},methods:{onClickClose:function(){var e;this.triggerEvent("on-click-close-icon"),null===(e=this.bindCacncelAction)||void 0===e||e.call(this),this.data.control||this.hideWindow()},onClickBlank:function(){this.triggerEvent("on-click-overlay"),!this.data.control&&this.data.tapMaskClose&&this.hideWindow()},hideWindow:function(){var e=this;this.setData({showOrHideAnimate:!1}),this.timerPromise=new Promise((function(t){setTimeout((function(){e.setData({windowShow:!1},(function(){e.triggerEvent("closed"),t()}))}),e.data.duration)}))},show:function(){var e=arguments,n=this;return o(t.default.mark((function o(){var i,a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=e.length>0&&void 0!==e[0]?e[0]:{},(a=i.cancel)&&(n.bindCacncelAction=a),!n.timerPromise){t.next=6;break}return t.next=6,n.timerPromise;case 6:"center"===n.data.position&&!1===n.data.hideModeOpacity?n.setData({windowShow:!0},(function(){setTimeout((function(){n.setData({showOrHideAnimate:!0})}),10)})):n.setData({windowShow:!0,showOrHideAnimate:!0});case 7:case"end":return t.stop()}}),o)})))()},hide:function(){this.hideWindow()}},observers:{position:function(e){var t="center";/^center|top|bottom|left|right$/i.test(e)&&(t=e),this.setData({computedPosition:t})},show:function(e){e?this.show():this.hideWindow()}},tmsAutoReport:!0,tmsReportEvents:[{name:"onClickBlank",type:"catch:tap"},{name:"onClickClose",type:"bind:tap"}],tmsComponentName:"popup"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/copy-tms-ui/popup/index.js'});require("modules/aiquting/copy-tms-ui/popup/index.js");